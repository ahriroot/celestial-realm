import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: '道友, 修仙吗',
    lang: 'zh-CN',
    description: 'A VitePress Site',
    themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        // nav: [
        //     { text: 'Home', link: '/' },
        //     { text: 'Examples', link: '/markdown-examples' },
        // ],

        // sidebar: [
        //     {
        //         text: 'Examples11111',
        //         items: [
        //             { text: 'Markdown Examples', link: '/markdown-examples' },
        //             { text: 'Runtime API Examples', link: '/api-examples' },
        //         ],
        //     },
        // ],

        socialLinks: [{ icon: 'github', link: 'https://github.com/ahriroot/celestial-realm.git' }],
    },
})
