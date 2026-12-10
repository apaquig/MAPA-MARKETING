import type { L } from "./types";

/**
 * Local-market architecture. A city page is generated ONLY when `published: true`
 * AND real, differentiated copy exists in `content`. All are unpublished today to
 * avoid thin/duplicate pages. No physical offices or addresses are claimed.
 */
export interface City {
  slug: string;
  name: string;
  state: "NJ" | "NY" | "PA";
  published: boolean;
  content?: {
    title: L;
    intro: L;
    /** genuinely local insights — must be written, not templated */
    localInsights: L[];
  };
}

const c = (slug: string, name: string): City => ({ slug, name, state: "NJ", published: false });

export const cities: City[] = [
  c("newark", "Newark"),
  c("elizabeth", "Elizabeth"),
  c("jersey-city", "Jersey City"),
  c("kearny", "Kearny"),
  c("east-orange", "East Orange"),
  c("paterson", "Paterson"),
  c("union-city", "Union City"),
  c("hackensack", "Hackensack"),
  c("clifton", "Clifton"),
  c("north-bergen", "North Bergen"),
];

export const publishedCities = () => cities.filter((x) => x.published && x.content);
export const getCity = (slug: string) => publishedCities().find((x) => x.slug === slug);

/** Cities used in schema `areaServed` (service area, not an office). */
export const areaServed = ["New Jersey", "New York", "Pennsylvania", "United States"];
