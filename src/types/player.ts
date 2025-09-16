export type PlayerVersion = 'legacy' | '2.x' | '3.14' | '3.15' | 'bangumi';

export interface PlayerConfig {
  version: PlayerVersion;
  selectors: {
    playerContainer: string;
    subtitleButton: string;
    subtitlePanel: string;
    qualityButton: string;
    subtitleContainer: string;
  };
  features: {
    supportsNativeSubtitle: boolean;
    supportsCustomUI: boolean;
    apiAvailable: boolean;
  };
}

export interface PlayerAPI {
  getVideoInfo(): Promise<VideoInfo>;
  getSubtitles(): Promise<import('./subtitle').BCCSubtitle | null>;
  setSubtitle(subtitle: import('./subtitle').BCCSubtitle): void;
  enableSubtitle(): void;
  disableSubtitle(): void;
}

export interface VideoInfo {
  aid?: number;
  bvid?: string;
  cid?: number;
  title?: string;
  duration?: number;
  episode?: {
    ep_id?: number;
    season_id?: number;
  };
}