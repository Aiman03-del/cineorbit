"use client";

import { useState } from "react";
import {
  Check,
  Facebook,
  Link2,
  MessageCircle,
  Share2,
  Twitter,
} from "lucide-react";

interface ShareButtonsProps {
  /** Title of the thing being shared. */
  title: string;
  /** Full canonical URL of the page. */
  url: string;
  /** Short text used in the share message. */
  text?: string;
}

/**
 * Share row for detail pages: native Web Share where the browser
 * supports it, plus Facebook / X / WhatsApp links and a Copy link
 * button. Small, gold-accent, matching the CineOrbit theme.
 */
export default function ShareButtons({ title, url, text }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const message = text ?? `${title} — on CineOrbit`;
  const encodedUrl = encodeURIComponent(url);
  const encodedMessage = encodeURIComponent(`${message} ${url}`);

  const canNativeShare =
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function";

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title, text: message, url });
    } catch {
      // User dismissed the share sheet — nothing to do.
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard API unavailable — fall back to a select-and-copy input.
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="share-row" aria-label={`Share ${title}`}>
      <span className="share-label">Share</span>
      {canNativeShare && (
        <button
          type="button"
          className="share-btn"
          onClick={handleNativeShare}
          aria-label="Share"
        >
          <Share2 size={16} /> Share
        </button>
      )}
      <a
        className="share-btn"
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Facebook"
      >
        <Facebook size={16} /> Facebook
      </a>
      <a
        className="share-btn"
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
      >
        <Twitter size={16} /> X
      </a>
      <a
        className="share-btn"
        href={`https://wa.me/?text=${encodedMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on WhatsApp"
      >
        <MessageCircle size={16} /> WhatsApp
      </a>
      <button
        type="button"
        className="share-btn"
        onClick={handleCopy}
        aria-label="Copy link"
      >
        {copied ? <Check size={16} /> : <Link2 size={16} />}
        {copied ? "Copied!" : "Copy link"}
      </button>
    </div>
  );
}
