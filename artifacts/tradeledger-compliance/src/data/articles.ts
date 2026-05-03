import atoVehicleLogbook from "@/content/articles/ato-vehicle-logbook-rule";
import atoBenchmarks from "@/content/articles/ato-benchmarks-2024-25";
import tparExplainer from "@/content/articles/tpar-explainer";
import sopaExplained from "@/content/articles/sopa-explained";

export interface Article {
  id: number;
  category: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  author: string;
  slug: string;
  featured: boolean;
  body: string;
}

export const articles: Article[] = [
  atoVehicleLogbook,
  atoBenchmarks,
  tparExplainer,
  sopaExplained,
];

export const categories = [
  "All",
  "Tax & BAS",
  "Job Management",
  "Industry News",
  "Tradie Spotlights",
] as const;
