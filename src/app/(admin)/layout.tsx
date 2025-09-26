import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
// I will create these admin-specific components in the next steps
// import { AdminSidebar } from '@/components/admin-sidebar'
// import { AdminHeader } from '@/components/admin-header'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/auth/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  // Protect the admin area
  if (profile?.role !== 'admin') {
    return redirect('/') // Redirect non-admins to the main dashboard
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      {/* <AdminSidebar /> */}
      <aside className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <h1 className="font-semibold">Admin Panel</h1>
          </div>
          {/* Admin nav links will go here */}
        </div>
      </aside>
      <div className="flex flex-col">
        {/* <AdminHeader /> */}
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
            <h2 className="w-full flex-1 font-semibold">Admin Dashboard</h2>
            {/* Admin user menu will go here */}
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}