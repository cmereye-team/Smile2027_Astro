export interface BlogFallbackContext {
  request: Request;
  next: () => Promise<Response>;
  env: {
    ASSETS: {
      fetch: (req: Request) => Promise<Response>;
    };
  };
}

/**
 * 優先放行靜態預渲染文章（如 /blog/161/），僅在靜態資源回傳 404 且為數字文章 ID 時
 * 才內部回退至對應語系的動態文章兜底殼頁，避免覆寫 Sitemap 已收錄的靜態文章。
 */
export async function serveBlogWithFallback(
  context: BlogFallbackContext,
  idPattern: RegExp,
  shellPath: string
): Promise<Response> {
  const response = await context.next();
  if (response.status !== 404) {
    return response;
  }

  const url = new URL(context.request.url);
  const cleanPath = url.pathname.replace(/\/+$/, "");
  if (!idPattern.test(cleanPath)) {
    return response;
  }

  const shellUrl = new URL(shellPath, url.origin);
  const shellResponse = await context.env.ASSETS.fetch(new Request(shellUrl.toString()));
  return new Response(shellResponse.body, {
    status: 200,
    headers: shellResponse.headers,
  });
}
