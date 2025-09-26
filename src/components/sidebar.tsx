"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  Phone,
  RadioTower,
  Gift,
  Users,
  Wallet,
  Settings,
  CircleHelp,
  ShieldCheck,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/phone-numbers", label: "Phone Numbers", icon: Phone },
  { href: "/esim", label: "eSIM Market", icon: RadioTower },
  { href: "/gift-cards", label: "Gift Card Zone", icon: Gift },
  { href: "/smm", label: "SMM Services", icon: Users },
  { href: "/wallet", label: "Wallet", icon: Wallet },
]

const secondaryNavItems = [
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/support", label: "Support", icon: CircleHelp },
]

export function Sidebar() {
  const pathname = usePathname()

  const renderNavLinks = (items: typeof navItems) => {
    return items.map((item) => (
      <Link
        key={item.label}
        href={item.href}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
          { "bg-muted text-primary": pathname === item.href }
        )}
      >
        <item.icon className="h-4 w-4" />
        {item.label}
      </Link>
    ))
  }

  return (
    <aside className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="">SocialBlast</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {renderNavLinks(navItems)}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {renderNavLinks(secondaryNavItems)}
          </nav>
        </div>
      </div>
    </aside>
  )
}