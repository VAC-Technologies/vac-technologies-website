import { z } from "zod";
import { BUDGET_TIMELINES, PROJECT_TYPES } from "@/data/site-content";

export const inquiryInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email like you@company.com.")
    .max(254, "Email address is too long."),
  projectType: z.enum(PROJECT_TYPES, {
    message: "Select a valid project type.",
  }),
  budgetTimeline: z.enum(BUDGET_TIMELINES, {
    message: "Select a valid budget or timeline.",
  }),
  details: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your project.")
    .max(4000, "Project details must be 4000 characters or fewer."),
  /** Hidden honeypot field; legitimate users leave it empty. */
  companyWebsite: z.string().max(200).optional().default(""),
});

export type InquiryInput = z.infer<typeof inquiryInputSchema>;

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  budgetTimeline: string;
  details: string;
  sourcePage: string;
  status: string;
  createdAt: string;
}
