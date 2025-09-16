/**
 * 播放器模块导出
 */

import { PlayerDetector, playerDetector } from './detector';
import { BasePlayer } from './base';
import { LegacyPlayer } from './legacy';
import { Player2x } from './player2x';
import { Player315 } from './player315';
import { BangumiPlayer } from './bangumi';
import { PlayerVersion, PlayerConfig } from '@/types/player';

export * from './detector';
export * from './base';
export * from './legacy';
export * from './player2x';
export * from './player315';
export * from './bangumi';

/**
 * 播放器工厂
 */
export class PlayerFactory {
  private static playerClasses: Record<PlayerVersion, new (config: PlayerConfig) => BasePlayer> = {
    'legacy': LegacyPlayer,
    '2.x': Player2x,
    '3.14': Player315,
    '3.15': Player315, // 3.14 和 3.15 使用相同的适配器
    'bangumi': BangumiPlayer
  };

  static create(version: PlayerVersion, config: PlayerConfig): BasePlayer {
    const PlayerClass = this.playerClasses[version];
    if (!PlayerClass) {
      throw new Error(`Unsupported player version: ${version}`);
    }
    return new PlayerClass(config);
  }

  static async createForCurrentPage(): Promise<BasePlayer | null> {
    const version = playerDetector.detect();
    if (!version) {
      return null;
    }

    const config = playerDetector.getConfig();
    if (!config) {
      return null;
    }

    const player = this.create(version, config);
    await player.init();
    return player;
  }

  static getSupportedVersions(): PlayerVersion[] {
    return Object.keys(this.playerClasses) as PlayerVersion[];
  }
}

/**
 * 便捷函数：创建播放器
 */
export async function createPlayer(): Promise<BasePlayer | null> {
  return PlayerFactory.createForCurrentPage();
}