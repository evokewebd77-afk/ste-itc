export type FormPayload = Record<string, string>;

function getAppsScriptUrl(): string {
  const url = process.env.APPS_SCRIPT_URL ?? "";
  if (!url.startsWith("https://script.google.com")) {
    throw new Error("APPS_SCRIPT_URL is not configured");
  }
  return url;
}

export async function submitToAppsScript(payload: FormPayload): Promise<void> {
  const body = new URLSearchParams();
  Object.entries(payload).forEach(([key, value]) => body.append(key, value));

  const res = await fetch(getAppsScriptUrl(), {
    method: "POST",
    body,
    redirect: "follow",
  });

  if (!res.ok) throw new Error(`Submission failed (${res.status})`);

  const data = (await res.json().catch(() => null)) as {
    result?: string;
    message?: string;
  } | null;
  if (!data || data.result !== "success") {
    throw new Error(data?.message || "Submission failed");
  }
}
