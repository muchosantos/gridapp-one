import { Pressable, View } from "react-native";
import CustomText from "../CustomText";

type Step = {
  label: string;
  completed: boolean;
};

type Props = {
  steps: Step[];
  currentStep: number;
  onStepChange: (index: number) => void;
};

const HorizontalLine: React.FC<Props> = ({
  steps,
  currentStep,
  onStepChange,
}) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 20,
      }}
    >
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isClickable = index < currentStep;

        return (
          <Pressable
            key={index}
            disabled={!isClickable}
            onPress={() => onStepChange(index)}
            style={{ flexDirection: "row", alignItems: "center" }}
          >
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: isActive
                  ? "#3053D7"
                  : isClickable
                  ? "#C3D82E"
                  : "#ccc",
                zIndex: 1,
              }}
            >
              <CustomText style={{ color: "white", fontWeight: "bold" }}>
                {index + 1}
              </CustomText>
            </View>
            <CustomText style={{ marginHorizontal: 8, fontSize: 12 }}>
              {step.label}
            </CustomText>
            {index < steps.length - 1 && (
              <View
                style={{
                  width: 30,
                  height: 2,
                  backgroundColor: "#ccc",
                  marginHorizontal: 8,
                }}
              />
            )}
          </Pressable>
        );
      })}
    </View>
  );
};

export default HorizontalLine;
