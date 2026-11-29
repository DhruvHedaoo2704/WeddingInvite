import { wedding } from "@/data/wedding";
import { toast } from "./toast";

export const inviteUrl = (): string =>
  wedding.siteUrl || (typeof window !== "undefined" ? window.location.origin + window.location.pathname : "");

export const whatsappShareUrl = (): string =>
  `https://wa.me/?text=${encodeURIComponent(`${wedding.shareText} ${inviteUrl()}`)}`;

/** Native share sheet where supported, otherwise copy the link */
export async function shareInvitation(): Promise<void> {
  const url = inviteUrl();
  const data = { title: wedding.title, text: wedding.shareText, url };

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share(data);
      return;
    } catch (err) {
      if ((err as DOMException)?.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(`${wedding.shareText} ${url}`);
    toast("Invitation link copied — paste it anywhere to share");
  } catch {
    toast(`Copy this link to share: ${url}`);
  }
}
