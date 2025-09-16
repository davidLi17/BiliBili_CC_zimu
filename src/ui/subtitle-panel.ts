/**
 * 字幕下载面板组件
 */

import { Dialog } from './dialog';
import { SubtitleFormat, BCCSubtitle, ConversionOptions } from '@/types/subtitle';
import { EncoderFactory } from '@/encoder';
import { downloadFile, copyToClipboard, generateFilename, getMimeType } from '@/utils/file';
import { showCopySuccess, showCopyError, showSuccess, showError } from './toast';
import { createElement, setElement } from '@/utils/dom';

export class SubtitlePanel {
  private dialog: Dialog;
  private subtitle: BCCSubtitle;
  private videoTitle: string;
  private copyButton: HTMLElement | null = null;
  private formatSelect: HTMLSelectElement | null = null;
  private currentFormat: SubtitleFormat = 'srt';

  constructor(subtitle: BCCSubtitle, videoTitle: string) {
    this.subtitle = subtitle;
    this.videoTitle = videoTitle;
    this.dialog = this.createDialog();
  }

  private createDialog(): Dialog {
    const dialog = new Dialog({
      title: '下载字幕',
      width: '600px',
      height: '400px',
      position: 'center'
    });

    // 创建面板内容
    const content = this.createContent();
    dialog.setContent(content);

    // 添加按钮
    this.addButtons(dialog);

    return dialog;
  }

  private createContent(): HTMLElement {
    const container = createElement('div', {
      style: `
        display: flex;
        flex-direction: column;
        height: 100%;
        gap: 16px;
      `
    });

    // 格式选择区域
    const formatSection = createElement('div', {
      style: `
        display: flex;
        align-items: center;
        gap: 12px;
      `
    }, container);

    createElement('label', {
      innerText: '字幕格式：',
      style: `
        font-weight: 500;
        color: #333;
      `
    }, formatSection);

    this.formatSelect = createElement('select', {
      style: `
        padding: 8px 12px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 14px;
        background: #fff;
        cursor: pointer;
      `
    }, formatSection) as HTMLSelectElement;

    // 添加格式选项
    const formats: SubtitleFormat[] = ['bcc', 'srt', 'ass', 'lrc', 'vtt', 'txt'];
    formats.forEach(format => {
      const option = createElement('option', {
        value: format,
        innerText: format.toUpperCase()
      }, this.formatSelect!);

      if (format === 'srt') {
        option.selected = true;
      }
    });

    // 预览区域
    const previewSection = createElement('div', {
      style: `
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
      `
    }, container);

    createElement('label', {
      innerText: '预览：',
      style: `
        font-weight: 500;
        color: #333;
      `
    }, previewSection);

    const previewArea = createElement('textarea', {
      style: `
        flex: 1;
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-family: monospace;
        font-size: 12px;
        resize: none;
        background: #f8f9fa;
      `
    }, previewSection);

    // 事件监听
    this.formatSelect!.addEventListener('change', () => {
      this.currentFormat = this.formatSelect!.value as SubtitleFormat;
      this.updatePreview(previewArea as HTMLTextAreaElement);
    });

    // 初始预览
    this.updatePreview(previewArea as HTMLTextAreaElement);

    return container;
  }

  private updatePreview(textarea: HTMLTextAreaElement): void {
    try {
      const encoder = EncoderFactory.create(this.currentFormat, { format: this.currentFormat });
      const content = encoder.encode(this.subtitle);
      const preview = content.substring(0, 1000) + (content.length > 1000 ? '...' : '');
      textarea.value = preview;
    } catch (error) {
      textarea.value = '预览失败：' + (error as Error).message;
    }
  }

  private addButtons(dialog: Dialog): void {
    // 复制按钮
    this.copyButton = createElement('button', {
      innerText: '复制字幕',
      title: '复制当前格式的字幕内容到剪贴板',
      style: `
        height: 32px;
        margin-right: 8px;
        background: #00a1d6;
        color: #fff;
        border: none;
        padding: 0 16px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s ease;
      `,
      onclick: () => this.copySubtitle()
    });

    dialog.getFooter().appendChild(this.copyButton);

    // 下载按钮
    const downloadButton = createElement('button', {
      innerText: '下载',
      title: '下载当前格式的字幕文件',
      style: `
        height: 32px;
        margin-right: 8px;
        background: #28a745;
        color: #fff;
        border: none;
        padding: 0 16px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s ease;
      `,
      onclick: () => this.downloadSubtitle()
    });

    dialog.getFooter().appendChild(downloadButton);

    // 在新标签页打开按钮
    const openButton = createElement('button', {
      innerText: '在新标签页中打开',
      title: '在新标签页中打开字幕内容',
      style: `
        height: 32px;
        margin-right: 8px;
        background: #6c757d;
        color: #fff;
        border: none;
        padding: 0 16px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s ease;
      `,
      onclick: () => this.openInNewTab()
    });

    dialog.getFooter().appendChild(openButton);

    // 取消按钮
    const cancelButton = createElement('button', {
      innerText: '取消',
      style: `
        height: 32px;
        background: #fff;
        color: #333;
        border: 1px solid #ddd;
        padding: 0 16px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s ease;
      `,
      onclick: () => dialog.close()
    });

    dialog.getFooter().appendChild(cancelButton);
  }

  private async copySubtitle(): Promise<void> {
    if (!this.copyButton) return;

    try {
      const encoder = EncoderFactory.create(this.currentFormat, { format: this.currentFormat });
      const content = encoder.encode(this.subtitle);

      const success = await copyToClipboard(content);

      if (success) {
        // 显示复制成功状态
        const originalText = this.copyButton.innerText;
        const originalBackground = this.copyButton.style.background;

        setElement(this.copyButton, {
          innerText: '已复制!',
          style: this.copyButton.style.cssText.replace('#00a1d6', '#28a745')
        });

        // 1.5秒后恢复
        setTimeout(() => {
          setElement(this.copyButton!, {
            innerText: originalText,
            style: originalBackground
          });
        }, 1500);

        showCopySuccess();
      } else {
        showCopyError();
      }
    } catch (error) {
      console.error('Failed to copy subtitle:', error);
      showCopyError();
    }
  }

  private downloadSubtitle(): void {
    try {
      const encoder = EncoderFactory.create(this.currentFormat, { format: this.currentFormat });
      const content = encoder.encode(this.subtitle);
      const filename = generateFilename(this.videoTitle, this.currentFormat);
      const mimeType = getMimeType(this.currentFormat);

      downloadFile(content, filename, mimeType);
      showSuccess(`字幕已下载：${filename}`);
    } catch (error) {
      console.error('Failed to download subtitle:', error);
      showError('下载失败：' + (error as Error).message);
    }
  }

  private openInNewTab(): void {
    try {
      const encoder = EncoderFactory.create(this.currentFormat, { format: this.currentFormat });
      const content = encoder.encode(this.subtitle);
      const mimeType = getMimeType(this.currentFormat);

      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);

      window.open(url, '_blank');

      // 清理 URL 对象
      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);
    } catch (error) {
      console.error('Failed to open in new tab:', error);
      showError('打开失败：' + (error as Error).message);
    }
  }

  /**
   * 显示面板
   */
  show(): Promise<void> {
    return this.dialog.show();
  }

  /**
   * 关闭面板
   */
  close(): void {
    this.dialog.close();
  }
}

/**
 * 便捷函数：显示字幕下载面板
 */
export function showSubtitlePanel(subtitle: BCCSubtitle, videoTitle: string): Promise<void> {
  const panel = new SubtitlePanel(subtitle, videoTitle);
  return panel.show();
}