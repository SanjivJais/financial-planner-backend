// Progress Indicator Component
import { CheckCircle } from "lucide-react"
import React from "react"
const ProgressIndicator = ({ currentStep }) => {
  const stepLabels = ["Personal", "Goals", "Current", "Risk"]

  return (
    <div className="mb-8">
      <div className="flex items-center justify-center space-x-2 md:space-x-4">
        {[1, 2, 3, 4].map((step, index) => (
          <React.Fragment key={step}>
            <div
              className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border-2 text-sm md:text-base ${
                currentStep >= step
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "border-gray-300 text-gray-400"
              }`}
            >
              {currentStep > step ? (
                <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
              ) : (
                step
              )}
            </div>
            {index < 3 && (
              <div
                className={`h-1 w-8 md:w-20 ${
                  currentStep >= step + 1 ? "bg-blue-600" : "bg-gray-300"
                } rounded-full`}
              ></div>
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="flex justify-between mt-2 text-xs md:text-sm text-gray-600 px-4">
        {stepLabels.map((label, index) => (
          <span key={index}>{label}</span>
        ))}
      </div>
    </div>
  )
}

export default ProgressIndicator
