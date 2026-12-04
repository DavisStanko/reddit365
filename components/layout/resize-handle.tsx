// Reddit365: a Microsoft Outlook clone that shows Reddit content instead of email.
// Copyright (C) 2026 Davis Stanko (https://davisstanko.com)
// License: GPL-3.0-only (see LICENSE.md).
"use client";

interface ResizeHandleProps {
  /** Optional className override */
  className?: string;
}

export function ResizeHandle({ className = "" }: ResizeHandleProps) {
  // Resizing disabled as per user request
  return (
    <div
      className={`resize-handle ${className}`}
      role="separator"
      aria-orientation="vertical"
    />
  );
}
