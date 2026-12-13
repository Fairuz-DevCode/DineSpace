import fs from 'node:fs'
import path from 'node:path'

const rootDir = path.resolve(import.meta.dirname, '..')
const openapiPath = path.join(rootDir, 'shared', 'openapi.json')
const outputDir = path.join(rootDir, 'backend', 'app', 'DTOs', 'Generated')

if (!fs.existsSync(openapiPath)) {
  console.error(`OpenAPI file not found at ${openapiPath}`)
  process.exit(1)
}

const openapi = JSON.parse(fs.readFileSync(openapiPath, 'utf8'))
const schemas = openapi?.components?.schemas ?? {}

function mapPhpType(prop) {
  switch (prop.type) {
    case 'integer':
      return 'int'
    case 'number':
      return 'float'
    case 'boolean':
      return 'bool'
    case 'array':
      return 'array'
    case 'object':
      return 'array'
    case 'string':
    default:
      return 'string'
  }
}

fs.mkdirSync(outputDir, { recursive: true })

for (const [name, schema] of Object.entries(schemas)) {
  const properties = schema.properties ?? {}
  const required = new Set(schema.required ?? [])
  const className = `${name}Dto`

  const params = Object.entries(properties).map(([propName, propSchema]) => {
    const phpType = mapPhpType(propSchema)
    const isRequired = required.has(propName)
    const typeHint = isRequired ? phpType : `?${phpType}`
    const defaultVal = isRequired ? '' : ' = null'
    return `        public ${typeHint} $${propName}${defaultVal},`
  })

  const phpContent = `<?php

declare(strict_types=1);

namespace App\\DTOs\\Generated;

readonly class ${className}
{
    public function __construct(
${params.join('\n')}
    ) {}
}
`

  const outFile = path.join(outputDir, `${className}.php`)
  fs.writeFileSync(outFile, phpContent)
  console.log(`Generated ${path.relative(rootDir, outFile)}`)
}
