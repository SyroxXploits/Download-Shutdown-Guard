import http from 'http'
import https from 'https'

export interface HttpResponse {
  status: number
  body: string
  headers: Record<string, string>
}

export interface HttpRequestOptions {
  method?: string
  body?: string
  headers?: Record<string, string>
  timeoutMs?: number
}

function collectHeaders(
  headers: http.IncomingHttpHeaders
): Record<string, string> {
  const result: Record<string, string> = {}
  Object.entries(headers).forEach(([key, value]) => {
    result[key] = Array.isArray(value) ? value.join('; ') : (value ?? '')
  })
  return result
}

/** HTTP(S) request helper for local torrent clients, including TLS Web UIs. */
export function httpRequest(
  url: string,
  options: HttpRequestOptions = {}
): Promise<HttpResponse> {
  return new Promise((resolve, reject) => {
    let parsed: URL
    try {
      parsed = new URL(url)
    } catch (error) {
      reject(error)
      return
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      reject(new Error(`Unsupported protocol: ${parsed.protocol}`))
      return
    }

    const client = parsed.protocol === 'https:' ? https : http
    const req = client.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
        path: parsed.pathname + parsed.search,
        method: options.method || 'GET',
        headers: options.headers
      },
      res => {
        let data = ''
        res.on('data', chunk => {
          data += chunk
        })
        res.on('end', () => {
          resolve({
            status: res.statusCode ?? 0,
            body: data,
            headers: collectHeaders(res.headers)
          })
        })
      }
    )

    req.on('error', reject)
    req.setTimeout(options.timeoutMs ?? 5000, () => {
      req.destroy(new Error('Request timeout'))
    })
    if (options.body) req.write(options.body)
    req.end()
  })
}
