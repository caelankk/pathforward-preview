// Sends a form to the three founders' inboxes through FormSubmit (formsubmit.co): the site has no server of its own.
// Used by the Ask form and the survey. Gives up after 35 s, since slow networks (mainland China, for one) can leave a request hanging.
// The form was activated once from xgongpathforwardchina@gmail.com; the other two get a copy (_cc).
const TO = "xgongpathforwardchina@gmail.com";
const CC = "yliupathforwardchina@gmail.com,ldopathforwardvn@gmail.com";
const ENDPOINT = "https://formsubmit.co/ajax/" + TO;

export async function sendToTeam(fields: Record<string, string>): Promise<boolean> {
  const body = { _cc: CC, _template: "table", _captcha: "false", ...fields };
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 35000);
  try {
    const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body), signal: ctl.signal });
    const out = await res.json().catch(() => ({}));
    const ok = res.ok && String(out.success) === "true";
    if (!ok) console.warn("Form not sent:", out.message || res.status);
    return ok;
  } catch (err) {
    console.warn("Form not sent:", err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}
