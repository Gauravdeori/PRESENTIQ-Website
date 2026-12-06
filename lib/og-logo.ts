import 'server-only'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const dir = join(process.cwd(), 'assets', 'brand')

/** The logo as data URLs for next/og (Satori can't fetch local files). */
export async function ogLogo() {
  const [mark, wordmark] = await Promise.all([
    readFile(join(dir, 'og-mark.png')),
    readFile(join(dir, 'og-wordmark.png')),
  ])
  return {
    mark: `data:image/png;base64,${mark.toString('base64')}`,
    wordmark: `data:image/png;base64,${wordmark.toString('base64')}`,
  }
}
