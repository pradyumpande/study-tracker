import { isSavedData } from "@/lib/saved";
import {
  PASSCODE_MIN,
  cleanName,
  createProfile,
  guard,
  jsonError,
  listProfiles,
  startSession,
} from "@/lib/server/profiles";

/** Names of every profile, for the picker. Passcodes and progress are never listed. */
export async function GET() {
  return guard(async () => Response.json({ profiles: await listProfiles() }));
}

/** Create a profile and sign in to it. Optional `data` seeds it with existing progress. */
export async function POST(request: Request) {
  return guard(async () => {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const name = cleanName(body?.name);
    const passcode = typeof body?.passcode === "string" ? body.passcode : "";
    if (!name) return jsonError("Enter a name for the profile.", 400);
    if (passcode.length < PASSCODE_MIN) {
      return jsonError(`Use a passcode of at least ${PASSCODE_MIN} characters.`, 400);
    }
    const seed = isSavedData(body?.data) ? body.data : undefined;
    const result = await createProfile(name, passcode, seed);
    if (result.error !== undefined) return jsonError(result.error, 409);
    await startSession(result.profile.id);
    return Response.json({ profile: result.profile }, { status: 201 });
  });
}
