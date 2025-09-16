/**
 * 完整构建脚本
 */

import { $ } from 'bun';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';

/**
 * 检查依赖
 */
async function checkDependencies(): Promise<void> {
  console.log('🔍 检查依赖...');

  try {
    await $`bun --version`;
    console.log('✅ Bun 已安装');
  } catch (error) {
    console.error('❌ Bun 未安装，请先安装 Bun');
    process.exit(1);
  }
}

/**
 * 创建输出目录
 */
function createOutputDirectory(): void {
  const distPath = join(process.cwd(), 'dist');
  if (!existsSync(distPath)) {
    mkdirSync(distPath, { recursive: true });
    console.log('📁 创建输出目录:', distPath);
  }
}

/**
 * 清理输出目录
 */
async function cleanOutputDirectory(): Promise<void> {
  console.log('🧹 清理输出目录...');
  try {
    await $`rm -rf dist/*`;
    console.log('✅ 输出目录已清理');
  } catch (error) {
    console.warn('⚠️ 清理输出目录失败:', error);
  }
}

/**
 * 构建 TypeScript 代码
 */
async function buildTypeScript(): Promise<void> {
  console.log('🔨 构建 TypeScript 代码...');

  try {
    // 使用 Bun 构建
    await $`bun build src/main.ts --outdir=dist --target=browser --format=iife --minify`;
    console.log('✅ TypeScript 构建完成');
  } catch (error) {
    console.error('❌ TypeScript 构建失败:', error);
    throw error;
  }
}

/**
 * 生成用户脚本元数据
 */
async function generateMetadata(): Promise<void> {
  console.log('📝 生成用户脚本元数据...');

  try {
    await $`bun run scripts/build-metadata.ts`;
    console.log('✅ 元数据生成完成');
  } catch (error) {
    console.error('❌ 元数据生成失败:', error);
    throw error;
  }
}

/**
 * 类型检查
 */
async function typeCheck(): Promise<void> {
  console.log('🔍 类型检查...');

  try {
    await $`bunx tsc --noEmit`;
    console.log('✅ 类型检查通过');
  } catch (error) {
    console.error('❌ 类型检查失败:', error);
    throw error;
  }
}

/**
 * 代码检查
 */
async function lint(): Promise<void> {
  console.log('🔍 代码检查...');

  try {
    await $`bunx eslint src --ext .ts,.tsx`;
    console.log('✅ 代码检查通过');
  } catch (error) {
    console.warn('⚠️ 代码检查失败:', error);
    // 不中断构建过程
  }
}

/**
 * 验证构建结果
 */
function validateBuild(): void {
  console.log('🔍 验证构建结果...');

  const { existsSync } = require('fs');
  const { join } = require('path');

  const requiredFiles = [
    'dist/main.js',
    'dist/Bilibili_CC字幕工具.user.js',
    'dist/Bilibili_CC字幕工具.meta.js'
  ];

  let allExist = true;

  requiredFiles.forEach(file => {
    const filePath = join(process.cwd(), file);
    if (existsSync(filePath)) {
      console.log(`✅ ${file} 存在`);
    } else {
      console.error(`❌ ${file} 不存在`);
      allExist = false;
    }
  });

  if (!allExist) {
    throw new Error('构建结果验证失败');
  }

  console.log('✅ 构建结果验证通过');
}

/**
 * 显示构建统计
 */
async function showBuildStats(): Promise<void> {
  console.log('\n📊 构建统计:');

  try {
    // 检查文件大小
    const files = [
      'dist/main.js',
      'dist/Bilibili_CC字幕工具.user.js',
      'dist/Bilibili_CC字幕工具.meta.js'
    ];

    for (const file of files) {
      const filePath = join(process.cwd(), file);
      try {
        const fs = await import('fs');
        const stats = fs.statSync(filePath);
        const size = stats.size;
        const sizeKB = (size / 1024).toFixed(1);
        console.log(`  ${file}: ${sizeKB} KB`);
      } catch (error) {
        console.log(`  ${file}: 无法获取大小`);
      }
    }
  } catch (error) {
    console.log('  无法获取构建统计');
  }
}

/**
 * 主构建函数
 */
async function build(): Promise<void> {
  const startTime = Date.now();

  console.log('🚀 开始构建 Bilibili CC字幕工具...\n');

  try {
    // 1. 检查依赖
    await checkDependencies();

    // 2. 创建输出目录
    createOutputDirectory();

    // 3. 清理输出目录
    await cleanOutputDirectory();

    // 4. 类型检查
    await typeCheck();

    // 5. 代码检查
    await lint();

    // 6. 构建 TypeScript
    await buildTypeScript();

    // 7. 生成元数据
    await generateMetadata();

    // 8. 验证构建结果
    validateBuild();

    // 9. 显示统计
    await showBuildStats();

    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(1);

    console.log(`\n✨ 构建成功！耗时 ${duration} 秒`);
    console.log('\n📦 输出文件:');
    console.log('  - dist/Bilibili_CC字幕工具.user.js (完整用户脚本)');
    console.log('  - dist/Bilibili_CC字幕工具.meta.js (元数据文件)');
    console.log('  - dist/main.js (构建的JavaScript文件)');
    console.log('\n🎯 使用方法:');
    console.log('  1. 安装 Tampermonkey 或 Greasemonkey');
    console.log('  2. 安装 dist/Bilibili_CC字幕工具.user.js');
    console.log('  3. 访问 B站视频页面即可使用');

  } catch (error) {
    console.error('\n❌ 构建失败:', error);
    process.exit(1);
  }
}

/**
 * 开发模式
 */
async function dev(): Promise<void> {
  console.log('🔧 开发模式启动...');

  try {
    // 监听文件变化并重新构建
    await $`bun --watch src/main.ts`;
  } catch (error) {
    console.error('❌ 开发模式启动失败:', error);
    process.exit(1);
  }
}

/**
 * 清理模式
 */
async function clean(): Promise<void> {
  console.log('🧹 清理构建文件...');

  try {
    await $`rm -rf dist`;
    console.log('✅ 清理完成');
  } catch (error) {
    console.error('❌ 清理失败:', error);
    process.exit(1);
  }
}

/**
 * 显示帮助
 */
function showHelp(): void {
  console.log(`
🛠️  Bilibili CC字幕工具 - 构建脚本

使用方法:
  bun run build          # 完整构建
  bun run build:dev      # 开发模式
  bun run build:clean    # 清理构建文件
  bun run build:ts       # 仅构建 TypeScript
  bun run build:metadata # 仅生成元数据

选项:
  --help, -h             # 显示帮助
  --version, -v          # 显示版本

示例:
  bun run build
  bun run build:dev
  bun run build:clean
`);
}

/**
 * 显示版本
 */
async function showVersion(): Promise<void> {
  try {
    const { readFileSync } = await import('fs');
    const { join } = await import('path');
    const packageJson = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf-8'));
    console.log(`Bilibili CC字幕工具 v${packageJson.version}`);
  } catch (error) {
    console.log('Bilibili CC字幕工具 (无法读取版本)');
  }
}

// 主函数
async function main(): Promise<void> {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h')) {
    showHelp();
    return;
  }

  const command = args[0];

  switch (command) {
    case 'dev':
      await dev();
      break;
    case 'clean':
      await clean();
      break;
    case 'ts':
      await buildTypeScript();
      break;
    case 'metadata':
      await generateMetadata();
      break;
    case '--version':
    case '-v':
      await showVersion();
      break;
    case '--help':
    case '-h':
      showHelp();
      break;
    default:
      await build();
  }
}

// 执行主函数
if (require.main === module) {
  main().catch(error => {
    console.error('❌ 程序执行失败:', error);
    process.exit(1);
  });
}

export { build, dev, clean, buildTypeScript, generateMetadata };