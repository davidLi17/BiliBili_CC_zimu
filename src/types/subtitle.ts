export interface SubtitleItem {
  from: number;
  to: number;
  location: number;
  content: string;
}

export interface BCCSubtitle {
  font_size: number;
  font_color: string;
  background_alpha: number;
  background_color: string;
  Stroke: string;
  body: SubtitleItem[];
}

export interface SRTSubtitle {
  index: number;
  startTime: string;
  endTime: string;
  text: string;
}

export interface ASSEvent {
  Layer: number;
  Start: string;
  End: string;
  Style: string;
  Name: string;
  MarginL: number;
  MarginR: number;
  MarginV: number;
  Effect: string;
  Text: string;
}

export interface LRCSubtitle {
  time: number;
  text: string;
}

export interface VTTSubtitle {
  startTime: string;
  endTime: string;
  text: string;
  settings?: string;
}

export type SubtitleFormat = 'ass' | 'srt' | 'lrc' | 'vtt' | 'txt' | 'bcc';

export interface ConversionOptions {
  format: SubtitleFormat;
  fontSize?: number;
  fontColor?: string;
  backgroundColor?: string;
  removeDuplicate?: boolean;
}

export interface VideoInfo {
  aid?: number;
  bvid?: string;
  cid?: number;
  title?: string;
  duration?: number;
}