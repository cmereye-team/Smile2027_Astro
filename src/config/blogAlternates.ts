/*
 * @FilePath: /src/config/blogAlternates.ts
 * @Description: 繁簡語言路徑解析與預渲染科普文章跨語系映射表 (供 SEOHead hreflang 與 Header 語系切換共用)
 */

export const HK_TO_CN_BLOG: Record<string, string> = {
  "161": "178",
  "162": "179",
  "169": "166",
};

export const CN_TO_HK_BLOG: Record<string, string> = Object.fromEntries(
  Object.entries(HK_TO_CN_BLOG).map(([hk, cn]) => [cn, hk])
);

export interface ResolvedAlternates {
  is404: boolean;
  isBlogArticleShell: boolean;
  canonicalPath: string;
  /** 用於 Header 語言切換器（保證一定指向有效 200 路由） */
  switchHk: string;
  switchCn: string;
  /** 用於 SEOHead <link rel="alternate" hreflang="...">（null 表示不應宣告該語系替代頁） */
  hreflangHk: string | null;
  hreflangCn: string | null;
  hreflangDefault: string | null;
}

function ensureTrailingSlash(path: string): string {
  if (!path || path === "/") return "/";
  if (path.endsWith("/") || /\.[a-z0-9]+$/i.test(path)) return path;
  return `${path}/`;
}

export function resolveRouteAlternates(pathname: string): ResolvedAlternates {
  const normalized = ensureTrailingSlash(pathname || "/");
  const cleanPath = normalized.replace(/^\/cn(?=\/|$)/, "") || "/";
  const isCnRoute = normalized === "/cn/" || normalized.startsWith("/cn/");

  const is404 = /^\/404(\.html|\/)?$/.test(cleanPath);
  const isBlogArticleShell = /^\/blog-article\/?$/.test(cleanPath);

  if (is404) {
    return {
      is404: true,
      isBlogArticleShell: false,
      canonicalPath: normalized,
      switchHk: "/",
      switchCn: "/cn/",
      hreflangHk: null,
      hreflangCn: null,
      hreflangDefault: null,
    };
  }

  if (isBlogArticleShell) {
    return {
      is404: false,
      isBlogArticleShell: true,
      canonicalPath: normalized,
      switchHk: "/blog/",
      switchCn: "/cn/blog/",
      hreflangHk: null,
      hreflangCn: null,
      hreflangDefault: null,
    };
  }

  const blogMatch = cleanPath.match(/^\/blog\/(\d+)\/?$/);
  if (blogMatch) {
    const id = blogMatch[1];
    if (isCnRoute) {
      const mappedHk = CN_TO_HK_BLOG[id];
      const selfCn = `/cn/blog/${id}/`;
      const hkTarget = mappedHk ? `/blog/${mappedHk}/` : null;
      return {
        is404: false,
        isBlogArticleShell: false,
        canonicalPath: selfCn,
        switchHk: hkTarget ?? "/blog/",
        switchCn: selfCn,
        hreflangHk: hkTarget,
        hreflangCn: selfCn,
        hreflangDefault: hkTarget ?? selfCn,
      };
    }

    const mappedCn = HK_TO_CN_BLOG[id];
    const selfHk = `/blog/${id}/`;
    const cnTarget = mappedCn ? `/cn/blog/${mappedCn}/` : null;
    return {
      is404: false,
      isBlogArticleShell: false,
      canonicalPath: selfHk,
      switchHk: selfHk,
      switchCn: cnTarget ?? "/cn/blog/",
      hreflangHk: selfHk,
      hreflangCn: cnTarget,
      hreflangDefault: selfHk,
    };
  }

  const standardHk = ensureTrailingSlash(cleanPath);
  const standardCn = ensureTrailingSlash(`/cn${cleanPath === "/" ? "/" : cleanPath}`);
  return {
    is404: false,
    isBlogArticleShell: false,
    canonicalPath: isCnRoute ? standardCn : standardHk,
    switchHk: standardHk,
    switchCn: standardCn,
    hreflangHk: standardHk,
    hreflangCn: standardCn,
    hreflangDefault: standardHk,
  };
}
