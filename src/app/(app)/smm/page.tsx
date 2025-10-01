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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Users, ThumbsUp, Eye, MessageCircle } from "lucide-react"
import { seedDummySmmServices } from "./actions"

const serviceIcons = {
  Followers: <Users className="h-4 w-4 text-muted-foreground" />,
  Likes: <ThumbsUp className="h-4 w-4 text-muted-foreground" />,
  Views: <Eye className="h-4 w-4 text-muted-foreground" />,
  Comments: <MessageCircle className="h-4 w-4 text-muted-foreground" />,
}

export default async function SmmPage() {
  const supabase = createClient()
  const { data: services } = await supabase
    .from("smm_services")
    .select("*")
    .eq("is_active", true)

  const servicesByCategory =
    services?.reduce((acc, service) => {
      const { category } = service
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(service)
      return acc
    }, {} as Record<string, typeof services>) || {}

  const categories = Object.keys(servicesByCategory)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Social Media Marketing Services</h1>
        {process.env.NODE_ENV === "development" && (
          <form action={seedDummySmmServices}>
            <Button variant="outline">Seed Data</Button>
          </form>
        )}
      </div>
      <p className="text-muted-foreground">
        Boost your social media presence with our high-quality services.
      </p>

      {categories.length > 0 ? (
        <Tabs defaultValue={categories[0]} className="w-full">
          <TabsList>
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {servicesByCategory[category].map((service) => (
                  <Card key={service.id}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>{service.service_name}</span>
                        {serviceIcons[service.service_name as keyof typeof serviceIcons] || <Users className="h-4 w-4 text-muted-foreground" />}
                      </CardTitle>
                      <CardDescription>
                        Price per 1000: ${Number(service.price_per_1000).toFixed(2)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form className="space-y-4">
                        <div>
                          <label htmlFor="link" className="text-sm font-medium">Link</label>
                          <Input id="link" name="link" placeholder="https://..." required />
                        </div>
                        <div>
                          <label htmlFor="quantity" className="text-sm font-medium">Quantity</label>
                          <Input id="quantity" name="quantity" type="number" placeholder={`Min: ${service.min_quantity}, Max: ${service.max_quantity}`} min={service.min_quantity} max={service.max_quantity} required />
                        </div>
                      </form>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full">Place Order</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground p-12 text-center">
          <h3 className="text-xl font-semibold">No SMM services available</h3>
          <p className="mt-2 text-muted-foreground">
            Please check back later. Our services are updated regularly.
          </p>
        </div>
      )}
    </div>
  )
}