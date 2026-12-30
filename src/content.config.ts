import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

const postCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/news' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    /** 英語版の題名と説明．titleEn がある記事だけ英語版にも載せる */
    titleEn: z.string().optional(),
    excerptEn: z.string().optional(),
    image: z.string().optional(),
    /** Alternative text for the cover image. Leave empty for decorative stock photos. */
    imageAlt: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    metadata: metadataDefinition(),
  }),
});

const symposiumCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/symposium' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string(),
    /** institute: 研究所の主催 / cbi: CBI研究機構全体の主催 */
    organizer: z.enum(['institute', 'cbi']),
    /** 研究所と共同で主催する団体（省略可） */
    coOrganizer: z.string().optional(),
    coOrganizerEn: z.string().optional(),
    coOrganizerUrl: z.url().optional(),
    /** true なら，共同主催の団体を先に書く */
    coOrganizerFirst: z.boolean().optional(),
    year: z.number(),
    startDate: z.date().optional(),
    endDate: z.date().optional(),
    /** true の間は，日程に「予定」と付ける */
    tentative: z.boolean().default(false),
    time: z.string().optional(),
    venue: z.string().optional(),
    venueEn: z.string().optional(),
    audience: z.string().optional(),
    audienceEn: z.string().optional(),
    fee: z.string().optional(),
    feeEn: z.string().optional(),
    registrationUrl: z.url().optional(),
    excerpt: z.string(),
    excerptEn: z.string(),
    draft: z.boolean().default(false),
  }),
});

const publicationCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/publications' }),
  schema: z.object({
    /** 並び順（小さいほど上） */
    order: z.number(),
    title: z.string(),
    titleEn: z.string(),
    info: z.string(),
    infoEn: z.string(),
    /** 編集部（省略可） */
    editors: z.string().optional(),
    editorsEn: z.string().optional(),
    excerpt: z.string(),
    excerptEn: z.string(),
    url: z.url().optional(),
    linkText: z.string().optional(),
    linkTextEn: z.string().optional(),
  }),
});

/** 個別ページの英語の本文．日本語版と同じファイル名で，それぞれの en/ フォルダーに置く */
const englishCollection = defineCollection({
  loader: glob({ pattern: '{symposium,facilities}/en/*.md', base: 'src/content' }),
});

const competitionCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/competition' }),
  schema: z.object({
    title: z.string(),
    startDate: z.date(),
    endDate: z.date(),
    venue: z.string(),
    venueEn: z.string(),
    scale: z.string().optional(),
    scaleEn: z.string().optional(),
    image: z.string().optional(),
    resultsUrl: z.url().optional(),
    winners: z.array(z.object({ team: z.string(), affiliation: z.string() })).default([]),
  }),
});

const facilityCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/facilities' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    titleEn: z.string(),
    university: z.string(),
    universityEn: z.string(),
    director: z.string(),
    directorEn: z.string(),
    excerpt: z.string(),
    excerptEn: z.string(),
    image: z.string(),
  }),
});

export const collections = {
  post: postCollection,
  symposium: symposiumCollection,
  competition: competitionCollection,
  facilities: facilityCollection,
  english: englishCollection,
  publications: publicationCollection,
};
