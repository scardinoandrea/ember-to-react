import { z } from 'zod';

export const PAGE_ID = /^[a-z0-9-]{2,40}$/;
export const ANCHOR_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Anchors produced by the page template; authors may not reuse them on their own headings. */
export const RESERVED_ANCHORS = ['mapping', 'why-no-1-1', 'code', 'gotchas', 'references'] as const;

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const ref = z.object({ title: z.string().min(1), url: z.url({ protocol: /^https$/ }) }).strict();

const mappingRow = z
  .object({
    ember: z.string().min(1),
    react: z.string().min(1),
    strength: z.enum(['direct', 'partial', 'none']),
    anchor: z.string().regex(ANCHOR_ID),
  })
  .strict();

export const frontmatterSchema = z
  .object({
    id: z.string().regex(PAGE_ID),
    title: z.string().min(1).max(60),
    summary: z
      .string()
      .min(1)
      .refine((s) => words(s) <= 25, 'summary must be at most 25 words'),
    kind: z.enum(['concept', 'guide']),
    match: z.enum(['direct', 'partial', 'none']).optional(),
    compiler: z.boolean().default(false),
    status: z.enum(['stub', 'published']),
    mapping: z.array(mappingRow).max(6).default([]),
    keywords: z
      .object({ ember: z.array(z.string()).default([]), react: z.array(z.string()).default([]) })
      .strict()
      .default({ ember: [], react: [] }),
    refs: z
      .object({ ember: z.array(ref).default([]), react: z.array(ref).default([]) })
      .strict()
      .default({ ember: [], react: [] }),
  })
  .strict()
  .superRefine((fm, ctx) => {
    if (fm.kind === 'concept' && !fm.match)
      ctx.addIssue({
        code: 'custom',
        message: 'match is required for kind: concept',
        path: ['match'],
      });
    if (fm.kind === 'guide' && fm.match)
      ctx.addIssue({
        code: 'custom',
        message: 'match must be absent for kind: guide',
        path: ['match'],
      });
  });

export type Frontmatter = z.infer<typeof frontmatterSchema>;

export const navSchema = z
  .object({
    sections: z
      .array(
        z
          .object({
            slug: z.string().regex(ANCHOR_ID),
            title: z.string().min(1),
            question: z.string().min(1),
            pages: z.array(z.string().regex(PAGE_ID)).min(1),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

export type Nav = z.infer<typeof navSchema>;

export const linkAllowlistSchema = z
  .object({ domains: z.array(z.string().regex(/^[a-z0-9.-]+$/)).min(1) })
  .strict();
