const staging = process.env.SH_STAGING === '1';
export default {
  output: 'standalone',
  env: { SH_STAGING: process.env.SH_STAGING || '' },
  // 301 desde las URLs del WordPress actual de smarthydro.cl (wp-sitemap.xml, revisado el 17-dic-2026)
  async redirects() {
    return [
      { source: '/politica-privacidad', destination: '/politica-de-privacidad', permanent: true },
      { source: '/memorias-e-informes-de-empresa', destination: '/transparencia', permanent: true },
      { source: '/convenios', destination: '/transparencia', permanent: true },
      { source: '/author/:path*', destination: '/', permanent: true },
      { source: '/elementor-hf/:path*', destination: '/', permanent: true },
      { source: '/feed', destination: '/', permanent: true },
      { source: '/comments/feed', destination: '/', permanent: true },
      { source: '/wp-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
      // PDF de Transparencia que vivían en el WordPress (copiados a /public/docs el 17-dic-2026)
      { source: '/wp-content/uploads/:y/:m/:file(.*\\.pdf)', destination: '/docs/:file', permanent: true },
    ];
  },
  async headers() {
    const h = [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }];
    if (staging) h.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
    return [{ source: '/:path*', headers: h }, { source: '/f6/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }];
  },
};
