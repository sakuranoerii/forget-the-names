// Read-only host-side diagnostic. No remote requests, paths or profile names in the output.
import { inspectLibrary } from '../lib/library-status.js'
const status = inspectLibrary(process.argv[2] || '')
console.log(JSON.stringify(status, null, 2))
if (!status.ok) process.exitCode = 1
