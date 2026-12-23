import { access, readFile, readdir } from "node:fs/promises"
import { createHash } from "node:crypto"
import path from "node:path"
import { createRequire } from "node:module"

const WORKSPACE_CONSUMERS = [
  { id: "rocksoul-legend", dir: "../rocksoul-legend/src", pkg: "../rocksoul-legend/package.json" },
  { id: "rocksoul-superhero", dir: "../rocksoul-superhero/src", pkg: "../rocksoul-superhero/package.json" },
  { id: "rocksoul-jizz/apps/web", dir: "../rocksoul-jizz/apps/web/src", pkg: "../rocksoul-jizz/apps/web/package.json" },
  { id: "rocksoul-mftl/apps/web", dir: "../rocksoul-mftl/apps/web/src", pkg: "../rocksoul-mftl/apps/web/package.json" },
]

const compatibility = new Set([
  "Avatar", "Badge", "Button", "Checkbox", "Dialog", "Drawer", "Input", "Pagination",
  "Select", "Skeleton", "Switch", "Tabs", "Textarea", "Tooltip", "badgeVariants", "buttonVariants",
])

const strictConsumers = process.argv.includes("--strict-consumers")
const rootDir = process.cwd()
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

function tryLoadConsumerTypeScript() {
  for (const consumer of WORKSPACE_CONSUMERS) {
    try {
      const req = createRequire(path.resolve(rootDir, consumer.pkg))
      const ts = req("typescript")
      if (ts?.createSourceFile) return ts
    } catch {
      // Consumer may not have TypeScript 5.x compiler API installed locally.
    }
  }
  return null
}

const rootExports = await import("../dist/index.js")
const primitives = await import("../dist/components/ui/index.js")
const overlaps = Object.keys(primitives).filter((name) => name in rootExports)
for (const name of overlaps) {
  if (!compatibility.has(name)) {
    internalFailures.push(`Unclassified root/primitive overlap: ${name}`)
  }
}

const hashes = new Map()
const uiDirectory = path.resolve(rootDir, "src/components/ui")
for (const file of await readdir(uiDirectory)) {
  if (!file.endsWith(".tsx")) continue
  const source = await readFile(path.join(uiDirectory, file), "utf8")
  const hash = createHash("sha256").update(source.replace(/\s+/g, " ")).digest("hex")
  if (hashes.has(hash)) {
    internalFailures.push(`Duplicate component files: ${hashes.get(hash)}, ${file}`)
  }
  hashes.set(hash, file)
  for (const match of source.matchAll(/from\s+["']([^"']+)["']/g)) {
    const from = match[1]
    if (!from.startsWith("..")) continue
    const shared = /^(\.\.\/\.\.\/)(lib|hooks|contracts)\//.test(from)
    const assetProvider = file === "asset.tsx" && from === "../asset-provider"
    if (!shared && !assetProvider) {
      internalFailures.push(`Primitive imports a product component: ${file} -> ${from}`)
    }
  }
}

const ts = tryLoadConsumerTypeScript()

async function scanFileWithAst(file, sourceText) {
  const sf = ts.createSourceFile(file, sourceText, ts.ScriptTarget.Latest, true)
  function visit(node) {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const from = node.moduleSpecifier.text
      const bindings = node.importClause?.namedBindings
      if (from === "@rocksoul/ui" && bindings && ts.isNamedImports(bindings)) {
        for (const element of bindings.elements) {
          const name = (element.propertyName ?? element.name).text
          if (compatibility.has(name) || name === "UI") {
            consumerWarnings.push(`${file}: use a components/ui subpath for ${name}`)
          }
        }
      }
      if (/packages\/ui\/src|@\/components\/ui/.test(from)) {
        consumerWarnings.push(`${file}: import the public UI package, not copied source`)
      }
    }
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(sf)
      if (["button", "input", "select", "textarea"].includes(tag)) {
        consumerWarnings.push(`${file}: raw <${tag}> should use a shared control`)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
}

function scanFileWithRegex(file, sourceText) {
  for (const match of sourceText.matchAll(/import\s+\{([^}]+)\}\s+from\s+["']@rocksoul\/ui["']/g)) {
    const names = match[1].split(",").map((s) => s.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0])
    for (const name of names) {
      if (compatibility.has(name) || name === "UI") {
        consumerWarnings.push(`${file}: use a components/ui subpath for ${name}`)
      }
    }
  }
  if (/packages\/ui\/src|@\/components\/ui/.test(sourceText)) {
    consumerWarnings.push(`${file}: import the public UI package, not copied source`)
  }
  for (const match of sourceText.matchAll(/<(button|input|select|textarea)(?=[\s>/])/g)) {
    consumerWarnings.push(`${file}: raw <${match[1]}> should use a shared control`)
  }
}

async function walkConsumer(directory, consumerId) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      await walkConsumer(full, consumerId)
      continue
    }
    if (!/\.tsx?$/.test(entry.name)) continue
    const label = `${consumerId}/${path.relative(path.resolve(rootDir, `../${consumerId}`), full).split(path.sep).join("/")}`
    const sourceText = await readFile(full, "utf8")
    if (ts) await scanFileWithAst(label, sourceText)
    else scanFileWithRegex(label, sourceText)
  }
}

const auditedConsumers = []
for (const consumer of WORKSPACE_CONSUMERS) {
  const consumerDir = path.resolve(rootDir, consumer.dir)
  if (!(await exists(consumerDir))) continue
  auditedConsumers.push(consumer.id)
  await walkConsumer(consumerDir, consumer.id)
}

if (internalFailures.length) {
  console.error("UI consumer audit internal contract failures:")
  internalFailures.forEach((f) => console.error(`- ${f}`))
  process.exit(1)
}

if (strictConsumers && consumerWarnings.length) {
  console.error(`UI consumer audit strict mode failed (${consumerWarnings.length} consumer finding(s)):`)
  consumerWarnings.forEach((w) => console.error(`- ${w}`))
  process.exit(1)
}

if (!auditedConsumers.length) {
  console.log(`UI consumer audit passed: ${hashes.size} unique internal modules, ${overlaps.length} classified public overlaps. (SKIP external consumers: sibling workspace repos not present in isolated checkout.)`)
} else {
  console.log(`UI consumer audit passed: ${hashes.size} unique internal modules, ${overlaps.length} classified public overlaps; scanned ${auditedConsumers.length} workspace consumer(s) (${auditedConsumers.join(", ")}) via ${ts ? "TypeScript AST" : "regex fallback"}.`)
  if (consumerWarnings.length) {
    console.warn(`WARN: ${consumerWarnings.length} consumer migration finding(s) remain (pass --strict-consumers to fail):`)
    consumerWarnings.slice(0, 20).forEach((w) => console.warn(`  - ${w}`))
    if (consumerWarnings.length > 20) {
      console.warn(`  ... and ${consumerWarnings.length - 20} more`)
    }
  }
}
