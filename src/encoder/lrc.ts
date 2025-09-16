/**
 * LRC 格式编码器
 */

import { BCCSubtitle } from '@/types/subtitle';
import { secondsToLRCTime } from '@/utils/time';
import { BaseEncoder } from './base';

export class LRCEncoder extends BaseEncoder {
  encode(subtitle: BCCSubtitle): string {
    const items = this.preprocessSubtitle(subtitle);
    const lines: string[] = [];

    // 添加元数据
    lines.push('[ti:Bilibili CC Subtitle]');
    lines.push('[ar:Bilibili]');
    lines.push('[by:Bilibili CC Subtitle Tool]');
    lines.push('');

    items.forEach(item => {
      const timeTag = secondsToLRCTime(item.from);
      const text = item.content.replace(/\n/g, ' '); // LRC 不支持换行
      lines.push(`${timeTag}${text}`);
    });

    return lines.join('\n');
  }

  getExtension(): string {
    return 'lrc';
  }

  getMimeType(): string {
    return 'text/plain';
  }
}