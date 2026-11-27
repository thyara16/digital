// Dijalankan otomatis oleh "npm install" untuk mengaktifkan git hooks.
import { execSync } from 'node:child_process'
import { existsSync } from 'node:fs'

if (existsSync('.git')) {
  execSync('git config core.hooksPath .githooks')
  console.log('Git hooks aktif (.githooks)')
}
