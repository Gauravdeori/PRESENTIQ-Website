import 'server-only'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const dir = join(process.cwd(), 'assets', 'fonts')

export async function ogFonts() {
  const [semibold, regular, mono] = await Promise.all([
    readFile(join(dir, 'Geist-SemiBold.ttf')),
    readFile(join(dir, 'Geist-Regular.ttf')),
    readFile(join(dir, 'GeistMono-Regular.ttf')),
  ])
  return [
    { name: 'Geist', data: semibold, weight: 600 as const, style: 'normal' as const },
    { name: 'Geist', data: regular, weight: 400 as const, style: 'normal' as const },
    { name: 'Geist Mono', data: mono, weight: 400 as const, style: 'normal' as const },
  ]
}
