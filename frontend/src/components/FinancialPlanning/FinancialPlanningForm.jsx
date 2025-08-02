"use client"
import { FormProvider, useForm } from "./FormProvider";
import PersonalInformationStep from "./steps/PersonalnfoStep";
import FinancialGoalsStep from "./steps/FinancialGoalsStep";
import CurrentFinancialStatusStep from "./steps/CurrentFinancialStatusStep";
import RiskProfileStep from "./steps/RiskProfileStep";
import ProgressIndicator from "./ProgessIndicator";

// Main Component
const FinancialPlanningForm = () => {
  return (
    <FormProvider>
      <FormContent />
    </FormProvider>
  );
};

// Form Content Component
const FormContent = () => {
  const { state } = useForm();
  const { currentStep } = state;

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInformationStep />;
      case 2:
        return <FinancialGoalsStep />;
      case 3:
        return <CurrentFinancialStatusStep />;
      case 4:
        return <RiskProfileStep />;
      default:
        return <PersonalInformationStep />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <ProgressIndicator currentStep={currentStep}/>
        {renderStep()}
      </div>
    </div>
  );
};

export default FinancialPlanningForm;