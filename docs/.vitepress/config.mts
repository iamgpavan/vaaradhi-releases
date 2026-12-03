import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Vaaradhi',
  description: 'A minimal, security-first desktop database client for macOS.',
  base: '/vaaradhi-releases/',
  lang: 'en-GB',
  cleanUrls: true,
  lastUpdated: true,
  head: [['link', { rel: 'icon', type: 'image/png', href: '/vaaradhi-releases/logo.png' }]],
  themeConfig: {
    logo: '/logo.png',
    nav: [
      { text: 'Guide', link: '/guide/install' },
      { text: 'Download', link: 'https://github.com/iamgpavan/vaaradhi-releases/releases' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Install', link: '/guide/install' },
          { text: 'Features', link: '/guide/features' },
          { text: 'Security & privacy', link: '/guide/security' },
          { text: 'Uninstall', link: '/guide/uninstall' },
          { text: 'Reporting problems', link: '/guide/support' },
        ],
      },
      { text: 'Legal', items: [{ text: 'License & trademark', link: '/legal' }] },
    ],
    search: { provider: 'local' },
    footer: {
      message: 'Vaaradhi is licensed under the Apache License 2.0. See <a href="/vaaradhi-releases/legal">License & trademark</a>.',
      copyright: 'Documentation © 2026 Pavan Gattupalli. All rights reserved.',
    },
  },
})
