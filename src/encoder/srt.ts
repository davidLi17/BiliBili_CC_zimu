/**
 * SRT 格式编码器
 */

import { BCCSubtitle, SubtitleItem } from '@/types/subtitle';
import { secondsToSRTTime } from '@/utils/time';
import { BaseEncoder } from './base';

export class SRTEncoder extends BaseEncoder {
  encode(subtitle: BCCSubtitle): string {
    const items = this.preprocessSubtitle(subtitle);
    const lines: string[] = [];

    items.forEach((item, index) => {
      lines.push((index + 1).toString());
      lines.push(`${secondsToSRTTime(item.from)} --> ${secondsToSRTTime(item.to)}`);
      lines.push(item.content);
      lines.push(''); // 空行分隔
    });

    return lines.join('\n').trim();
  }

  getExtension(): string {
    return 'srt';
  }

  getMimeType(): string {
    return 'text/plain';
  }
}