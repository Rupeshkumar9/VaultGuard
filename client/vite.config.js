import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { parseBlogMarkdown, readBlogIndex } from './blogContentLoader.js';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const blogContentDir = path.resolve(currentDir, 'src/content/blog');
const capacitorStubPath = path.resolve(currentDir, 'src/services/capacitorStub.js');

function blogIndexPlugin() {
  const virtualId = 'virtual:blog-index';
  const resolvedVirtualId = '\0' + virtualId;

  return {
    name: 'vaultguard-blog-index',
    resolveId(id) {
      if (id === virtualId) return resolvedVirtualId;
      return null;
    },
    load(id) {
      if (id === resolvedVirtualId) {
        return `export default ${JSON.stringify(readBlogIndex(blogContentDir))};`;
      }
      if (id.endsWith('.md?blog-body')) {
        const filePath = id.slice(0, -'?blog-body'.length);
        const raw = fs.readFileSync(filePath, 'utf-8');
        const { body } = parseBlogMarkdown(raw);
        return `export default ${JSON.stringify(body)};`;
      }
      return null;
    },
    configureServer(server) {
      server.watcher.add(blogContentDir);
      const reload = (filePath) => {
        if (!filePath.endsWith('.md')) return;
        const mod = server.moduleGraph.getModuleById(resolvedVirtualId);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
        }
        const bodyMod = server.moduleGraph.getModuleById(`${filePath}?blog-body`);
        if (bodyMod) {
          server.moduleGraph.invalidateModule(bodyMod);
        }
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', reload);
      server.watcher.on('change', reload);
      server.watcher.on('unlink', reload);
    },
  };
}

function targetEntryPlugin(isAppTarget) {
  return {
    name: 'vaultguard-target-entry',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (!isAppTarget) return html;
        return html
          .replace('/src/main.jsx', '/src/entry-app.jsx')
          .replace('<title>VaultGuard - Password Manager</title>', '<title>VaultGuard — Dashboard</title>');
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isExtensionBuild = mode === 'extension';
  const isAndroidBuild = mode === 'android';
  const isAppTarget = isExtensionBuild || isAndroidBuild;

  const outDir = isAndroidBuild
    ? path.resolve(currentDir, '../android/web-dist')
    : isExtensionBuild
      ? 'dist-extension'
      : 'dist';

  const capacitorAlias = isAndroidBuild
    ? {
        '@capacitor/core': path.resolve(currentDir, '../android/node_modules/@capacitor/core'),
        '@capacitor/app': path.resolve(currentDir, '../android/node_modules/@capacitor/app'),
      }
    : {
        '@capacitor/core': capacitorStubPath,
        '@capacitor/app': capacitorStubPath,
      };

  return {
    base: isAppTarget ? './' : '/',
    plugins: [
      !isAppTarget && blogIndexPlugin(),
      targetEntryPlugin(isAppTarget),
      react(),
      tailwindcss(),
    ].filter(Boolean),
    resolve: {
      alias: capacitorAlias,
    },
    build: {
      outDir,
      emptyOutDir: true,
    },
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
