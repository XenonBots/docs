# XenonBots Docs

The public documentation site for XenonBots, available in seven languages.

[English](https://docs.xenonbots.com/) · [العربية](https://docs.xenonbots.com/ar/) · [Français](https://docs.xenonbots.com/fr/) · [Español](https://docs.xenonbots.com/es/) · [Deutsch](https://docs.xenonbots.com/de/) · [Türkçe](https://docs.xenonbots.com/tr/) · [Русский](https://docs.xenonbots.com/ru/)

## Contributing

Use a pull request to improve a guide. Update English guides in `docs/` and translated guides under `i18n/` in each language’s `docusaurus-plugin-content-docs/current/` directory. Verify example values and labels against the dashboard.

Run `npm ci` and `npm run build` with Node.js 22 or newer. Run `npm start` to preview the English site, or `npm start -- --locale fr` to preview a specific translation.

GitHub Pages serves the static output from the root of the `gh-pages` branch. With repository push access configured, use Docusaurus's `npm run deploy` command to rebuild and publish the site.

Use `XENON_DOCS_CUSTOM_DOMAIN=1 npm run build -- --out-dir build-domain` to create the static release for the XenonBots domain. The standard build serves the [GitHub Pages mirror](https://xenonbots.github.io/docs/).
