const useCustomDomain = process.env.XENON_DOCS_CUSTOM_DOMAIN === '1';
const baseUrl = useCustomDomain ? '/' : '/docs/';
const locales = ['en', 'ar', 'fr', 'es', 'de', 'tr', 'ru'];

export default {
  title: 'XenonBots Docs',
  tagline: 'Guides for Discord server owners and staff',
  favicon: 'img/mascot.png',
  url: useCustomDomain ? 'https://docs.xenonbots.com' : 'https://xenonbots.github.io',
  baseUrl,
  headTags: [
    { tagName: 'link', attributes: { rel: 'stylesheet', href: `${baseUrl}fonts/theme-fonts.css` } },
  ],
  organizationName: 'XenonBots',
  projectName: 'docs',
  trailingSlash: true,
  i18n: {
    defaultLocale: 'en',
    locales,
    localeConfigs: {
      en: { label: 'English' },
      ar: { label: 'العربية', direction: 'rtl' },
      fr: { label: 'Français' },
      es: { label: 'Español' },
      de: { label: 'Deutsch' },
      tr: { label: 'Türkçe' },
      ru: { label: 'Русский' },
    },
  },
  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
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
      language: locales,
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
        { href: 'https://xenonbots.com/dashboard', position: 'right', label: 'Dashboard', className: 'xenon-navbar-dashboard' },
      ],
    },
    footer: {
      style: 'dark',
      copyright: '© 2026 XenonBots',
      links: [
        { title: 'XenonBots', items: [
          { label: 'Website', href: 'https://xenonbots.com/' },
          { label: 'Premium plans', href: 'https://xenonbots.com/pricing' },
        ] },
        { title: 'Resources', items: [
          { label: 'Changelog', to: '/changelog/' },
          { label: 'GitHub community', href: 'https://github.com/XenonBots/community' },
          { label: 'Discord support', href: 'https://discord.gg/hp74f9JFA4' },
        ] },
      ],
    },
  },
};
