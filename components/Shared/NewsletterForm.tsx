"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "react-toastify";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = z
      .email("Enter a valid email address")
      .safeParse(email.trim());
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setError("");
    setEmail("");
    toast.success("Thanks for subscribing!");
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-2">
      <div className="flex gap-2">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email address"
          aria-invalid={!!error}
          className="h-11 rounded-xl border-footer-foreground/20 bg-footer-foreground/10 px-4 text-footer-foreground placeholder:text-footer-foreground/50 dark:bg-footer-foreground/10"
        />
        <Button
          type="submit"
          aria-label="Subscribe"
          className="h-11 cursor-pointer rounded-xl bg-sun px-4 font-semibold text-sun-foreground hover:bg-sun/90"
        >
          <Send />
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-xs text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}
