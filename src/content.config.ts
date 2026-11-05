import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { STORES, AREAS } from './config';

const storeEntry = z.object({
  /** 화면에 보여줄 버전 이름. 예: v2026.01, v26/03/30 */
  version: z.string().optional(),
  /** 마지막 수정일. YYYY-MM-DD 또는 YYYY-MM. 모르면 비워 두면 '확인 필요' 배지가 붙습니다. */
  updated: z.string().optional(),
  /** 이 스토어에서 부르는 기능 이름이 다를 때 (예: US '스페셜 컬러') */
  label: z.string().optional(),
  status: z.enum(['active', 'deprecated']).default('active'),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    area: z.enum(AREAS),
    /** 같은 영역 안에서 그룹으로 묶을 때 쓰는 소제목 (예: '옵션 · 컬러칩') */
    group: z.string().default('기본'),
    order: z.number().default(100),
    summary: z.string(),
    tools: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
    stores: z.record(z.enum(STORES), storeEntry),
  }),
});

export const collections = { guides };
