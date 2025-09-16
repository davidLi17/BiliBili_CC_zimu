/**
 * 旧版播放器适配器 (Legacy Player)
 */

import { BasePlayer } from './base';
import { PlayerConfig, VideoInfo } from '@/types/player';
import { BCCSubtitle } from '@/types/subtitle';
import { querySelector, getJSON } from '@/utils';

export class LegacyPlayer extends BasePlayer {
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
          duration: videoData.duration
        };
      }

      // 从 window.__NEXT_DATA__ 获取（新页面结构）
      const nextData = (window as any).__NEXT_DATA__;
      if (nextData?.props?.pageProps?.dehydratedState?.queries?.[0]?.state?.data) {
        const data = nextData.props.pageProps.dehydratedState.queries[0].state.data;
        return {
          aid: data.aid,
          bvid: data.bvid,
          title: data.title,
          duration: data.duration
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
        // 需要获取 CID
        const cid = await this.getCID(videoInfo.aid!, videoInfo.bvid!);
        videoInfo.cid = cid;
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

  private async getCID(aid: number, bvid: string): Promise<number> {
    try {
      const apiUrl = `https://api.bilibili.com/x/web-interface/view?aid=${aid}&bvid=${bvid}`;
      const response = await getJSON(apiUrl);

      if (response.code === 0 && response.data?.cid) {
        return response.data.cid;
      }

      throw new Error('CID not found');
    } catch (error) {
      throw new Error(`Failed to get CID: ${error}`);
    }
  }

  setSubtitle(subtitle: BCCSubtitle): void {
    // 旧版播放器不支持直接设置字幕
    console.warn('Legacy player does not support setting subtitles directly');
  }

  enableSubtitle(): void {
    const subtitleButton = this.getSubtitleButton();
    if (subtitleButton) {
      subtitleButton.click();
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