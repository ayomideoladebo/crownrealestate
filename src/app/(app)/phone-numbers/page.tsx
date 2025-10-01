import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Phone } from "lucide-react"
import { seedDummyPhoneNumbers } from "./actions"
import { PurchaseDialog } from "./purchase-dialog"
import { type Database } from "@/types/supabase"

type PhoneNumber = Database["public"]["Tables"]["phone_numbers"]["Row"]

export default async function PhoneNumbersPage() {
  const supabase = createClient()
  const { data: numbers } = await supabase
    .from("phone_numbers")
    .select("*")
    .eq("status", "available")
    .limit(20)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Temporary Phone Numbers</h1>
        {process.env.NODE_ENV === "development" && (
          <form action={seedDummyPhoneNumbers}>
            <Button variant="outline">Seed Data</Button>
          </form>
        )}
      </div>
      <p className="text-muted-foreground">
        Select a number to receive SMS verifications for your favorite services.
      </p>
      {numbers && numbers.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {numbers.map((number) => (
            <Card key={number.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  <span>{number.phone_number}</span>
                </CardTitle>
                <CardDescription>
                  {number.country} - {number.provider}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">
                  ${Number(number.price).toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground">per 20 minutes</p>
              </CardContent>
              <CardFooter>
                <PurchaseDialog number={number as PhoneNumber} />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground p-12 text-center">
          <h3 className="text-xl font-semibold">
            No numbers available right now
          </h3>
          <p className="mt-2 text-muted-foreground">
            Please check back later or seed new data in development.
          </p>
        </div>
      )}
    </div>
  )
}