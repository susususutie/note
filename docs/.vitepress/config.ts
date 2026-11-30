// import { version } from "../../package.json";
import { open, opendir } from "node:fs/promises";
import { URL } from "node:url";

type NavItem = { text: string; activeMatch: string; link: string };
type SidebarItem = { text: string; link: string };

// 导航文字去掉编号，链接保留编号
const stripOrderPrefix = (s: string) => s.replace(/^\d{2}-/, "");

async function generateNavAndSidebar() {
  const nav: NavItem[] = [];
  const sidebar: Record<string, SidebarItem[]> = {};

  const dir = await opendir(new URL("../", import.meta.url));
  const dirNames: string[] = [];
  for await (const dirent of dir) {
    // 1. dir
    // 2. not .xx
    if (dirent.isDirectory() && !dirent.name.startsWith(".") && dirent.name !== "public") {
      dirNames.push(dirent.name);
    }
  }
  dirNames.sort((a, b) => a.localeCompare(b));

  for (const dirName of dirNames) {
    nav.push({
      text: stripOrderPrefix(dirName).toUpperCase(),
      activeMatch: `/${dirName}/`,
      link: `/${dirName}/`,
    });

    const fileNames: string[] = [];
    const cDir = await opendir(new URL(`../${dirName}`, import.meta.url));
    for await (const cDirName of cDir) {
      if (cDirName.isFile() && cDirName.name.endsWith(".md")) fileNames.push(cDirName.name);
    }
    fileNames.sort((a, b) => {
      if (a === "index.md") return -1;
      if (b === "index.md") return 1;
      return a.localeCompare(b);
    });

    const sidebarArr: SidebarItem[] = [];
    for (const fileName of fileNames) {
      const file = await open(new URL(`../${dirName}/${fileName}`, import.meta.url));
      try {
        const contents = await file.readFile({ encoding: "utf8" });
        const lines = contents.split(/\n+/);
        const title = lines[0].split(/#\s+/)[1];
        const cname = fileName.replace(/\.md$/, "");

        sidebarArr.push({
          text: title,
          link: cname === "index" ? `/${dirName}/` : `/${dirName}/${cname}`,
        });
      } finally {
        await file.close();
      }
    }

    sidebar[`/${dirName}/`] = sidebarArr;
  }

  return { nav, sidebar };
}

const { nav, sidebar } = await generateNavAndSidebar();

export default {
  base: "/note/",
  // outDir: "../docs",

  lang: "zh-CN",
  title: "Note",
  description: "VitePress 驱动的个人笔记.",

  lastUpdated: true,
  cleanUrls: false,

  head: [
    ["meta", { name: "theme-color", content: "#3c8772" }],
    ["link", { rel: "icon", href: "/note/favicon.ico" }],
  ],

  markdown: {
    headers: {
      level: [0, 0],
    },
  },

  themeConfig: {
    search: {
      provider: "local",
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: "搜索文档",
                buttonAriaLabel: "搜索文档",
              },
              modal: {
                noResultsText: "无法找到相关结果",
                resetButtonTitle: "清除查询条件",
                footer: {
                  selectText: "选择",
                  navigateText: "切换",
                  closeText: "关闭搜索框",
                },
              },
            },
          },
        },
      },
    },

    nav,
    sidebar,

    socialLinks: [{ icon: "github", link: "https://github.com/susususutie/note" }],
    outlineTitle: "文档目录",
    outline: [2, 3],

    // 下列许多label只在窄屏下才会显示, 例如切换按钮收缩到下拉框时才会展示
    darkModeSwitchLabel: "切换主题",
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "回到顶部",
    editLink: {
      pattern: "https://github.com/susususutie/note/edit/main/docs/:path",
      text: "在 GitHub 上编辑",
    },
    footer: {
      message: "蛤? 👓",
      copyright: "Copyright © 2023 sutie",
    },
    lastUpdatedText: "更新时间",
    docFooter: {
      prev: "上一篇",
      next: "下一篇",
    },
  },
};
