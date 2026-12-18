import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://naderkb.com',
  trailingSlash: 'always',
  redirects: { '/beyond-work': '/after-hours/' },
  image: {
    remotePatterns: [{ protocol: 'https', hostname: 'image.tmdb.org', pathname: '/t/p/w500/*' }],
  },
  devToolbar: { enabled: false },
});
