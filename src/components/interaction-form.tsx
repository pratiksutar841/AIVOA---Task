"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CalendarIcon, Save, ClipboardList } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { mockHCPs } from "@/lib/mock-data"

const formSchema = z.object({
  hcpId: z.string().min(1, "Please select an HCP"),
  date: z.string().min(1, "Please select a date"),
  type: z.string().min(1, "Please select an interaction type"),
  summary: z.string().min(10, "Summary must be at least 10 characters"),
  products: z.string().optional(),
})

export function InteractionForm() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hcpId: "",
      date: new Date().toISOString().split('T')[0],
      type: "In-person",
      summary: "",
      products: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      console.log(values)
      toast({
        title: "Interaction Saved",
        description: "Your structured log has been successfully recorded.",
      })
      form.reset()
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <Card className="p-8 border-none shadow-xl bg-white rounded-2xl">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          <ClipboardList className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-headline font-bold">Manual Log Form</h2>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="hcpId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Healthcare Professional</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-11 bg-secondary/30">
                        <SelectValue placeholder="Select an HCP" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {mockHCPs.map((hcp) => (
                        <SelectItem key={hcp.id} value={hcp.id}>{hcp.name} - {hcp.specialty}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interaction Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} className="h-11 bg-secondary/30" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interaction Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-11 bg-secondary/30">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="In-person">In-person Meeting</SelectItem>
                      <SelectItem value="Virtual">Virtual Conference</SelectItem>
                      <SelectItem value="Email">Email Communication</SelectItem>
                      <SelectItem value="Phone">Phone Call</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="products"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Products Discussed</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Oncolux-4, CardiaGuard" {...field} className="h-11 bg-secondary/30" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="summary"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Interaction Summary</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Provide a detailed summary of the conversation and key outcomes..." 
                    className="min-h-[150px] bg-secondary/30 resize-none p-4"
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full h-12 text-md shadow-lg" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : <span className="flex items-center gap-2"><Save className="h-5 w-5" /> Save Interaction</span>}
          </Button>
        </form>
      </Form>
    </Card>
  )
}

import { Card } from "@/components/ui/card"
