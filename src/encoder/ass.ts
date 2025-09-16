/**
 * ASS 格式编码器
 */

import { BCCSubtitle } from '@/types/subtitle';
import { secondsToASSTime } from '@/utils/time';
import { BaseEncoder } from './base';

export class ASSEncoder extends BaseEncoder {
  private getScriptInfo(): string {
    return `[Script Info]
Title: Bilibili CC Subtitle
ScriptType: v4.00+
Collisions: Normal
PlayDepth: 0

`;
  }

  private getV4Styles(): string {
    const fontSize = this.options.fontSize || 20;
    const fontColor = this.options.fontColor || 'FFFFFF';
    const backgroundColor = this.options.backgroundColor || '000000';

    return `[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: BilibiliCC,SimHei,${fontSize},${fontColor},${fontColor},${fontColor},${backgroundColor},0,0,0,0,100,100,0,0,1,1,0,2,10,10,10,1

`;
  }

  private getEvents(subtitle: BCCSubtitle): string {
    const items = this.preprocessSubtitle(subtitle);
    const events: string[] = [];

    events.push('[Events]');
    events.push('Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text');

    items.forEach(item => {
      const startTime = secondsToASSTime(item.from);
      const endTime = secondsToASSTime(item.to);
      const text = this.assEscape(item.content);

      events.push(`Dialogue: 0,${startTime},${endTime},BilibiliCC,,0,0,0,,${text}`);
    });

    return events.join('\n');
  }

  private assEscape(text: string): string {
    return text
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\N')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;')
      .replace(/\{/g, '\\{')
      .replace(/}/g, '\\}');
  }

  encode(subtitle: BCCSubtitle): string {
    const parts = [
      this.getScriptInfo(),
      this.getV4Styles(),
      this.getEvents(subtitle)
    ];

    return parts.join('\n');
  }

  getExtension(): string {
    return 'ass';
  }

  getMimeType(): string {
    return 'text/plain';
  }
}