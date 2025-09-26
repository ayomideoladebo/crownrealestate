import { createClient } from "@/lib/supabase/server"
import { notFound, redirect } from "next/navigation"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone } from "lucide-react"
import { SmsDisplay } from "./sms-display"

export default async function ViewSmsPage({
  params,
}: {
  params: { id: string }
}) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect("/auth/login")
  }

  const { data: number } = await supabase
    .from("phone_numbers")
    .select("*")
    .eq("id", params.id)
    .single()

  if (!number) {
    return notFound()
  }

  // Security check: ensure the logged-in user owns this number
  if (number.user_id !== user.id) {
    return redirect("/phone-numbers")
  }

  // Fetch initial messages
  const { data: initialMessages } = await supabase
    .from("sms_messages")
    .select("*")
    .eq("phone_number_id", number.id)
    .order("created_at", { ascending: true })

  const expirationTime = new Date(number.expires_at).getTime()
  const isExpired = expirationTime < Date.now()

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">View SMS</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Phone className="h-8 w-8" />
              <span className="text-4xl font-mono tracking-wider">
                {number.phone_number}
              </span>
            </div>
            <Badge variant={isExpired ? "destructive" : "default"}>
              {isExpired ? "Expired" : "Active"}
            </Badge>
          </CardTitle>
          <CardDescription>
            {number.country} - {number.provider}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SmsDisplay
            initialMessages={initialMessages || []}
            phoneNumberId={number.id}
            providerOrderId={number.provider_order_id!}
            userId={user.id}
            expiresAt={number.expires_at}
          />
        </CardContent>
      </Card>
    </div>
  )
}