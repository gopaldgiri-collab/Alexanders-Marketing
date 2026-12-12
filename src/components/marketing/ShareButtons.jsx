import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle, Share2 } from "lucide-react";
import { toast } from "sonner";
import { canNativeShare, copyText, nativeShare, whatsappUrl } from "@/lib/invite";
import { cn } from "@/lib/utils";

export const INVITE_TEXT = "Join me on Alexanders.life — meet people, make friends, find someone special and explore your world.";

/** Share buttons: native share (mobile), WhatsApp, copy. No SDKs. */
export const ShareButtons = ({ url, title = "Alexanders.life", text = INVITE_TEXT, testId = "share", className, onShare }) => {
  const [copied, setCopied] = useState(false);
  const [native, setNative] = useState(false);
  useEffect(() => setNative(canNativeShare()), []);
  const copy = async () => {
    onShare?.("copy");
    if (await copyText(url)) { setCopied(true); toast.success("Link copied."); setTimeout(() => setCopied(false), 2000); }
    else toast.message(url);
  };
  const share = async () => { if (await nativeShare({ url, title, text })) onShare?.("native"); else copy(); };
  const btn = "inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition active:scale-[0.98]";
  return (
    <div className={cn("flex flex-col gap-2 sm:flex-row", className)} data-testid={`${testId}-buttons`}>
      {native && (
        <button type="button" onClick={share} className={cn(btn, "bg-gold text-obsidian")} data-testid={`${testId}-native`}><Share2 className="h-4 w-4" /> Share</button>
      )}
      <a href={whatsappUrl(`${text} ${url}`)} onClick={() => onShare?.("whatsapp")} target="_blank" rel="noopener noreferrer" className={cn(btn, "bg-[#25D366] text-[#ffffff]")} data-testid={`${testId}-whatsapp`}>
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
      <button type="button" onClick={copy} className={cn(btn, native ? "border border-[#1a1509]/10 bg-[#ffffff] text-slate-200" : "bg-gold text-obsidian")} data-testid={`${testId}-copy`}>
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
};
