import { defineNuxtConfig } from "nuxt/config";

const cubeBaseURL = process.env.CUBE_BASE_URL;
if (!cubeBaseURL) throw new Error("Missing env: CUBE_BASE_URL");

export default defineNuxtConfig({
  compatibilityDate: "2026-01-01",
  devtools: {
    enabled: true,
    timeline: { enabled: true }
  },
  modules: ["@nuxt/image", "@nuxtjs/seo", "@nuxt/eslint", "@nuxt/fonts"],
  eslint: { config: { standalone: false } },
  routeRules: { "/**": { prerender: true } },
  css: ["assets/css/main.scss"],
  sitemap: { zeroRuntime: true },

  components: [
    {
      path: "~/components",
      pathPrefix: false
    }
  ],

  vite: {
    optimizeDeps: {
      include: ["@vueuse/core"]
    }
  },

  site: {
    url: "https://www.myzjut.org",
    name: "浙江工业大学精弘网络",
    defaultLocale: "zh-CN"
  },

  runtimeConfig: {
    public: {
      lastUpdateYear: new Date().getFullYear(),
      contact: {
        email: "jhwl2002@zjut.edu.cn",
        github: "https://github.com/zjutjh",
        wechat: {
          jxhzx: "gh_30765353fa78",
          jhwl: "zjutjh"
        }
      }
    }
  },

  schemaOrg: {
    identity: {
      type: "Organization",
      name: "浙江工业大学精弘网络",
      logo: "/favicon.png",
      sameAs: ["https://github.com/zjutjh", "https://space.bilibili.com/485566103"]
    }
  },

  image: {
    domains: [new URL(cubeBaseURL).hostname, "open.weixin.qq.com"],
    alias: { "/": cubeBaseURL },
    providers: {
      wechatOpen: {
        name: "wechatOpen",
        provider: "~/providers/wechat-open"
      },
      uqr: {
        name: "uqr",
        provider: "~/providers/uqr"
      }
    }
  },

  fonts: {
    families: [
      {
        name: "AliSans-EN",
        src: [{ url: `${cubeBaseURL}fonts/AlibabaSans-EN.woff2` }],
        weights: ["400"],
        preload: true
      },
      {
        name: "ZLY-song",
        src: [{ url: `${cubeBaseURL}fonts/ZoomlaYasong.woff2` }],
        weights: ["400"],
        preload: true,
        glyphs: ["精弘网络，取用首页我们的故事产品部门活动加入"]
      }
    ]
  },

  app: {
    head: {
      meta: [
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover"
        },
        { name: "theme-color", content: "#d20001" },
        { name: "mobile-web-app-capable", content: "yes" },
        {
          name: "apple-mobile-web-app-status-bar-style",
          content: "black-translucent"
        }
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/favicon.png" },
        { rel: "apple-touch-icon", href: "/favicon.png" },
        { rel: "shortcut icon", href: "/favicon.png" },
        { rel: "dns-prefetch", href: "//open.weixin.qq.com" }
      ]
    }
  },

  typescript: {
    // customize tsconfig.app.json
    tsConfig: {
      include: ["../constants/*.ts"]
    },
    // customize tsconfig.shared.json
    sharedTsConfig: {
      // ...
    },
    // customize tsconfig.node.json
    nodeTsConfig: {
      // ...
    }
  },
  nitro: {
    typescript: {
      // customize tsconfig.server.json
      tsConfig: {
        // ...
      }
    }
  }
});
