'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { FramerIcon, PaintBrush01Icon } from '@hugeicons/core-free-icons'

const LOGOS = {
  Claude: '/tools/claude.png',
  Figma: '/tools/figma.png',
  Cursor: '/tools/cursor.png',
  GitHub: '/tools/github.svg',
  'VS Code': '/tools/vscode.png',
}
const ICONS = { Framer: FramerIcon, Procreate: PaintBrush01Icon }

export type Tool = keyof typeof LOGOS | keyof typeof ICONS

export default function ToolsUsed({ tools = ['Claude', 'Figma', 'Cursor', 'GitHub'] }: { tools?: Tool[] }) {
  return (
    <span style={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 20px' }}>
      {tools.map(name => (
        <span key={name} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap' }}>
          {name in LOGOS
            /* eslint-disable-next-line @next/next/no-img-element */
            ? <img src={LOGOS[name as keyof typeof LOGOS]} alt="" width={22} height={22} />
            : <HugeiconsIcon icon={ICONS[name as keyof typeof ICONS]} size={22} color="currentColor" strokeWidth={1.6} aria-hidden="true" />}
          {name}
        </span>
      ))}
    </span>
  )
}
