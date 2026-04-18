"use client"

import * as React from "react"
import { LayoutDashboard, Users, MessageSquarePlus, History, Settings, LogOut, Search } from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "HCPs", href: "/hcps", icon: Users },
  { name: "Log Interaction", href: "/log", icon: MessageSquarePlus },
  { name: "History", href: "/history", icon: History },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r border-sidebar-border shadow-sm">
      <SidebarHeader className="p-6 border-b border-sidebar-border bg-primary/5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
            <LayoutDashboard className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-headline font-bold text-primary leading-tight">Insight Hub</h1>
            <p className="text-xs text-muted-foreground font-medium">HCP CRM Platform</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-4 space-y-4">
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 mb-2 text-xs uppercase tracking-wider font-bold text-muted-foreground/70">Main Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  className={`
                    flex items-center gap-3 px-3 py-6 rounded-lg transition-all duration-200
                    ${pathname === item.href 
                      ? "bg-primary text-primary-foreground shadow-md hover:bg-primary/90" 
                      : "hover:bg-primary/10 hover:text-primary"}
                  `}
                >
                  <Link href={item.href}>
                    <item.icon className={`h-5 w-5 ${pathname === item.href ? "text-primary-foreground" : ""}`} />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border bg-sidebar-background/50">
        <div className="flex items-center gap-4 px-2 py-3 rounded-xl bg-card border border-border shadow-sm">
          <Avatar className="h-10 w-10 ring-2 ring-primary/20">
            <AvatarImage src="https://picsum.photos/seed/user/40/40" />
            <AvatarFallback className="bg-primary text-primary-foreground">JR</AvatarFallback>
          </Avatar>
          <div className="flex flex-col flex-1 overflow-hidden">
            <p className="text-sm font-semibold truncate text-foreground">John Representative</p>
            <p className="text-xs text-muted-foreground truncate">Field Specialist</p>
          </div>
          <button className="text-muted-foreground hover:text-destructive transition-colors p-1 rounded-md hover:bg-destructive/10">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}