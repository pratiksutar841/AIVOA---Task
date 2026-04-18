"use client"

import { useState } from "react"
import { mockHCPs } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Stethoscope, Clock, Plus, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function HCPsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredHCPs = mockHCPs.filter(hcp => 
    hcp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hcp.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">HCP Directory</h1>
          <p className="text-muted-foreground">Manage your list of Healthcare Professionals.</p>
        </div>
        <Button className="gap-2 shadow-lg">
          <Plus className="h-4 w-4" /> Add New HCP
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, specialty, or location..." 
            className="pl-10 h-12 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-12 px-6 gap-2">
          <Filter className="h-4 w-4" /> Filters
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredHCPs.map((hcp) => (
          <Card key={hcp.id} className="group hover:shadow-xl transition-all duration-300 border-none bg-white">
            <CardHeader className="flex flex-row items-center gap-4 pb-4">
              <Avatar className="h-14 w-14 ring-2 ring-primary/10 group-hover:ring-primary/30 transition-all">
                <AvatarImage src={hcp.avatar} />
                <AvatarFallback className="bg-primary/5 text-primary text-xl font-bold">
                  {hcp.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <CardTitle className="text-lg font-bold truncate group-hover:text-primary transition-colors">{hcp.name}</CardTitle>
                <Badge variant="secondary" className="mt-1 bg-primary/5 text-primary hover:bg-primary/10 transition-colors">
                  {hcp.specialty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              <div className="grid gap-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-accent-foreground" />
                  <span className="truncate">{hcp.location}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0 text-accent-foreground" />
                  <span>Last Interaction: {hcp.lastInteraction}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Activity className="h-4 w-4 shrink-0 text-accent-foreground" />
                  <span>{hcp.interactionCount} Interactions logged</span>
                </div>
              </div>
              <div className="pt-4 flex gap-2">
                <Button variant="outline" className="flex-1 text-xs">View Profile</Button>
                <Button className="flex-1 text-xs shadow-md">Schedule Meeting</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}