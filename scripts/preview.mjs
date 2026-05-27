// Sirve src/ en http://localhost:4321 para previsualizar el CV en el navegador mientras editas.
// Uso: npm run preview
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, extname } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const srcDir = resolve(__dirname, '..', 'src')
const port = 4321

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }

createServer(async (req, res) => {
  const path = req.url === '/' ? '/cv.html' : req.url
  try {
    const file = resolve(srcDir, '.' + path)
    const data = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' })
    res.end(data)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}).listen(port, () => console.log(`👀 Preview en http://localhost:${port}  (Ctrl+C para parar)`))
