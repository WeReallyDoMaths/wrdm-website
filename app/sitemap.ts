import type { MetadataRoute } from "next";

import { courses, SITE_URL } from "./site/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/courses", "/videos", "/enrol", "/privacy-policy", "/terms-and-conditions", "/refund-policy"];
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...courses.map((course) => ({ url: `${SITE_URL}/courses/${course.slug}` })),
  ];
}
