"use client"
import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  TrendingUp,
  Target,
  DollarSign,
  PiggyBank,
  Calculator,
  Settings,
  Plus,
  Edit3,
  Trash2,
  CheckCircle,
  BarChart3,
  Home,
  GraduationCap,
  Heart,
} from "lucide-react"
import Link from "next/link"

const DashBoard = () => {
  const [goals, setGoals] = useState([
    {
      id: 1,
      name: "Retirement Planning",
      targetAmount: 5000000,
      targetYear: 2050,
      currentSavings: 150000,
      monthlyContribution: 25000,
      riskProfile: "Moderate",
      successProbability: 78,
      status: "On Track",
      icon: <PiggyBank className="w-5 h-5" />,
      color: "#22c55e",
    },
    {
      id: 2,
      name: "House Purchase",
      targetAmount: 8000000,
      targetYear: 2030,
      currentSavings: 500000,
      monthlyContribution: 50000,
      riskProfile: "Conservative",
      successProbability: 65,
      status: "Needs Attention",
      icon: <Home className="w-5 h-5" />,
      color: "#f59e0b",
    },
    {
      id: 3,
      name: "Child Education",
      targetAmount: 2000000,
      targetYear: 2035,
      currentSavings: 100000,
      monthlyContribution: 15000,
      riskProfile: "Moderate",
      successProbability: 85,
      status: "Excellent",
      icon: <GraduationCap className="w-5 h-5" />,
      color: "#3b82f6",
    },
    {
      id: 4,
      name: "Emergency Fund",
      targetAmount: 600000,
      targetYear: 2026,
      currentSavings: 200000,
      monthlyContribution: 20000,
      riskProfile: "Conservative",
      successProbability: 92,
      status: "Excellent",
      icon: <Heart className="w-5 h-5" />,
      color: "#10b981",
    },
  ])

  const [selectedGoal, setSelectedGoal] = useState(goals[0])
  const [portfolioValue, setPortfolioValue] = useState(1250000)
  const [totalContributions, setTotalContributions] = useState(900000)
  const [isSimulating, setIsSimulating] = useState(false)

  // Mock data for charts
  const projectionData = [
    {
      year: 2025,
      conservative: 1250000,
      moderate: 1250000,
      aggressive: 1250000,
    },
    {
      year: 2030,
      conservative: 2100000,
      moderate: 2450000,
      aggressive: 2800000,
    },
    {
      year: 2035,
      conservative: 3200000,
      moderate: 4100000,
      aggressive: 5200000,
    },
    {
      year: 2040,
      conservative: 4500000,
      moderate: 6800000,
      aggressive: 9500000,
    },
    {
      year: 2045,
      conservative: 6100000,
      moderate: 11200000,
      aggressive: 17800000,
    },
    {
      year: 2050,
      conservative: 8200000,
      moderate: 18500000,
      aggressive: 32000000,
    },
  ]

  const monthlyContributionData = [
    { month: "Jan", amount: 110000 },
    { month: "Feb", amount: 105000 },
    { month: "Mar", amount: 115000 },
    { month: "Apr", amount: 120000 },
    { month: "May", amount: 118000 },
    { month: "Jun", amount: 125000 },
    { month: "Jul", amount: 122000 },
    { month: "Aug", amount: 130000 },
    { month: "Sep", amount: 128000 },
    { month: "Oct", amount: 135000 },
    { month: "Nov", amount: 132000 },
    { month: "Dec", amount: 140000 },
  ]

  const riskAllocationData = [
    { name: "Stocks", value: 60, color: "#3b82f6" },
    { name: "Bonds", value: 25, color: "#10b981" },
    { name: "Real Estate", value: 10, color: "#f59e0b" },
    { name: "Cash", value: 5, color: "#6b7280" },
  ]

  const goalDistributionData = goals.map((goal) => ({
    name: goal.name,
    amount: goal.targetAmount,
    color: goal.color,
  }))

  const runSimulation = () => {
    setIsSimulating(true)
    setTimeout(() => {
      setIsSimulating(false)
      // Mock simulation results
      const updatedGoals = goals.map((goal) => ({
        ...goal,
        successProbability: Math.floor(Math.random() * 30) + 65,
      }))
      setGoals(updatedGoals)
    }, 3000)
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-NP", {
      style: "currency",
      currency: "NPR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Excellent":
        return "bg-green-100 text-green-800"
      case "On Track":
        return "bg-blue-100 text-blue-800"
      case "Needs Attention":
        return "bg-yellow-100 text-yellow-800"
      case "Critical":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Financial Planner Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Track your financial goals and plan for the future
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={runSimulation}
              disabled={isSimulating}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isSimulating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Running Simulation...
                </>
              ) : (
                <>
                  <Calculator className="w-4 h-4 mr-2" />
                  Run Monte Carlo Simulation
                </>
              )}
            </Button>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">
                    Total Portfolio
                  </p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(portfolioValue)}
                  </p>
                </div>
                <div className="p-3 bg-blue-400 rounded-full">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-sm">+12.5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">
                    Total Contributions
                  </p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(totalContributions)}
                  </p>
                </div>
                <div className="p-3 bg-green-400 rounded-full">
                  <PiggyBank className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-sm">+8.2% YoY growth</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">
                    Active Goals
                  </p>
                  <p className="text-2xl font-bold">{goals.length}</p>
                </div>
                <div className="p-3 bg-purple-400 rounded-full">
                  <Target className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <CheckCircle className="w-4 h-4 mr-1" />
                <span className="text-sm">75% average success rate</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">
                    Projected Returns
                  </p>
                  <p className="text-2xl font-bold">15.8%</p>
                </div>
                <div className="p-3 bg-orange-400 rounded-full">
                  <BarChart3 className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-sm">Above market average</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Financial Goals */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Financial Goals
                  </CardTitle>
                  <Link href={"/financial-planning"}>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Goal
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {goals.map((goal) => (
                    <Card
                      key={goal.id}
                      className="border-l-4 hover:shadow-md transition-shadow cursor-pointer"
                      style={{ borderLeftColor: goal.color }}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-gray-100">
                              {goal.icon}
                            </div>
                            <div>
                              <h3 className="font-semibold">{goal.name}</h3>
                              <p className="text-sm text-gray-600">
                                {formatCurrency(goal.targetAmount)} by{" "}
                                {goal.targetYear}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(goal.status)}>
                              {goal.status}
                            </Badge>
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm">
                                <Edit3 className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Success Probability</span>
                            <span className="font-medium">
                              {goal.successProbability}%
                            </span>
                          </div>
                          <Progress
                            value={goal.successProbability}
                            className="h-2"
                          />
                          <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                            <div>
                              <span className="text-gray-600">
                                Current Savings:
                              </span>
                              <div className="font-medium">
                                {formatCurrency(goal.currentSavings)}
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-600">
                                Monthly Contribution:
                              </span>
                              <div className="font-medium">
                                {formatCurrency(goal.monthlyContribution)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Portfolio Allocation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Portfolio Allocation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskAllocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {riskAllocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {riskAllocationData.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <Tabs defaultValue="projection" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="projection">Wealth Projection</TabsTrigger>
            <TabsTrigger value="contributions">
              Monthly Contributions
            </TabsTrigger>
            <TabsTrigger value="goals">Goal Distribution</TabsTrigger>
          </TabsList>

          <TabsContent value="projection" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>
                  Monte Carlo Simulation - Wealth Projection
                </CardTitle>
                <CardDescription>
                  Projected portfolio value based on different risk profiles
                  over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={projectionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis
                        tickFormatter={(value) =>
                          `${(value / 1000000).toFixed(1)}M`
                        }
                      />
                      <Tooltip
                        formatter={(value) => [formatCurrency(value), ""]}
                        labelFormatter={(label) => `Year ${label}`}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="conservative"
                        stackId="1"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.3}
                        name="Conservative"
                      />
                      <Area
                        type="monotone"
                        dataKey="moderate"
                        stackId="2"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.3}
                        name="Moderate"
                      />
                      <Area
                        type="monotone"
                        dataKey="aggressive"
                        stackId="3"
                        stroke="#ef4444"
                        fill="#ef4444"
                        fillOpacity={0.3}
                        name="Aggressive"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contributions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Contributions Trend</CardTitle>
                <CardDescription>
                  Track your monthly investment contributions over the past year
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyContributionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis
                        tickFormatter={(value) =>
                          `${(value / 1000).toFixed(0)}K`
                        }
                      />
                      <Tooltip
                        formatter={(value) => [formatCurrency(value), "Amount"]}
                      />
                      <Bar
                        dataKey="amount"
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="goals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Goal Distribution by Target Amount</CardTitle>
                <CardDescription>
                  Breakdown of your financial goals by target amount
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={goalDistributionData}
                        cx="50%"
                        cy="50%"
                        outerRadius={120}
                        dataKey="amount"
                        label={({ name, percent }) =>
                          `${name} (${(percent * 100).toFixed(0)}%)`
                        }
                      >
                        {goalDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(value)} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* What-If Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="w-5 h-5" />
              What-If Analysis
            </CardTitle>
            <CardDescription>
              Adjust parameters to see how changes affect your goal achievement
              probabilities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="monthly-increase">
                  Monthly Contribution Increase
                </Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select increase" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No change</SelectItem>
                    <SelectItem value="5">5% increase</SelectItem>
                    <SelectItem value="10">10% increase</SelectItem>
                    <SelectItem value="15">15% increase</SelectItem>
                    <SelectItem value="20">20% increase</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="risk-adjustment">Risk Profile Adjustment</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select risk profile" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="conservative">Conservative</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="aggressive">Aggressive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeline-adjustment">Timeline Adjustment</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="-2">2 years earlier</SelectItem>
                    <SelectItem value="-1">1 year earlier</SelectItem>
                    <SelectItem value="0">No change</SelectItem>
                    <SelectItem value="1">1 year later</SelectItem>
                    <SelectItem value="2">2 years later</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button onClick={runSimulation} disabled={isSimulating}>
                {isSimulating ? "Running..." : "Run Analysis"}
              </Button>
              <Button variant="outline">Reset to Default</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DashBoard
