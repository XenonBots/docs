export default {
  title: 'XenonBots Docs',
  tagline: 'Guides for Discord server owners and staff',
  favicon: 'img/mascot.png',
  url: 'https://xenonbots.github.io',
  baseUrl: '/docs/',
  organizationName: 'XenonBots',
  projectName: 'docs',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar'],
    localeConfigs: { en: { label: 'English' }, ar: { label: 'العربية', direction: 'rtl' } },
  },
  presets: [
    ['classic', {
      docs: {
        routeBasePath: '/',
        sidebarPath: './sidebars.mjs',
        editUrl: 'https://github.com/XenonBots/docs/tree/main/',
        editLocalizedFiles: true,
      },
      blog: false,
      theme: { customCss: './site/theme.css' },
    }],
  ],
  themes: [
    ['@easyops-cn/docusaurus-search-local', {
      hashed: true,
      indexBlog: false,
      docsRouteBasePath: '/',
      language: ['en', 'ar'],
    }],
  ],
  themeConfig: {
    colorMode: { defaultMode: 'dark', disableSwitch: true, respectPrefersColorScheme: false },
    navbar: {
      title: 'XenonBots Docs',
      logo: { alt: 'XenonBots mascot', src: 'img/mascot.png', width: 36, height: 36 },
      items: [
        { type: 'docSidebar', sidebarId: 'guides', position: 'left', label: 'Guides' },
        { to: '/changelog', position: 'left', label: 'Changelog' },
        { type: 'localeDropdown', position: 'right' },
        { href: 'https://xenonbots.com/dashboard', position: 'right', label: 'Dashboard' },
        { href: 'https://discord.gg/hp74f9JFA4', position: 'right', label: 'Support' },
      ],
    },
    footer: {
      style: 'dark',
      copyright: '© 2026 XenonBots',
      links: [
        { title: 'XenonBots', items: [
          { label: 'Website', href: 'https://xenonbots.com/' },
          { label: 'GitHub community', href: 'https://github.com/XenonBots/community' },
          { label: 'Discord support', href: 'https://discord.gg/hp74f9JFA4' },
        ] },
      ],
    },
  },
};
