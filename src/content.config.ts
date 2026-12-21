import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pessoa = z.object({
  nome: z.string(),
  cargo: z.string(),
  url: z.string().url().optional(),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60),
    description: z.string().max(155),
    resumo: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    categoria: z.string(),
    leitura: z.number().int().positive(),
    autor: z.string().default('Time de produto do GEO'),
    autorPessoa: pessoa.optional(),
    revisor: pessoa.optional(),
    atualizado: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    tela: z.string().optional(),
  }),
});

const ajuda = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ajuda' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60),
    description: z.string().max(155),
    resumo: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    categoria: z.string(),
    ordem: z.number().int().positive(),
    onde: z.string(),
    autor: z.string().default('Time de produto do GEO'),
    autorPessoa: pessoa.optional(),
    revisor: pessoa.optional(),
    atualizado: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    tela: z.string().optional(),
  }),
});

export const collections = { blog, ajuda };
