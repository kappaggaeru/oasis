import Link from "next/link"
import { Film } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <MobileNav />

        <Link href="/" className="flex items-center gap-2 font-semibold text-xl">
          <Film className="h-6 w-6 text-primary" />
          <span>Cinema Local</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium transition-colors hover:text-primary">
            Home
          </Link>
          <Link href="/films" className="text-sm font-medium transition-colors hover:text-primary">
            Now Showing
          </Link>
        </nav>
      </div>
    </header>
  )
}
