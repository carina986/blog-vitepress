import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // 将 '/my-blog/' 替换为你的仓库名称，注意开头的斜杠和结尾的斜杠都不能少
  base: '/blog-vitepress/',
  lang: 'en-US',
  // 选项卡标题 
  title: "my blog",
  description: "A VitePress Site",
  themeConfig: {
    // logo: '/logo.svg',
    // https://vitepress.dev/reference/default-theme-config
    // 顶部右侧导航栏
    nav: [
      { text: 'Home', link: '/index' },
      { text: 'Examples', link: '/test/markdown-examples' },
      { text: 'test', link: '/test/test1' },
      { text: 'vue3', link: '/vue3/base' }
    ],

    // 二级侧边导航栏
    sidebar: [
      {
        text: 'Examples',
         collapsed: false,//是否可折叠
        items: [
          { text: 'Markdown Examples', link: '/test/markdown-examples' },
          { text: 'Runtime API Examples', link: '/test/api-examples' }
        ]
      },
       {
        text: 'test',
        collapsed: false,
        items: [
          { text: 'Markdown Examples', link: '/test/markdown-examples' },
          { text: 'Runtime API Examples', link: '/test/api-examples' },
          { text: 'test1', link: '/test/test1' },
          { text: 'test2', link: '/test/test2' },
          { text: 'test3', link: '/test/test3' }
        ]
      },
      {
        text: 'vue3',
         collapsed: false,//是否可折叠
        items: [
          { text: 'base', link: '/vue3/base' }
        ]
      },

    ],
    // 外链
    // socialLinks: [
    //   { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    // ]
  }
})
