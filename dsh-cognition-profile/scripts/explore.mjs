#!/usr/bin/env node
// Each invocation replays the roster from brief, seed and routing options.
import { readFileSync } from 'node:fs'
import { createSparkTool } from '../lib/exploration.js'

const [question] = process.argv.slice(2)
if (question === '--help' || (!question && process.stdin.isTTY)) {
  console.log('node scripts/explore.mjs "研究问题"\nnode scripts/explore.mjs < request.json')
} else {
  try {
    const args = question ? { brief: question } : JSON.parse(readFileSync(0, 'utf8').replace(/^\uFEFF/, ''))
    if (args?.session_token) throw new Error('单次命令不能复用其他进程的令牌。请使用相同的 brief、seed 和选人参数。')
    const { session_token, ...output } = await createSparkTool().execute(args)
    console.log(JSON.stringify(output, null, 2))
    if (!output.ok) process.exitCode = 1
  } catch (error) {
    console.error(error.message)
    process.exitCode = 2
  }
}
