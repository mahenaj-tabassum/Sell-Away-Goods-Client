"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="cursor-pointer group relative rounded-full dark:hover:bg-indigo-400/20"
    >
      {/* icons swap with CSS only, so there is no hydration mismatch */}
      <Sun className="size-5 rotate-0 scale-100 transition-all duration-300 group-hover:animate-[spin_3s_linear_infinite]  motion-reduce:animate-none dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute size-5 rotate-90 scale-0 transition-all duration-300 group-hover:animate-[moon-swing_1.2s_ease-in-out_infinite] group-hover:text-indigo-400 motion-reduce:animate-none dark:rotate-0 dark:scale-100" />
    </Button>
  );
}
