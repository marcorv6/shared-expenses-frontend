import type { MetadataRoute } from "next";

/** Private, auth-gated app: do not index by default (adjust for public marketing pages later). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
