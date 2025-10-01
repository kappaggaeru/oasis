"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Film, Facebook, Instagram, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Film className="h-5 w-5 text-primary" />
            Cinema Local
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-2 mt-8 flex-1">
          <Link
            href="/"
            className="text-lg font-medium transition-colors hover:text-primary hover:bg-accent rounded-md px-4 py-3"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/films"
            className="text-lg font-medium transition-colors hover:text-primary hover:bg-accent rounded-md px-4 py-3"
            onClick={() => setOpen(false)}
          >
            Now Showing
          </Link>

          <div className="flex items-center gap-2 px-4 py-3">
            <span className="text-sm font-medium">Theme</span>
            <ThemeToggle />
          </div>
        </nav>

        <div className="border-t pt-4 mt-auto">
          <p className="text-sm font-medium mb-3 px-4">Follow Us</p>
          <div className="flex gap-2 px-4">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
