import {
  checkPasscode,
  currentProfile,
  endSession,
  guard,
  jsonError,
  loadProgress,
  startSession,
} from "@/lib/server/profiles";

/** The signed-in profile and its progress, or `{ profile: null }`. */
export async function GET() {
  return guard(async () => {
    const profile = await currentProfile();
    if (!profile) return Response.json({ profile: null });
    return Response.json({ profile, data: await loadProgress(profile.id) });
  });
}

/** Sign in to a profile with its passcode. */
export async function POST(request: Request) {
  return guard(async () => {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const id = typeof body?.id === "string" ? body.id : "";
    const passcode = typeof body?.passcode === "string" ? body.passcode : "";
    if (!id || !passcode) return jsonError("Pick a profile and enter its passcode.", 400);
    const result = await checkPasscode(id, passcode);
    if (result.error !== undefined) return jsonError(result.error, 401);
    await startSession(result.profile.id);
    return Response.json({ profile: result.profile, data: await loadProgress(result.profile.id) });
  });
}

/** Sign out (switch profile). */
export async function DELETE() {
  await endSession();
  return Response.json({ ok: true });
}
