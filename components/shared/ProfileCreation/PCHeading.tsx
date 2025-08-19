import CustomText from "../CustomText";

interface PCHeadingProps {
    title: string;
  }
  const PCHeading = ({ title }: PCHeadingProps) => {
    return (
      <CustomText weight="bold" style={{ fontSize: 24, letterSpacing: -1, color:"#05003F" }}>
        {title}
      </CustomText>
    );
  };

  export default PCHeading