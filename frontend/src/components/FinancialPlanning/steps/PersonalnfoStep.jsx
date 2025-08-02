import { actionTypes, useForm } from "../FormProvider"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight, Target, User, Calendar } from "lucide-react"
// Step 1: Personal Information Component
const PersonalInformationStep = () => {
  const { state, dispatch, nextStep } = useForm()
  const { formData } = state

  const handleInputChange = (field, value) => {
    dispatch({
      type: actionTypes.UPDATE_FORM_DATA,
      payload: { field, value },
    })
  }

  const isValid = () => {
    return formData.currentAge.trim() !== ""
  }

  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-8">
        <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center">
          <User className="w-8 h-8 text-white" />
        </div>
        <CardTitle className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Hello, Let's Plan for the Future
        </CardTitle>
        <CardDescription className="text-base md:text-lg text-gray-600 mt-2">
          Tell us about yourself to get started with your financial journey
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label
              htmlFor="currentAge"
              className="text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Current Age *
            </Label>
            <Input
              id="currentAge"
              type="number"
              placeholder="Enter your current age"
              value={formData.currentAge}
              onChange={(e) => handleInputChange("currentAge", e.target.value)}
              className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500 transition-colors"
              min="18"
              max="100"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="plannedAge"
              className="text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <Target className="w-4 h-4" />
              Planned Retirement Age (Optional)
            </Label>
            <Input
              id="plannedAge"
              type="number"
              placeholder="Enter your planned retirement age"
              value={formData.plannedAge}
              onChange={(e) => handleInputChange("plannedAge", e.target.value)}
              className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500 transition-colors"
              min="50"
              max="80"
            />
            <p className="text-sm text-gray-500">
              Leave blank if you're not planning for retirement yet
            </p>
          </div>
        </div>

        <div className="pt-6">
          <Button
            onClick={nextStep}
            disabled={!isValid()}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Next Step
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default PersonalInformationStep
