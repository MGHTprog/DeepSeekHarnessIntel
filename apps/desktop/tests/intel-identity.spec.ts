import { expect, it, vi } from 'vitest'
import { configureIntelIdentity } from '../src/intel-identity.ts'
import { resolveDesktopPaths } from '../src/paths.ts'

it('isolates plugins, skills and Electron settings from an inherited official installation', () => {
  const environment = { DSH_HOME: '/official/data', DSH_AGENTS_HOME: '/official/skills', PATH: '/usr/bin' }
  const app = { setName: vi.fn(), getPath: () => '/user/Library/Application Support', setPath: vi.fn() }
  configureIntelIdentity(app, '/user', environment)
  expect(app.setName).toHaveBeenCalledWith('DeepSeekHarnessIntel')
  expect(app.setPath).toHaveBeenCalledWith('userData', '/user/Library/Application Support/DeepSeekHarnessIntel')
  expect(environment).toEqual({ DSH_HOME: '/user/.dsh-intel', DSH_AGENTS_HOME: '/user/.agents-intel', PATH: '/usr/bin' })
  expect(resolveDesktopPaths(environment.DSH_HOME).profile).toBe('/user/.dsh-intel/profiles/desktop')
})
