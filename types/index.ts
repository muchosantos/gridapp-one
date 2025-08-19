export interface Club {
  id: string;
  name: string;
  email: string;
  phone_number: string;
  location: string;
  sport: string;
  cover_image: string;
  profile_image: string;
  created_at: string; // ISO timestamp
  working_hours: string[]; // npr. ["10:00 - 12:00", "16:00 - 22:00"]
  tournaments: any[]; // možeš precizirati ako treba
  courts: Court[];
}

export interface Court {
  id: string;
  admin_id: string;
  name: string;
  surface: string; // npr. "Sljaka"
  indoor: boolean;
  created_at: string; // ISO timestamp
  court_slots: CourtSlot[];
}

export interface CourtSlot {
  id: string;
  court_id: string;
  date: string; // ISO date string
  start_time: string; // npr. "16:00"
  end_time: string; // npr. "17:00"
  is_reserved: boolean;
  reserved_by: string | null;
  locked_until: string | null; // ISO timestamp ili null
  created_at: string; // ISO timestamp
}

export interface DateSelectorProps {
  selectedDate: string;
  onSelect: (date: string) => void;
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
}

export type ReservationNotification = {
  id: string;
  read: boolean;
  created_at: string;
  type: string;
  reservation: {
    id:string;
    date: string;
    player: {
      full_name: string;
      profile_image: string;
      id:string
    };
    rival: {
      id: string;
      profile_image: string;
    } | null;
    club: {
      name: string;
      profile_image: string;
    };
    court: {
      name: string;
    };
    reservation_slots: {
      slot: {
        start_time: string;
        end_time: string;
      };
    }[];
  };
};
