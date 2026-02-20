"use client";

import { useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { UserRound, Shield, BadgeCheck, Link2, UserX } from "lucide-react";

import { getAuth, clearAuth, setAuth } from "@/store/auth";

import SettingsSidebar from "@/components/settings/SettingsSidebar";
import EditProfilePanel, {
  type SettingsUser,
} from "@/components/settings/panels/EditProfilePanel";
import SecurityPanel from "@/components/settings/panels/SecurityPanel";
import VerificationPanel from "@/components/settings/panels/VerificationPanel";
import AffiliatePanel from "@/components/settings/panels/AffiliatePanel";
import DeleteAccountPanel from "@/components/settings/panels/DeleteAccountPanel";

const TABS = [
  { id: "profile", label: "Edit Profile", icon: UserRound },
  { id: "security", label: "Security", icon: Shield },
  { id: "verification", label: "Verification", icon: BadgeCheck },
  { id: "affiliate", label: "Affiliate Program", icon: Link2 },
  { id: "delete", label: "Delete Account", icon: UserX },
];

export default function AccountSettingsPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const auth = getAuth();
  const user = auth?.user as SettingsUser | undefined;

  useEffect(() => {
    if (!user) router.replace("/login?from=/settings");
  }, [user, router]);

  const tab = sp?.get("tab") ?? "profile";

  const active = useMemo(
    () => (TABS.some((t) => t.id === tab) ? tab : "profile"),
    [tab],
  );

  function pick(next: string) {
    const params = new URLSearchParams(sp?.toString() || "");
    params.set("tab", next);
    router.replace(`/settings?${params.toString()}`, { scroll: false });
  }

  function updateUser(patch: Partial<SettingsUser>) {
    const next = { ...auth, user: { ...auth?.user, ...patch } };
    setAuth(next);
  }

  if (!user) return null;

  return (
    <section className="py-2">
      <div className="mx-auto w-full max-w-6xl">
        <div className="lg:hidden">
          <div className="sticky top-16 z-20 -mx-6 border-b border-border bg-bg px-6 py-4">
            <SettingsSidebar
              title="Account Settings"
              tabs={TABS}
              active={active}
              onPick={pick}
            />
          </div>
        </div>

        <div className="grid gap-4 lg:gap-6 lg:grid-cols-[320px_1fr]">
          <div className="hidden lg:block lg:sticky lg:top-20 lg:self-start">
            <SettingsSidebar
              title="Account Settings"
              tabs={TABS}
              active={active}
              onPick={pick}
            />
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            {active === "profile" && (
              <EditProfilePanel user={user} onUpdateUser={updateUser} />
            )}
            {active === "security" && <SecurityPanel />}
            {active === "verification" && <VerificationPanel />}
            {active === "affiliate" && <AffiliatePanel />}
            {active === "delete" && (
              <DeleteAccountPanel
                onDelete={() => {
                  clearAuth();
                  router.replace("/");
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
