import CustomText from "../CustomText";


interface ReservationTextProps {
    title: string;
  }
const ReservationText = ({ title }: ReservationTextProps) => {
  return (
    <CustomText weight="light" style={{ fontSize: 12, marginTop: 5 }}>
      {title}
    </CustomText>
  );
};

export default ReservationText