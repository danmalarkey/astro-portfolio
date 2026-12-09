import { readFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { googleTagId, googleTagScriptUrl } from './src/data/google-analytics.mjs';

const isGitHubPagesBuild =
  process.env.GITHUB_ACTIONS === 'true' ||
  process.env.DEPLOY_TARGET === 'github-pages';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.danmalarkey.com',
  base: isGitHubPagesBuild ? '/astro-portfolio' : '/',
  integrations: [{
    name: 'require-google-analytics',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (!/^G-[A-Z0-9]{10}$/.test(googleTagId)) {
          throw new Error('A valid GA4 Measurement ID is required in src/data/google-analytics.mjs.');
        }

        const expectedAnalytics = [
          `<script async src="${googleTagScriptUrl}">`,
          `const googleTagId = ${JSON.stringify(googleTagId)};`,
          "gtag('config', googleTagId)"
        ];

        for (const page of ['index.html', 'about/index.html', 'work-with-me/index.html']) {
          const html = await readFile(new URL(page, dir), 'utf8');
          const [head] = html.split('</head>', 1);

          if (!expectedAnalytics.every((snippet) => head.includes(snippet))) {
            throw new Error(`Missing Google Analytics tag ${googleTagId} in ${page}.`);
          }
        }
      }
    }
  }],
  devToolbar: {
    enabled: false
  }
});
