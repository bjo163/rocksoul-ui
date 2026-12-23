import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs/promises"
import path from "node:path"
import crypto from "node:crypto"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const repoPath = path.join(root, "ROCKSOUL-REPO.json")
const fallbackTodoPath = path.join(root, "ROCKSOUL-TODO.json")
const validStatuses = ["PLANNED", "READY", "IN_PROGRESS", "BLOCKED", "VERIFYING", "VERIFIED", "CLOSED"]

async function loadTodo() {
  const repo = JSON.parse(await fs.readFile(repoPath, "utf8"))
  const primary = repo.tracking?.master_todo ? path.resolve(root, repo.tracking.master_todo) : fallbackTodoPath
  for (const candidate of [primary, fallbackTodoPath]) {
    try {
      return JSON.parse(await fs.readFile(candidate, "utf8"))
    } catch {
      // try next candidate
    }
  }
  return null
}

function fingerprint(todo) {
  const copy = structuredClone(todo)
  delete copy.projection.generated_at
  return crypto.createHash("sha256").update(JSON.stringify(copy)).digest("hex")
}

test("TODO projection has one canonical schema and status vocabulary", async (t) => {
  const todo = await loadTodo()
  if (!todo && process.env.GITHUB_ACTIONS === "true") {
    t.skip("workspace TODO not available in isolated checkout")
    return
  }
  assert.ok(todo, "workspace TODO or fallback ROCKSOUL-TODO.json must exist")
  assert.equal(todo.schema, "rocksoul.todo.v2")
  assert.equal(todo.authority.type, "github-issues")
  assert.ok(Number.isInteger(todo.authority.sot_issue) && todo.authority.sot_issue > 0)
  assert.deepEqual(todo.projection.status_values, validStatuses)
})

test("TODO projection IDs are unique by canonical content", async (t) => {
  const todo = await loadTodo()
  if (!todo && process.env.GITHUB_ACTIONS === "true") {
    t.skip("workspace TODO not available in isolated checkout")
    return
  }
  assert.ok(todo, "workspace TODO or fallback ROCKSOUL-TODO.json must exist")
  const entries = [...todo.release_gates, ...todo.tasks]
  const byId = new Map()
  for (const entry of entries) {
    const prior = byId.get(entry.id)
    if (prior) {
      assert.equal(prior.issue, entry.issue)
      assert.equal(prior.id, entry.id)
      assert.equal(prior.status, entry.status)
      assert.equal(prior.priority, entry.priority)
      assert.equal(prior.sot, entry.sot)
      if (prior.role !== undefined && entry.role !== undefined) {
        assert.equal(prior.role, entry.role)
      }
    }
    byId.set(entry.id, prior ? { ...prior, ...entry } : entry)
  }
  assert.equal(byId.size, todo.tasks.length)
})

test("TODO projection fingerprint is deterministic", async (t) => {
  const todo = await loadTodo()
  if (!todo && process.env.GITHUB_ACTIONS === "true") {
    t.skip("workspace TODO not available in isolated checkout")
    return
  }
  assert.ok(todo, "workspace TODO or fallback ROCKSOUL-TODO.json must exist")
  assert.equal(fingerprint(todo), fingerprint(structuredClone(todo)))
})
