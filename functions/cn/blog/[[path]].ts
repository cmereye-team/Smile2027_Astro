import { serveBlogWithFallback, type BlogFallbackContext } from "../../../src/utils/blogFallback";

export const onRequestGet = (context: BlogFallbackContext): Promise<Response> =>
  serveBlogWithFallback(context, /^\/cn\/blog\/\d+$/i, "/cn/blog-article/");
