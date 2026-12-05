import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import prerenderStatic from 'vite-plugin-prerender-static';
export default defineConfig({
    plugins: [
        react(),
        prerenderStatic({
            routes: [
                {
                    path: '/',
                    tags: {
                        title: 'Nisam Ibrahim — Videographer in Kozhikode',
                        description: 'Viral brand reels and cinematic wedding films. Shot in 4K, cut to land.',
                        url: 'https://nisamibrahim.netlify.app/',
                        image: 'https://nisamibrahim.netlify.app/images/og-share.jpg',
                    },
                },
            ],
            // This creates a basic HTML shell so crawlers see text
            render: function () {
                return "\n          <div id=\"root\">\n            <h1>Nisam Ibrahim \u2014 Videographer</h1>\n            <p>Viral brand reels, soulful wedding films, and live event coverage in Kozhikode, Kerala.</p>\n          </div>\n        ";
            },
        }),
    ],
});
