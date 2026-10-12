"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ShareIcon } from "@/components/icons";

type ShareButtonProps = {
  title?: string;
  text?: string;
  url?: string;
  label?: string;
  className?: string;
};

const WECHAT_UA = /MicroMessenger/i;
const MOBILE_UA = /Android|iPhone|iPad|iPod|Mobile/i;

export function ShareButton({
  title,
  text,
  url,
  label = "Share this page",
  className,
}: ShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isWeChat, setIsWeChat] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  const resolveUrl = useCallback(() => {
    const raw = url || (typeof window !== "undefined" ? window.location.href : "");
    // never share an insecure link
    return /^http:\/\/(localhost|127\.0\.0\.1)/i.test(raw)
      ? raw
      : raw.replace(/^http:\/\//i, "https://");
  }, [url]);

  const copyToClipboard = useCallback((value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value);
    }
    return new Promise<void>((resolve, reject) => {
      try {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (err) {
        reject(err);
      }
    });
  }, []);

  const handleClick = useCallback(async () => {
    const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
    const inWeChat = WECHAT_UA.test(ua);
    setIsWeChat(inWeChat);
    setCanNativeShare(typeof navigator !== "undefined" && typeof navigator.share === "function");

    const value = resolveUrl();

    // On a phone (but not inside WeChat) the native sheet is the quickest way to
    // reach WeChat, so offer it before falling back to the card.
    const nav = typeof navigator !== "undefined" ? navigator : undefined;
    if (nav && !inWeChat && MOBILE_UA.test(ua) && typeof nav.share === "function") {
      try {
        await nav.share({ title: title || document.title, text, url: value } as ShareData);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }

    setOpen(true);
    try {
      await copyToClipboard(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }, [copyToClipboard, resolveUrl, text, title]);

  const handleNativeShare = useCallback(async () => {
    const nav = navigator as Navigator & { share?: (data: ShareData) => Promise<void> };
    if (typeof nav.share !== "function") return;
    try {
      await nav.share({ title: title || document.title, text, url: resolveUrl() } as ShareData);
      setOpen(false);
    } catch {
      /* dismissed */
    }
  }, [resolveUrl, text, title]);

  const close = useCallback(() => {
    setOpen(false);
    setCopied(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const baseClass =
    "relative rounded-full border border-transparent bg-white/5 p-2 text-slate-200/80 transition hover:-translate-y-[1px] hover:bg-white/10 hover:text-white hover:border-sky-300 focus-visible:border-sky-300 focus-visible:ring-1 focus-visible:ring-sky-300 focus-visible:ring-offset-0 focus-ring motion-reduce:transform-none";

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={label}
        title={label}
        className={cn(baseClass, className)}
      >
        <ShareIcon className="h-4 w-4" />
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          onClick={close}
        >
          <div
            className="fade-up w-full max-w-[19rem] rounded-2xl border border-white/10 bg-slate-800/95 p-5 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Share
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="-mr-1 -mt-1 rounded-full p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <p className="mt-2 text-sm font-medium text-emerald-300">
              {copied ? "\u2713 \u5df2\u590d\u5236\u94fe\u63a5" : "\u8bf7\u624b\u52a8\u590d\u5236\u4e0b\u65b9\u94fe\u63a5"}
            </p>

            <div className="my-4 h-px bg-white/10" />

            {isWeChat ? (
              <div className="space-y-2">
                <p className="text-sm font-medium text-white">
                  {"\u70b9\u51fb\u53f3\u4e0a\u89d2 \u00b7\u00b7\u00b7"}
                </p>
                <p className="text-xs leading-relaxed text-slate-300">
                  {"\u9009\u62e9\u201c\u53d1\u9001\u7ed9\u670b\u53cb\u201d\u6216\u201c\u5206\u4eab\u5230\u670b\u53cb\u5708\u201d\u5373\u53ef\u5206\u4eab\u672c\u9875\u3002"}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-center">
                  <Image
                    src="/wechat-qr.png"
                    alt="WeChat QR code for this page"
                    width={168}
                    height={168}
                    className="rounded-lg bg-white p-2"
                  />
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  {"\u7528\u5fae\u4fe1\u300c\u626b\u4e00\u626b\u300d\u6253\u5f00\u672c\u9875\uff0c"}
                  {"\u518d\u70b9\u53f3\u4e0a\u89d2 \u00b7\u00b7\u00b7 \u5206\u4eab\u7ed9\u670b\u53cb\u3002"}
                </p>
              </div>
            )}

            <p className="mt-4 break-all text-[11px] text-slate-500">{resolveUrl()}</p>

            {!isWeChat && canNativeShare ? (
              <button
                type="button"
                onClick={handleNativeShare}
                className="mt-4 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                {"\u4f7f\u7528\u7cfb\u7edf\u5206\u4eab"}
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
