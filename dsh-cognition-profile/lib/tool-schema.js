/**
 * 把「属性表」编译成 DSH 能接受的 raw JSON Schema。
 *
 * 背景：`ToolsService.register(definition)` **不**编译 `parameters`，它原样
 * 进入模型侧 input_schema；只有 `defineTool()` 会编译。本插件不依赖
 * `@deepseek-ai/dsh-tools`（独立安装时不一定解析得到），因此在这里用纯函数
 * 复刻同一套子集：
 *
 *   - 根：{ type:'object', properties, required? }
 *   - 属性：{ required:true } 被提取到父级 required 数组，不留在属性里
 *   - 支持 string/number/integer/boolean/null/array/object/json/oneOf
 *   - object 必须显式给 additionalProperties:boolean
 *   - 只透传 description/title/default 三个注解
 *
 * 输出必须落在 DSH 支持的子集内：type/oneOf/properties/required/
 * additionalProperties/items/enum/const + 注解。
 */

function annotation(spec) {
  const out = {}
  if (typeof spec.description === 'string') out.description = spec.description
  if (typeof spec.title === 'string') out.title = spec.title
  if (Object.hasOwn(spec, 'default')) out.default = spec.default
  return out
}

function fail(path, message) {
  throw new TypeError(`tool parameters ${path}: ${message}`)
}

/**
 * Compile one value schema (no requiredness).
 * @param {object} spec
 * @param {string} path
 * @returns {object} raw JSON Schema node
 */
export function compileValue(spec, path = 'root') {
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) fail(path, 'must be a schema object')
  const out = annotation(spec)

  if (Object.hasOwn(spec, 'oneOf')) {
    if (!Array.isArray(spec.oneOf) || spec.oneOf.length < 2) fail(path, 'oneOf must have at least two branches')
    if (Object.hasOwn(spec, 'type')) fail(path, 'cannot declare both type and oneOf')
    out.oneOf = spec.oneOf.map((branch, i) => compileValue(branch, `${path}.oneOf[${i}]`))
    return out
  }

  const type = spec.type
  switch (type) {
    case 'string':
    case 'number':
    case 'integer':
    case 'boolean':
    case 'null': {
      out.type = type
      if (Array.isArray(spec.enum)) out.enum = [...spec.enum]
      if (Object.hasOwn(spec, 'const')) out.const = spec.const
      return out
    }
    case 'json':
      // annotation-only node: any JSON value
      return out
    case 'array': {
      out.type = 'array'
      if (Object.hasOwn(spec, 'items')) out.items = compileValue(spec.items, `${path}.items`)
      return out
    }
    case 'object': {
      if (typeof spec.additionalProperties !== 'boolean') {
        fail(path, 'additionalProperties must be explicitly true or false')
      }
      out.type = 'object'
      out.additionalProperties = spec.additionalProperties
      const props = spec.properties
      if (props !== undefined) {
        if (!props || typeof props !== 'object' || Array.isArray(props)) fail(`${path}.properties`, 'must be a property map')
        const properties = {}
        const required = []
        for (const [key, child] of Object.entries(props)) {
          properties[key] = compileValue(child, `${path}.properties.${key}`)
          if (child && child.required === true) required.push(key)
        }
        out.properties = properties
        if (required.length) out.required = required
      }
      return out
    }
    case undefined:
      // annotation-only (equivalent to json) — allowed by the subset
      if (Object.keys(out).length) return out
      return fail(path, 'type is required')
    default:
      return fail(path, `type "${String(type)}" is not supported`)
  }
}

/**
 * Compile the implicit open parameter object.
 * @param {Record<string, object>} spec per-property definitions
 * @returns {{type:'object', properties:object, required?:string[]}}
 */
export function compileParameters(spec) {
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) throw new TypeError('tool parameters must be a property map')
  const properties = {}
  const required = []
  for (const [key, child] of Object.entries(spec)) {
    properties[key] = compileValue(child, `parameters.${key}`)
    if (child && child.required === true) required.push(key)
  }
  return {
    type: 'object',
    properties,
    ...(required.length ? { required } : {}),
  }
}