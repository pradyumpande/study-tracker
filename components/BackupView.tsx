"use client";

import { useRef, useState } from "react";
import { todayKey } from "@/lib/dates";
import { pickSaved } from "@/lib/saved";
import { isSavedData, useStore } from "@/lib/store";
import { deleteCurrentProfile } from "@/lib/sync";

export function BackupView() {
  const importData = useStore((s) => s.importData);
  const reset = useStore((s) => s.reset);
  const fileRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [confirming, setConfirming] = useState(false);
  const profileName = useStore((s) => s.profile?.name);
  const [deleting, setDeleting] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const exportJson = () => {
    const data = pickSaved(useStore.getState());
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `study-tracker-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice({ kind: "ok", text: "Backup downloaded." });
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!isSavedData(parsed)) throw new Error("shape");
      importData(parsed);
      setNotice({ kind: "ok", text: `Restored progress from ${file.name}.` });
    } catch {
      setNotice({
        kind: "err",
        text: "That file isn't a study tracker backup. Choose a .json file made with Download backup.",
      });
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <>
      <header className="thead">
        <h1>Backup and profile</h1>
        <p className="thead__tagline">
          {profileName ? (
            <>
              Signed in as <strong>{profileName}</strong>.{" "}
            </>
          ) : null}
          Progress saves to this profile on the server automatically. Download a backup to keep your
          own copy.
        </p>
      </header>

      <div className="backup">
        <section className="panel" aria-labelledby="export-title">
          <h2 id="export-title" style={{ fontSize: 18 }}>
            Download a backup
          </h2>
          <p className="muted" style={{ marginTop: 6 }}>
            Saves every tick, problem status, note, start date and streak day as a JSON file.
          </p>
          <div className="backup__actions">
            <button type="button" className="btn btn--primary" onClick={exportJson}>
              Download backup
            </button>
          </div>
        </section>

        <section className="panel" aria-labelledby="import-title">
          <h2 id="import-title" style={{ fontSize: 18 }}>
            Restore from a backup
          </h2>
          <p className="muted" style={{ marginTop: 6 }}>
            Replaces this profile&apos;s progress with the file&apos;s contents.
          </p>
          <div className="backup__actions">
            <label className="btn">
              Choose backup file
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                className="sr-only"
                onChange={(e) => onFile(e.target.files?.[0])}
              />
            </label>
          </div>
        </section>

        <section className="panel" aria-labelledby="reset-title">
          <h2 id="reset-title" style={{ fontSize: 18 }}>
            Reset everything
          </h2>
          <p className="muted" style={{ marginTop: 6 }}>
            Clears all progress, notes, start dates and your streak. This can&apos;t be undone
            unless you have a backup.
          </p>
          <div className="backup__actions">
            {confirming ? (
              <>
                <button
                  type="button"
                  className="btn btn--danger"
                  onClick={() => {
                    reset();
                    setConfirming(false);
                    setNotice({ kind: "ok", text: "All progress cleared." });
                  }}
                >
                  Yes, clear all progress
                </button>
                <button type="button" className="btn" onClick={() => setConfirming(false)}>
                  Keep my progress
                </button>
              </>
            ) : (
              <button type="button" className="btn btn--danger" onClick={() => setConfirming(true)}>
                Reset progress
              </button>
            )}
          </div>
        </section>

        <section className="panel" aria-labelledby="delete-title">
          <h2 id="delete-title" style={{ fontSize: 18 }}>
            Delete this profile
          </h2>
          <p className="muted" style={{ marginTop: 6 }}>
            Removes the profile and everything saved in it from the server.
          </p>
          {deleting ? (
            <form
              className="backup__actions"
              onSubmit={async (e) => {
                e.preventDefault();
                setDeleteError(null);
                try {
                  await deleteCurrentProfile(passcode);
                } catch (err) {
                  setDeleteError(
                    err instanceof Error ? err.message : "Couldn't delete the profile.",
                  );
                }
              }}
            >
              <input
                className="input"
                type="password"
                placeholder="Passcode"
                aria-label="Passcode to confirm"
                autoComplete="current-password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                required
                autoFocus
                style={{ height: 36 }}
              />
              <button type="submit" className="btn btn--danger">
                Delete profile for good
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setDeleting(false);
                  setPasscode("");
                  setDeleteError(null);
                }}
              >
                Cancel
              </button>
            </form>
          ) : (
            <div className="backup__actions">
              <button type="button" className="btn btn--danger" onClick={() => setDeleting(true)}>
                Delete profile
              </button>
            </div>
          )}
          {deleteError && <p className="notice notice--err">{deleteError}</p>}
        </section>

        <p role="status" className={`notice${notice ? ` notice--${notice.kind}` : ""}`}>
          {notice?.text ?? ""}
        </p>
      </div>
    </>
  );
}
