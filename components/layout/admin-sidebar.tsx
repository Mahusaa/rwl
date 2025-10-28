"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package,
  Calendar,
  Settings,
  ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const menuItems = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Products",
    href: "/admin/products",
    icon: Package,
  },
  {
    name: "Availability",
    href: "/admin/availability",
    icon: Calendar,
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-neutral-50">
      {/* Logo/Brand */}
      <div className="border-b p-6">
        <Link href="/admin" className="text-xl font-bold" style={{ color: 'var(--brand-peachy)' }}>
          RWL
        </Link>
        <p className="mt-1 text-xs text-neutral-600">Admin Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-white"
                    : "text-neutral-700 hover:bg-neutral-200"
                )}
                style={isActive ? { backgroundColor: 'var(--brand-peachy)' } : {}}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t p-4">
        <Link href="/">
          <Button variant="outline" className="w-full justify-start" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Website
          </Button>
        </Link>
      </div>
    </aside>
  )
}
