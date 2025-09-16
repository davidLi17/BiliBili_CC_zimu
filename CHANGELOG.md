# B 站 CC 字幕工具 - 更新日志

## [版本 0.5.46] - 2025-09-16

### 新增功能 ✨

#### 添加字幕复制功能

- **新增"复制字幕"按钮**：在字幕下载对话框中添加了新的复制按钮，位于"下载"和"在新标签页中打开"按钮之间
- **支持所有字幕格式**：可以复制当前选中格式的字幕内容（ASS、SRT、LRC、VTT、TXT、BCC）
- **智能复制策略**：
  - 优先使用现代 Clipboard API (navigator.clipboard)
  - 自动降级到传统 document.execCommand 方法
  - 确保在各种浏览器环境下都能正常工作

### 用户体验改进 🎯

#### 视觉反馈优化

- **复制成功提示**：复制成功后按钮文本临时变为"已复制!"
- **颜色变化反馈**：复制成功时按钮背景色变为绿色(#28a745)
- **自动恢复**：1.5 秒后自动恢复原始按钮样式
- **错误处理**：复制失败时显示友好的错误提示

### 技术实现 🔧

#### 代码修改详情

**1. 按钮 UI 添加**

```javascript
// 在 showDialog 方法中添加复制按钮
this.copyButton = elements.createAs("a", {
  title: "复制当前格式的字幕内容到剪贴板",
  innerText: "复制字幕",
  style:
    "height: 24px;margin-right: 5px;background: #00a1d6;color: #fff;padding: 7px;cursor: pointer;",
  onclick: () => {
    this.copySubtitle();
  },
});
```

**2. 复制功能实现**

```javascript
// 主复制方法
copySubtitle() {
  // 现代 Clipboard API 优先
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(textToCopy);
  } else {
    this.fallbackCopy(textToCopy);
  }
}

// 降级复制方案
fallbackCopy(text) {
  // 使用 document.execCommand('copy') 作为后备方案
}
```

### 使用说明 📖

1. **打开字幕下载对话框**：点击 CC 字幕按钮获取字幕
2. **选择字幕格式**：从下拉菜单选择需要的格式（ASS、SRT、LRC 等）
3. **复制字幕**：点击"复制字幕"按钮
4. **使用字幕**：在其他应用程序中粘贴使用

### 兼容性 🌐

- ✅ Chrome 66+ (完整支持)
- ✅ Firefox 63+ (完整支持)
- ✅ Safari 13.1+ (完整支持)
- ✅ Edge 79+ (完整支持)
- ✅ 旧版浏览器 (降级支持)

### 优势特点 💪

1. **操作便捷**：一键复制，无需手动选择文本
2. **格式灵活**：支持复制任意格式的字幕
3. **反馈明确**：清晰的视觉反馈，用户体验友好
4. **兼容性强**：支持新旧浏览器环境
5. **错误处理**：完善的异常处理机制

---

## 开发者说明

### 文件修改

- `index.js` - 主要修改文件
  - 第 320-340 行：添加复制按钮 UI
  - 第 415-470 行：添加复制功能实现

### 测试建议

1. 在不同浏览器中测试复制功能
2. 验证各种字幕格式的复制效果
3. 测试复制按钮的视觉反馈是否正常

### 未来改进方向

- [ ] 支持批量复制多个字幕
- [ ] 添加复制历史记录
- [ ] 支持自定义复制格式模板
