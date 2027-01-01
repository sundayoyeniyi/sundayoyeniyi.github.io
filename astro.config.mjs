import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// A factory, so that table names are numbered from 1 in each article.
const scrollableTables = () => {
  let count = 0;
  return {
    name: 'scrollable-tables',
    element: {
      filter: ['table'],
      visit(node, context) {
        count += 1;
        context.wrapNode(node, {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll'], role: 'region', ariaLabel: `Scrollable table ${count}`, tabIndex: 0 },
          children: [],
        });
      },
    },
  };
};

export default defineConfig({
  site: 'https://sundayoyeniyi.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    processor: satteri({ hastPlugins: [scrollableTables] }),
    // Every token colour of this theme that reaches the page meets 4.5:1.
    shikiConfig: { theme: 'github-dark-default' },
  },
});
