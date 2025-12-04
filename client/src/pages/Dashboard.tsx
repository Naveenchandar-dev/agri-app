import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line 
} from "recharts";
import { 
  Sprout, 
  Tractor, 
  Droplets, 
  Sun, 
  TrendingUp, 
  Calendar,
  ArrowUpRight,
  AlertCircle,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const yieldData = [
  { name: "Jan", wheat: 4000, corn: 2400 },
  { name: "Feb", wheat: 3000, corn: 1398 },
  { name: "Mar", wheat: 2000, corn: 9800 },
  { name: "Apr", wheat: 2780, corn: 3908 },
  { name: "May", wheat: 1890, corn: 4800 },
  { name: "Jun", wheat: 2390, corn: 3800 },
];

const moistureData = [
  { name: "Mon", value: 65 },
  { name: "Tue", value: 59 },
  { name: "Wed", value: 80 },
  { name: "Thu", value: 81 },
  { name: "Fri", value: 56 },
  { name: "Sat", value: 55 },
  { name: "Sun", value: 40 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading text-foreground">Farm Overview</h1>
          <p className="text-muted-foreground mt-1">Welcome back, harvest status looks good today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            Schedule
          </Button>
          <Link href="/form">
            <Button className="gap-2 shadow-lg shadow-primary/20">
              <Sprout className="h-4 w-4" />
              New Field Report
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Total Yield</p>
              <Sprout className="h-4 w-4 text-primary" />
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <h3 className="text-2xl font-bold">24.8k</h3>
              <span className="text-xs text-primary flex items-center font-medium">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12%
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Tons harvested this season</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Irrigation</p>
              <Droplets className="h-4 w-4 text-blue-500" />
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <h3 className="text-2xl font-bold">82%</h3>
              <span className="text-xs text-muted-foreground">Efficiency</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Water usage optimized</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Equipment</p>
              <Tractor className="h-4 w-4 text-amber-500" />
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <h3 className="text-2xl font-bold">12</h3>
              <span className="text-xs text-amber-600 flex items-center font-medium">
                <AlertCircle className="h-3 w-3 mr-1" />
                1 Maintenance
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Active machinery</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Weather</p>
              <Sun className="h-4 w-4 text-orange-500" />
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <h3 className="text-2xl font-bold">24°C</h3>
              <span className="text-xs text-muted-foreground">Clear Sky</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Humidity 45%</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Crop Yield Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yieldData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `${value}k`}
                  />
                  <Tooltip 
                    cursor={{ fill: 'hsl(var(--muted)/0.2)' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="wheat" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Wheat" />
                  <Bar dataKey="corn" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} name="Corn" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Secondary Chart */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Soil Moisture Levels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={moistureData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip 
                     contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="hsl(200, 70%, 50%)" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: "hsl(200, 70%, 50%)", strokeWidth: 2, stroke: "white" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Reports Table Mock */}
      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Field Reports</CardTitle>
          <Link href="/form">
            <Button variant="ghost" size="sm" className="gap-1">
              View All <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">North Field Inspection</p>
                    <p className="text-sm text-muted-foreground">Submitted by John Doe • 2 hours ago</p>
                  </div>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Completed
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
