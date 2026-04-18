import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Users, MessageSquarePlus, Activity, TrendingUp, Calendar } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  const stats = [
    { label: "Total HCPs", value: "156", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Interactions This Week", value: "24", icon: MessageSquarePlus, color: "text-accent-foreground", bg: "bg-accent/20" },
    { label: "Follow-ups Pending", value: "12", icon: Activity, color: "text-primary", bg: "bg-primary/10" },
    { label: "Quarterly Target", value: "78%", icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
  ]

  return (
    <div className="flex-1 space-y-8 p-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-foreground tracking-tight">Executive Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, John. Here is your overview for today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" /> Schedule Call
          </Button>
          <Button asChild className="gap-2 shadow-lg hover:shadow-xl transition-shadow">
            <Link href="/log">
              <MessageSquarePlus className="h-4 w-4" /> Log Interaction
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <div className={`${stat.bg} p-2 rounded-lg`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">+4% from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm border-none">
          <CardHeader>
            <CardTitle className="font-headline text-lg">Upcoming Meetings</CardTitle>
            <CardDescription>Scheduled interactions for the next 48 hours.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:bg-accent/5 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center text-primary font-bold">
                    DS
                  </div>
                  <div>
                    <p className="font-semibold text-sm group-hover:text-primary transition-colors">Dr. Sarah Miller</p>
                    <p className="text-xs text-muted-foreground">Oncology Specialist • 2:00 PM</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/5">Details</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none">
          <CardHeader>
            <CardTitle className="font-headline text-lg">Recent Insights</CardTitle>
            <CardDescription>AI-generated highlights from your latest logs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
               <p className="text-sm font-medium text-primary">Key Trend Detected</p>
               <p className="text-sm mt-1 text-muted-foreground">Multiple HCPs in the Oncology department are requesting updated safety data for <b>Oncolux-4</b>.</p>
             </div>
             <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
               <p className="text-sm font-medium text-primary">Opportunity Found</p>
               <p className="text-sm mt-1 text-muted-foreground">Dr. Wilson is highly receptive to virtual educational webinars on cardiology advancements.</p>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}