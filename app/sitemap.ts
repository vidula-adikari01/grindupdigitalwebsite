import type { MetadataRoute } from "next";
import { siteUrl } from "../data/site";

const paths = ["", "/portfolio", "/portfolio/catch", "/portfolio/garageos", "/products", "/contact", "/contact/demo"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
