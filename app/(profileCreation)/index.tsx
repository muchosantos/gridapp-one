import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import HorizontalLine from "@/components/shared/ProfileCreation/HorizontalLine";
import ProfileCreationStep from "@/components/shared/ProfileCreation/ProfileCreationStep";
import ScoreCreationStep from "@/components/shared/ProfileCreation/ScoreCreationStep";
import TenisCreationStep from "@/components/shared/ProfileCreation/TenisCreationStep";
import React, { useState } from "react";

export default function ProfileCreationScreen() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: "Profil", completed: currentStep > 0 },
    { label: "Tenis", completed: currentStep > 1 },
    { label: "Score", completed: currentStep > 2 },
  ];
  return (
    <AppSafeAreaView>
      <HorizontalLine
        steps={steps}
        currentStep={currentStep}
        onStepChange={(index) => setCurrentStep(index)}
      />
      {currentStep === 0 && <ProfileCreationStep setStep={setCurrentStep} />}
      {currentStep === 1 && <TenisCreationStep setStep={setCurrentStep} />}
      {currentStep === 2 && <ScoreCreationStep setStep={setCurrentStep} />}
      {/* step 4 je prihvatanje toga, objasnjenje i to. Onda tamo zapravo teram pricu dalje na bazu. */}
    </AppSafeAreaView>
  );
}


