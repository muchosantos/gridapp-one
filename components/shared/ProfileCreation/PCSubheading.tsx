import CustomText from "../CustomText";

interface PCHeadingProps {
  title: string;
}

const PCSubheading = ({ title }: PCHeadingProps) => {
  return (
    <CustomText weight="regular" style={{ fontSize: 16, letterSpacing: -0.5, color:"#05003F" }}>
      {title}
    </CustomText>
  );
};

export default PCSubheading;
