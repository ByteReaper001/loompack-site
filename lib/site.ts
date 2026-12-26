export const siteConfig = {
  name: 'loompack',
  version: '0.3.8',
  tagline: 'Turn your codebase into LLM-ready context. One command.',
  description:
    'loompack is a local-first CLI that packs your project into a single Markdown file. No accounts, no servers, no paid APIs.',
  packageName: '@kchaitanya/loompack',
  command: 'loom',
  outputFile: 'context.md',
  license: 'MIT',
  repoUrl: 'https://github.com/ByteReaper001/loompack',
  issuesUrl: 'https://github.com/ByteReaper001/loompack/issues',
  npmUrl: 'https://www.npmjs.com/package/@kchaitanya/loompack',
  authorUrl: 'https://github.com/ByteReaper001',
  licenseUrl: 'https://github.com/ByteReaper001/loompack/blob/main/LICENSE',
  installCommand: 'npm install -g @kchaitanya/loompack',
  npxCommand: 'npx @kchaitanya/loompack',
} as const

export const sectionLinks = [
  { label: 'Features', href: '/#features', id: 'features' },
  { label: 'How it works', href: '/#how-it-works', id: 'how-it-works' },
  { label: 'Commands', href: '/#commands', id: 'commands' },
] as const

export type CommandRow = {
  command: string
  description: string
  usage: string
}

export const commandRows: CommandRow[] = [
  {
    command: 'loom',
    description:
      'Pack the project into context.md. With no arguments in a terminal, opens the interactive menu.',
    usage: 'loom',
  },
  {
    command: 'loom --diff',
    description: 'Pack only files changed since HEAD.',
    usage: 'loom --diff',
  },
  {
    command: 'loom --stats',
    description: 'Print the top 5 largest files by estimated tokens.',
    usage: 'loom --stats',
  },
  {
    command: 'loom --tree',
    description: 'Print the included file tree to stdout.',
    usage: 'loom --tree',
  },
  {
    command: 'loom -o <file>',
    description: 'Output path (default: context.md). Alias: --output.',
    usage: 'loom -o review.md',
  },
  {
    command: 'loom --include <pattern>',
    description: 'Keep only matching paths (repeatable).',
    usage: 'loom --include "src/**"',
  },
  {
    command: 'loom --exclude <pattern>',
    description: 'Drop matching paths (repeatable).',
    usage: 'loom --exclude "**/*.test.js"',
  },
  {
    command: 'loom --no-redact',
    description: 'Disable secret redaction (use with care).',
    usage: 'loom --no-redact',
  },
  {
    command: 'loom -h, --help',
    description: 'Show this help.',
    usage: 'loom --help',
  },
  {
    command: 'loom -v, --version',
    description: 'Show the version.',
    usage: 'loom --version',
  },
]
