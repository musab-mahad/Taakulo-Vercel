"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Image as ImageIcon, Pencil } from "lucide-react";

const PHOTO_KEY = "taakulo_profile_photo_v1";

export type SettingsUser = {
  name?: string;
  email?: string;
  username?: string;
  role?: string;
};

export default function EditProfilePanel({
  user,
  onUpdateUser,
}: {
  user: SettingsUser;
  onUpdateUser?: (patch: Partial<SettingsUser>) => void;
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [photo, setPhoto] = useState<string>(() => {
    try {
      return localStorage.getItem(PHOTO_KEY) || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    try {
      if (photo) localStorage.setItem(PHOTO_KEY, photo);
      else localStorage.removeItem(PHOTO_KEY);
    } catch {}
  }, [photo]);

  const username = useMemo(() => {
    return user?.username || makeUsername(user?.email || "", user?.name || "");
  }, [user]);

  const [editing, setEditing] = useState<null | "name" | "email" | "username">(
    null,
  );

  const [draft, setDraft] = useState({
    name: user?.name || "",
    email: user?.email || "",
    username,
  });

  // ✅ FIX: keep draft in sync with auth/user
  useEffect(() => {
    setDraft({
      name: user?.name || "",
      email: user?.email || "",
      username: user?.username || username,
    });
  }, [user, username]);

  function pickFile() {
    fileRef.current?.click();
  }

  async function onPickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await fileToDataUrl(file);
    setPhoto(url);
    e.target.value = "";
  }

  function startEdit(key: "name" | "email" | "username") {
    setEditing(key);
  }

  function cancel() {
    setEditing(null);
  }

  function save() {
    if (editing === "name") onUpdateUser?.({ name: draft.name });
    if (editing === "email") onUpdateUser?.({ email: draft.email });
    if (editing === "username") onUpdateUser?.({ username: draft.username });
    setEditing(null);
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border px-6 py-5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
          <Pencil className="h-5 w-5" />
        </span>
        <div className="text-lg font-semibold">Edit Profile</div>
      </div>

      <div className="p-6">
        {/* Photo */}
        <div className="space-y-3">
          <div className="text-sm font-semibold">Profile photo</div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={pickFile}
              className="relative grid h-28 w-28 place-items-center overflow-hidden rounded-full border border-dashed border-border bg-bg hover:bg-muted transition"
            >
              {photo ? (
                <img
                  src={photo}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid place-items-center text-fg-muted">
                  <ImageIcon className="h-6 w-6" />
                  <div className="mt-1 text-xs font-semibold">Add photo</div>
                </div>
              )}
            </button>

            <div className="text-sm text-fg-muted">
              Stored locally (demo).
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={pickFile}
                  className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white"
                >
                  Upload
                </button>
                <button
                  type="button"
                  onClick={() => setPhoto("")}
                  className="rounded-xl border border-border bg-bg px-4 py-2 text-sm font-semibold"
                >
                  Remove
                </button>
              </div>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={onPickPhoto}
              className="hidden"
            />
          </div>
        </div>

        <div className="my-8 h-px bg-border" />

        <Row
          label="Name"
          value={user?.name || "—"}
          editing={editing === "name"}
          onEdit={() => startEdit("name")}
          onCancel={cancel}
          onSave={save}
        >
          <input
            value={draft.name}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            className="h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm"
          />
        </Row>

        <Row
          label="Email"
          value={user?.email || "—"}
          editing={editing === "email"}
          onEdit={() => startEdit("email")}
          onCancel={cancel}
          onSave={save}
        >
          <input
            value={draft.email}
            onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
            className="h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm"
          />
        </Row>

        <Row
          label="Username"
          value={username || "—"}
          editing={editing === "username"}
          onEdit={() => startEdit("username")}
          onCancel={cancel}
          onSave={save}
        >
          <input
            value={draft.username}
            onChange={(e) =>
              setDraft((d) => ({ ...d, username: e.target.value }))
            }
            className="h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm"
          />
        </Row>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  editing,
  onEdit,
  onCancel,
  onSave,
  children,
}: {
  label: string;
  value: string;
  editing: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="py-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold">{label}</div>
          {!editing && <div className="text-sm text-fg-muted">{value}</div>}
        </div>

        {!editing ? (
          <button
            onClick={onEdit}
            className="rounded-lg border border-border bg-bg px-4 py-2 text-sm font-semibold"
          >
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={onCancel}
              className="rounded-lg border border-border bg-bg px-4 py-2 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={onSave}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
            >
              Save
            </button>
          </div>
        )}
      </div>

      {editing && <div className="mt-3">{children}</div>}
      <div className="mt-5 h-px bg-border" />
    </div>
  );
}

function makeUsername(email: string, name: string) {
  const base =
    email.split("@")[0] || name.toLowerCase().replace(/\s+/g, "") || "user";
  return base.replace(/[^a-z0-9_]/gi, "");
}

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result || ""));
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}
