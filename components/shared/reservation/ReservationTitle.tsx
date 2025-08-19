import CustomText from "../CustomText";

interface ReservationTitleProps {
  title: string;
}
const ReservationTitle = ({ title }: ReservationTitleProps) => {
  return (
    <CustomText weight="bold" style={{ fontSize: 20, letterSpacing: -0.8 }}>
      {title}
    </CustomText>
  );
};

export default ReservationTitle;
