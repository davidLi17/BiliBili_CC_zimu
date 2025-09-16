/**
 * 样式定义
 */

export const STYLES = `
/* B站CC字幕工具样式 */
.bilibili-cc-dialog {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.bilibili-cc-dialog .dialog-content {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.bilibili-cc-dialog .dialog-header {
  background: linear-gradient(135deg, #00a1d6 0%, #0080b8 100%);
  color: white;
  border-radius: 8px 8px 0 0;
  border-bottom: none;
}

.bilibili-cc-dialog .dialog-title {
  color: white;
  font-weight: 600;
}

.bilibili-cc-dialog .dialog-close {
  color: rgba(255, 255, 255, 0.8);
  transition: color 0.2s ease;
}

.bilibili-cc-dialog .dialog-close:hover {
  color: white;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.bilibili-cc-dialog .dialog-body {
  background: #fafbfc;
}

.bilibili-cc-dialog .dialog-footer {
  background: #f8f9fa;
  border-radius: 0 0 8px 8px;
}

.bilibili-cc-dialog button {
  transition: all 0.2s ease;
  font-weight: 500;
}

.bilibili-cc-dialog button:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.bilibili-cc-dialog button:active {
  transform: translateY(0);
}

.bilibili-cc-dialog select {
  transition: all 0.2s ease;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px 12px;
  font-size: 14px;
}

.bilibili-cc-dialog select:focus {
  outline: none;
  border-color: #00a1d6;
  box-shadow: 0 0 0 2px rgba(0, 161, 214, 0.2);
}

.bilibili-cc-dialog textarea {
  transition: all 0.2s ease;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
}

.bilibili-cc-dialog textarea:focus {
  outline: none;
  border-color: #00a1d6;
  box-shadow: 0 0 0 2px rgba(0, 161, 214, 0.2);
}

/* Toast 样式 */
.bilibili-cc-toast {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-weight: 500;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  background: rgba(0, 0, 0, 0.8) !important;
  color: white !important;
}

.bilibili-cc-toast.toast-success {
  background: rgba(40, 167, 69, 0.9) !important;
  border: 1px solid rgba(40, 167, 69, 0.3);
}

.bilibili-cc-toast.toast-error {
  background: rgba(220, 53, 69, 0.9) !important;
  border: 1px solid rgba(220, 53, 69, 0.3);
}

.bilibili-cc-toast.toast-warning {
  background: rgba(255, 193, 7, 0.9) !important;
  color: #212529 !important;
  border: 1px solid rgba(255, 193, 7, 0.3);
}

.bilibili-cc-toast.toast-info {
  background: rgba(23, 162, 184, 0.9) !important;
  border: 1px solid rgba(23, 162, 184, 0.3);
}

/* 字幕按钮样式 */
.bilibili-cc-subtitle-btn {
  position: relative;
  display: inline-block;
  cursor: pointer;
  user-select: none;
}

.bilibili-cc-subtitle-btn:hover {
  opacity: 0.8;
}

/* 设置面板样式 */
.bilibili-cc-subtitle-setting-panel {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 16px;
  min-width: 200px;
  z-index: 1000;
  display: none;
}

.bilibili-cc-subtitle-setting-panel.show {
  display: block;
}

/* 复选框样式 */
.bilibili-cc-subtitle-setting-panel input[type="checkbox"] {
  display: none;
}

.bilibili-cc-subtitle-setting-panel input[type="checkbox"] + label {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 4px 0;
  font-size: 14px;
  color: #333;
  user-select: none;
}

.bilibili-cc-subtitle-setting-panel input[type="checkbox"] + label:before {
  content: '';
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid #ddd;
  border-radius: 3px;
  margin-right: 8px;
  transition: all 0.2s ease;
}

.bilibili-cc-subtitle-setting-panel input[type="checkbox"]:checked + label:before {
  background: #00a1d6;
  border-color: #00a1d6;
  content: '✓';
  color: white;
  text-align: center;
  line-height: 16px;
  font-size: 12px;
}

/* 滑块样式 */
.bilibili-cc-subtitle-setting-panel input[type="range"] {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  outline: none;
  margin: 8px 0;
}

.bilibili-cc-subtitle-setting-panel input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: #00a1d6;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
}

.bilibili-cc-subtitle-setting-panel input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.1);
  box-shadow: 0 2px 8px rgba(0, 161, 214, 0.3);
}

/* 下拉菜单样式 */
.bilibili-cc-subtitle-setting-panel select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.bilibili-cc-subtitle-setting-panel select:focus {
  outline: none;
  border-color: #00a1d6;
  box-shadow: 0 0 0 2px rgba(0, 161, 214, 0.2);
}

/* 按钮样式 */
.bilibili-cc-subtitle-btn button {
  background: #00a1d6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.bilibili-cc-subtitle-btn button:hover {
  background: #0080b8;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 161, 214, 0.3);
}

.bilibili-cc-subtitle-btn button:active {
  transform: translateY(0);
}

/* 滚动条样式 */
.bilibili-cc-subtitle-setting-panel ::-webkit-scrollbar {
  width: 6px;
}

.bilibili-cc-subtitle-setting-panel ::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.bilibili-cc-subtitle-setting-panel ::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.bilibili-cc-subtitle-setting-panel ::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.bilibili-cc-dialog {
  animation: fadeIn 0.3s ease;
}

.bilibili-cc-toast {
  animation: slideIn 0.3s ease;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .bilibili-cc-dialog .dialog-content {
    width: 95vw !important;
    max-width: 95vw !important;
    margin: 20px;
  }

  .bilibili-cc-subtitle-setting-panel {
    position: fixed !important;
    top: 50% !important;
    left: 50% !important;
    transform: translate(-50%, -50%) !important;
    right: auto !important;
    width: 90vw !important;
    max-width: 400px !important;
  }
}
`;