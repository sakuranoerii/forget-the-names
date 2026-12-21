import z from '@deepseek-ai/schemastery'
import { mountLibraryCheck } from './library-service.js'
import { createSparkTool } from './lib/exploration.js'

export const name = 'dsh-cognition-profile'
export const inject = ['tools']

export const Config = z.object({
  cardsDir: z.string().default('').volatile().description('群像卡库目录或 personas.json 路径，留空使用内置库'),
  exploreCompute: z.union([z.const('off'), z.const('on'), z.const('adaptive')])
    .default('adaptive').volatile().description('探索算力建议，off 纸笔，on 沙盒，adaptive 按问题选择'),
})

function current(field) {
  return typeof field?.get === 'function' ? field.get() : field
}

export function apply(ctx, config = {}) {
  const readConfig = () => ({
    cardsDir: current(config.cardsDir) || '',
    exploreCompute: current(config.exploreCompute) || 'adaptive',
  })
  const tool = createSparkTool(readConfig, (...args) => ctx.logger?.warn?.(...args))
  ctx.effect(() => ctx.tools.register(tool), 'cognition-profile: spark tool')

  // 设置服务可晚于插件启动。页面属于本插件实例，不能挂到临时注入的子实例上。
  const configure = (owner, settings) => owner.effect(() => {
    try {
      return settings.configure({ auto: false }, ctx.fiber)
    } catch (error) {
      ctx.logger?.warn?.('[cognition-profile] 设置页注册失败', error)
      return () => {}
    }
  }, 'cognition-profile: settings')
  if (typeof ctx.inject === 'function') {
    ctx.inject(['settings'], child => { configure(child, child.settings) })
    ctx.inject(['settings', 'typert'], child => {
      try { mountLibraryCheck(child) } catch (error) { child.logger?.warn?.('[cognition-profile] Library check unavailable', error) }
    })
  } else {
    const settings = ctx.get?.('settings')
    if (typeof settings?.configure === 'function') configure(ctx, settings)
  }
}
