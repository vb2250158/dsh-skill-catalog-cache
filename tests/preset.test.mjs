import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.env.DSH_SOURCE_ROOT
if (!root) throw new Error('Set DSH_SOURCE_ROOT')
const { parseEntryYaml, applyEntryPatches } = await import(pathToFileURL(resolve(root, 'vendor/include/lib/index.js')))
const load = file => parseEntryYaml(readFileSync(file, 'utf8'))

test('bundle replaces each scoped provider, preserves the filesystem setting and retains the official preset tools', () => {
  const patches = load(new URL('../presets/cordis.patch.yml', import.meta.url))
  assert.deepEqual(patches.map(patch => patch.id), ['preset-standard', 'preset-ptc', 'preset-cordis'])
  let replacements = 0
  for (const id of ['standard', 'ptc', 'minimal', 'cordis']) {
    const original = load(resolve(root, 'packages/bundle/web-app/presets', id + '.patch.yml'))[0].insert
    const expected = structuredClone(original)
    for (const row of expected[0].config.plugins) {
      if (row.name === '@deepseek-ai/dsh-skill-filesystem') {
        row.name = 'dsh-skill-catalog-cache'
        replacements += 1
      }
      if (id !== 'minimal' && row.id === 'tool-fs') row.config = { ...row.config, applyPatch: false }
    }
    const matching = patches.filter(patch => patch.id === original[0].id)
    const { data } = applyEntryPatches(original, matching, () => assert.fail('Unexpected patch warning'))
    assert.deepEqual(data, expected, id)
  }
  assert.equal(replacements, 3)
  assert.deepEqual(load(new URL('../cordis.patch.yml', import.meta.url)), [{ id: 'skill-filesystem', disabled: true }])
})
