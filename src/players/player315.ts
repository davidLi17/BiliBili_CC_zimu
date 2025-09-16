/**
 * 3.15+ 播放器适配器 (最新版)
 */

import { BasePlayer } from './base';
import { PlayerConfig, VideoInfo } from '@/types/player';
import { BCCSubtitle } from '@/types/subtitle';
import { querySelector, getJSON } from '@/utils';

export class Player315 extends BasePlayer {
  constructor(config: PlayerConfig) {
    super(config);
  }

  async getVideoInfo(): Promise<VideoInfo> {
    try {
      // 从 window.__INITIAL_STATE__ 获取视频信息
      const initialState = (window as any).__INITIAL_STATE__;
      if (initialState?.videoData) {
        const videoData = initialState.videoData;
        return {
          aid: videoData.aid,
          bvid: videoData.bvid,
          title: videoData.title,
          duration: videoData.duration,
          cid: videoData.cid || videoData.pages?.[0]?.cid
        };
      }

      // 从 window.__NEXT_DATA__ 获取（Next.js 页面）
      const nextData = (window as any).__NEXT_DATA__;
      if (nextData?.props?.pageProps?.dehydratedState?.queries?.[0]?.state?.data) {
        const data = nextData.props.pageProps.dehydratedState.queries[0].state.data;
        return {
          aid: data.aid,
          bvid: data.bvid,
          title: data.title,
          duration: data.duration,
          cid: data.cid
        };
      }

      // 从播放器 API 获取
      const player = (window as any).player;
      if (player?.getVideoInfo) {
        const info = player.getVideoInfo();
        return {
          aid: info.aid,
          bvid: info.bvid,
          title: info.title,
          duration: info.duration,
          cid: info.cid
        };
      }

      throw new Error('Video information not found');
    } catch (error) {
      console.error('Failed to get video info:', error);
      throw new Error(`Failed to get video information: ${error}`);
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
    try {
      // 使用现代播放器 API
      const player = (window as any).player || (window as any).__player__;
      if (player?.setSubtitle) {
        player.setSubtitle(subtitle);
      } else {
        // 尝试通过消息传递设置字幕
        const message = {
          type: 'SET_SUBTITLE',
          data: subtitle
        };
        window.postMessage(message, '*');
      }
    } catch (error) {
      console.error('Failed to set subtitle:', error);
    }
  }

  enableSubtitle(): void {
    const subtitleButton = this.getSubtitleButton();
    if (subtitleButton) {
      subtitleButton.click();

      // 等待字幕面板出现并选择字幕
      setTimeout(() => {
        const subtitlePanel = querySelector('.bpx-player-subtitle-setting-panel');
        if (subtitlePanel) {
          // 选择第一个字幕
          const firstSubtitle = subtitlePanel.querySelector('.bpx-player-subtitle-menu-item');
          if (firstSubtitle) {
            (firstSubtitle as HTMLElement).click();
          }
        }
      }, 200);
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