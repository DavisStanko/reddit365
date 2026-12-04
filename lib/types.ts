// Reddit365: a Microsoft Outlook clone that shows Reddit content instead of email.
// Copyright (C) 2026 Davis Stanko (https://davisstanko.com)
// License: GPL-3.0-only (see LICENSE.md).
export interface Post {
  id: number;
  title: string;
  subreddit: string;
  author: string;
  time: string;
  body: string;
  imageUrl?: string;
  thumbnailUrl?: string; // preview thumbnail for video posts (may not load)
  permalink?: string;
  externalUrl?: string;
  isGallery?: boolean;
  isVideo?: boolean;
  embedUrl?: string;
  embedType?: "youtube" | "imgur" | "streamable";
}

export interface FlatComment {
  id: string;
  author: string;
  time: string;
  body: string;
  depth: number;
  /** Embeddable media extracted from the comment HTML (giphy, imgur, images, etc.) */
  mediaUrls?: import("./media-embed").DetectedMedia[];
}
