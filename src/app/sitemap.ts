import type { MetadataRoute } from "next";
import { categories, productImages, products, subcategories } from "@/lib/data";
import { optimizedImageUrl } from "@/lib/images";
import { absoluteImageUrl, SITE_URL } from "@/lib/seo";
import { standards } from "@/lib/standards";

const LAST_MODIFIED = "2026-12-28";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    ...standards.map((item) => `/standards/${item.slug}`),
    "/about",
    "/contact",
    "/privacy",
    "/terms-conditions",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: LAST_MODIFIED,
    })),
    ...categories.map((category) => ({
      url: `${SITE_URL}/category/${category.slug}`,
      lastModified: LAST_MODIFIED,
    })),
    ...subcategories.map((subcategory) => ({
      url: `${SITE_URL}/category/${subcategory.slug}`,
      lastModified: LAST_MODIFIED,
    })),
    ...products.map((product) => {
      const image = productImages[product.slug];
      const absolute = image
        ? absoluteImageUrl(optimizedImageUrl(image, product.slug))
        : undefined;
      return {
        url: `${SITE_URL}/products/${product.slug}`,
        lastModified: LAST_MODIFIED,
        ...(absolute ? { images: [absolute] } : {}),
      };
    }),
  ];
}
