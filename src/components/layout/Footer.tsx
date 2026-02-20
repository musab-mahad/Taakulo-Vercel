import Link from "next/link";
import { Facebook, Instagram, Youtube, X } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="text-2xl font-semibold text-primary">Taakulo</div>

            <p className="mt-3 text-sm text-fg-muted">
              Secure fundraising for medical, emergency, education, and
              community causes.
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-fg-muted transition hover:text-fg"
              >
                <Facebook className="h-5 w-5" />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="text-fg-muted transition hover:text-fg"
              >
                <Youtube className="h-5 w-5" />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="text-fg-muted transition hover:text-fg"
              >
                <Instagram className="h-5 w-5" />
              </a>

              <a
                href="#"
                aria-label="X"
                className="text-fg-muted transition hover:text-fg"
              >
                <X className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div className="text-sm">
            <div className="font-semibold uppercase tracking-wide text-fg">
              Platform
            </div>
            <div className="mt-3 grid gap-2 text-fg-muted">
              <Link href="/how-it-works" className="hover:text-fg">
                How Taakulo Works
              </Link>
              <Link href="/search" className="hover:text-fg">
                Explore Fundraisings
              </Link>
              <Link href="/pricing" className="hover:text-fg">
                Pricing
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div className="text-sm">
            <div className="font-semibold uppercase tracking-wide text-fg">
              Legal
            </div>
            <div className="mt-3 grid gap-2 text-fg-muted">
              <Link href="/terms" className="hover:text-fg">
                Terms of Service
              </Link>
              <Link href="/privacy" className="hover:text-fg">
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Help */}
          <div className="text-sm">
            <div className="font-semibold uppercase tracking-wide text-fg">
              Need help?
            </div>
            <div className="mt-3 grid gap-2 text-fg-muted">
              <Link href="/contact" className="hover:text-fg">
                Contact our support team
              </Link>

              <Link
                href="/contact"
                className="mt-2 inline-flex w-fit items-center rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-fg-muted">
          {new Date().getFullYear()} Taakulo. ALL RIGHTS RESERVED
        </div>
      </div>
    </footer>
  );
}
