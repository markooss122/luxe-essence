// Genera el PDF del CV a partir de src/cv.html usando Chromium headless (Puppeteer).
// Uso: npm run pdf  ->  dist/CV-Marcos-Alcega.pdf
import puppeteer from 'puppeteer'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'
import { mkdirSync } from 'node:fs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const inputUrl = pathToFileURL(resolve(root, 'src/cv.html')).href
const outDir = resolve(root, 'dist')
mkdirSync(outDir, { recursive: true })
const output = resolve(outDir, 'CV-Marcos-Alcega.pdf')

const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  await page.goto(inputUrl, { waitUntil: 'networkidle0' })
  await page.pdf({
    path: output,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  })
  console.log('✅ PDF generado:', output)
} finally {
  await browser.close()
}
