/**
 * 基础编码器接口
 */

import { SubtitleItem, BCCSubtitle, ConversionOptions } from '@/types/subtitle';

export abstract class BaseEncoder {
  protected options: ConversionOptions;

  constructor(options: ConversionOptions) {
    this.options = options;
  }

  /**
   * 编码字幕数据
   */
  abstract encode(subtitle: BCCSubtitle): string;

  /**
   * 获取文件扩展名
   */
  abstract getExtension(): string;

  /**
   * 获取 MIME 类型
   */
  abstract getMimeType(): string;

  /**
   * 格式化字幕项
   */
  protected formatSubtitleItem(item: SubtitleItem): string {
    return item.content;
  }

  /**
   * 清理重复字幕
   */
  protected removeDuplicateItems(items: SubtitleItem[]): SubtitleItem[] {
    if (!this.options.removeDuplicate) {
      return items;
    }

    const seen = new Set<string>();
    return items.filter(item => {
      const key = `${item.from}-${item.to}-${item.content}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  /**
   * 排序字幕项
   */
  protected sortSubtitleItems(items: SubtitleItem[]): SubtitleItem[] {
    return items.sort((a, b) => a.from - b.from);
  }

  /**
   * 预处理字幕数据
   */
  protected preprocessSubtitle(subtitle: BCCSubtitle): SubtitleItem[] {
    let items = [...subtitle.body];

    // 排序
    items = this.sortSubtitleItems(items);

    // 去重
    items = this.removeDuplicateItems(items);

    return items;
  }
}