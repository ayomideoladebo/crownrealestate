'use server'

import { createAdminClient } from "@/lib/supabase/admin"
import { revalidatePath } from "next/cache"

export async function seedDummySmmServices() {
  const supabase = createAdminClient()

  const dummyServices = [
    // Instagram
    { category: 'Instagram', service_name: 'Followers', price_per_1000: 1.50, min_quantity: 100, max_quantity: 10000, provider_service_id: '101' },
    { category: 'Instagram', service_name: 'Likes', price_per_1000: 0.50, min_quantity: 50, max_quantity: 5000, provider_service_id: '102' },
    { category: 'Instagram', service_name: 'Views', price_per_1000: 0.10, min_quantity: 100, max_quantity: 100000, provider_service_id: '103' },
    // TikTok
    { category: 'TikTok', service_name: 'Followers', price_per_1000: 2.00, min_quantity: 100, max_quantity: 5000, provider_service_id: '201' },
    { category: 'TikTok', service_name: 'Likes', price_per_1000: 0.80, min_quantity: 50, max_quantity: 10000, provider_service_id: '202' },
    { category: 'TikTok', service_name: 'Views', price_per_1000: 0.05, min_quantity: 100, max_quantity: 1000000, provider_service_id: '203' },
    // YouTube
    { category: 'YouTube', service_name: 'Views', price_per_1000: 2.50, min_quantity: 1000, max_quantity: 50000, provider_service_id: '301' },
    { category: 'YouTube', service_name: 'Likes', price_per_1000: 3.00, min_quantity: 100, max_quantity: 5000, provider_service_id: '302' },
    // Facebook
    { category: 'Facebook', service_name: 'Likes', price_per_1000: 1.20, min_quantity: 100, max_quantity: 5000, provider_service_id: '401' },
  ]

  // Clear existing services to avoid duplicates
  await supabase.from('smm_services').delete().gt('id', 0);

  const { data, error } = await supabase
    .from('smm_services')
    .insert(dummyServices)
    .select()

  if (error) {
    console.error('Error seeding SMM services:', error)
    return { error: 'Failed to seed SMM services.' }
  }

  console.log(`Seeded ${data.length} SMM services.`)
  revalidatePath('/smm') // Refresh the page to show the new services
  return { success: true }
}