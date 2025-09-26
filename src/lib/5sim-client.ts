// A simple TypeScript client for the 5sim.net API
// Based on reverse-engineering the unofficial Python client

const API_BASE_URL = "https://5sim.net/v1/user"

interface FiveSimOrder {
  id: number
  phone: string
  country: string
  operator: string
  product: string
  price: number
  status: string
  expires: string
  sms: FiveSimSms[] | null
}

interface FiveSimSms {
  id: number
  created_at: string
  received_at: string
  sender: string
  text: string
  activation_code: string | null
}

export class FiveSimClient {
  private apiKey: string

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error("5Sim API key is required.")
    }
    this.apiKey = apiKey
  }

  private async request<T>(endpoint: string): Promise<T> {
    const url = `${API_BASE_URL}/${endpoint}`
    const headers = {
      Authorization: `Bearer ${this.apiKey}`,
      Accept: "application/json",
    }

    try {
      const response = await fetch(url, { headers })
      if (!response.ok) {
        const errorBody = await response.text()
        throw new Error(
          `5Sim API request failed with status ${response.status}: ${errorBody}`
        )
      }
      return (await response.json()) as T
    } catch (error) {
      console.error("5Sim API request error:", error)
      throw error
    }
  }

  /**
   * Buys an activation number.
   * @param country - The country to buy the number from (e.g., 'usa')
   * @param product - The service to use the number for (e.g., 'telegram')
   * @param operator - The mobile operator (e.g., 'any')
   */
  async buyNumber(
    country: string,
    product: string,
    operator: string = "any"
  ): Promise<FiveSimOrder> {
    return this.request<FiveSimOrder>(`buy/activation/${country}/${operator}/${product}`)
  }

  /**
   * Checks an existing order for SMS messages.
   * @param orderId - The ID of the order to check.
   */
  async checkOrder(orderId: number): Promise<FiveSimOrder> {
    return this.request<FiveSimOrder>(`check/${orderId}`)
  }

  /**
   * Finishes an order.
   * @param orderId - The ID of the order to finish.
   */
  async finishOrder(orderId: number): Promise<FiveSimOrder> {
    return this.request<FiveSimOrder>(`finish/${orderId}`)
  }

  /**
   * Cancels an order.
   * @param orderId - The ID of the order to cancel.
   */
  async cancelOrder(orderId: number): Promise<FiveSimOrder> {
    return this.request<FiveSimOrder>(`cancel/${orderId}`)
  }
}

// Singleton instance of the client
let fiveSimClient: FiveSimClient | null = null

export function getFiveSimClient(): FiveSimClient {
  if (!fiveSimClient) {
    fiveSimClient = new FiveSimClient(process.env.FIVESIM_API_KEY!)
  }
  return fiveSimClient
}