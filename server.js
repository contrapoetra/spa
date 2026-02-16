import { serve } from "bun"
import { join } from "path"

const server = serve({
  port: 3000,

  async fetch(req) {
    const url = new URL(req.url)
    const pathname = url.pathname

    // Try serving static file
    const filePath = join(process.cwd(), pathname)

    try {
      const file = Bun.file(filePath)
      if (await file.exists()) {
        return new Response(file)
      }
    } catch {}

    // SPA fallback
    return new Response(Bun.file("index.html"))
  }
})

console.log(`Server running at http://localhost:${server.port}`)

