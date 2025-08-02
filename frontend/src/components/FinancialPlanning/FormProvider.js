"use client"
import { createContext, useContext, useReducer } from "react"

// Initial state
export const initialState = {
  currentStep: 1,
  formData: {
    currentAge: "",
    plannedAge: "",
    goals: [
      {
        goalName: "",
        targetAmount: "",
        targetYear: "",
      },
    ],
    totalSavings: "",
    monthlyInvestment: "",
    expectedIncrement: "",
    riskProfile: "",
  },
}

// Action types
export const actionTypes = {
  SET_CURRENT_STEP: "SET_CURRENT_STEP",
  UPDATE_FORM_DATA: "UPDATE_FORM_DATA",
  UPDATE_GOAL: "UPDATE_GOAL",
  ADD_GOAL: "ADD_GOAL",
  REMOVE_GOAL: "REMOVE_GOAL",
  RESET_FORM: "RESET_FORM",
}

// Reducer function
export const formReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_CURRENT_STEP:
      return {
        ...state,
        currentStep: action.payload,
      }
    case actionTypes.UPDATE_FORM_DATA:
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.payload.field]: action.payload.value,
        },
      }
    case actionTypes.UPDATE_GOAL:
      const updatedGoals = [...state.formData.goals]
      updatedGoals[action.payload.index][action.payload.field] =
        action.payload.value
      return {
        ...state,
        formData: {
          ...state.formData,
          goals: updatedGoals,
        },
      }
    case actionTypes.ADD_GOAL:
      return {
        ...state,
        formData: {
          ...state.formData,
          goals: [
            ...state.formData.goals,
            { goalName: "", targetAmount: "", targetYear: "" },
          ],
        },
      }
    case actionTypes.REMOVE_GOAL:
      if (state.formData.goals.length > 1) {
        const filteredGoals = state.formData.goals.filter(
          (_, i) => i !== action.payload.index
        )
        return {
          ...state,
          formData: {
            ...state.formData,
            goals: filteredGoals,
          },
        }
      }
      return state
    case actionTypes.RESET_FORM:
      return initialState
    default:
      return state
  }
}



// Context
export const FormContext = createContext();

// Form Provider Component
export const FormProvider = ({ children }) => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const nextStep = () => {
    if (state.currentStep < 4) {
      dispatch({
        type: actionTypes.SET_CURRENT_STEP,
        payload: state.currentStep + 1
      });
    }
  };

  const prevStep = () => {
    if (state.currentStep > 1) {
      dispatch({
        type: actionTypes.SET_CURRENT_STEP,
        payload: state.currentStep - 1
      });
    }
  };

  const handleSubmit = () => {
    console.log('Form Data:', state.formData);
    alert('Form submitted successfully! Check console for data.');
  };

  const value = {
    state,
    dispatch,
    nextStep,
    prevStep,
    handleSubmit
  };

  return (
    <FormContext.Provider value={value}>
      {children}
    </FormContext.Provider>
  );
};

export const useForm = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within a FormProvider');
  }
  return context;
};