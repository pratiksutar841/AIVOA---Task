"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InteractionForm } from "@/components/interaction-form"
import { InteractionChat } from "@/components/interaction-chat"
import { MessageSquare, ClipboardList, Info, Sparkles } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function LogInteractionPage() {
  const [activeTab, setActiveTab] = useState("chat")

  return (
    <div className="p-8 max-w-5xl mx-auto w-full space-y-8 animate-in fade-in duration-700">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold tracking-tight">Log Interaction</h1>
        <p className="text-muted-foreground">Capture details of your recent engagement with an HCP.</p>
      </div>

      <Alert className="bg-primary/5 border-primary/20">
        <Sparkles className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary font-bold">AI Assistant Available</AlertTitle>
        <AlertDescription className="text-foreground/80">
          Try the conversational interface to quickly log interactions using natural language. The AI agent will automatically extract topics and follow-ups.
        </AlertDescription>
      </Alert>

      <Tabs defaultValue="chat" className="w-full" onValueChange={setActiveTab}>
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-md grid-cols-2 h-14 p-1.5 rounded-2xl bg-secondary shadow-inner">
            <TabsTrigger 
              value="chat" 
              className="rounded-xl flex items-center gap-2 text-sm font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md transition-all"
            >
              <MessageSquare className="h-4 w-4" /> AI Chat Log
            </TabsTrigger>
            <TabsTrigger 
              value="form" 
              className="rounded-xl flex items-center gap-2 text-sm font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md transition-all"
            >
              <ClipboardList className="h-4 w-4" /> Structured Form
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="chat" className="mt-0 focus-visible:outline-none">
          <div className="animate-in fade-in slide-in-from-left-4 duration-500">
             <InteractionChat />
          </div>
        </TabsContent>

        <TabsContent value="form" className="mt-0 focus-visible:outline-none">
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <InteractionForm />
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex items-start gap-3 p-4 bg-muted/30 rounded-xl border border-dashed text-xs text-muted-foreground">
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
        <p>
          Data logged through either method is securely stored in the centralized HCP CRM database. 
          Use the History tab to review or AI-edit previously logged interactions.
        </p>
      </div>
    </div>
  )
}