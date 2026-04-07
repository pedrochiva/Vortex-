export interface VideoMetadata {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  author: string;
  source: 'youtube' | 'vimeo' | 'instagram' | 'tiktok';
  url: string;
  videoId?: string; // YouTube video ID for embedding
  description?: string;
  category?: string;
  publishedAt?: string;
}

export interface DownloadItem extends VideoMetadata {
  progress: number;
  status: 'downloading' | 'completed' | 'paused' | 'failed';
  size: string;
  downloadedSize: string;
  addedAt: number;
}

export type ViewType = 'home' | 'trending' | 'downloads' | 'search' | 'player';
