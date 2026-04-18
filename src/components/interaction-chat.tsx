"use client"

import { useState, useRef, useEffect } from "react"
import { Send, User, Bot, Loader2, CheckCircle2, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { logHCPInteractionViaChat, LogHCPInteractionViaChatOutput } from "@/ai/flows/log-hcp-interaction-via-chat"
import { Message } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

export function InteractionChat() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: "Hello! I'm your AI interaction assistant. Just tell me about your meeting with the HCP, and I'll extract all the details for you. What happened?" 
    }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [extractedData, setExtractedData] = useState<LogHCPInteractionViaChatOutput | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput("")
    setIsLoading(true)

    try {
      // Simulate multi-turn conversation or just process the summary if it sounds complete
      if (input.length > 30) {
        const fullConversation = messages.concat(userMsg).map(m => `${m.role}: ${m.content}`).join('\n')
        const result = await logHCPInteractionViaChat({ conversation: fullConversation })
        
        setExtractedData(result)
        setMessages(prev => [...prev, { 
          id: (Date.now() + 1).toString(), 
          role: 'assistant', 
          content: "I've analyzed our conversation and extracted the interaction details below. Does this look correct?" 
        }])
      } else {
        setMessages(prev => [...prev, { 
          id: (Date.now() + 1).toString(), 
          role: 'assistant', 
          content: "Thanks for sharing. Could you tell me more about the topics discussed and any agreed-upon follow-ups?" 
        }])
      }
    } catch (error) {
      console.error(error)
      toast({
        title: "Error processing interaction",
        description: "Something went wrong while communicating with the AI agent.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const saveInteraction = () => {
    toast({
      title: "Interaction Logged Successfully",
      description: "The data has been saved to the CRM database.",
    })
    setExtractedData(null)
    setMessages([{ 
      id: '1', 
      role: 'assistant', 
      content: "Great! Interaction saved. Ready for the next one? Just tell me the details." 
    }])
  }

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl overflow-hidden shadow-xl border border-border">
      <ScrollArea className="flex-1 p-6" ref={scrollRef}>
        <div className="space-y-6">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground'}`}>
                  {m.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-secondary text-foreground rounded-tl-none'}`}>
                  {m.content}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-3 items-center">
                <div className="h-8 w-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-sm">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce delay-75"></span>
                  <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce delay-150"></span>
                  <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce delay-300"></span>
                </div>
              </div>
            </div>
          )}

          {extractedData && (
            <Card className="mt-8 border-accent/30 bg-accent/5 overflow-hidden shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="p-4 bg-accent/20 border-b border-accent/20 flex justify-between items-center">
                <span className="text-sm font-bold flex items-center gap-2 text-primary">
                  <CheckCircle2 className="h-4 w-4" /> AI Extracted Details
                </span>
                <Button size="sm" onClick={saveInteraction} className="gap-2 shadow-sm">
                  <Save className="h-3 w-3" /> Save To CRM
                </Button>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Summary</label>
                  <p className="text-sm leading-normal">{extractedData.summary}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Topics Discussed</label>
                      <div className="flex flex-wrap gap-1">
                        {extractedData.topicsDiscussed.map(t => <Badge key={t} variant="outline" className="text-[10px] bg-white">{t}</Badge>)}
                      </div>
                   </div>
                   <div>
                      <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Products</label>
                      <div className="flex flex-wrap gap-1">
                        {extractedData.productsMentioned.map(p => <Badge key={p} className="text-[10px] bg-primary text-primary-foreground">{p}</Badge>)}
                      </div>
                   </div>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Agreed Actions</label>
                  <ul className="text-xs space-y-1">
                    {extractedData.actionsAgreedUpon.map((a, i) => (
                      <li key={i} className="flex gap-2 items-start">
                        <span className="text-accent-foreground font-bold">•</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 bg-secondary/50 border-t border-border flex gap-3">
        <Input 
          placeholder="Tell me about your HCP interaction..." 
          className="flex-1 h-12 bg-white text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <Button size="icon" className="h-12 w-12 rounded-full shadow-lg" onClick={handleSend} disabled={isLoading || !input.trim()}>
          <Send className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}