# XenonBots Docs

The public documentation site for XenonBots.

[Read the docs](https://docs.xenonbots.com/) · [Discord support](https://discord.gg/hp74f9JFA4)

## Contributing

Use a pull request to improve a guide. Update the relevant Markdown file in `docs/`. Verify example values and labels against the dashboard.

Run `npm ci` and `npm run build` with Node.js 22 or newer. To edit locally, run `npm start` to preview the site.

GitHub Pages serves the static output from the root of the `gh-pages` branch. With repository push access configured, use Docusaurus's `npm run deploy` command to rebuild and publish the site.

Use `XENON_DOCS_CUSTOM_DOMAIN=1 npm run build -- --out-dir build-domain` to create the static release for the XenonBots domain. The standard build serves the [GitHub Pages mirror](https://xenonbots.github.io/docs/).
