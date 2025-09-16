/**
 * 文件处理工具函数
 */

/**
 * 下载文件
 */
export function downloadFile(content: string | Blob, filename: string, mimeType = 'text/plain'): void {
  let blob: Blob;

  if (typeof content === 'string') {
    blob = new Blob([content], { type: mimeType });
  } else {
    blob = content;
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // 清理 URL 对象
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 100);
}

/**
 * 复制文本到剪贴板
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    // 现代 Clipboard API
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // 降级方案：使用 document.execCommand
    return fallbackCopyToClipboard(text);
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

/**
 * 降级复制方案
 */
function fallbackCopyToClipboard(text: string): boolean {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  textArea.style.top = '-999999px';
  textArea.style.opacity = '0';
  textArea.style.pointerEvents = 'none';

  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (error) {
    document.body.removeChild(textArea);
    console.error('Fallback copy failed:', error);
    return false;
  }
}

/**
 * 读取本地文件
 */
export function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        resolve(content);
      } else {
        reject(new Error('Failed to read file content'));
      }
    };

    reader.onerror = () => {
      reject(new Error(`Failed to read file: ${reader.error?.message || 'Unknown error'}`));
    };

    reader.readAsText(file);
  });
}

/**
 * 生成文件名
 */
export function generateFilename(
  title: string,
  format: string,
  suffix = ''
): string {
  // 清理标题中的特殊字符
  const cleanTitle = title
    .replace(/[<>:'"/\\|?*]/g, '_')
    .replace(/\s+/g, '_')
    .replace(/_{2,}/g, '_')
    .replace(/^_|_$/g, '')
    .substring(0, 50); // 限制长度

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const suffixStr = suffix ? `_${suffix}` : '';

  return `${cleanTitle}_${timestamp}${suffixStr}.${format}`;
}

/**
 * 获取文件扩展名对应的 MIME 类型
 */
export function getMimeType(extension: string): string {
  const mimeTypes: Record<string, string> = {
    'ass': 'text/plain',
    'srt': 'text/plain',
    'lrc': 'text/plain',
    'vtt': 'text/vtt',
    'txt': 'text/plain',
    'bcc': 'application/json',
    'json': 'application/json'
  };

  return mimeTypes[extension.toLowerCase()] || 'text/plain';
}

/**
 * 检查浏览器是否支持文件 API
 */
export function isFileAPISupported(): boolean {
  return !!(window.File && window.FileReader && window.FileList && window.Blob);
}

/**
 * 检查浏览器是否支持 Clipboard API
 */
export function isClipboardAPISupported(): boolean {
  return !!(navigator.clipboard && window.isSecureContext);
}