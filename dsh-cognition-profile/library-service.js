// Optional DSH Web integration. Only aggregate counts leave the host.
// This namespace has no model-facing tools or configuration writes.
import { inspectLibrary } from './lib/library-status.js'

const pkg = '@local/dsh-cognition-profile'
const key = 'ftnLibrary'
const id = pkg + '#ftnLibrary/inspect'
function parsePath(value) {
  if (typeof value !== 'string' || value.length > 4096 || value.includes('\0')) {
    throw new TypeError('Invalid library path')
  }
  return value.trim()
}

export function mountLibraryCheck(ctx) {
  if (!ctx.typert?.register || !ctx.provide) return
  const service = {
    inspect(path) {
      if (typeof path !== 'string' || (path.trim() !== '' && ctx.settings.writable !== true)) {
        return { ok: false, code: 'unavailable' }
      }
      return inspectLibrary(path)
    },
  }
  Object.defineProperty(service, 'typertRemote', { value: { service, serviceKey: key, namespace: key } })
  ctx.provide(key, service)
  ctx.typert.register({
    package: pkg, face: 'host', schemas: [], model: { services: [], events: [], objects: [] },
    invocations: [{
      id, service: key, namespace: key, method: 'inspect', invocation: { kind: 'direct' },
      parameters: [{ name: 'path', wire: 'path', source: 'json',
        codec: { mode: 'strict', typeSymbol: id + ':path', create: () => ({ parse: parsePath }) } }],
      result: { mode: 'src-json' },
    }],
  })
}
