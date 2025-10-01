export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      esims: {
        Row: {
          activation_details: Json | null
          country: string
          created_at: string
          data_allowance_gb: number
          id: number
          price: number
          provider: string
          status: Database["public"]["Enums"]["esim_status"]
          validity_days: number
        }
        Insert: {
          activation_details?: Json | null
          country: string
          created_at?: string
          data_allowance_gb: number
          id?: number
          price: number
          provider: string
          status?: Database["public"]["Enums"]["esim_status"]
          validity_days: number
        }
        Update: {
          activation_details?: Json | null
          country?: string
          created_at?: string
          data_allowance_gb?: number
          id?: number
          price?: number
          provider?: string
          status?: Database["public"]["Enums"]["esim_status"]
          validity_days?: number
        }
        Relationships: []
      }
      gift_cards: {
        Row: {
          buyer_id: string | null
          card_details_encrypted: string
          card_type: string
          card_value: number
          created_at: string
          currency: string
          id: number
          seller_id: string
          selling_price: number
          status: Database["public"]["Enums"]["gift_card_status"]
        }
        Insert: {
          buyer_id?: string | null
          card_details_encrypted: string
          card_type: string
          card_value: number
          created_at?: string
          currency?: string
          id?: number
          seller_id: string
          selling_price: number
          status?: Database["public"]["Enums"]["gift_card_status"]
        }
        Update: {
          buyer_id?: string | null
          card_details_encrypted?: string
          card_type?: string
          card_value?: number
          created_at?: string
          currency?: string
          id?: number
          seller_id?: string
          selling_price?: number
          status?: Database["public"]["Enums"]["gift_card_status"]
        }
        Relationships: [
          {
            foreignKeyName: "gift_cards_buyer_id_fkey"
            columns: ["buyer_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_cards_seller_id_fkey"
            columns: ["seller_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      phone_numbers: {
        Row: {
          country: string
          created_at: string
          expires_at: string | null
          id: number
          phone_number: string
          price: number
          provider: string
          provider_order_id: number | null
          status: Database["public"]["Enums"]["number_status"]
          user_id: string | null
        }
        Insert: {
          country: string
          created_at?: string
          expires_at?: string | null
          id?: number
          phone_number: string
          price: number
          provider: string
          provider_order_id?: number | null
          status?: Database["public"]["Enums"]["number_status"]
          user_id?: string | null
        }
        Update: {
          country?: string
          created_at?: string
          expires_at?: string | null
          id?: number
          phone_number?: string
          price?: number
          provider?: string
          provider_order_id?: number | null
          status?: Database["public"]["Enums"]["number_status"]
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "phone_numbers_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          full_name: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string | null
          username: string | null
          wallet_balance: number
        }
        Insert: {
          avatar_url?: string | null
          full_name?: string | null
          id: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
          username?: string | null
          wallet_balance?: number
        }
        Update: {
          avatar_url?: string | null
          full_name?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
          username?: string | null
          wallet_balance?: number
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: Json | null
        }
        Insert: {
          key: string
          updated_at?: string
          value?: Json | null
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json | null
        }
        Relationships: []
      }
      sms_messages: {
        Row: {
          content: string
          created_at: string
          id: number
          phone_number_id: number
          provider_sms_id: number | null
          sender: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: number
          phone_number_id: number
          provider_sms_id?: number | null
          sender: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: number
          phone_number_id?: number
          provider_sms_id?: number | null
          sender?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sms_messages_phone_number_id_fkey"
            columns: ["phone_number_id"]
            referencedRelation: "phone_numbers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sms_messages_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      smm_orders: {
        Row: {
          charge: number
          created_at: string
          id: number
          link: string
          provider_order_id: string | null
          quantity: number
          service_id: number
          status: Database["public"]["Enums"]["smm_order_status"]
          user_id: string
        }
        Insert: {
          charge: number
          created_at?: string
          id?: number
          link: string
          provider_order_id?: string | null
          quantity: number
          service_id: number
          status?: Database["public"]["Enums"]["smm_order_status"]
          user_id: string
        }
        Update: {
          charge?: number
          created_at?: string
          id?: number
          link?: string
          provider_order_id?: string | null
          quantity?: number
          service_id?: number
          status?: Database["public"]["Enums"]["smm_order_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "smm_orders_service_id_fkey"
            columns: ["service_id"]
            referencedRelation: "smm_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smm_orders_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      smm_services: {
        Row: {
          category: string
          created_at: string
          id: number
          is_active: boolean
          max_quantity: number
          min_quantity: number
          price_per_1000: number
          provider_service_id: string | null
          service_name: string
        }
        Insert: {
          category: string
          created_at?: string
          id?: number
          is_active?: boolean
          max_quantity: number
          min_quantity: number
          price_per_1000: number
          provider_service_id?: string | null
          service_name: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: number
          is_active?: boolean
          max_quantity?: number
          min_quantity?: number
          price_per_1000?: number
          provider_service_id?: string | null
          service_name?: string
        }
        Relationships: []
      }
      support_tickets: {
        Row: {
          created_at: string
          id: number
          status: Database["public"]["Enums"]["ticket_status"]
          subject: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: number
          status?: Database["public"]["Enums"]["ticket_status"]
          subject: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: number
          status?: Database["public"]["Enums"]["ticket_status"]
          subject?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      ticket_messages: {
        Row: {
          created_at: string
          id: number
          message: string
          ticket_id: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: number
          message: string
          ticket_id: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: number
          message?: string
          ticket_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_messages_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      transactions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: number
          metadata: Json | null
          status: Database["public"]["Enums"]["transaction_status"]
          type: Database["public"]["Enums"]["transaction_type"]
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          id?: number
          metadata?: Json | null
          status?: Database["public"]["Enums"]["transaction_status"]
          type: Database["public"]["Enums"]["transaction_type"]
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: number
          metadata?: Json | null
          status?: Database["public"]["Enums"]["transaction_status"]
          type?: Database["public"]["Enums"]["transaction_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      increment_wallet: {
        Args: {
          user_id_input: string
          amount_input: number
        }
        Returns: undefined
      }
    }
    Enums: {
      esim_status: "available" | "sold" | "inactive"
      gift_card_status:
        | "listed"
        | "in_escrow"
        | "sold"
        | "disputed"
        | "cancelled"
      number_status: "available" | "in_use" | "expired"
      smm_order_status:
        | "pending"
        | "in_progress"
        | "completed"
        | "cancelled"
        | "failed"
      ticket_status: "open" | "in_progress" | "closed"
      transaction_status: "pending" | "completed" | "failed"
      transaction_type: "top_up" | "purchase" | "refund" | "correction"
      user_role: "user" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}