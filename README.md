# XenonBots Docs

The public documentation site for XenonBots in English and Arabic.

[Read in English](https://xenonbots.github.io/docs/) · [اقرأ بالعربية](https://xenonbots.github.io/docs/ar/) · [Discord support](https://discord.gg/hp74f9JFA4)

## Contributing

Use a pull request to improve a guide. Update the English Markdown in `docs/` and its matching Arabic page in `i18n/ar/docusaurus-plugin-content-docs/current/`. Verify example values and labels against the dashboard.

Run `npm ci` and `npm run build` with Node.js 22 or newer. To edit locally, run `npm start` for English or `npm start -- --locale ar` for Arabic.

GitHub Pages serves the static output from the root of the `gh-pages` branch. With repository push access configured, use Docusaurus's `npm run deploy` command to rebuild and publish both languages.
