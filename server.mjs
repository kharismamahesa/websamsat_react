import { createReadStream, statSync } from 'node:fs'
import { createServer, request as httpRequest } from 'node:http'
import { request as httpsRequest } from 'node:https'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const port = Number(process.env.PORT || 4173)
const apiUrl = new URL(process.env.SAMSAT_API_URL || 'https://bapenda.riau.go.id/api')
const apiKey = process.env.SAMSAT_API_KEY
const distDirectory = fileURLToPath(new URL('./dist/', import.meta.url))

if (!apiKey) {
  console.error('SAMSAT_API_KEY belum dikonfigurasi di file .env.')
  process.exit(1)
}

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

function proxyApi(request, response) {
  const relativePath = request.url.slice('/api'.length).replace(/^\//, '')
  const upstream = new URL(relativePath, `${apiUrl.origin}${apiUrl.pathname.replace(/\/$/, '')}/`)
  upstream.searchParams.set('api_key', apiKey)
  const requestUpstream = upstream.protocol === 'https:' ? httpsRequest : httpRequest
  const proxyRequest = requestUpstream(upstream, {
    method: request.method,
    headers: {
      ...request.headers,
      accept: 'application/json',
      host: upstream.host,
    },
  }, (proxyResponse) => {
    response.writeHead(proxyResponse.statusCode || 502, proxyResponse.headers)
    proxyResponse.pipe(response)
  })

  proxyRequest.on('error', (error) => {
    response.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' })
    response.end(JSON.stringify({ message: `Proxy API gagal: ${error.message}` }))
  })
  request.pipe(proxyRequest)
}

function serveStatic(request, response) {
  let pathname
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
  } catch {
    response.writeHead(400)
    response.end('URL tidak valid.')
    return
  }

  const requestedPath = pathname === '/' ? '/index.html' : pathname
  const filePath = normalize(join(distDirectory, requestedPath))
  if (!filePath.startsWith(distDirectory)) {
    response.writeHead(403)
    response.end('Akses ditolak.')
    return
  }

  try {
    statSync(filePath).isFile()
  } catch {
    const indexPath = join(distDirectory, 'index.html')
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    createReadStream(indexPath).pipe(response)
    return
  }

  response.writeHead(200, {
    'Content-Type': mimeTypes[extname(filePath)] || 'application/octet-stream',
    'Cache-Control': extname(filePath) === '.html' ? 'no-cache' : 'public, max-age=31536000',
  })
  createReadStream(filePath).pipe(response)
}

createServer((request, response) => {
  if (request.url?.startsWith('/api')) {
    proxyApi(request, response)
  } else {
    serveStatic(request, response)
  }
}).listen(port, () => {
  console.log(`Samsat Riau berjalan di http://localhost:${port}`)
})
