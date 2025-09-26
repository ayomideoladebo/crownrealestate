import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { DollarSign } from "lucide-react"
import { createCheckoutSession } from "./actions"

function PaymentStatus({
  searchParams,
}: {
  searchParams: { session_id?: string }
}) {
  if (searchParams.session_id) {
    return (
      <div
        className="pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5">
        <div className="p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                   stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round"
                      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-3 w-0 flex-1 pt-0.5">
              <p className="text-sm font-medium text-gray-900">Payment successful!</p>
              <p className="mt-1 text-sm text-gray-500">
                Your wallet has been credited. It may take a few moments to reflect.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  return null
}


export default async function WalletPage({
  searchParams,
}: {
  searchParams: { session_id?: string }
}) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from("profiles")
    .select("wallet_balance")
    .eq("id", user?.id)
    .single()

  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Wallet</h1>
        <PaymentStatus searchParams={searchParams} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Current Balance</h3>
            <DollarSign className="h-6 w-6 text-muted-foreground" />
          </div>
          <div className="mt-4 text-4xl font-bold">
            ${profile?.wallet_balance?.toFixed(2) || "0.00"}
          </div>
          <p className="text-sm text-muted-foreground">
            Available to spend on any service.
          </p>
        </div>
        <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
          <h3 className="text-lg font-medium">Add Funds</h3>
          <form action={createCheckoutSession} className="mt-4 space-y-4">
            <div>
              <label htmlFor="amount" className="sr-only">
                Amount
              </label>
              <Input
                id="amount"
                name="amount"
                type="number"
                placeholder="Enter amount in USD"
                defaultValue="10"
                min="5"
                step="1"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Add Funds with Stripe
            </Button>
          </form>
        </div>
      </div>
      <div>
        <h2 className="text-2xl font-semibold">Transaction History</h2>
        <div className="mt-4 rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions?.length ? (
                transactions.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell>
                      {new Date(tx.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{tx.type}</Badge>
                    </TableCell>
                    <TableCell>{tx.description}</TableCell>
                    <TableCell
                      className={
                        tx.type === "top_up"
                          ? "text-green-500"
                          : "text-red-500"
                      }
                    >
                      {tx.type === "top_up" ? "+" : "-"}$
                      {Number(tx.amount).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          tx.status === "completed" ? "default" : "secondary"
                        }
                      >
                        {tx.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center">
                    No transactions yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}