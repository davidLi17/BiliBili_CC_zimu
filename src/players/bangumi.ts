/**
 * 番剧播放器适配器
 */

import { BasePlayer } from './base';
import { PlayerConfig, VideoInfo } from '@/types/player';
import { BCCSubtitle } from '@/types/subtitle';
import { querySelector, getJSON } from '@/utils';

export class BangumiPlayer extends BasePlayer {
  constructor(config: PlayerConfig) {
    super(config);
  }

  async getVideoInfo(): Promise<VideoInfo> {
    try {
      // 从 window.__INITIAL_STATE__ 获取番剧信息
      const initialState = (window as any).__INITIAL_STATE__;
      if (initialState?.mediaInfo) {
        const mediaInfo = initialState.mediaInfo;
        const epInfo = initialState.epInfo;

        return {
          aid: epInfo?.aid,
          bvid: epInfo?.bvid,
          title: mediaInfo.title,
          duration: epInfo?.duration,
          cid: epInfo?.cid,
          episode: {
            ep_id: epInfo?.id,
            season_id: mediaInfo.season_id
          }
        };
      }

      // 从 URL 解析番剧信息
      const urlMatch = window.location.pathname.match(/\/bangumi\/play\/(ep|ss)(\d+)/);
      if (urlMatch) {
        const type = urlMatch[1];
        const id = urlMatch[2];

        // 获取番剧详情
        const apiUrl = type === 'ep'
          ? `https://api.bilibili.com/pgc/view/web/season?ep_id=${id}`
          : `https://api.bilibili.com/pgc/view/web/season?season_id=${id}`;

        const response = await getJSON(apiUrl);

        if (response.code === 0 && response.data) {
          const season = response.data;
          const currentEp = season.episodes?.find((ep: any) =>
            (type === 'ep' && ep.id.toString() === id) ||
            (type === 'ss' && ep.episode_status === 2)
          );

          if (currentEp) {
            return {
              aid: currentEp.aid,
              bvid: currentEp.bvid,
              title: season.title,
              duration: currentEp.duration,
              cid: currentEp.cid,
              episode: {
                ep_id: currentEp.id,
                season_id: season.season_id
              }
            };
          }
        }
      }

      throw new Error('Bangumi information not found');
    } catch (error) {
      console.error('Failed to get bangumi info:', error);
      throw new Error(`Failed to get bangumi information: ${error}`);
    }
  }

  async getSubtitles(): Promise<BCCSubtitle | null> {
    try {
      const videoInfo = await this.getVideoInfo();
      if (!videoInfo.cid) {
        throw new Error('CID not found');
      }

      // 获取字幕数据
      const subtitleUrl = `https://api.bilibili.com/x/player/wbi/v2?cid=${videoInfo.cid}&aid=${videoInfo.aid}&bvid=${videoInfo.bvid}`;
      const response = await getJSON(subtitleUrl);

      if (response.code === 0 && response.data?.subtitle?.subtitles?.length > 0) {
        const subtitleInfo = response.data.subtitle.subtitles[0];
        const subtitleUrl = subtitleInfo.subtitle_url;

        if (subtitleUrl) {
          const subtitleResponse = await getJSON(subtitleUrl);
          return subtitleResponse as BCCSubtitle;
        }
      }

      return null;
    } catch (error) {
      console.error('Failed to get subtitles:', error);
      return null;
    }
  }

  setSubtitle(subtitle: BCCSubtitle): void {
    // 番剧播放器不支持直接设置字幕
    console.warn('Bangumi player does not support setting subtitles directly');
  }

  enableSubtitle(): void {
    const subtitleButton = this.getSubtitleButton();
    if (subtitleButton) {
      subtitleButton.click();

      // 等待字幕面板出现
      setTimeout(() => {
        const subtitlePanel = querySelector('.squirtle-subtitle-select-list');
        if (subtitlePanel) {
          // 选择第一个字幕
          const firstSubtitle = subtitlePanel.querySelector('.squirtle-subtitle-select-list-item');
          if (firstSubtitle) {
            (firstSubtitle as HTMLElement).click();
          }
        }
      }, 100);
    }
  }

  disableSubtitle(): void {
    const subtitleButton = this.getSubtitleButton();
    if (subtitleButton) {
      // 检查是否已经启用字幕
      const isActive = subtitleButton.classList.contains('active') ||
                      subtitleButton.querySelector('.active') !== null;
      if (isActive) {
        subtitleButton.click();
      }
    }
  }
}