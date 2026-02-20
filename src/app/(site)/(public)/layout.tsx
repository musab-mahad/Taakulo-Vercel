import type { ReactNode } from "react";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <section className="-mx-4 sm:-mx-6 bg-primary-50/35">
      {/* keep small safe padding on the outer shell */}
      <div className="px-4 sm:px-6">
        {/* IMPORTANT: no big top padding here */}
        <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 md:py-8">
          {children}
        </main>
      </div>
    </section>
  );
}
