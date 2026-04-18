"use client"

import { useState } from "react"
import { mockInteractions, mockHCPs } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, FileText, ChevronRight, Edit3, Mail, CheckCircle, Wand2, Lightbulb } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { editHCPInteractionWithAI } from "@/ai/flows/edit-hcp-interaction-with-ai"
import { suggestFollowUpActions } from "@/ai/flows/suggest-follow-up-actions"
import { draftHcpFollowUpEmail } from "@/ai/flows/draft-hcp-follow-up-email"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

export default function HistoryPage() {
  const { toast } = useToast()
  const [selectedInteraction, setSelectedInteraction] = useState<typeof mockInteractions[0] | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editInstruction, setEditInstruction] = useState("")
  const [isAiProcessing, setIsAiProcessing] = useState(false)
  const [suggestedActions, setSuggestedActions] = useState<string[]>([])
  const [draftEmail, setDraftEmail] = useState<{ subject: string; body: string } | null>(null)

  const getHCPName = (id: string) => mockHCPs.find(h => h.id === id)?.name || "Unknown HCP"

  const handleAiEdit = async () => {
    if (!selectedInteraction || !editInstruction.trim()) return
    setIsAiProcessing(true)
    try {
      const result = await editHCPInteractionWithAI({
        interactionId: selectedInteraction.id,
        currentInteractionDetails: selectedInteraction.summary,
        editInstruction: editInstruction
      })
      if (result.successful) {
        toast({
          title: "AI Edit Applied",
          description: result.summaryOfChanges,
        })
        setSelectedInteraction({ ...selectedInteraction, summary: result.updatedInteractionDetails })
        setIsEditDialogOpen(false)
        setEditInstruction("")
      }
    } catch (e) {
      toast({ title: "Edit failed", variant: "destructive" })
    } finally {
      setIsAiProcessing(false)
    }
  }

  const handleSuggestActions = async (content: string) => {
    setIsAiProcessing(true)
    try {
      const res = await suggestFollowUpActions({ interactionContent: content })
      setSuggestedActions(res.followUpActions)
      toast({ title: "Insights Generated", description: "AI has analyzed the interaction for follow-up actions." })
    } catch (e) {
      toast({ title: "Analysis failed", variant: "destructive" })
    } finally {
      setIsAiProcessing(false)
    }
  }

  const handleDraftEmail = async (interaction: typeof mockInteractions[0]) => {
    setIsAiProcessing(true)
    try {
      const hcp = mockHCPs.find(h => h.id === interaction.hcpId)
      const res = await draftHcpFollowUpEmail({
        hcpName: hcp?.name || "Doctor",
        interactionSummary: interaction.summary,
        representativeName: "John Representative"
      })
      setDraftEmail(res)
    } catch (e) {
      toast({ title: "Drafting failed", variant: "destructive" })
    } finally {
      setIsAiProcessing(false)
    }
  }

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">Interaction History</h1>
          <p className="text-muted-foreground">Review and manage your past engagements.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          {mockInteractions.map((int) => (
            <Card 
              key={int.id} 
              className={`cursor-pointer transition-all duration-300 border shadow-sm hover:shadow-md ${selectedInteraction?.id === int.id ? 'ring-2 ring-primary border-primary bg-primary/5' : 'hover:border-primary/50'}`}
              onClick={() => {
                setSelectedInteraction(int)
                setSuggestedActions([])
                setDraftEmail(null)
              }}
            >
              <CardContent className="p-5 flex items-start gap-4">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${selectedInteraction?.id === int.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-primary'}`}>
                  <User className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold truncate text-foreground">{getHCPName(int.hcpId)}</h3>
                    <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-tight">{int.type}</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <Calendar className="h-3 w-3" />
                    {int.date}
                  </div>
                  <p className="text-sm mt-3 line-clamp-2 text-muted-foreground leading-relaxed">{int.summary}</p>
                </div>
                <ChevronRight className={`h-5 w-5 self-center text-muted-foreground transition-transform ${selectedInteraction?.id === int.id ? 'translate-x-1' : ''}`} />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-7">
          {selectedInteraction ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <Card className="border-none shadow-xl bg-white overflow-hidden rounded-2xl">
                <CardHeader className="bg-primary/5 border-b flex flex-row justify-between items-center py-6 px-8">
                  <div>
                    <CardTitle className="text-2xl font-bold text-primary">{getHCPName(selectedInteraction.hcpId)}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                      <Calendar className="h-4 w-4" /> {selectedInteraction.date} • {selectedInteraction.type}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setIsEditDialogOpen(true)} className="gap-2 bg-white shadow-sm border-primary/20 hover:bg-primary/5">
                    <Wand2 className="h-4 w-4" /> AI Edit
                  </Button>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <section>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
                      <FileText className="h-4 w-4" /> Interaction Summary
                    </h4>
                    <p className="text-lg leading-relaxed text-foreground/90 font-medium">{selectedInteraction.summary}</p>
                  </section>

                  <div className="grid md:grid-cols-2 gap-8">
                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Topics Discussed</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedInteraction.topicsDiscussed.map(t => <Badge key={t} variant="secondary" className="px-3 py-1 bg-secondary text-primary font-medium">{t}</Badge>)}
                      </div>
                    </section>
                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Products Mentioned</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedInteraction.productsMentioned.map(p => <Badge key={p} className="px-3 py-1 bg-accent text-accent-foreground font-bold shadow-sm">{p}</Badge>)}
                      </div>
                    </section>
                  </div>

                  <div className="pt-6 border-t flex flex-wrap gap-4">
                    <Button 
                      className="gap-2 shadow-lg" 
                      onClick={() => handleSuggestActions(selectedInteraction.summary)}
                      disabled={isAiProcessing}
                    >
                      {isAiProcessing ? "Analyzing..." : <><Lightbulb className="h-4 w-4" /> Suggest Actions</>}
                    </Button>
                    <Button 
                      variant="outline" 
                      className="gap-2 border-primary/20 hover:bg-primary/5" 
                      onClick={() => handleDraftEmail(selectedInteraction)}
                      disabled={isAiProcessing}
                    >
                      <Mail className="h-4 w-4" /> Draft Follow-up
                    </Button>
                  </div>

                  {suggestedActions.length > 0 && (
                    <div className="p-6 rounded-2xl bg-accent/5 border border-accent/20 animate-in zoom-in-95 duration-300">
                      <h4 className="text-sm font-bold text-primary mb-4 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" /> Suggested Next Steps
                      </h4>
                      <ul className="space-y-3">
                        {suggestedActions.map((action, i) => (
                          <li key={i} className="flex gap-3 text-sm items-start bg-white p-3 rounded-xl border border-border shadow-sm">
                            <span className="h-5 w-5 rounded-full bg-accent/20 text-accent-foreground flex items-center justify-center shrink-0 font-bold text-xs">{i+1}</span>
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {draftEmail && (
                    <div className="p-6 rounded-2xl bg-secondary/30 border border-border animate-in slide-in-from-top-4 duration-300">
                      <h4 className="text-sm font-bold text-primary mb-4 flex items-center gap-2">
                        <Mail className="h-4 w-4" /> Follow-up Draft
                      </h4>
                      <div className="space-y-4 bg-white p-6 rounded-xl border shadow-inner">
                        <div>
                          <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Subject</p>
                          <p className="text-sm font-semibold">{draftEmail.subject}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Body</p>
                          <p className="text-sm whitespace-pre-wrap leading-relaxed">{draftEmail.body}</p>
                        </div>
                        <Button className="w-full h-11 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all">Copy to Clipboard</Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center p-12 text-center bg-secondary/20 border-2 border-dashed border-border rounded-3xl">
              <div className="space-y-3">
                <div className="h-16 w-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto text-primary/40">
                  <FileText className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-muted-foreground">Select an interaction</h3>
                <p className="text-sm text-muted-foreground/70 max-w-xs">Pick an interaction from the list to view detailed logs and AI insights.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px] p-8 rounded-3xl">
          <DialogHeader className="space-y-3">
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <Wand2 className="h-6 w-6 text-primary" /> AI-Powered Edit
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed">
              Describe the changes you want to make to the interaction log. Our AI agent will refine the summary for you.
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 space-y-4">
            <div className="p-4 bg-muted/30 rounded-2xl border border-dashed">
              <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Original Summary</p>
              <p className="text-xs italic text-muted-foreground leading-normal line-clamp-3">{selectedInteraction?.summary}</p>
            </div>
            <Textarea 
              placeholder="e.g. 'Add that Dr. Smith was specifically asking about dosage for elderly patients' or 'Change the tone to be more clinical'" 
              className="min-h-[120px] bg-secondary/30 rounded-2xl border-none focus-visible:ring-primary/20 p-4"
              value={editInstruction}
              onChange={(e) => setEditInstruction(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="ghost" className="rounded-xl" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button 
              className="rounded-xl px-8 shadow-lg gap-2" 
              onClick={handleAiEdit} 
              disabled={isAiProcessing || !editInstruction.trim()}
            >
              {isAiProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Apply AI Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

import { Loader2, Sparkles } from "lucide-react"
import { Activity } from "lucide-react"
