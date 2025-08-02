import { actionTypes, useForm } from "../FormProvider"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

import { ArrowLeft, CheckCircle, TrendingUp, Eye } from "lucide-react"
import { riskProfiles } from "@/lib/constants/riskProfiles"
// Step 4: Risk Profile Component
const RiskProfileStep = () => {
  const { state, dispatch, prevStep, handleSubmit } = useForm()
  const { formData } = state

  const handleInputChange = (field, value) => {
    dispatch({
      type: actionTypes.UPDATE_FORM_DATA,
      payload: { field, value },
    })
  }

  const isValid = () => {
    return formData.riskProfile.trim() !== ""
  }

  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-8">
        <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-orange-500 to-red-600 rounded-full w-16 h-16 flex items-center justify-center">
          <TrendingUp className="w-8 h-8 text-white" />
        </div>
        <CardTitle className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
          How Adventurous are you?
        </CardTitle>
        <CardDescription className="text-base md:text-lg text-gray-600 mt-2">
          Choose your comfort with investment risk
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {riskProfiles.map((profile) => {
            const IconComponent = profile.icon
            const isSelected = formData.riskProfile === profile.id

            return (
              <div
                key={profile.id}
                onClick={() => handleInputChange("riskProfile", profile.id)}
                className={`p-4 md:p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  isSelected
                    ? `${profile.borderColor} ${profile.bgColor} ring-2 ring-offset-2 ring-blue-500`
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="text-center space-y-4">
                  <div
                    className={`mx-auto p-3 rounded-full w-16 h-16 flex items-center justify-center bg-gradient-to-br ${profile.color}`}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  <h3
                    className={`text-xl font-bold ${
                      isSelected ? profile.textColor : "text-gray-800"
                    }`}
                  >
                    {profile.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isSelected ? profile.textColor : "text-gray-600"
                    }`}
                  >
                    {profile.description}
                  </p>

                  {isSelected && (
                    <div className="flex justify-center">
                      <CheckCircle className={`w-6 h-6 ${profile.textColor}`} />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <Button
            onClick={prevStep}
            variant="outline"
            className="flex-1 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 py-4 text-lg font-semibold rounded-lg transition-all duration-300"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Back
          </Button>

          <Button
            onClick={handleSubmit}
            disabled={!isValid()}
            className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Let's see your future
            <Eye className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
export default RiskProfileStep
