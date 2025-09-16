/**
 * 字幕编码器工厂和导出
 */

import { SubtitleFormat, ConversionOptions, BCCSubtitle } from '@/types/subtitle';
import { BaseEncoder } from './base';
import { BCCEncoder } from './bcc';
import { SRTEncoder } from './srt';
import { ASSEncoder } from './ass';
import { LRCEncoder } from './lrc';
import { VTTEncoder } from './vtt';
import { TXTEncoder } from './txt';

export * from './base';
export * from './bcc';
export * from './srt';
export * from './ass';
export * from './lrc';
export * from './vtt';
export * from './txt';

/**
 * 编码器工厂
 */
export class EncoderFactory {
  private static encoders: Record<SubtitleFormat, new (options: ConversionOptions) => BaseEncoder> = {
    bcc: BCCEncoder,
    srt: SRTEncoder,
    ass: ASSEncoder,
    lrc: LRCEncoder,
    vtt: VTTEncoder,
    txt: TXTEncoder
  };

  static create(format: SubtitleFormat, options: ConversionOptions): BaseEncoder {
    const EncoderClass = this.encoders[format];
    if (!EncoderClass) {
      throw new Error(`Unsupported format: ${format}`);
    }
    return new EncoderClass(options);
  }

  static getSupportedFormats(): SubtitleFormat[] {
    return Object.keys(this.encoders) as SubtitleFormat[];
  }

  static isSupportedFormat(format: string): format is SubtitleFormat {
    return format in this.encoders;
  }
}

/**
 * 便捷函数：编码字幕
 */
export function encodeSubtitle(
  subtitle: BCCSubtitle,
  format: SubtitleFormat,
  options: ConversionOptions = { format }
): string {
  const encoder = EncoderFactory.create(format, options);
  return encoder.encode(subtitle);
}

/**
 * 便捷函数：批量编码字幕
 */
export function encodeSubtitleToMultipleFormats(
  subtitle: BCCSubtitle,
  formats: SubtitleFormat[],
  options: Partial<ConversionOptions> = {}
): Record<SubtitleFormat, string> {
  const results: Record<SubtitleFormat, string> = {} as any;

  formats.forEach(format => {
    try {
      const formatOptions: ConversionOptions = {
        format,
        ...options
      };
      results[format] = encodeSubtitle(subtitle, format, formatOptions);
    } catch (error) {
      console.error(`Failed to encode subtitle to ${format}:`, error);
      throw error;
    }
  });

  return results;
}