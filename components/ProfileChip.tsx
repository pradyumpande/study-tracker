"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { signOut } from "@/lib/sync";

const SYNC_TEXT = { saved: "Saved", saving: "Saving…", error: "Offline, retrying" } as const;

/** Signed-in profile, save status and a way to switch profiles. */
export function ProfileChip() {
  const profile = useStore((s) => s.profile);
  const sync = useStore((s) => s.sync);
  const [busy, setBusy] = useState(false);
  if (!profile) return null;

  return (
    <div className="pchip">
      <span className="avatar" aria-hidden="true">
        {profile.name.charAt(0).toUpperCase()}
      </span>
      <div className="pchip__text">
        <div className="pchip__name">{profile.name}</div>
        <div className={`pchip__sync pchip__sync--${sync}`} role="status">
          {SYNC_TEXT[sync]}
        </div>
      </div>
      <button
        type="button"
        className="btn btn--quiet pchip__switch"
        disabled={busy}
        onClick={() => {
          setBusy(true);
          signOut().finally(() => setBusy(false));
        }}
      >
        Switch
      </button>
    </div>
  );
}
