import fs from 'node:fs/promises'
import path from 'node:path'
import { cache } from 'react'
import rehypeShiki from '@shikijs/rehype'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified, type Plugin } from 'unified'
import { visit } from 'unist-util-visit'
import type { Element, Root, RootContent } from 'hast'

import type { SearchSection } from '@/lib/search'

export const DOC_SLUGS = [
  'getting-started',
  'cli-reference',
  'file-selection',
  'secret-redaction',
  'token-estimates',
  'diff-mode',
  'troubleshooting',
  'changelog',
  'contributing',
] as const

export type DocSlug = (typeof DOC_SLUGS)[number]

export type DocHeading = {
  id: string
  text: string
  level: 2 | 3
}

export type Doc = {
  slug: DocSlug
  number: string
  title: string
  description: string
  headings: DocHeading[]
  html: string
  sections: SearchSection[]
}

export type DocNavItem = {
  slug: DocSlug
  number: string
  title: string
}

const docsDir = path.join(process.cwd(), 'docs')

function splitFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw)
  if (!match) return { data: {}, body: raw }

  const data: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const index = line.indexOf(':')
    if (index === -1) continue
    const key = line.slice(0, index).trim()
    const value = line
      .slice(index + 1)
      .trim()
      .replace(/^["']|["']$/g, '')
    data[key] = value
  }

  return { data, body: raw.slice(match[0].length) }
}

function nodeText(node: RootContent | Root | Element): string {
  if (node.type === 'text') return node.value
  if (node.type === 'element' || node.type === 'root') {
    return (node.children ?? []).map((child) => nodeText(child as RootContent)).join(' ')
  }
  return ''
}

function cleanText(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

const wrapTables: Plugin<[], Root> = () => (tree) => {
  visit(tree, 'element', (node, index, parent) => {
    if (node.tagName !== 'table' || !parent || typeof index !== 'number') return
    const parentClass = parent.type === 'element' ? String(parent.properties?.className ?? '') : ''
    if (parentClass.includes('table-wrap')) return

    parent.children[index] = {
      type: 'element',
      tagName: 'div',
      properties: { className: ['table-wrap'] },
      children: [node],
    } as Element
  })
}

async function buildDoc(slug: DocSlug, index: number): Promise<Doc> {
  const file = path.join(docsDir, `${slug}.md`)
  const raw = await fs.readFile(file, 'utf8')
  const { data, body } = splitFrontmatter(raw)

  const title = data.title ?? slug
  const description = data.description ?? ''
  const headings: DocHeading[] = []
  const sections: SearchSection[] = []

  const collect: Plugin<[], Root> = () => (tree) => {
    let current: { heading: string; id: string; parts: string[] } | null = {
      heading: title,
      id: '',
      parts: [],
    }

    const flush = () => {
      if (!current) return
      const text = cleanText(current.parts.join(' '))
      if (current.heading !== title || text) {
        sections.push({
          slug,
          pageTitle: title,
          heading: current.heading,
          id: current.id,
          text: text.slice(0, 4000),
        })
      }
    }

    for (const node of tree.children) {
      if (node.type === 'element' && (node.tagName === 'h2' || node.tagName === 'h3')) {
        const text = cleanText(nodeText(node))
        const id = String(node.properties?.id ?? '')
        headings.push({ id, text, level: node.tagName === 'h2' ? 2 : 3 })

        if (node.tagName === 'h2') {
          flush()
          current = { heading: text, id, parts: [] }
        } else {
          current?.parts.push(text)
        }
      } else {
        const text = nodeText(node)
        if (text.trim()) current?.parts.push(text)
      }
    }
    flush()
  }

  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(wrapTables)
    .use(collect)
    .use(rehypeShiki, {
      theme: 'vesper',
      defaultLanguage: 'text',
      fallbackLanguage: 'text',
    })
    .use(rehypeStringify)

  const output = await processor.process(body)

  return {
    slug,
    number: String(index + 1).padStart(2, '0'),
    title,
    description,
    headings,
    html: String(output),
    sections,
  }
}

export const getAllDocs = cache(async (): Promise<Doc[]> => {
  return Promise.all(DOC_SLUGS.map((slug, index) => buildDoc(slug, index)))
})

export async function getDoc(slug: string): Promise<Doc | null> {
  const docs = await getAllDocs()
  return docs.find((doc) => doc.slug === slug) ?? null
}

export async function getDocsNavigation(): Promise<DocNavItem[]> {
  const docs = await getAllDocs()
  return docs.map(({ slug, number, title }) => ({ slug, number, title }))
}

export async function getSearchSections(): Promise<SearchSection[]> {
  const docs = await getAllDocs()
  return docs.flatMap((doc) => doc.sections)
}

export async function getAdjacentDocs(slug: string): Promise<{
  previous: DocNavItem | null
  next: DocNavItem | null
}> {
  const docs = await getAllDocs()
  const index = docs.findIndex((doc) => doc.slug === slug)
  if (index === -1) return { previous: null, next: null }

  const toNav = (doc: Doc): DocNavItem => ({
    slug: doc.slug,
    number: doc.number,
    title: doc.title,
  })

  return {
    previous: index > 0 ? toNav(docs[index - 1]) : null,
    next: index < docs.length - 1 ? toNav(docs[index + 1]) : null,
  }
}
