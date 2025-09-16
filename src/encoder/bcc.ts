/**
 * BCC 格式编码器
 */

import { BCCSubtitle, ConversionOptions } from '@/types/subtitle';
import { BaseEncoder } from './base';

export class BCCEncoder extends BaseEncoder {
  constructor(options: ConversionOptions) {
    super(options);
  }

  encode(subtitle: BCCSubtitle): string {
    // BCC 格式直接返回 JSON
    return JSON.stringify(subtitle, null, 2);
  }

  getExtension(): string {
    return 'bcc';
  }

  getMimeType(): string {
    return 'application/json';
  }
}