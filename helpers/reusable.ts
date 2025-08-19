import { ReservationNotification } from "@/types";
import { supabase } from "@/utils/supabase";

// data manipulation
export const shortenName = (fullName?: string | null): string => {
  if (!fullName || typeof fullName !== "string") return "";

  const parts = fullName.trim().split(" ");
  const firstName = parts[0];
  const lastNameInitial = parts[1]?.charAt(0).toUpperCase();

  return lastNameInitial ? `${firstName} ${lastNameInitial}.` : firstName;
};

export const calculateWinPercentage = (
  matches_played: number,
  matches_won: number
): string => {
  if (matches_played === 0) return "0%";

  const percentage = (matches_won / matches_played) * 100;
  return `${Math.round(percentage)}%`; // zaokruženo na ceo broj
};

export const groupNotificationsByDate = (
  notifications: ReservationNotification[]
) => {
  const groups = {
    today: [] as ReservationNotification[],
    last7Days: [] as ReservationNotification[],
    last30Days: [] as ReservationNotification[],
    older: [] as ReservationNotification[],
  };

  const now = new Date();

  for (const notification of notifications) {
    const createdAt = new Date(notification.created_at);
    const diffDays =
      (now.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24);

    if (diffDays < 1) {
      groups.today.push(notification);
    } else if (diffDays <= 7) {
      groups.last7Days.push(notification);
    } else if (diffDays <= 30) {
      groups.last30Days.push(notification);
    } else {
      groups.older.push(notification);
    }
  }

  return groups;
};

// za trenutka kada je rezervacija kreirana
export const formatUTCDateTime = (utcString: string) => {
  const date = new Date(utcString);

  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const year = date.getUTCFullYear();
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");

  return `${day}.${month}.${year} u ${hours}:${minutes}`;
};

// za datum za kada je rezervacija ostavljena
export const formatSimpleDate = (dateString: string) => {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
};

// fetching
export const fetchPlayerNotifications = async (userId: string) => {
  const { data, error } = await supabase
    .from("reservation_receipts")
    .select(
      `
      id,
      read,
      created_at,
      type,
      reservation:reservations (
      id,
        date,
        player:players!reservations_player_id_fkey (
          full_name,
          profile_image,
          id
        ),
        rival:players!reservations_rival_id_fkey (
          id,
          profile_image
        ),
        club:admins!reservations_club_id_fkey (
          name,
          profile_image
        ),
        court:courts!reservations_court_id_fkey (
          name
        ),        
        reservation_slots (
          slot:court_slots (
            start_time,
            end_time
          )
        )
      )
    `
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) throw new Error(error.message);

  return (data ?? []).map((item) => {
    const res = Array.isArray(item.reservation)
      ? item.reservation[0]
      : item.reservation;

    return {
      ...item,
      reservation: {
        ...res,
        player: Array.isArray(res?.player) ? res.player[0] : res.player,
        rival: Array.isArray(res?.rival) ? res.rival[0] : res.rival,
        club: Array.isArray(res?.club) ? res.club[0] : res.club,
        court: Array.isArray(res?.court) ? res.court[0] : res.court,
        reservation_slots: res?.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })),
      },
    };
  }) as ReservationNotification[];
};

export const fetchSelectedReservationForMatch = async (
  reservationId: string
) => {
  const { data, error } = await supabase
    .from("reservations")
    .select(
      `
      id,
      date,
      type,
      status,
      winner,
      result,
      player:players!reservations_player_id_fkey (
        id,
        full_name,
        profile_image,
        preferred_hand,
        favorite_surface,
        score,
        matches_played,
        matches_won,
        height,
        fitness_level,
        location
      ),
      rival:players!reservations_rival_id_fkey (
        id,
        full_name,
        profile_image,
        preferred_hand,
        favorite_surface,
        score,
        matches_played,
        matches_won,
        height,
        fitness_level,
        location
      ),
      club:admins!reservations_club_id_fkey (
        id,
        name,
        profile_image
      ),
      court:courts!reservations_court_id_fkey (
        id,
        name,
        surface,
        indoor
      ),
      reservation_slots (
        slot:court_slots (
          start_time,
          end_time
        )
      )
    `
    )
    .eq("id", reservationId)
    .single();

  if (error) {
    console.log("Error pri fetch reservaciji - ", error);
    throw error;
  }

  // Sada su player, rival, club, court i reservation_slots objekti, ne nizovi, pa samo treba da ih direktno vratiš
  return {
    ...data,
    player: Array.isArray(data?.player) ? data.player[0] : data?.player ?? null,
    rival: Array.isArray(data?.rival) ? data.rival[0] : data?.rival ?? null,
    club: Array.isArray(data?.club) ? data.club[0] : data?.club ?? null,
    court: Array.isArray(data?.court) ? data.court[0] : data?.court ?? null,
    reservation_slots:
      data?.reservation_slots?.map((rs) => ({
        slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
      })) ?? [],
  };
};

export const fetchHeadToHeadMatches = async (
  playerId: string,
  rivalId: string
) => {
  const { data, error } = await supabase
    .from("reservations")
    .select("player_id, rival_id, result, winner")
    .or(
      `and(player_id.eq.${playerId},rival_id.eq.${rivalId}),and(player_id.eq.${rivalId},rival_id.eq.${playerId})`
    );

  if (error) {
    console.error("Error fetching head-to-head matches:", error);
    return null;
  }

  return data;
};

export const fetchLastTenInProgressForClub = async (adminId: string) => {
  const { data, error } = await supabase
    .from("reservations")
    .select(
      `
      id,
      type,
      date,
      reservation_slots (
        slot:court_slots (
          start_time,
          end_time
        )
      ),
      player:players!reservations_player_id_fkey (
        id,
        full_name,
        profile_image,
        score
      ),
      rival:players!reservations_rival_id_fkey (
        id,
        full_name,
        profile_image,
        score
      ),
      court:courts!reservations_court_id_fkey (
        name
      )
    `
    )
    .eq("admin_id", adminId)
    .eq("status", "progress")
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) {
    throw new Error(error.message);
  }

  return (
    data?.map((reservation) => ({
      ...reservation,
      player: Array.isArray(reservation.player)
        ? reservation.player[0]
        : reservation.player ?? null,
      rival: Array.isArray(reservation.rival)
        ? reservation.rival[0]
        : reservation.rival ?? null,
      reservation_slots:
        reservation.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })) ?? [],
    })) || []
  );
};

export const fetchLastTenMatchesForClub = async (adminId: string) => {
  const { data, error } = await supabase
    .from("reservations")
    .select(
      `
      id,
      type,
      date,
      result,
      winner,
      reservation_slots (
        slot:court_slots (
          start_time,
          end_time
        )
      ),
      player:players!reservations_player_id_fkey (
        id,
        full_name,
        profile_image,
        score
      ),
      rival:players!reservations_rival_id_fkey (
        id,
        full_name,
        profile_image,
        score
      ),
      court:courts!reservations_court_id_fkey (
        name
      )
    `
    )
    .eq("admin_id", adminId)
    .eq("status", "finished")
    .neq("type", "Trening")
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) {
    throw new Error(error.message);
  }

  return (
    data?.map((reservation) => ({
      ...reservation,
      player: Array.isArray(reservation.player)
        ? reservation.player[0]
        : reservation.player ?? null,
      rival: Array.isArray(reservation.rival)
        ? reservation.rival[0]
        : reservation.rival ?? null,
      reservation_slots:
        reservation.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })) ?? [],
    })) || []
  );
};

export const fetchLastTenTrainingsForClub = async (adminId: string) => {
  const { data, error } = await supabase
    .from("reservations")
    .select(
      `
    id,
    type,
    date,
    result,
    winner,
    reservation_slots (
      slot:court_slots (
        start_time,
        end_time
      )
    ),
    player:players!reservations_player_id_fkey (
      id,
      full_name,
      profile_image,
      score
    ),
    rival:players!reservations_rival_id_fkey (
      id,
      full_name,
      profile_image,
      score
    ),
    court:courts!reservations_court_id_fkey (
      name
    )
  `
    )
    .eq("admin_id", adminId)
    .eq("status", "finished")
    .eq("type", "Trening")
    .order("created_at", { ascending: false })
    .limit(10);

  return (
    data?.map((reservation) => ({
      ...reservation,
      player: Array.isArray(reservation.player)
        ? reservation.player[0]
        : reservation.player ?? null,
      rival: Array.isArray(reservation.rival)
        ? reservation.rival[0]
        : reservation.rival ?? null,
      reservation_slots:
        reservation.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })) ?? [],
    })) || []
  );
};

export const fetchReservationsForPlayer = async (playerId: string) => {
  const { data, error } = await supabase
    .from("reservations")
    .select(
      `
    id,
    type,
    date,
    result,
    winner,
    reservation_slots (
      slot:court_slots (
        start_time,
        end_time
      )
    ),
    player:players!reservations_player_id_fkey (
      id,
      full_name,
      profile_image,
      score
    ),
    rival:players!reservations_rival_id_fkey (
      id,
      full_name,
      profile_image,
      score
    ),
    court:courts!reservations_court_id_fkey (
      name
    )
  `
    )
    .or(`player_id.eq.${playerId},rival_id.eq.${playerId}`)
    .eq("status", "progress")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (
    data?.map((reservation) => ({
      ...reservation,
      player: Array.isArray(reservation.player)
        ? reservation.player[0]
        : reservation.player ?? null,
      rival: Array.isArray(reservation.rival)
        ? reservation.rival[0]
        : reservation.rival ?? null,
      reservation_slots:
        reservation.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })) ?? [],
    })) || []
  );
};

export const fetchLastTenMatchesForPlayer = async (playerId: string) => {
  const { data, error } = await supabase
    .from("reservations")
    .select(
      `
    id,
    type,
    date,
    result,
    winner,
    reservation_slots (
      slot:court_slots (
        start_time,
        end_time
      )
    ),
    player:players!reservations_player_id_fkey (
      id,
      full_name,
      profile_image,
      score
    ),
    rival:players!reservations_rival_id_fkey (
      id,
      full_name,
      profile_image,
      score
    ),
    court:courts!reservations_court_id_fkey (
      name
    )
  `
    )
    .or(`player_id.eq.${playerId},rival_id.eq.${playerId}`)
    .eq("status", "finished")
    .neq("type", "Trening")
    .order("created_at", { ascending: false })
    .limit(10);
  if (error) {
    throw new Error(error.message);
  }

  return (
    data?.map((reservation) => ({
      ...reservation,
      player: Array.isArray(reservation.player)
        ? reservation.player[0]
        : reservation.player ?? null,
      rival: Array.isArray(reservation.rival)
        ? reservation.rival[0]
        : reservation.rival ?? null,
      reservation_slots:
        reservation.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })) ?? [],
    })) || []
  );
};

export const fetchPlayersForSearch = async (playerId: string) => {
  const { data, error } = await supabase
    .from("players")
    .select("*")
    .neq("guest", true) // sve gde guest nije false;
    .neq("id", playerId); // id !== playerId

  if (error) {
    console.log(error);
  }

  return data;
};

export const fetchClubsForSearch = async () => {
  const { data, error } = await supabase.from("admins").select("*");

  if (error) {
    console.log(error);
  }

  return data;
};

export const fetchSinglePlayer = async (playerId: string) => {
  const { data, error } = await supabase
    .from("players")
    .select("*")
    .eq("id", playerId);

  if (error) {
    console.log(error);
  }

  return data;
};

export const fetchSingleClub = async (clubId: string) => {
  const { data, error } = await supabase
    .from("admins")
    .select(
      `
      *,
      courts(*)
    `
    )
    .eq("id", clubId);

  if (error) {
    console.log(error);
  }

  return data;
};

export const fetchAllMatchesForPlayer = async (playerId: string) => {
  const { data, error } = await supabase
    .from("reservations")
    .select(
      `
    id,
    type,
    date,
    result,
    winner,
    reservation_slots (
      slot:court_slots (
        start_time,
        end_time
      )
    ),
    player:players!reservations_player_id_fkey (
      id,
      full_name,
      profile_image,
      score
    ),
    rival:players!reservations_rival_id_fkey (
      id,
      full_name,
      profile_image,
      score
    ),
    court:courts!reservations_court_id_fkey (
      name
    )
  `
    )
    .or(`player_id.eq.${playerId},rival_id.eq.${playerId}`)
    .eq("status", "finished")
    .neq("type", "Trening")
    .order("created_at", { ascending: false });
  if (error) {
    throw new Error(error.message);
  }

  return (
    data?.map((reservation) => ({
      ...reservation,
      player: Array.isArray(reservation.player)
        ? reservation.player[0]
        : reservation.player ?? null,
      rival: Array.isArray(reservation.rival)
        ? reservation.rival[0]
        : reservation.rival ?? null,
      reservation_slots:
        reservation.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })) ?? [],
    })) || []
  );
};

export const fetchAllMatchesForClub = async (adminId: string) => {
  const { data, error } = await supabase
    .from("reservations")
    .select(
      `
      id,
      type,
      date,
      result,
      winner,
      reservation_slots (
        slot:court_slots (
          start_time,
          end_time
        )
      ),
      player:players!reservations_player_id_fkey (
        id,
        full_name,
        profile_image,
        score
      ),
      rival:players!reservations_rival_id_fkey (
        id,
        full_name,
        profile_image,
        score
      ),
      court:courts!reservations_court_id_fkey (
        name
      )
    `
    )
    .eq("admin_id", adminId)
    .eq("status", "finished")
    .neq("type", "Trening")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (
    data?.map((reservation) => ({
      ...reservation,
      player: Array.isArray(reservation.player)
        ? reservation.player[0]
        : reservation.player ?? null,
      rival: Array.isArray(reservation.rival)
        ? reservation.rival[0]
        : reservation.rival ?? null,
      reservation_slots:
        reservation.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })) ?? [],
    })) || []
  );
};

export const fetchAllReservationsForClub = async (adminId: string) => {
  const { data, error } = await supabase
    .from("reservation_receipts")
    .select(
      `
      id,
      read,
      created_at,
      type,
      reservation:reservations (
      id,
        date,
        player:players!reservations_player_id_fkey (
          full_name,
          profile_image,
          id
        ),
        rival:players!reservations_rival_id_fkey (
          id,
          profile_image
        ),
        club:admins!reservations_club_id_fkey (
          name,
          profile_image
        ),
        court:courts!reservations_court_id_fkey (
          name
        ),        
        reservation_slots (
          slot:court_slots (
            start_time,
            end_time
          )
        )
      )
    `
    )
    .eq("user_id", adminId)
    .eq("type", "new_reservation")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (data ?? []).map((item) => {
    const res = Array.isArray(item.reservation)
      ? item.reservation[0]
      : item.reservation;

    return {
      ...item,
      reservation: {
        ...res,
        player: Array.isArray(res?.player) ? res.player[0] : res.player,
        rival: Array.isArray(res?.rival) ? res.rival[0] : res.rival,
        club: Array.isArray(res?.club) ? res.club[0] : res.club,
        court: Array.isArray(res?.court) ? res.court[0] : res.court,
        reservation_slots: res?.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })),
      },
    };
  }) as ReservationNotification[];
};

export const fetchAllTournamentMatches = async () => {
  const { data, error } = await supabase
    .from("reservations")
    .select(
      `
  id,
  type,
  date,
  result,
  winner,
  reservation_slots (
    slot:court_slots (
      start_time,
      end_time
    )
  ),
  player:players!reservations_player_id_fkey (
    id,
    full_name,
    profile_image,
    score
  ),
  rival:players!reservations_rival_id_fkey (
    id,
    full_name,
    profile_image,
    score
  ),
  court:courts!reservations_court_id_fkey (
    name
  )
`
    )
    .eq("status", "finished")
    .eq("type", "Turnir - Liga Svilajnac")
    .order("created_at", { ascending: false })
    .limit(10);
  if (error) {
    throw new Error(error.message);
  }

  return (
    data?.map((reservation) => ({
      ...reservation,
      player: Array.isArray(reservation.player)
        ? reservation.player[0]
        : reservation.player ?? null,
      rival: Array.isArray(reservation.rival)
        ? reservation.rival[0]
        : reservation.rival ?? null,
      reservation_slots:
        reservation.reservation_slots?.map((rs) => ({
          slot: Array.isArray(rs.slot) ? rs.slot[0] : rs.slot,
        })) ?? [],
    })) || []
  );
};
