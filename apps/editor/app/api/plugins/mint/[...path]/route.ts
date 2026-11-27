import { handleMintPascalRequest } from '@mint/pascal-plugin/server'
import { resolvePublicUrl } from '@/lib/public-url'

export const runtime = 'nodejs'
export const dynamic = 'force-static'

export function generateStaticParams() {
  return [{ path: ['_placeholder'] }]
}

const route = (request: Request) =>
  handleMintPascalRequest(request, { origin: resolvePublicUrl(request) })

export { route as GET, route as POST }
