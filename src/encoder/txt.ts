/**
 * TXT 格式编码器（纯文本）
 */

import { BCCSubtitle } from '@/types/subtitle';
import { BaseEncoder } from './base';

export class TXTEncoder extends BaseEncoder {
  encode(subtitle: BCCSubtitle): string {
    const items = this.preprocessSubtitle(subtitle);
    const lines: string[] = [];

    items.forEach(item => {
      lines.push(item.content);
    });

    return lines.join('\n\n'); // 双换行分隔
  }

  getExtension(): string {
    return 'txt';
  }

  getMimeType(): string {
    return 'text/plain';
  }
}