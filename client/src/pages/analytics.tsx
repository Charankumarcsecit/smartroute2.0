import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatsCard } from "@/components/stats-card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { formatINR } from "@/lib/india-data";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Route,
  Fuel,
  Clock,
  MapPin,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const routeData = [
  { month: "Jan", routes: 45, distance: 2800, fuel: 28500 },
  { month: "Feb", routes: 52, distance: 3200, fuel: 32400 },
  { month: "Mar", routes: 48, distance: 2950, fuel: 29800 },
  { month: "Apr", routes: 61, distance: 3800, fuel: 38200 },
  { month: "May", routes: 55, distance: 3400, fuel: 34100 },
  { month: "Jun", routes: 67, distance: 4200, fuel: 42500 },
  { month: "Jul", routes: 43, distance: 2600, fuel: 26200 },
  { month: "Aug", routes: 58, distance: 3600, fuel: 36100 },
  { month: "Sep", routes: 72, distance: 4500, fuel: 45300 },
  { month: "Oct", routes: 68, distance: 4200, fuel: 42100 },
  { month: "Nov", routes: 75, distance: 4700, fuel: 47200 },
  { month: "Dec", routes: 82, distance: 5100, fuel: 51500 },
];

const cityDistribution = [
  { name: "Delhi", value: 25, color: "#3b82f6" },
  { name: "Mumbai", value: 22, color: "#22c55e" },
  { name: "Bangalore", value: 18, color: "#f59e0b" },
  { name: "Chennai", value: 12, color: "#ef4444" },
  { name: "Kolkata", value: 10, color: "#8b5cf6" },
  { name: "Hyderabad", value: 8, color: "#06b6d4" },
  { name: "Others", value: 5, color: "#6b7280" },
];

const weeklyTrends = [
  { day: "Mon", trips: 12, savings: 1250 },
  { day: "Tue", trips: 15, savings: 1580 },
  { day: "Wed", trips: 18, savings: 1890 },
  { day: "Thu", trips: 14, savings: 1420 },
  { day: "Fri", trips: 22, savings: 2340 },
  { day: "Sat", trips: 28, savings: 2980 },
  { day: "Sun", trips: 25, savings: 2650 },
];

const safetyScores = [
  { route: "Delhi-Jaipur", score: 8.5, trips: 45 },
  { route: "Mumbai-Pune", score: 9.2, trips: 62 },
  { route: "Bangalore-Mysore", score: 8.8, trips: 38 },
  { route: "Chennai-Pondi", score: 7.9, trips: 28 },
  { route: "Kolkata-Siliguri", score: 7.2, trips: 22 },
];

const tollExpenses = [
  { month: "Jan", amount: 4500 },
  { month: "Feb", amount: 5200 },
  { month: "Mar", amount: 4800 },
  { month: "Apr", amount: 6100 },
  { month: "May", amount: 5500 },
  { month: "Jun", amount: 6700 },
  { month: "Jul", amount: 4300 },
  { month: "Aug", amount: 5800 },
  { month: "Sep", amount: 7200 },
  { month: "Oct", amount: 6800 },
  { month: "Nov", amount: 7500 },
  { month: "Dec", amount: 8200 },
];

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("year");

  const totalRoutes = routeData.reduce((acc, d) => acc + d.routes, 0);
  const totalDistance = routeData.reduce((acc, d) => acc + d.distance, 0);
  const totalFuel = routeData.reduce((acc, d) => acc + d.fuel, 0);
  const totalToll = tollExpenses.reduce((acc, d) => acc + d.amount, 0);

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Track your route performance and travel insights
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40" data-testid="select-time-range">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" data-testid="button-export">
            Export Report
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Routes"
          value={totalRoutes}
          subtitle="This year"
          icon={Route}
          trend={{ value: 15, isPositive: true }}
          iconClassName="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
        />
        <StatsCard
          title="Distance Covered"
          value={`${(totalDistance / 1000).toFixed(1)}K km`}
          subtitle="All routes combined"
          icon={MapPin}
          trend={{ value: 12, isPositive: true }}
          iconClassName="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
        />
        <StatsCard
          title="Fuel Expenses"
          value={formatINR(totalFuel)}
          subtitle="Annual spending"
          icon={Fuel}
          trend={{ value: 8, isPositive: false }}
          iconClassName="bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
        />
        <StatsCard
          title="Toll Expenses"
          value={formatINR(totalToll)}
          subtitle="Annual toll charges"
          icon={Clock}
          trend={{ value: 5, isPositive: false }}
          iconClassName="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Monthly Routes & Distance
            </CardTitle>
            <CardDescription>
              Number of routes and total distance per month
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={routeData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis yAxisId="left" className="text-xs" />
                  <YAxis yAxisId="right" orientation="right" className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number, name: string) => {
                      if (name === "distance") return [`${value} km`, "Distance"];
                      return [value, "Routes"];
                    }}
                  />
                  <Bar yAxisId="left" dataKey="routes" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="right" dataKey="distance" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Fuel Cost Trends
            </CardTitle>
            <CardDescription>
              Monthly fuel expenditure in INR
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={routeData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [formatINR(value), "Fuel Cost"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="fuel"
                    stroke="hsl(var(--chart-1))"
                    fill="hsl(var(--chart-1) / 0.2)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle>City Distribution</CardTitle>
            <CardDescription>Routes by origin city</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cityDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {cityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [`${value}%`, "Share"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {cityDistribution.map((city) => (
                <div key={city.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: city.color }}
                  />
                  <span className="text-sm">{city.name}</span>
                  <span className="text-xs text-muted-foreground ml-auto">
                    {city.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle>Weekly Trip Trends</CardTitle>
            <CardDescription>Trips and savings by day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyTrends}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number, name: string) => {
                      if (name === "savings") return [formatINR(value), "Savings"];
                      return [value, "Trips"];
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="trips"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="savings"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--chart-2))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle>Toll Expenses</CardTitle>
            <CardDescription>Monthly toll plaza charges</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tollExpenses} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis type="number" className="text-xs" />
                  <YAxis dataKey="month" type="category" className="text-xs" width={40} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [formatINR(value), "Toll"]}
                  />
                  <Bar dataKey="amount" fill="hsl(var(--chart-4))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-visible">
        <CardHeader>
          <CardTitle>Route Safety Scores</CardTitle>
          <CardDescription>
            Safety ratings for your most traveled routes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {safetyScores.map((route) => (
              <div
                key={route.route}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                data-testid={`safety-score-${route.route.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Route className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{route.route}</p>
                    <p className="text-sm text-muted-foreground">
                      {route.trips} trips completed
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-2xl font-bold">{route.score}</p>
                    <p className="text-xs text-muted-foreground">Safety Score</p>
                  </div>
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        route.score >= 8.5
                          ? "bg-green-500"
                          : route.score >= 7.5
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                      style={{ width: `${route.score * 10}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
