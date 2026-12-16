import tailwind from 'REPO_ROOT/node_modules/@tailwindcss/vite/dist/index.mjs'
import react from 'REPO_ROOT/node_modules/@vitejs/plugin-react/dist/index.js'
import { defineConfig } from 'REPO_ROOT/node_modules/vite/dist/node/index.js'
const r = 'REPO_ROOT',
  e = 'REPLAY_ROOT'
const before = process.env.BEFORE === 'true'
export default defineConfig({
  root: e,
  plugins: [react(), tailwind()],
  server: { port: before ? 52483 : 52484, fs: { allow: [r, e] } },
  resolve: {
    alias: [
      { find: '@renderer/components/StreamText', replacement: e + '/StreamFollow.tsx' },
      ...[
        '@renderer/components/selection/SelectionActionIcon',
        '@data/hooks/usePreference',
        '@renderer/hooks/useWindowInitData',
        '@renderer/ipc',
        '@renderer/utils/platform',
        '@shared/types/selection',
        '@renderer/services/voice',
        '@renderer/services/toast',
        '@logger'
      ].map((find) => ({ find, replacement: e + '/stubs.tsx' })),
      { find: 'hook', replacement: e + (before ? '/before.tsx' : '/after.tsx') },

      { find: '@cherrystudio/ui/utils', replacement: r + '/packages/ui/src/utils/dialog.ts' },
      { find: /^@cherrystudio\/ui$/, replacement: e + '/ui.ts' },
      { find: '@renderer/utils/style', replacement: r + '/packages/ui/src/lib/utils.ts' },

      { find: '@renderer/i18n/resolver', replacement: r + '/node_modules/i18next/dist/esm/i18next.js' },
      { find: '@logger', replacement: r + '/src/renderer/services/LoggerService.ts' },
      { find: '@cherrystudio/cherry-avatar', replacement: r + '/packages/cherry-avatar/src/index.ts' },
      { find: '@cherrystudio/provider-registry', replacement: r + '/packages/provider-registry/src/index.ts' },
      { find: '@renderer', replacement: r + '/src/renderer' },
      { find: '@shared', replacement: r + '/src/shared' },
      { find: '@cherrystudio/ui/styles', replacement: r + '/packages/ui/src/styles' },
      { find: '@cherrystudio/ui/icons', replacement: r + '/packages/ui/src/components/icons' },
      { find: '@cherrystudio/ui', replacement: r + '/packages/ui/src' },
      ...[
        'react-dom/client',
        'react/jsx-dev-runtime',
        'react/jsx-runtime',
        'react',
        'react-dom',
        'i18next',
        'react-i18next'
      ].map((find) => ({ find, replacement: r + '/node_modules/' + find }))
    ]
  }
})
