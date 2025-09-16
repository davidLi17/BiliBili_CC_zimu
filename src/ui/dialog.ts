/**
 * 对话框组件
 */

import { DialogConfig, ButtonConfig } from '@/types/ui';
import { createElement, setElement, addEventListener } from '@/utils/dom';

export class Dialog {
  private container: HTMLElement;
  private overlay: HTMLElement;
  private content: HTMLElement;
  private titleElement: HTMLElement;
  private body: HTMLElement;
  private footer: HTMLElement;
  private config: DialogConfig;
  private isOpen = false;
  private resolvePromise?: (value: any) => void;
  private rejectPromise?: (reason: any) => void;

  constructor(config: DialogConfig) {
    this.config = {
      title: '',
      width: '500px',
      height: 'auto',
      position: 'center',
      draggable: false,
      resizable: false,
      ...config
    };

    this.container = this.createDialog();
    this.overlay = this.container.querySelector('.dialog-overlay') as HTMLElement;
    this.content = this.container.querySelector('.dialog-content') as HTMLElement;
    this.titleElement = this.container.querySelector('.dialog-title') as HTMLElement;
    this.body = this.container.querySelector('.dialog-body') as HTMLElement;
    this.footer = this.container.querySelector('.dialog-footer') as HTMLElement;

    this.setupEventListeners();
  }

  private createDialog(): HTMLElement {
    const container = createElement('div', {
      className: 'bilibili-cc-dialog',
      style: 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 999999; display: none;'
    });

    const overlay = createElement('div', {
      className: 'dialog-overlay',
      style: 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5);'
    }, container);

    const content = createElement('div', {
      className: 'dialog-content',
      style: `
        position: relative;
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        width: ${this.config.width};
        height: ${this.config.height};
        max-width: 90vw;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        ${this.getPositionStyle()}
      `
    }, container);

    // 标题栏
    const header = createElement('div', {
      className: 'dialog-header',
      style: `
        padding: 16px 20px;
        border-bottom: 1px solid #e0e0e0;
        display: flex;
        align-items: center;
        justify-content: space-between;
      `
    }, content);

    this.titleElement = createElement('h3', {
      className: 'dialog-title',
      style: `
        margin: 0;
        font-size: 18px;
        font-weight: 500;
        color: #333;
      `,
      innerText: this.config.title
    }, header);

    const closeButton = createElement('button', {
      className: 'dialog-close',
      style: `
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #999;
        padding: 0;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
      `,
      innerHTML: '&times;',
      onclick: () => this.close()
    }, header);

    // 内容区域
    this.body = createElement('div', {
      className: 'dialog-body',
      style: `
        flex: 1;
        padding: 20px;
        overflow: auto;
      `
    }, content);

    // 底部按钮区域
    this.footer = createElement('div', {
      className: 'dialog-footer',
      style: `
        padding: 16px 20px;
        border-top: 1px solid #e0e0e0;
        display: flex;
        justify-content: flex-end;
        gap: 12px;
      `
    }, content);

    return container;
  }

  private getPositionStyle(): string {
    switch (this.config.position) {
      case 'center':
        return `
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        `;
      case 'top':
        return `
          position: absolute;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
        `;
      case 'bottom':
        return `
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
        `;
      default:
        return '';
    }
  }

  private setupEventListeners(): void {
    // 点击遮罩关闭
    addEventListener(this.overlay, 'click', () => {
      this.close();
    });

    // 阻止内容区域点击事件冒泡
    addEventListener(this.content, 'click', (event) => {
      event.stopPropagation();
    });

    // ESC 键关闭
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });
  }

  /**
   * 显示对话框
   */
  show(): Promise<any> {
    return new Promise((resolve, reject) => {
      this.resolvePromise = resolve;
      this.rejectPromise = reject;

      this.container.style.display = 'block';
      this.isOpen = true;

      // 添加到页面
      document.body.appendChild(this.container);
    });
  }

  /**
   * 关闭对话框
   */
  close(result?: any): void {
    this.container.style.display = 'none';
    this.isOpen = false;

    if (this.resolvePromise) {
      this.resolvePromise(result);
    }

    // 从页面移除
    if (this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }
  }

  /**
   * 设置标题
   */
  setTitle(title: string): void {
    this.titleElement.innerText = title;
  }

  /**
   * 设置内容
   */
  setContent(content: string | HTMLElement): void {
    this.body.innerHTML = '';
    if (typeof content === 'string') {
      this.body.innerHTML = content;
    } else {
      this.body.appendChild(content);
    }
  }

  /**
   * 添加按钮
   */
  addButton(config: ButtonConfig): void {
    const button = createElement('button', {
      innerText: config.text,
      title: config.title || '',
      className: `dialog-button ${config.className || ''}`,
      style: config.style || `
        padding: 8px 16px;
        border: 1px solid #ddd;
        background: #fff;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
      `,
      onclick: config.onClick,
      disabled: config.disabled || false
    }, this.footer);
  }

  /**
   * 清空按钮
   */
  clearButtons(): void {
    this.footer.innerHTML = '';
  }

  /**
   * 获取内容区域
   */
  getBody(): HTMLElement {
    return this.body;
  }

  /**
   * 获取底部区域
   */
  getFooter(): HTMLElement {
    return this.footer;
  }

  /**
   * 销毁对话框
   */
  destroy(): void {
    this.close();
    // 清理事件监听器等
  }
}

/**
 * 便捷函数：创建对话框
 */
export function createDialog(config: DialogConfig): Dialog {
  return new Dialog(config);
}

/**
 * 便捷函数：显示确认对话框
 */
export function showConfirm(
  title: string,
  message: string,
  confirmText = '确认',
  cancelText = '取消'
): Promise<boolean> {
  return new Promise((resolve) => {
    const dialog = createDialog({
      title,
      width: '400px',
      position: 'center'
    });

    dialog.setContent(`
      <p style="margin: 0; font-size: 16px; color: #333;">${message}</p>
    `);

    dialog.addButton({
      text: cancelText,
      className: 'cancel-button',
      style: `
        padding: 8px 16px;
        border: 1px solid #ddd;
        background: #fff;
        border-radius: 4px;
        cursor: pointer;
      `,
      onClick: () => {
        dialog.close();
        resolve(false);
      }
    });

    dialog.addButton({
      text: confirmText,
      className: 'confirm-button',
      style: `
        padding: 8px 16px;
        border: none;
        background: #00a1d6;
        color: #fff;
        border-radius: 4px;
        cursor: pointer;
      `,
      onClick: () => {
        dialog.close();
        resolve(true);
      }
    });

    dialog.show();
  });
}

/**
 * 便捷函数：显示消息对话框
 */
export function showMessage(title: string, message: string, buttonText = '确定'): Promise<void> {
  return new Promise((resolve) => {
    const dialog = createDialog({
      title,
      width: '400px',
      position: 'center'
    });

    dialog.setContent(`
      <p style="margin: 0; font-size: 16px; color: #333;">${message}</p>
    `);

    dialog.addButton({
      text: buttonText,
      style: `
        padding: 8px 16px;
        border: none;
        background: #00a1d6;
        color: #fff;
        border-radius: 4px;
        cursor: pointer;
      `,
      onClick: () => {
        dialog.close();
        resolve();
      }
    });

    dialog.show();
  });
}