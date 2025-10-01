import { createAdminClient } from "@/lib/supabase/admin"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default async function AdminUsersPage() {
  const supabase = createAdminClient()

  const { data: { users }, error: usersError } = await supabase.auth.admin.listUsers()
  const { data: profiles, error: profilesError } = await supabase.from('profiles').select('*')

  if (usersError || profilesError) {
    return <p>Error loading users: {usersError?.message || profilesError?.message}</p>
  }

  const combinedUsers = users.map(user => {
    const profile = profiles.find(p => p.id === user.id)
    return {
      ...user,
      ...profile,
    }
  })

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Manage Users</h1>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Full Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Wallet Balance</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {combinedUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.full_name || 'N/A'}</TableCell>
                <TableCell>
                  <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>${Number(user.wallet_balance).toFixed(2)}</TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    Manage
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}