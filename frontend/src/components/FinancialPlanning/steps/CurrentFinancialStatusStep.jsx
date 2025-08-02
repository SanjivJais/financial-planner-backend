import { formatCurrency, handleCurrencyInput } from "@/lib/utils/currency"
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
import {
  ArrowLeft,
  ArrowRight,
  DollarSign,
  MapPin,
  TrendingUp,
  BarChart3,
} from "lucide-react"
// Step 3: Current Financial Status Component
const CurrentFinancialStatusStep = () => {
  const { state, dispatch, nextStep, prevStep } = useForm()
  const { formData } = state

  const handleInputChange = (field, value) => {
    dispatch({
      type: actionTypes.UPDATE_FORM_DATA,
      payload: { field, value },
    })
  }

  const handleDirectCurrencyInput = (field, value) => {
    const numericValue = handleCurrencyInput(value)
    handleInputChange(field, numericValue)
  }

  const isValid = () => {
    return (
      formData.totalSavings.trim() !== "" &&
      formData.monthlyInvestment.trim() !== "" &&
      formData.expectedIncrement.trim() !== ""
    )
  }

  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-8">
        <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-green-500 to-teal-600 rounded-full w-16 h-16 flex items-center justify-center">
          <MapPin className="w-8 h-8 text-white" />
        </div>
        <CardTitle className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
          Where are you now?
        </CardTitle>
        <CardDescription className="text-base md:text-lg text-gray-600 mt-2">
          Let's understand your current financial situation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label
              htmlFor="totalSavings"
              className="text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <DollarSign className="w-4 h-4" />
              Total Current Savings/Investment (NPR) *
            </Label>
            <Input
              id="totalSavings"
              placeholder="e.g., 1000000"
              value={formData.totalSavings}
              onChange={(e) =>
                handleDirectCurrencyInput("totalSavings", e.target.value)
              }
              className="text-lg p-4 border-2 border-gray-200 focus:border-green-500 transition-colors"
            />
            {formData.totalSavings && (
              <p className="text-sm text-gray-500">
                {formatCurrency(formData.totalSavings)}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="monthlyInvestment"
              className="text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <TrendingUp className="w-4 h-4" />
              Monthly Amount Available for New Investment (NPR) *
            </Label>
            <Input
              id="monthlyInvestment"
              placeholder="e.g., 25000"
              value={formData.monthlyInvestment}
              onChange={(e) =>
                handleDirectCurrencyInput("monthlyInvestment", e.target.value)
              }
              className="text-lg p-4 border-2 border-gray-200 focus:border-green-500 transition-colors"
            />
            {formData.monthlyInvestment && (
              <p className="text-sm text-gray-500">
                {formatCurrency(formData.monthlyInvestment)} per month
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="expectedIncrement"
              className="text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              Expected Annual Increment in Savings/Investment Contributions (%)
              *
            </Label>
            <Input
              id="expectedIncrement"
              type="number"
              placeholder="e.g., 10"
              value={formData.expectedIncrement}
              onChange={(e) =>
                handleInputChange("expectedIncrement", e.target.value)
              }
              className="text-lg p-4 border-2 border-gray-200 focus:border-green-500 transition-colors"
              min="0"
              max="50"
            />
            {formData.expectedIncrement && (
              <p className="text-sm text-gray-500">
                {formData.expectedIncrement}% annual increase
              </p>
            )}
          </div>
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
            onClick={nextStep}
            disabled={!isValid()}
            className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Next Step
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default CurrentFinancialStatusStep
