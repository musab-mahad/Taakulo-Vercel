"use client";

import { useEffect, useState } from "react";
import {
  X,
  Facebook,
  Linkedin,
  Instagram,
  Code,
  Copy,
  Check,
} from "lucide-react";
import ModalShell from "./ModalShell";

export default function ShareModal({
  open,
  onClose,
  link,
}: {
  open: boolean;
  onClose: () => void;
  link?: string;
}) {
  const shareUrl = link || "https://taakulo.so/fundraisers/60064bc0";
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent("Support this fundraiser on Taakulo");

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  const items: Array<{
    label: string;
    bg: string;
    href: string;
    icon: React.ElementType;
  }> = [
    {
      label: "Facebook",
      icon: Facebook,
      bg: "bg-[#1877F2]",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: "Whatsapp",
      icon: () => <span className="text-white text-lg font-bold">WA</span>,
      bg: "bg-[#25D366]",
      href: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    },
    {
      label: "Twitter",
      icon: () => <span className="text-white text-lg font-bold">X</span>,
      bg: "bg-black",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      label: "Linkedin",
      icon: Linkedin,
      bg: "bg-[#0A66C2]",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: "Instagram",
      icon: Instagram,
      bg: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600",
      href: `https://www.instagram.com/`,
    },
    {
      label: "Embed HTML",
      icon: Code,
      bg: "bg-gray-800",
      href: "#",
    },
  ];

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      contentClassName="w-full max-w-3xl"
    >
      {/* ✅ full-screen safe on mobile, scroll inside */}
      <div className="relative overflow-hidden rounded-2xl bg-surface shadow-2xl">
        {/* Header stays fixed */}
        <div className="flex items-start justify-between border-b border-border px-5 py-4 sm:px-8 sm:py-6">
          <div>
            <h3 className="text-xl font-semibold sm:text-2xl">
              Help by sharing
            </h3>
            <p className="mt-1 text-sm text-fg-muted">
              Fundraisers shared on social networks raise up to 5x more.
            </p>
          </div>

          <button onClick={onClose} className="rounded-lg p-2 hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* ✅ Scrollable body */}
        <div className="max-h-[75dvh] overflow-y-auto px-5 py-5 sm:max-h-[70dvh] sm:px-8 sm:py-8">
          {/* Share Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
            {items.map((it) => {
              const Icon = it.icon;
              return (
                <a
                  key={it.label}
                  href={it.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-border bg-bg p-2 lg:p-5 text-center transition hover:shadow-md hover:-translate-y-0.5"
                >
                  <div
                    className={`mx-auto flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full ${it.bg}`}
                  >
                    {/* keep your original logic */}
                    {typeof Icon === "function" ? (
                      <Icon className="h-6 w-6 text-white" />
                    ) : (
                      <Icon className="h-6 w-6 text-white" />
                    )}
                  </div>
                  <div className="mt-3 text-sm font-medium">{it.label}</div>
                </a>
              );
            })}
          </div>

          {/* Copy Section */}
          <div className="mt-8 relative">
            <div className="text-lg font-semibold">Copy link</div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center justify-between rounded-xl border border-border bg-bg px-4 py-3">
                <span className="truncate text-sm">{shareUrl}</span>
                <button
                  onClick={copy}
                  className="ml-3 rounded-lg bg-muted p-2 hover:bg-primary-50"
                  aria-label="Copy link"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <div className="relative">
                {copied && (
                  <div className="absolute right-0 -bottom-6 flex items-center gap-1 text-sm font-medium text-fg">
                    <Check className="h-4 w-4 text-primary" />
                    Copied
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* bottom breathing space on mobile */}
          <div className="h-3" />
        </div>
      </div>
    </ModalShell>
  );
}
