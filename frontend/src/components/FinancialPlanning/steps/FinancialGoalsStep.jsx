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
  Plus,
  Trash2,
  Target,
  Calendar,
  DollarSign,
  Sparkles,
} from "lucide-react"
// Step 2: Financial Goals Component
const FinancialGoalsStep = () => {
  const { state, dispatch, nextStep, prevStep } = useForm()
  const { formData } = state

  const handleGoalChange = (index, field, value) => {
    dispatch({
      type: actionTypes.UPDATE_GOAL,
      payload: { index, field, value },
    })
  }

  const handleCurrencyGoalInput = (index, value) => {
    const numericValue = handleCurrencyInput(value)
    handleGoalChange(index, "targetAmount", numericValue)
  }

  const addGoal = () => {
    dispatch({ type: actionTypes.ADD_GOAL })
  }

  const removeGoal = (index) => {
    dispatch({ type: actionTypes.REMOVE_GOAL, payload: { index } })
  }

  const isValid = () => {
    return formData.goals.every(
      (goal) =>
        goal.goalName.trim() !== "" &&
        goal.targetAmount.trim() !== "" &&
        goal.targetYear.trim() !== ""
    )
  }

  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-8">
        <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full w-16 h-16 flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <CardTitle className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          What are your dreams?
        </CardTitle>
        <CardDescription className="text-base md:text-lg text-gray-600 mt-2">
          Define your financial goals and let us help you achieve them
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {formData.goals.map((goal, index) => (
          <div
            key={index}
            className="p-4 md:p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border-2 border-gray-100 hover:border-purple-200 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-600" />
                Goal {index + 1}
              </h3>
              {formData.goals.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeGoal(index)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">
                  Goal Name *
                </Label>
                <Input
                  placeholder="e.g., Dream House"
                  value={goal.goalName}
                  onChange={(e) =>
                    handleGoalChange(index, "goalName", e.target.value)
                  }
                  className="border-2 border-gray-200 focus:border-purple-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Target Amount (NPR) *
                </Label>
                <Input
                  placeholder="e.g., 5000000"
                  value={goal.targetAmount}
                  onChange={(e) =>
                    handleCurrencyGoalInput(index, e.target.value)
                  }
                  className="border-2 border-gray-200 focus:border-purple-500 transition-colors"
                />
                {goal.targetAmount && (
                  <p className="text-sm text-gray-500">
                    {formatCurrency(goal.targetAmount)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Target Year *
                </Label>
                <Input
                  type="number"
                  placeholder="e.g., 2030"
                  value={goal.targetYear}
                  onChange={(e) =>
                    handleGoalChange(index, "targetYear", e.target.value)
                  }
                  className="border-2 border-gray-200 focus:border-purple-500 transition-colors"
                  min={new Date().getFullYear() + 1}
                  max={new Date().getFullYear() + 50}
                />
              </div>
            </div>
          </div>
        ))}

        <Button
          onClick={addGoal}
          variant="outline"
          className="w-full border-2 border-dashed border-purple-300 text-purple-600 hover:bg-purple-50 hover:border-purple-400 py-4 text-lg font-medium rounded-lg transition-all duration-300"
        >
          <Plus className="mr-2 w-5 h-5" />
          Add Another Goal
        </Button>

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
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Next Step
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default FinancialGoalsStep
