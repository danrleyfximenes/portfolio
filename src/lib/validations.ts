import { z } from "zod";

export const projectSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().min(10),
  shortDescription: z.string().max(160),
  image: z.string().startsWith("/projects/"),
  gallery: z.array(z.string().startsWith("/projects/")).optional(),
  tags: z.array(z.string()).min(1),
  category: z.enum(["web", "mobile", "fullstack", "opensource", "other"]),
  status: z.enum(["completed", "in-progress", "archived"]).default("completed"),
  featured: z.boolean().default(false),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  links: z.object({
    live: z.string().url().optional().or(z.literal("")),
    github: z.string().url().optional().or(z.literal("")),
    caseStudy: z.string().url().optional().or(z.literal("")),
  }),
  highlights: z.array(z.string()).optional(),
  role: z.string().optional(),
});

export const aboutSchema = z.object({
  name: z.string(),
  title: z.string(),
  bio: z.string().optional(),
  avatar: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  location: z.string().optional(),
  website: z.string().url().optional(),
  social: z.object({
    github: z.string().url().optional(),
    linkedin: z.string().url().optional(),
    twitter: z.string().url().optional(),
    whatsapp: z.string().optional(),
  }),
  skills: z.array(z.string()).optional(),
});

export const socialLinksSchema = z.object({
  whatsapp: z.string().regex(/^https:\/\/wa\.me\/\d+$/),
  github: z.string().url(),
  linkedin: z.string().url(),
  email: z.string().email(),
});

export type Project = z.infer<typeof projectSchema>;
export type About = z.infer<typeof aboutSchema>;
export type SocialLinks = z.infer<typeof socialLinksSchema>;
