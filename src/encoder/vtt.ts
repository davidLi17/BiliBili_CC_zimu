/**
 * VTT 格式编码器
 */

import { BCCSubtitle } from '@/types/subtitle';
import { secondsToVTTTime } from '@/utils/time';
import { BaseEncoder } from './base';

export class VTTEncoder extends BaseEncoder {
  encode(subtitle: BCCSubtitle): string {
    const items = this.preprocessSubtitle(subtitle);
    const lines: string[] = [];

    // WebVTT 文件头
    lines.push('WEBVTT');
    lines.push('');

    items.forEach(item => {
      const startTime = secondsToVTTTime(item.from);
      const endTime = secondsToVTTTime(item.to);

      lines.push(`${startTime} --> ${endTime}`);
      lines.push(item.content);
      lines.push(''); // 空行分隔
    });

    return lines.join('\n').trim();
  }

  getExtension(): string {
    return 'vtt';
  }

  getMimeType(): string {
    return 'text/vtt';
  }
}