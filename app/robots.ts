import type { MetadataRoute } from "next";

export default function Robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: 'googleBot',
                disallow: '/api/',
                allow: '/home',
                crawlDelay: 10,
            }, {
                userAgent: 'binBot',
                disallow: '/api/',
                allow: '/home',
                crawlDelay: 10,
            },
        ],
        sitemap: ['https://www.example.com/sitemap.xml', 'https://www.example.com/sitemap-1.xml',]
    }
}