import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import { createPluginProfile } from '../src/project-manager.ts'
import { INTEL_PLUGINS } from '../src/intel-plugins.ts'

it('seeds the public plugin preset once and preserves subsequent uninstall decisions', () => {
  const root = mkdtempSync(join(tmpdir(), 'intel-preset-'))
  try {
    createPluginProfile(root)
    const path = join(root, 'package.json')
    const manifest = JSON.parse(readFileSync(path, 'utf8')) as { dependencies: Record<string, string>; dsh: { profile: { bundles: string[] } } }
    expect(manifest.dependencies).toEqual({})
    expect(manifest.dsh.profile.bundles).toEqual(expect.arrayContaining([...INTEL_PLUGINS.bundles]))
    delete manifest.dependencies.dshmarket
    manifest.dsh.profile.bundles = manifest.dsh.profile.bundles.filter(name => name !== 'dshmarket')
    writeFileSync(path, JSON.stringify(manifest))
    createPluginProfile(root)
    expect(readFileSync(path, 'utf8')).toBe(JSON.stringify(manifest))
  } finally { rmSync(root, { recursive: true, force: true }) }
})

it('pins the optional official Codex plugin to the bundled Harness version', () => {
  const manifest = JSON.parse(readFileSync(new URL('../../../package.json', import.meta.url), 'utf8')) as { version: string }
  expect(INTEL_PLUGINS.dependencies['@deepseek-ai/dsh-subagent-codex']).toBe(manifest.version)
})
