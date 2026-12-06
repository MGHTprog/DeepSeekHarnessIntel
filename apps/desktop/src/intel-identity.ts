/** Filesystem and application identity for the standalone Intel distribution. */
import { join } from 'node:path'

/** Electron operations required before any settings or instance lock are opened. */
interface IntelApplication {
  setName(name: string): void
  getPath(name: 'appData'): string
  setPath(name: 'userData', path: string): void
}

/**
 * Select private settings, plugins and skills even when launched from an official Harness shell.
 * @param app - Electron application before ready.
 * @param home - Operating-system user home.
 * @param environment - Environment inherited by the backend and plugin subprocesses.
 */
export function configureIntelIdentity(app: IntelApplication, home: string, environment: NodeJS.ProcessEnv): void {
  app.setName('DeepSeekHarnessIntel')
  app.setPath('userData', join(app.getPath('appData'), 'DeepSeekHarnessIntel'))
  environment.DSH_HOME = join(home, '.dsh-intel')
  environment.DSH_AGENTS_HOME = join(home, '.agents-intel')
}
