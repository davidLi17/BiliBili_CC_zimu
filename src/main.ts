/**
 * Bilibili CC字幕工具 - 主入口
 */

import { createPlayer } from '@/players';
import { showSubtitlePanel } from '@/ui/subtitle-panel';
import { showToast, showSuccess, showError } from '@/ui/toast';
import { STYLES } from '@/ui/styles';
import { VideoInfo, BCCSubtitle, SubtitleFormat } from '@/types';
import { downloadFile, generateFilename, getMimeType, copyToClipboard } from '@/utils/file';
import { EncoderFactory } from '@/encoder';

/**
 * 主应用类
 */
export class BilibiliSubtitleTool {
  private player: any = null;
  private isEnabled = false;
  private subtitleButton: HTMLElement | null = null;
  private settingPanel: HTMLElement | null = null;
  private styleElement: HTMLStyleElement | null = null;
  private currentVideoInfo: VideoInfo | null = null;
  private currentSubtitle: BCCSubtitle | null = null;
  private config = {
    autoDownload: false,
    defaultFormat: 'srt' as SubtitleFormat,
    showPreview: true,
    enableCopy: true
  };

  constructor() {
    this.init();
  }

  /**
   * 初始化应用
   */
  private async init(): Promise<void> {
    try {
      // 等待页面加载完成
      if (document.readyState === 'loading') {
        await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve));
      }

      // 等待播放器加载
      await this.waitForPlayer();

      // 初始化播放器
      await this.initializePlayer();

      // 注入样式
      this.injectStyles();

      // 创建UI
      this.createUI();

      // 监听播放器变化
      this.setupPlayerWatcher();

      this.isEnabled = true;
      console.log('Bilibili CC字幕工具已初始化');

    } catch (error) {
      console.error('初始化失败:', error);
      showError('字幕工具初始化失败');
    }
  }

  /**
   * 等待播放器加载
   */
  private async waitForPlayer(): Promise<void> {
    const maxRetries = 20;
    let retries = 0;

    while (retries < maxRetries) {
      const player = await createPlayer();
      if (player) {
        this.player = player;
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 1000));
      retries++;
    }

    throw new Error('等待播放器超时');
  }

  /**
   * 初始化播放器
   */
  private async initializePlayer(): Promise<void> {
    if (!this.player) {
      throw new Error('播放器未找到');
    }

    try {
      // 获取视频信息
      this.currentVideoInfo = await this.player.getVideoInfo();

      // 获取字幕信息
      this.currentSubtitle = await this.player.getSubtitles();

      console.log('播放器初始化完成:', {
        videoInfo: this.currentVideoInfo,
        hasSubtitle: !!this.currentSubtitle
      });

    } catch (error) {
      console.error('播放器初始化失败:', error);
      throw error;
    }
  }

  /**
   * 注入样式
   */
  private injectStyles(): void {
    this.styleElement = document.createElement('style');
    this.styleElement.textContent = STYLES;
    document.head.appendChild(this.styleElement);
  }

  /**
   * 创建UI
   */
  private createUI(): void {
    if (!this.player) return;

    const container = this.player.getContainer();
    if (!container) return;

    // 创建字幕按钮
    this.createSubtitleButton(container);

    // 创建设置面板
    this.createSettingPanel(container);
  }

  /**
   * 创建字幕按钮
   */
  private createSubtitleButton(container: HTMLElement): void {
    // 查找合适的位置插入按钮
    const targetElement = this.findTargetElement(container);
    if (!targetElement) return;

    this.subtitleButton = document.createElement('div');
    this.subtitleButton.className = 'bilibili-cc-subtitle-btn';
    this.subtitleButton.innerHTML = `
      <button title="CC字幕工具">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
        <span>字幕</span>
      </button>
    `;

    // 添加点击事件
    this.subtitleButton.addEventListener('click', (event) => {
      event.stopPropagation();
      this.toggleSettingPanel();
    });

    targetElement.appendChild(this.subtitleButton);
  }

  /**
   * 查找目标元素
   */
  private findTargetElement(container: HTMLElement): HTMLElement | null {
    // 尝试多个选择器
    const selectors = [
      '.bilibili-player-video-btn-quality',
      '.bpx-player-ctrl-setting',
      '.squirtle-quality-wrap',
      '.bilibili-player-video-btn-danmaku',
      '.bpx-player-ctrl-dm'
    ];

    for (const selector of selectors) {
      const element = container.querySelector(selector) as HTMLElement;
      if (element) {
        return element;
      }
    }

    return null;
  }

  /**
   * 创建设置面板
   */
  private createSettingPanel(container: HTMLElement): void {
    this.settingPanel = document.createElement('div');
    this.settingPanel.className = 'bilibili-cc-subtitle-setting-panel';
    this.settingPanel.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <input type="checkbox" id="cc-auto-download" ${this.config.autoDownload ? 'checked' : ''}>
          <label for="cc-auto-download">自动下载</label>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <label>默认格式:</label>
          <select id="cc-default-format" style="flex: 1;">
                <option value="srt">SRT</option>
            <option value="ass">ASS</option>
            <option value="bcc">BCC</option>
            <option value="lrc">LRC</option>
            <option value="vtt">VTT</option>
            <option value="txt">TXT</option>
          </select>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <input type="checkbox" id="cc-show-preview" ${this.config.showPreview ? 'checked' : ''}>
          <label for="cc-show-preview">显示预览</label>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <input type="checkbox" id="cc-enable-copy" ${this.config.enableCopy ? 'checked' : ''}>
          <label for="cc-enable-copy">启用复制功能</label>
        </div>
        <div style="display: flex; gap: 8px; margin-top: 8px;">
          <button id="cc-download-btn" style="flex: 1; padding: 8px; background: #00a1d6; color: white; border: none; border-radius: 4px; cursor: pointer;">
            下载字幕
          </button>
          <button id="cc-copy-btn" style="flex: 1; padding: 8px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer;">
            复制字幕
          </button>
        </div>
      </div>
    `;

    if (this.subtitleButton) {
      this.subtitleButton.appendChild(this.settingPanel);
    }

    this.setupPanelEvents();
  }

  /**
   * 设置面板事件
   */
  private setupPanelEvents(): void {
    if (!this.settingPanel) return;

    // 配置变更事件
    const autoDownloadCheckbox = this.settingPanel.querySelector('#cc-auto-download') as HTMLInputElement;
    const defaultFormatSelect = this.settingPanel.querySelector('#cc-default-format') as HTMLSelectElement;
    const showPreviewCheckbox = this.settingPanel.querySelector('#cc-show-preview') as HTMLInputElement;
    const enableCopyCheckbox = this.settingPanel.querySelector('#cc-enable-copy') as HTMLInputElement;
    const downloadBtn = this.settingPanel.querySelector('#cc-download-btn') as HTMLButtonElement;
    const copyBtn = this.settingPanel.querySelector('#cc-copy-btn') as HTMLButtonElement;

    autoDownloadCheckbox?.addEventListener('change', () => {
      this.config.autoDownload = autoDownloadCheckbox.checked;
      this.saveConfig();
    });

    defaultFormatSelect?.addEventListener('change', () => {
      this.config.defaultFormat = defaultFormatSelect.value as any;
      this.saveConfig();
    });

    showPreviewCheckbox?.addEventListener('change', () => {
      this.config.showPreview = showPreviewCheckbox.checked;
      this.saveConfig();
    });

    enableCopyCheckbox?.addEventListener('change', () => {
      this.config.enableCopy = enableCopyCheckbox.checked;
      this.saveConfig();
    });

    downloadBtn?.addEventListener('click', () => {
      this.handleDownload();
    });

    copyBtn?.addEventListener('click', () => {
      this.handleCopy();
    });

    // 点击外部关闭面板
    document.addEventListener('click', (event) => {
      if (this.settingPanel && this.isSettingPanelVisible()) {
        const target = event.target as HTMLElement;
        if (!this.settingPanel.contains(target) && !this.subtitleButton?.contains(target)) {
          this.hideSettingPanel();
        }
      }
    });
  }

  /**
   * 切换设置面板显示状态
   */
  private toggleSettingPanel(): void {
    if (this.isSettingPanelVisible()) {
      this.hideSettingPanel();
    } else {
      this.showSettingPanel();
    }
  }

  /**
   * 显示设置面板
   */
  private showSettingPanel(): void {
    if (this.settingPanel) {
      this.settingPanel.classList.add('show');
    }
  }

  /**
   * 隐藏设置面板
   */
  private hideSettingPanel(): void {
    if (this.settingPanel) {
      this.settingPanel.classList.remove('show');
    }
  }

  /**
   * 检查设置面板是否可见
   */
  private isSettingPanelVisible(): boolean {
    return this.settingPanel?.classList.contains('show') || false;
  }

  /**
   * 处理下载
   */
  private async handleDownload(): Promise<void> {
    try {
      if (!this.currentSubtitle) {
        showError('暂无字幕数据');
        return;
      }

      const encoder = EncoderFactory.create(this.config.defaultFormat, {
        format: this.config.defaultFormat
      });
      const content = encoder.encode(this.currentSubtitle);
      const filename = generateFilename(
        this.currentVideoInfo?.title || 'subtitle',
        this.config.defaultFormat
      );
      const mimeType = getMimeType(this.config.defaultFormat);

      downloadFile(content, filename, mimeType);
      showSuccess(`字幕已下载：${filename}`);

    } catch (error) {
      console.error('下载失败:', error);
      showError('下载失败：' + (error as Error).message);
    }
  }

  /**
   * 处理复制
   */
  private async handleCopy(): Promise<void> {
    try {
      if (!this.currentSubtitle) {
        showError('暂无字幕数据');
        return;
      }

      if (!this.config.enableCopy) {
        showError('复制功能已禁用，请在设置中启用');
        return;
      }

      const encoder = EncoderFactory.create(this.config.defaultFormat, {
        format: this.config.defaultFormat
      });
      const content = encoder.encode(this.currentSubtitle);

      const success = await copyToClipboard(content);
      if (success) {
        showSuccess('已复制到剪贴板');
      } else {
        showError('复制失败，请手动复制');
      }

    } catch (error) {
      console.error('复制失败:', error);
      showError('复制失败，请手动复制');
    }
  }

  /**
   * 显示下载面板
   */
  private async showDownloadPanel(): Promise<void> {
    if (!this.currentSubtitle || !this.currentVideoInfo) {
      showError('暂无字幕数据');
      return;
    }

    try {
      await showSubtitlePanel(this.currentSubtitle, this.currentVideoInfo.title || '未知视频');
    } catch (error) {
      console.error('显示下载面板失败:', error);
      showError('显示下载面板失败');
    }
  }

  /**
   * 设置播放器监听器
   */
  private setupPlayerWatcher(): void {
    // 监听播放器变化
    const observer = new MutationObserver(() => {
      this.onPlayerChange();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // 监听页面URL变化
    let lastUrl = location.href;
    new MutationObserver(() => {
      const currentUrl = location.href;
      if (currentUrl !== lastUrl) {
        lastUrl = currentUrl;
        this.onPageChange();
      }
    }).observe(document, { subtree: true, childList: true });
  }

  /**
   * 播放器变化处理
   */
  private async onPlayerChange(): Promise<void> {
    // 重新检测播放器
    const newPlayer = await createPlayer();
    if (newPlayer && newPlayer !== this.player) {
      this.player = newPlayer;
      await this.initializePlayer();
      this.updateUI();
    }
  }

  /**
   * 页面变化处理
   */
  private async onPageChange(): Promise<void> {
    // 延迟执行，等待新页面加载
    setTimeout(async () => {
      await this.onPlayerChange();
    }, 2000);
  }

  /**
   * 更新UI
   */
  private updateUI(): void {
    // 重新创建UI元素
    if (this.subtitleButton) {
      this.subtitleButton.remove();
    }
    if (this.settingPanel) {
      this.settingPanel.remove();
    }

    if (this.player) {
      this.createUI();
    }
  }

  /**
   * 保存配置
   */
  private saveConfig(): void {
    localStorage.setItem('bilibili-cc-config', JSON.stringify(this.config));
  }

  /**
   * 加载配置
   */
  private loadConfig(): void {
    try {
      const saved = localStorage.getItem('bilibili-cc-config');
      if (saved) {
        const parsed = JSON.parse(saved);
        this.config = { ...this.config, ...parsed };
      }
    } catch (error) {
      console.warn('加载配置失败:', error);
    }
  }

  /**
   * 销毁应用
   */
  destroy(): void {
    this.isEnabled = false;

    if (this.styleElement) {
      this.styleElement.remove();
    }

    if (this.subtitleButton) {
      this.subtitleButton.remove();
    }

    // 清理其他资源...
  }
}

/**
 * 初始化应用
 */
function initApp(): void {
  // 确保在B站页面运行
  if (!window.location.hostname.includes('bilibili.com')) {
    return;
  }

  // 避免重复初始化
  if ((window as any).__BILIBILI_CC_TOOL__) {
    return;
  }

  // 创建应用实例
  const app = new BilibiliSubtitleTool();
  (window as any).__BILIBILI_CC_TOOL__ = app;

  console.log('Bilibili CC字幕工具已加载');
}

// 初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// 导出供测试使用（仅在非生产环境导出）
if (process.env.NODE_ENV !== 'production') {
  (window as any).BilibiliSubtitleTool = BilibiliSubtitleTool;
}