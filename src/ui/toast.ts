/**
 * Toast 提示组件
 */

import { ToastConfig } from '@/types/ui';
import { createElement, setElement } from '@/utils/dom';

export class Toast {
  private container: HTMLElement;
  private config: Required<ToastConfig>;

  constructor(config: ToastConfig) {
    this.config = {
      message: config.message,
      type: config.type || 'info',
      duration: config.duration || 3000,
      position: config.position || 'top'
    };

    this.container = this.createToast();
  }

  private createToast(): HTMLElement {
    const container = createElement('div', {
      className: `bilibili-cc-toast toast-${this.config.type}`,
      style: `
        position: fixed;
        z-index: 9999999;
        padding: 12px 20px;
        background: ${this.getBackgroundColor()};
        color: ${this.getTextColor()};
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        font-size: 14px;
        font-weight: 500;
        max-width: 300px;
        text-align: center;
        word-wrap: break-word;
        opacity: 0;
        transform: translateY(-20px);
        transition: all 0.3s ease;
        ${this.getPositionStyle()}
      `
    });

    const messageElement = createElement('div', {
      innerText: this.config.message
    }, container);

    return container;
  }

  private getBackgroundColor(): string {
    const colors = {
      success: '#28a745',
      error: '#dc3545',
      warning: '#ffc107',
      info: '#17a2b8'
    };
    return colors[this.config.type];
  }

  private getTextColor(): string {
    const colors = {
      success: '#ffffff',
      error: '#ffffff',
      warning: '#212529',
      info: '#ffffff'
    };
    return colors[this.config.type];
  }

  private getPositionStyle(): string {
    switch (this.config.position) {
      case 'top':
        return 'top: 20px; left: 50%; transform: translateX(-50%) translateY(-20px);';
      case 'bottom':
        return 'bottom: 20px; left: 50%; transform: translateX(-50%) translateY(20px);';
      case 'center':
        return 'top: 50%; left: 50%; transform: translate(-50%, -50%) translateY(-20px);';
      default:
        return 'top: 20px; left: 50%; transform: translateX(-50%) translateY(-20px);';
    }
  }

  /**
   * 显示 Toast
   */
  show(): void {
    document.body.appendChild(this.container);

    // 触发动画
    requestAnimationFrame(() => {
      setElement(this.container, {
        style: this.container.style.cssText.replace('opacity: 0', 'opacity: 1').replace('translateY(-20px)', 'translateY(0)')
      });
    });

    // 自动隐藏
    if (this.config.duration > 0) {
      setTimeout(() => {
        this.hide();
      }, this.config.duration);
    }
  }

  /**
   * 隐藏 Toast
   */
  hide(): void {
    // 隐藏动画
    setElement(this.container, {
      style: this.container.style.cssText.replace('opacity: 1', 'opacity: 0')
    });

    // 移除元素
    setTimeout(() => {
      if (this.container.parentNode) {
        this.container.parentNode.removeChild(this.container);
      }
    }, 300);
  }
}

/**
 * 便捷函数：显示 Toast
 */
export function showToast(message: string, type: ToastConfig['type'] = 'info', duration = 3000): void {
  const toast = new Toast({
    message,
    type,
    duration
  });
  toast.show();
}

/**
 * 便捷函数：显示成功 Toast
 */
export function showSuccess(message: string, duration = 3000): void {
  showToast(message, 'success', duration);
}

/**
 * 便捷函数：显示错误 Toast
 */
export function showError(message: string, duration = 3000): void {
  showToast(message, 'error', duration);
}

/**
 * 便捷函数：显示警告 Toast
 */
export function showWarning(message: string, duration = 3000): void {
  showToast(message, 'warning', duration);
}

/**
 * 便捷函数：显示信息 Toast
 */
export function showInfo(message: string, duration = 3000): void {
  showToast(message, 'info', duration);
}

/**
 * 便捷函数：显示复制成功提示
 */
export function showCopySuccess(message = '已复制到剪贴板'): void {
  showSuccess(message, 2000);
}

/**
 * 便捷函数：显示复制失败提示
 */
export function showCopyError(message = '复制失败，请手动复制'): void {
  showError(message, 3000);
}