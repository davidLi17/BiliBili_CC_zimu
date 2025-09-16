/**
 * DOM 工具函数
 */

// 扩展的元素配置接口，支持字符串类型的 style
type ElementConfig<T = HTMLElement> = {
  [K in keyof T]?: K extends 'style' ? string | CSSStyleDeclaration : T[K];
} & {
  style?: string | CSSStyleDeclaration;
  className?: string;
  onclick?: ((this: GlobalEventHandlers, ev: MouseEvent) => any) | null;
  innerHTML?: string;
  innerText?: string;
  title?: string;
  disabled?: boolean;
};

export function createElement<T extends keyof HTMLElementTagNameMap>(
  tagName: T,
  config?: ElementConfig<HTMLElementTagNameMap[T]>,
  appendTo?: HTMLElement
): HTMLElementTagNameMap[T] {
  const element = document.createElement(tagName);

  if (config) {
    Object.assign(element, config);

    // 处理样式
    if (config.style && typeof config.style === "string") {
      element.style.cssText = config.style;
    }

    // 处理类名
    if (config.className) {
      element.className = config.className;
    }

    // 处理事件监听器
    if (config.onclick) {
      element.onclick = config.onclick;
    }
  }

  if (appendTo) {
    appendTo.appendChild(element);
  }

  return element;
}

export function setElement(
  element: HTMLElement,
  config: ElementConfig<HTMLElement>
): void {
  // 处理 style 属性特殊情况
  const { style, ...restConfig } = config;

  Object.assign(element, restConfig);

  if (style && typeof style === "string") {
    element.style.cssText = style;
  } else if (style) {
    Object.assign(element.style, style);
  }
}

export function addEventListener<K extends keyof HTMLElementEventMap>(
  element: HTMLElement,
  event: K,
  listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any,
  options?: boolean | AddEventListenerOptions
): void {
  element.addEventListener(event, listener, options);
}

export function removeEventListener<K extends keyof HTMLElementEventMap>(
  element: HTMLElement,
  event: K,
  listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any
): void {
  element.removeEventListener(event, listener);
}

export function querySelector<T extends HTMLElement = HTMLElement>(
  selector: string,
  parent: Document | HTMLElement = document
): T | null {
  return parent.querySelector<T>(selector);
}

export function querySelectorAll<T extends HTMLElement = HTMLElement>(
  selector: string,
  parent: Document | HTMLElement = document
): NodeListOf<T> {
  return parent.querySelectorAll<T>(selector);
}

export function waitForElement<T extends HTMLElement = HTMLElement>(
  selector: string,
  timeout = 5000,
  parent: Document | HTMLElement = document
): Promise<T> {
  return new Promise((resolve, reject) => {
    const element = querySelector<T>(selector, parent);
    if (element) {
      resolve(element);
      return;
    }

    const observer = new MutationObserver(() => {
      const element = querySelector<T>(selector, parent);
      if (element) {
        observer.disconnect();
        resolve(element);
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    setTimeout(() => {
      observer.disconnect();
      reject(new Error(`Element ${selector} not found within ${timeout}ms`));
    }, timeout);
  });
}

export function showElement(element: HTMLElement, display = 'block'): void {
  element.style.display = display;
}

export function hideElement(element: HTMLElement): void {
  element.style.display = 'none';
}

export function toggleElement(element: HTMLElement, display = 'block'): void {
  if (element.style.display === 'none') {
    element.style.display = display;
  } else {
    element.style.display = 'none';
  }
}

export function getElementPosition(element: HTMLElement): DOMRect {
  return element.getBoundingClientRect();
}

export function isElementVisible(element: HTMLElement): boolean {
  const rect = getElementPosition(element);
  return rect.width > 0 && rect.height > 0 && rect.top >= 0;
}