import { access, readFile, readdir } from "node:fs/promises"
import path from "node:path"

const WORKSPACE_CONSUMERS = [
  { id: "rocksoul-legend", dir: "../rocksoul-legend/src" },
  { id: "rocksoul-superhero", dir: "../rocksoul-superhero/src" },
  { id: "rocksoul-jizz/apps/web", dir: "../rocksoul-jizz/apps/web/src" },
  { id: "rocksoul-mftl/apps/web", dir: "../rocksoul-mftl/apps/web/src" },
]

const FORBIDDEN_ADAPTERS = [
  "compat/button",
  "compat/form-controls",
  "compat/overlays",
  "compat/tabs",
  "compat/patterns",
]

const strictConsumers = process.argv.includes("--strict-consumers")
const root = process.cwd()
const internalFailures = []
const consumerWarnings = []

async function exists(target) {
  try {
    await access(target)
    return true
  } catch {
    return false
  }
}

if (await exists(path.join(root, "src/components/compat"))) {
  internalFailures.push("src/components/compat: compatibility adapters must be removed")
}

async function scanProduction(directory) {
  if (!(await exists(directory))) return
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      await scanProduction(file)
      continue
    }
    if (!/\.tsx?$/.test(entry.name)) continue
    const source = await readFile(file, "utf8")
    for (const adapter of FORBIDDEN_ADAPTERS) {
      if (source.includes(`components/${adapter}`)) {
        internalFailures.push(`${path.relative(root, file)} -> ${adapter}`)
      }
    }
  }
}

await scanProduction(path.join(root, "src/screens"))
await scanProduction(path.join(root, "src/components"))

async function scanConsumer(directory, consumerId) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      await scanConsumer(file, consumerId)
      continue
    }
    if (!/\.tsx?$/.test(entry.name)) continue
    const source = await readFile(file, "utf8")
    const rel = `${consumerId}/${path.relative(path.resolve(root, `../${consumerId}`), file).split(path.sep).join("/")}`
    for (const adapter of FORBIDDEN_ADAPTERS) {
      if (source.includes(`components/${adapter}`)) {
        consumerWarnings.push(`${rel}: imports removed adapter ${adapter}`)
      }
    }
    for (const match of source.matchAll(/<(button|input|select|textarea)(?=[\s>/])/g)) {
      consumerWarnings.push(`${rel}: raw <${match[1]}> control remains in consumer`)
    }
  }
}

const auditedConsumers = []
for (const consumer of WORKSPACE_CONSUMERS) {
  const consumerDir = path.resolve(root, consumer.dir)
  if (!(await exists(consumerDir))) continue
  auditedConsumers.push(consumer.id)
  await scanConsumer(consumerDir, consumer.id)
}

if (internalFailures.length) {
  console.error("Adapter audit failed (internal violations):")
  internalFailures.forEach((f) => console.error(`- ${f}`))
  process.exit(1)
}

if (strictConsumers && consumerWarnings.length) {
  console.error(`Adapter audit strict mode failed (${consumerWarnings.length} consumer finding(s)):`)
  consumerWarnings.forEach((w) => console.error(`- ${w}`))
  process.exit(1)
}

if (!auditedConsumers.length) {
  console.log("Adapter audit passed: compatibility adapter directory removed; no internal legacy adapter imports. (SKIP external consumers: sibling workspace repos not present in isolated checkout.)")
} else {
  console.log(`Adapter audit passed: compatibility adapter directory removed; scanned ${auditedConsumers.length} workspace consumer(s) (${auditedConsumers.join(", ")}).`)
  if (consumerWarnings.length) {
    console.warn(`WARN: ${consumerWarnings.length} consumer finding(s) remain (pass --strict-consumers to fail):`)
    consumerWarnings.slice(0, 20).forEach((w) => console.warn(`  - ${w}`))
    if (consumerWarnings.length > 20) {
      console.warn(`  ... and ${consumerWarnings.length - 20} more`)
    }
  }
}
