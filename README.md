# Bilibili CC字幕工具 (TypeScript重构版)

基于原JavaScript版本的B站CC字幕工具，使用TypeScript重构，提供更好的类型安全和代码可维护性。

## 🚀 功能特性

### 核心功能
- ✅ **下载B站CC字幕** - 支持所有B站视频类型
- ✅ **多格式支持** - 支持ASS、SRT、LRC、VTT、TXT、BCC格式
- ✅ **一键复制字幕** - 新增复制字幕功能，支持现代浏览器
- ✅ **智能格式转换** - 自动将BCC格式转换为目标格式
- ✅ **多播放器支持** - 适配B站各种播放器版本

### 新增功能
- 🆕 **TypeScript重构** - 更好的类型安全和代码质量
- 🆕 **现代构建工具** - 使用Bun进行快速构建
- 🆕 **模块化架构** - 清晰的代码分层和职责分离
- 🆕 **改进的UI** - 现代化的界面设计
- 🆕 **错误处理** - 完善的异常处理和用户反馈

## 🛠️ 技术栈

- **TypeScript** - 类型安全的JavaScript超集
- **Bun** - 快速的JavaScript运行时和构建工具
- **ESLint** - 代码质量检查
- **模块化架构** - 清晰的代码组织

## 📦 项目结构

```
src/
├── types/           # TypeScript类型定义
├── utils/           # 工具函数
├── encoder/         # 字幕格式编码器
├── players/         # 播放器适配器
├── api/             # Bilibili API集成
├── ui/              # UI组件
└── main.ts          # 主入口文件
```

## 🚀 快速开始

### 安装依赖
```bash
bun install
```

### 开发模式
```bash
bun run dev
```

### 构建项目
```bash
bun run build
```

### 清理构建
```bash
bun run build:clean
```

### 类型检查
```bash
bun run type-check
```

### 代码检查
```bash
bun run lint
```

## 📝 构建输出

构建完成后，会在 `dist/` 目录生成以下文件：

- `Bilibili_CC字幕工具.user.js` - 完整的用户脚本
- `Bilibili_CC字幕工具.meta.js` - 用户脚本元数据
- `main.js` - 构建的JavaScript文件

## 🎯 使用方法

1. **安装用户脚本管理器**
   - 安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [Greasemonkey](https://www.greasespot.net/)

2. **安装脚本**
   - 安装 `dist/Bilibili_CC字幕工具.user.js`

3. **使用**
   - 访问B站视频页面
   - 点击播放器上的"字幕"按钮
   - 选择需要的格式下载或复制

## 🔧 配置选项

- **自动下载** - 检测到字幕时自动下载
- **默认格式** - 设置默认下载格式
- **显示预览** - 显示字幕内容预览
- **启用复制** - 启用复制功能

## 🌟 格式支持

| 格式 | 描述 | 特点 |
|------|------|------|
| BCC | B站原生格式 | 完整支持，包含样式信息 |
| SRT | 标准字幕格式 | 通用性强，兼容性最好 |
| ASS | 高级字幕格式 | 支持样式和特效 |
| LRC | 歌词格式 | 适合音乐视频 |
| VTT | WebVTT格式 | HTML5标准字幕格式 |
| TXT | 纯文本格式 | 简单文本，无时间信息 |

## 🔍 播放器支持

- ✅ **旧版播放器** - 基础功能支持
- ✅ **2.x播放器** - 完整功能支持
- ✅ **3.14+播放器** - 完整功能支持
- ✅ **番剧播放器** - 基础功能支持

## 🛡️ 错误处理

- **网络错误** - 自动重试机制
- **格式错误** - 友好的错误提示
- **权限错误** - 清晰的解决指引
- **播放器检测** - 智能降级处理

## 📊 性能优化

- **懒加载** - 按需加载功能模块
- **缓存机制** - 减少重复请求
- **防抖处理** - 避免频繁操作
- **内存管理** - 及时清理资源

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

## 📝 开发文档

### 添加新格式支持

1. 在 `src/types/subtitle.ts` 中添加格式类型
2. 在 `src/encoder/` 中创建新的编码器类
3. 在 `src/encoder/index.ts` 中注册编码器
4. 更新UI组件支持新格式

### 添加新播放器支持

1. 在 `src/types/player.ts` 中定义播放器配置
2. 在 `src/players/` 中创建新的播放器适配器
3. 在 `src/players/detector.ts` 中添加检测规则
4. 在 `src/players/index.ts` 中注册播放器

## 🐛 已知问题

- 某些特殊视频可能无法获取字幕
- 复制功能在某些浏览器中可能受限
- 番剧播放器的功能可能不完整

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- 原JavaScript版本作者 [indefined](https://github.com/indefined)
- Bilibili API 提供方
- 开源社区贡献者

## 📞 支持

- 提交Issue: [GitHub Issues](https://github.com/indefined/UserScripts/issues)
- 查看文档: [项目Wiki](https://github.com/indefined/UserScripts/wiki)
- 获取更新: [GreasyFork](https://greasyfork.org/scripts/378513)

---

**⭐ 如果这个项目对你有帮助，请给个Star支持一下！**