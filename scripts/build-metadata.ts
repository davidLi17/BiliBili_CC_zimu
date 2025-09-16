/**
 * 构建用户脚本元数据
 */

import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

interface UserScriptMetadata {
  name: string;
  namespace: string;
  version: string;
  description: string;
  author: string;
  supportURL: string;
  match: string[];
  license: string;
  grant: string[];
  downloadURL?: string;
  updateURL?: string;
}

const metadata: UserScriptMetadata = {
  name: 'Bilibili CC字幕工具',
  namespace: 'indefined',
  version: '1.0.0',
  description: '可下载B站的CC字幕，支持多种格式转换，新增复制字幕功能',
  author: 'indefined',
  supportURL: 'https://github.com/indefined/UserScripts/issues',
  match: [
    '*://www.bilibili.com/video/*',
    '*://www.bilibili.com/bangumi/play/ss*',
    '*://www.bilibili.com/bangumi/play/ep*',
    '*://www.bilibili.com/cheese/play/ss*',
    '*://www.bilibili.com/cheese/play/ep*',
    '*://www.bilibili.com/list/watchlater*',
    '*://www.bilibili.com/medialist/play/watchlater/*',
    '*://www.bilibili.com/medialist/play/ml*',
    '*://www.bilibili.com/blackboard/html5player.html*'
  ],
  license: 'MIT',
  grant: ['none'],
  downloadURL: 'https://update.greasyfork.org/scripts/378513/Bilibili%20CC%E5%AD%97%E5%B9%95%E5%B7%A5%E5%85%B7.user.js',
  updateURL: 'https://update.greasyfork.org/scripts/378513/Bilibili%20CC%E5%AD%97%E5%B9%95%E5%B7%A5%E5%85%B7.meta.js'
};

/**
 * 生成用户脚本元数据块
 */
function generateMetadataBlock(metadata: UserScriptMetadata): string {
  const lines = ['// ==UserScript=='];

  // 基本属性
  lines.push(`// @name         ${metadata.name}`);
  lines.push(`// @namespace    ${metadata.namespace}`);
  lines.push(`// @version      ${metadata.version}`);
  lines.push(`// @description  ${metadata.description}`);
  lines.push(`// @author       ${metadata.author}`);
  lines.push(`// @supportURL   ${metadata.supportURL}`);

  // 匹配规则
  metadata.match.forEach(pattern => {
    lines.push(`// @match        ${pattern}`);
  });

  // 其他属性
  lines.push(`// @license      ${metadata.license}`);

  // 权限声明
  metadata.grant.forEach(grant => {
    lines.push(`// @grant        ${grant}`);
  });

  // 下载URL
  if (metadata.downloadURL) {
    lines.push(`// @downloadURL  ${metadata.downloadURL}`);
  }

  // 更新URL
  if (metadata.updateURL) {
    lines.push(`// @updateURL    ${metadata.updateURL}`);
  }

  lines.push('// ==/UserScript==');
  lines.push('');
  lines.push('');

  return lines.join('\n');
}

/**
 * 读取构建的JS文件
 */
function readBuiltJS(): string {
  try {
    const jsContent = readFileSync(join(process.cwd(), 'dist', 'main.js'), 'utf-8');
    return jsContent;
  } catch (error) {
    console.error('读取构建文件失败:', error);
    return '';
  }
}

/**
 * 生成完整的用户脚本
 */
function generateUserScript(): string {
  const metadataBlock = generateMetadataBlock(metadata);
  const jsContent = readBuiltJS();

  if (!jsContent) {
    throw new Error('无法读取构建的JavaScript文件');
  }

  return metadataBlock + jsContent;
}

/**
 * 生成元数据文件
 */
function generateMetaFile(): string {
  return generateMetadataBlock(metadata);
}

/**
 * 主构建函数
 */
function build(): void {
  try {
    console.log('开始构建用户脚本...');

    // 生成完整的用户脚本
    const userScript = generateUserScript();
    const userScriptPath = join(process.cwd(), 'dist', 'Bilibili_CC字幕工具.user.js');
    writeFileSync(userScriptPath, userScript, 'utf-8');
    console.log(`✅ 用户脚本已生成: ${userScriptPath}`);

    // 生成元数据文件
    const metaContent = generateMetaFile();
    const metaPath = join(process.cwd(), 'dist', 'Bilibili_CC字幕工具.meta.js');
    writeFileSync(metaPath, metaContent, 'utf-8');
    console.log(`✅ 元数据文件已生成: ${metaPath}`);

    console.log('\n📦 构建完成！');
    console.log(`📁 输出目录: ${join(process.cwd(), 'dist')}`);
    console.log(`📝 版本: ${metadata.version}`);
    console.log(`🎯 目标: Bilibili CC字幕工具`);

  } catch (error) {
    console.error('构建失败:', error);
    process.exit(1);
  }
}

// 执行构建
if (require.main === module) {
  build();
}

export { metadata, generateMetadataBlock, generateUserScript, generateMetaFile };