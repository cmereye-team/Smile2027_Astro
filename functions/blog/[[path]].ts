import { serveBlogWithFallback, type BlogFallbackContext } from "../../src/utils/blogFallback";

export const onRequestGet = (context: BlogFallbackContext): Promise<Response> =>
  serveBlogWithFallback(context, /^\/blog\/\d+$/i, "/blog-article/");
