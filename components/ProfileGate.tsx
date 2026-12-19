"use client";

import { useEffect, useId, useState } from "react";
import type { ProfileSummary, SavedData } from "@/lib/saved";
import { useStore } from "@/lib/store";
import { createProfile, fetchProfiles, readLegacyProgress, signIn } from "@/lib/sync";

type View = { kind: "pick" } | { kind: "unlock"; profile: ProfileSummary } | { kind: "create" };

const initial = (name: string) => name.trim().charAt(0).toUpperCase() || "?";

/** Full-screen step shown until a profile is signed in: pick one, or create the first. */
export function ProfileGate() {
  const status = useStore((s) => s.status);
  if (status !== "anonymous") return null;
  return <Gate />;
}

function Gate() {
  const [profiles, setProfiles] = useState<ProfileSummary[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [view, setView] = useState<View>({ kind: "pick" });
  const titleId = useId();

  useEffect(() => {
    let alive = true;
    fetchProfiles()
      .then((list) => {
        if (!alive) return;
        setProfiles(list);
        if (list.length === 0) setView({ kind: "create" });
      })
      .catch((e: Error) => alive && setLoadError(e.message));
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      alive = false;
      document.body.style.overflow = prev;
    };
  }, []);

  const first = profiles !== null && profiles.length === 0;

  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="gate__card panel">
        <div className="gate__brand">Study tracker</div>

        {loadError ? (
          <>
            <h1 id={titleId} className="gate__title">
              Can&apos;t load profiles
            </h1>
            <p className="notice notice--err">{loadError}</p>
            <div className="gate__actions">
              <button type="button" className="btn" onClick={() => window.location.reload()}>
                Try again
              </button>
            </div>
          </>
        ) : profiles === null ? (
          <h1 id={titleId} className="gate__title">
            Loading profiles…
          </h1>
        ) : view.kind === "create" ? (
          <CreateForm
            titleId={titleId}
            first={first}
            onBack={first ? undefined : () => setView({ kind: "pick" })}
          />
        ) : view.kind === "unlock" ? (
          <UnlockForm
            titleId={titleId}
            profile={view.profile}
            onBack={() => setView({ kind: "pick" })}
          />
        ) : (
          <>
            <h1 id={titleId} className="gate__title">
              Who&apos;s studying?
            </h1>
            <p className="muted">Each profile keeps its own progress, notes and streak.</p>
            <ul className="gate__list">
              {profiles.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    className="gate__profile"
                    onClick={() => setView({ kind: "unlock", profile: p })}
                  >
                    <span className="avatar" aria-hidden="true">
                      {initial(p.name)}
                    </span>
                    <span>{p.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="gate__actions">
              <button type="button" className="btn" onClick={() => setView({ kind: "create" })}>
                + New profile
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function useSubmit() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(false);
    }
  };
  return { busy, error, run };
}

function CreateForm({
  titleId,
  first,
  onBack,
}: {
  titleId: string;
  first: boolean;
  onBack?: () => void;
}) {
  const [name, setName] = useState("");
  const [passcode, setPasscode] = useState("");
  const [legacy] = useState<SavedData | null>(() => readLegacyProgress());
  const [bringOver, setBringOver] = useState(true);
  const { busy, error, run } = useSubmit();

  return (
    <form
      className="gate__form"
      onSubmit={(e) => {
        e.preventDefault();
        void run(() =>
          createProfile(name.trim(), passcode, legacy && bringOver ? legacy : undefined),
        );
      }}
    >
      <h1 id={titleId} className="gate__title">
        {first ? "Create your profile" : "New profile"}
      </h1>
      <p className="muted">
        Your progress is saved to this profile on the server, so it&apos;s kept across devices and
        updates.
      </p>

      <label className="field">
        <span className="field__label">Name</span>
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          autoComplete="nickname"
          required
          autoFocus
        />
      </label>

      <label className="field">
        <span className="field__label">Passcode</span>
        <input
          className="input"
          type="password"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          minLength={4}
          autoComplete="new-password"
          required
        />
        <span className="field__hint">
          At least 4 characters. You&apos;ll need it to open this profile.
        </span>
      </label>

      {legacy && (
        <label className="check">
          <input
            type="checkbox"
            checked={bringOver}
            onChange={(e) => setBringOver(e.target.checked)}
          />
          <span>Bring over the progress already saved in this browser</span>
        </label>
      )}

      <p role="alert" className="notice notice--err">
        {error ?? ""}
      </p>

      <div className="gate__actions">
        {onBack && (
          <button type="button" className="btn btn--quiet" onClick={onBack} disabled={busy}>
            Back
          </button>
        )}
        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy ? "Creating…" : "Create profile"}
        </button>
      </div>
    </form>
  );
}

function UnlockForm({
  titleId,
  profile,
  onBack,
}: {
  titleId: string;
  profile: ProfileSummary;
  onBack: () => void;
}) {
  const [passcode, setPasscode] = useState("");
  const { busy, error, run } = useSubmit();

  return (
    <form
      className="gate__form"
      onSubmit={(e) => {
        e.preventDefault();
        void run(() => signIn(profile.id, passcode));
      }}
    >
      <div className="gate__who">
        <span className="avatar avatar--lg" aria-hidden="true">
          {initial(profile.name)}
        </span>
        <h1 id={titleId} className="gate__title">
          {profile.name}
        </h1>
      </div>

      <label className="field">
        <span className="field__label">Passcode</span>
        <input
          className="input"
          type="password"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          autoComplete="current-password"
          required
          autoFocus
        />
      </label>

      <p role="alert" className="notice notice--err">
        {error ?? ""}
      </p>

      <div className="gate__actions">
        <button type="button" className="btn btn--quiet" onClick={onBack} disabled={busy}>
          Back
        </button>
        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy ? "Opening…" : "Open profile"}
        </button>
      </div>
    </form>
  );
}
