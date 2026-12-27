"use client"

import * as React from "react"
import { Check, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const PALETTES = [
  {
    value: "neon-rose",
    label: "Neon Rose",
    swatches: ["#0A0A0A", "#007BA7", "#FF2052"],
  },
  {
    value: "aubergine",
    label: "Aubergine Marigold",
    swatches: ["#3A0F24", "#DDE2E8", "#EAA600"],
  },
  {
    value: "glass",
    label: "Glass",
    swatches: ["#DCE9F7", "#FFFFFF", "#FF2052"],
  },
  {
    value: "mocha",
    label: "Mocha Lavender",
    swatches: ["#6F4E37", "#E5E4E2", "#E6E0F0"],
  },
]

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
          {theme === "light" && <Check className="ml-auto h-4 w-4" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
          {theme === "dark" && <Check className="ml-auto h-4 w-4" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
          {theme === "system" && <Check className="ml-auto h-4 w-4" />}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>2026 palettes</DropdownMenuLabel>
        {PALETTES.map((palette) => (
          <DropdownMenuItem
            key={palette.value}
            onClick={() => setTheme(palette.value)}
          >
            <span className="mr-2 flex -space-x-1">
              {palette.swatches.map((color) => (
                <span
                  key={color}
                  className="h-3.5 w-3.5 rounded-full border border-border"
                  style={{ backgroundColor: color }}
                />
              ))}
            </span>
            {palette.label}
            {theme === palette.value && (
              <Check className="ml-auto h-4 w-4" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
