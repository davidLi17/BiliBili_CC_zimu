/**
 * 时间处理工具函数
 */

/**
 * 将秒数转换为时间字符串 (HH:MM:SS.mmm)
 */
export function secondsToTime(seconds: number, includeMilliseconds = false): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);

  const timeString = [
    hours.toString().padStart(2, '0'),
    minutes.toString().padStart(2, '0'),
    secs.toString().padStart(2, '0')
  ].join(':');

  if (includeMilliseconds) {
    return `${timeString}.${ms.toString().padStart(3, '0')}`;
  }

  return timeString;
}

/**
 * 将时间字符串转换为秒数
 */
export function timeToSeconds(timeString: string): number {
  const parts = timeString.split(':');
  const seconds = parseFloat(parts.pop() || '0');
  const minutes = parseInt(parts.pop() || '0');
  const hours = parseInt(parts.pop() || '0');

  return hours * 3600 + minutes * 60 + seconds;
}

/**
 * 将秒数转换为 SRT 时间格式 (HH:MM:SS,mmm)
 */
export function secondsToSRTTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);

  return [
    hours.toString().padStart(2, '0'),
    minutes.toString().padStart(2, '0'),
    secs.toString().padStart(2, '0')
  ].join(':') + ',' + ms.toString().padStart(3, '0');
}

/**
 * 将秒数转换为 ASS 时间格式 (H:MM:SS.cc)
 */
export function secondsToASSTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const centiseconds = Math.floor((seconds % 1) * 100);

  return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
}

/**
 * 将秒数转换为 LRC 时间格式 ([mm:ss.xx])
 */
export function secondsToLRCTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `[${minutes.toString().padStart(2, '0')}:${secs.toFixed(2).padStart(5, '0')}]`;
}

/**
 * 将秒数转换为 VTT 时间格式 (HH:MM:SS.mmm)
 */
export function secondsToVTTTime(seconds: number): string {
  return secondsToTime(seconds, true);
}

/**
 * 解析 ASS 时间字符串
 */
export function parseASSTime(timeString: string): number {
  const match = timeString.match(/(\d+):(\d+):(\d+)\.(\d+)/);
  if (!match) return 0;

  const [, hours, minutes, seconds, centiseconds] = match;
  return (
    parseInt(hours) * 3600 +
    parseInt(minutes) * 60 +
    parseInt(seconds) +
    parseInt(centiseconds) / 100
  );
}

/**
 * 解析 SRT 时间字符串
 */
export function parseSRTTime(timeString: string): number {
  const match = timeString.match(/(\d+):(\d+):(\d+),(\d+)/);
  if (!match) return 0;

  const [, hours, minutes, seconds, milliseconds] = match;
  return (
    parseInt(hours) * 3600 +
    parseInt(minutes) * 60 +
    parseInt(seconds) +
    parseInt(milliseconds) / 1000
  );
}

/**
 * 格式化时间戳
 */
export function formatTimestamp(seconds: number, format: 'srt' | 'ass' | 'vtt' | 'lrc'): string {
  switch (format) {
    case 'srt':
      return secondsToSRTTime(seconds);
    case 'ass':
      return secondsToASSTime(seconds);
    case 'vtt':
      return secondsToVTTTime(seconds);
    case 'lrc':
      return secondsToLRCTime(seconds);
    default:
      return secondsToTime(seconds);
  }
}

/**
 * 获取当前时间戳（毫秒）
 */
export function getCurrentTimestamp(): number {
  return Date.now();
}

/**
 * 延迟指定时间
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}