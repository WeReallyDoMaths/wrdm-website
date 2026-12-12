import type { MetadataRoute } from "next";

import { courses, freeLevels, SITE_URL } from "./site/data";
import { units } from "./site/units";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/courses", "/free-resources", "/support", "/parents", "/free-resources/teachers", "/enrol", "/privacy-policy", "/terms-and-conditions", "/refund-policy"];
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...courses.map((course) => ({ url: `${SITE_URL}/courses/${course.slug}` })),
    ...freeLevels.map((level) => ({ url: `${SITE_URL}/free-resources/${level.slug}` })),
    ...units.map((unit) => ({ url: `${SITE_URL}/units/${unit.slug}` })),
  ];
}
