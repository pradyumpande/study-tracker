import { isSavedData } from "@/lib/saved";
import {
  checkPasscode,
  currentProfile,
  deleteProfile,
  endSession,
  guard,
  jsonError,
  loadProgress,
  saveProgress,
} from "@/lib/server/profiles";

const MAX_BYTES = 2_000_000;

export async function GET() {
  return guard(async () => {
    const profile = await currentProfile();
    if (!profile) return jsonError("Not signed in.", 401);
    return Response.json({ data: await loadProgress(profile.id) });
  });
}

async function save(request: Request) {
  return guard(async () => {
    const profile = await currentProfile();
    if (!profile) return jsonError("Not signed in.", 401);
    const text = await request.text();
    if (text.length > MAX_BYTES) return jsonError("Progress data is too large.", 413);
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      return jsonError("Invalid JSON.", 400);
    }
    if (!isSavedData(data)) return jsonError("That isn't study tracker progress.", 400);
    await saveProgress(profile.id, data);
    return Response.json({ ok: true });
  });
}

/** Replace the signed-in profile's progress. */
export const PUT = save;
/** Same as PUT; `navigator.sendBeacon` can only POST. */
export const POST = save;

/** Delete the signed-in profile and all its progress. Needs the passcode again. */
export async function DELETE(request: Request) {
  return guard(async () => {
    const profile = await currentProfile();
    if (!profile) return jsonError("Not signed in.", 401);
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const check = await checkPasscode(
      profile.id,
      typeof body?.passcode === "string" ? body.passcode : "",
    );
    if (check.error !== undefined) return jsonError(check.error, 401);
    await deleteProfile(profile.id);
    await endSession();
    return Response.json({ ok: true });
  });
}
