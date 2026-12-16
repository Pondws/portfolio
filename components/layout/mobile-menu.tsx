'use client'

import { useEffect, useState } from "react";
import { Menu, X } from 'lucide-react';
import { Button } from "../ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Item = { id: string; label: string };

type Props = {
  items: Item[];
  openLabel: string;
  closeLabel: string;
}

export function MobileMenu({
  items,
  openLabel,
  closeLabel,
}: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="lg:hidden">
      <Button
        variant="outline"
        size="icon"
        className="size-11"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </Button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-5 top-full mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg"
        >
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  onClick={close}
                  className={cn(
                    'flex items-center text-lg font-medium',
                    item.id === 'contact'
                      ? 'mt-4 min-h-12 justify-center rounded-xl bg-primary font-semibold text-primary-foreground'
                      : 'border-b border-slate-100 py-3.5 text-slate-900',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
} 