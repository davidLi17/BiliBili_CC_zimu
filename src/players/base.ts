/**
 * 播放器基类
 */

import { PlayerAPI, PlayerConfig, VideoInfo } from '@/types/player';
import { BCCSubtitle } from '@/types/subtitle';
import { querySelector, waitForElement } from '@/utils/dom';

export abstract class BasePlayer implements PlayerAPI {
  protected config: PlayerConfig;
  protected container: HTMLElement | null = null;
  protected subtitleButton: HTMLElement | null = null;

  constructor(config: PlayerConfig) {
    this.config = config;
  }

  /**
   * 初始化播放器
   */
  async init(): Promise<void> {
    try {
      this.container = await waitForElement(this.config.selectors.playerContainer);
      this.subtitleButton = await waitForElement(this.config.selectors.subtitleButton);
    } catch (error) {
      throw new Error(`Failed to initialize player ${this.config.version}: ${error}`);
    }
  }

  /**
   * 获取视频信息
   */
  abstract getVideoInfo(): Promise<VideoInfo>;

  /**
   * 获取字幕数据
   */
  abstract getSubtitles(): Promise<BCCSubtitle | null>;

  /**
   * 设置字幕
   */
  abstract setSubtitle(subtitle: BCCSubtitle): void;

  /**
   * 启用字幕
   */
  abstract enableSubtitle(): void;

  /**
   * 禁用字幕
   */
  abstract disableSubtitle(): void;

  /**
   * 获取播放器容器
   */
  getContainer(): HTMLElement | null {
    return this.container;
  }

  /**
   * 获取字幕按钮
   */
  getSubtitleButton(): HTMLElement | null {
    return this.subtitleButton;
  }

  /**
   * 检查元素是否存在
   */
  protected hasElement(selector: string): boolean {
    return !!querySelector(selector, this.container || document);
  }

  /**
   * 等待元素出现
   */
  protected waitForElement(selector: string, timeout = 5000): Promise<HTMLElement> {
    return waitForElement(selector, timeout, this.container || document);
  }

  /**
   * 获取配置
   */
  getConfig(): PlayerConfig {
    return this.config;
  }

  /**
   * 检查功能支持
   */
  hasFeature(feature: keyof PlayerConfig['features']): boolean {
    return this.config.features[feature];
  }
}