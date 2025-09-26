"use client"

"use client"

import { useEffect, useState, useTransition } from "react"
import { createClient } from "@/lib/supabase/client"
import { type Database } from "@/types/supabase"
import { checkForSms } from "../actions"

type SmsMessage = Database["public"]["Tables"]["sms_messages"]["Row"]

interface SmsDisplayProps {
  initialMessages: SmsMessage[]
  phoneNumberId: number
  providerOrderId: number
  userId: string
  expiresAt: string
}

function calculateTimeLeft(expiresAt: string) {
  const difference = +new Date(expiresAt) - +new Date()
  let timeLeft = { minutes: 0, seconds: 0 }

  if (difference > 0) {
    timeLeft = {
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    }
  }
  return timeLeft
}

export function SmsDisplay({
  initialMessages,
  phoneNumberId,
  providerOrderId,
  userId,
  expiresAt,
}: SmsDisplayProps) {
  const [messages, setMessages] = useState<SmsMessage[]>(initialMessages)
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(expiresAt))
  const [isPending, startTransition] = useTransition()
  const supabase = createClient()

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft(expiresAt))
    }, 1000)
    return () => clearTimeout(timer)
  })

  const isExpired = timeLeft.minutes <= 0 && timeLeft.seconds <= 0

  useEffect(() => {
    const handlePolling = () => {
      startTransition(() => {
        // This server action is now called within a transition,
        // preventing it from blocking the UI.
        checkForSms(providerOrderId, phoneNumberId, userId)
      })
    }

    if (!isExpired) {
      const pollInterval = setInterval(handlePolling, 10000) // 10 seconds
      return () => clearInterval(pollInterval)
    }
  }, [providerOrderId, phoneNumberId, userId, isExpired])

  useEffect(() => {
    // Listen for new messages in real-time
    const channel = supabase
      .channel(`sms-for-${phoneNumberId}`)
      .on<SmsMessage>(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "sms_messages",
          filter: `phone_number_id=eq.${phoneNumberId}`,
        },
        (payload) => {
          setMessages((prevMessages) => [...prevMessages, payload.new])
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, phoneNumberId])

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Incoming Messages</h3>
        {!isExpired && (
            <div className="font-mono text-lg">
                Time left: {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </div>
        )}
      </div>
      <div className="space-y-4 rounded-lg border bg-muted p-6 min-h-[200px]">
        {messages.length > 0 ? (
          messages.map((msg) => (
            <div key={msg.id} className="rounded-md border bg-card p-4 shadow-sm">
              <div className="mb-2 flex justify-between text-sm text-muted-foreground">
                <strong>From: {msg.sender}</strong>
                <span>{new Date(msg.created_at).toLocaleTimeString()}</span>
              </div>
              <p className="text-md">{msg.content}</p>
            </div>
          ))
        ) : (
          <p className="pt-8 text-center text-muted-foreground">
            Waiting for new messages...
          </p>
        )}
      </div>
    </div>
  )
}