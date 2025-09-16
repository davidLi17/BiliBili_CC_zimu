/**
 * 播放器版本检测器
 */

import { PlayerVersion, PlayerConfig } from '@/types/player';
import { querySelector } from '@/utils/dom';

/**
 * 播放器检测规则
 */
const PLAYER_DETECTION_RULES: Record<PlayerVersion, () => boolean> = {
  'legacy': () => {
    // 检测旧版播放器
    return !!querySelector('.bilibili-player-video-btn-color');
  },
  '2.x': () => {
    // 检测 2.x 播放器
    return !!querySelector('.bilibili-player-video-danmaku-setting');
  },
  '3.14': () => {
    // 检测 3.14 播放器
    return !!querySelector('.bpx-player-ctrl-subtitle-major-content');
  },
  '3.15': () => {
    // 检测 3.15+ 播放器
    return !!querySelector('.bpx-player-ctrl-subtitle-major-content') &&
           !!querySelector('.bpx-player-ctrl-setting');
  },
  'bangumi': () => {
    // 检测番剧播放器
    return !!querySelector('.squirtle-subtitle-wrap');
  }
};

/**
 * 播放器配置映射
 */
const PLAYER_CONFIGS: Record<PlayerVersion, PlayerConfig> = {
  'legacy': {
    version: 'legacy',
    selectors: {
      playerContainer: '.bilibili-player-area',
      subtitleButton: '.bilibili-player-video-btn-subtitle',
      subtitlePanel: '.bilibili-player-video-subtitle-setting-lan',
      qualityButton: '.bilibili-player-video-btn-quality',
      subtitleContainer: '.bilibili-player-video-subtitle > div'
    },
    features: {
      supportsNativeSubtitle: false,
      supportsCustomUI: true,
      apiAvailable: false
    }
  },
  '2.x': {
    version: '2.x',
    selectors: {
      playerContainer: '.bilibili-player-area',
      subtitleButton: '.bilibili-player-video-btn-subtitle',
      subtitlePanel: '.bilibili-player-video-subtitle-setting-lan',
      qualityButton: '.bilibili-player-video-btn-quality',
      subtitleContainer: '.bilibili-player-video-subtitle > div'
    },
    features: {
      supportsNativeSubtitle: true,
      supportsCustomUI: true,
      apiAvailable: true
    }
  },
  '3.14': {
    version: '3.14',
    selectors: {
      playerContainer: '.bpx-player-container',
      subtitleButton: '.bpx-player-ctrl-subtitle-major-content',
      subtitlePanel: '.bpx-player-subtitle-setting-panel',
      qualityButton: '.bpx-player-ctrl-quality',
      subtitleContainer: '.bpx-player-subtitle'
    },
    features: {
      supportsNativeSubtitle: true,
      supportsCustomUI: true,
      apiAvailable: true
    }
  },
  '3.15': {
    version: '3.15',
    selectors: {
      playerContainer: '.bpx-player-container',
      subtitleButton: '.bpx-player-ctrl-subtitle-major-content',
      subtitlePanel: '.bpx-player-subtitle-setting-panel',
      qualityButton: '.bpx-player-ctrl-setting',
      subtitleContainer: '.bpx-player-subtitle'
    },
    features: {
      supportsNativeSubtitle: true,
      supportsCustomUI: true,
      apiAvailable: true
    }
  },
  'bangumi': {
    version: 'bangumi',
    selectors: {
      playerContainer: '.squirtle-player-container',
      subtitleButton: '.squirtle-subtitle-wrap',
      subtitlePanel: '.squirtle-subtitle-select-list',
      qualityButton: '.squirtle-quality-wrap',
      subtitleContainer: '.squirtle-subtitle-content'
    },
    features: {
      supportsNativeSubtitle: true,
      supportsCustomUI: false,
      apiAvailable: false
    }
  }
};

/**
 * 播放器检测器
 */
export class PlayerDetector {
  private currentVersion: PlayerVersion | null = null;
  private currentConfig: PlayerConfig | null = null;

  /**
   * 检测当前播放器版本
   */
  detect(): PlayerVersion | null {
    const versions = Object.keys(PLAYER_DETECTION_RULES) as PlayerVersion[];

    for (const version of versions) {
      try {
        if (PLAYER_DETECTION_RULES[version]()) {
          this.currentVersion = version;
          this.currentConfig = PLAYER_CONFIGS[version];
          return version;
        }
      } catch (error) {
        console.warn(`Failed to detect player version ${version}:`, error);
      }
    }

    return null;
  }

  /**
   * 获取当前播放器配置
   */
  getConfig(): PlayerConfig | null {
    if (!this.currentConfig) {
      this.detect();
    }
    return this.currentConfig;
  }

  /**
   * 获取当前播放器版本
   */
  getVersion(): PlayerVersion | null {
    return this.currentVersion;
  }

  /**
   * 等待播放器加载
   */
  async waitForPlayer(timeout = 10000): Promise<PlayerVersion | null> {
    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      const version = this.detect();
      if (version) {
        return version;
      }

      // 等待 500ms 再重试
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    return null;
  }

  /**
   * 检查是否是支持的播放器
   */
  isSupported(): boolean {
    return this.detect() !== null;
  }

  /**
   * 获取所有支持的播放器版本
   */
  getSupportedVersions(): PlayerVersion[] {
    return Object.keys(PLAYER_CONFIGS) as PlayerVersion[];
  }

  /**
   * 重置检测状态
   */
  reset(): void {
    this.currentVersion = null;
    this.currentConfig = null;
  }
}

/**
 * 全局播放器检测器实例
 */
export const playerDetector = new PlayerDetector();