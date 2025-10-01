"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { purchasePhoneNumber } from "./actions"
import { type Database } from "@/types/supabase"
import { useState } from "react"

type PhoneNumber = Database["public"]["Tables"]["phone_numbers"]["Row"]

interface PurchaseDialogProps {
  number: PhoneNumber
}

export function PurchaseDialog({ number }: PurchaseDialogProps) {
  const [isPending, setIsPending] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsPending(true)
    try {
      await purchasePhoneNumber(number.id)
    } catch (error) {
      // In a real app, we'd show a toast notification here
      console.error("Purchase failed:", error)
      setIsPending(false)
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">Purchase Number</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm Purchase</DialogTitle>
          <DialogDescription>
            Are you sure you want to purchase this number? This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <p className="font-mono text-lg">{number.phone_number}</p>
          <p>
            <strong>Price:</strong> ${Number(number.price).toFixed(2)}
          </p>
          <p className="text-sm text-muted-foreground">
            This amount will be deducted from your wallet balance.
          </p>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={isPending}>
              Cancel
            </Button>
          </DialogClose>
          <form onSubmit={handleSubmit} className="w-full sm:w-auto">
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? "Processing..." : "Confirm Purchase"}
            </Button>
          </form>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}