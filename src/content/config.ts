import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { projectSchema, aboutSchema } from "../lib/validations";

const projects = defineCollection({
  type: "content",
  schema: projectSchema,
});

const about = defineCollection({
  loader: glob({ pattern: "about.mdx", base: "./src/content" }),
  schema: aboutSchema,
});

export const collections = { projects, about };
