import { cpSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildDossier, DossierError } from './vendor/makefun-game.ts'

const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output'
try {
  for (const folder of ['game', 'screenshots']) {
    cpSync(join(import.meta.dirname, folder), join(destination, folder), { recursive: true })
  }
  const bytes = buildDossier(destination, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000
  })
  writeFileSync(join(destination, 'dossier.json'), bytes)
  console.log('Study packaged successfully, dossier bytes', bytes.byteLength)
} catch (failure) {
  const limit = failure instanceof DossierError && failure.limit
  console.error('Packaging refused', limit || 'while preparing the entry', failure instanceof Error ? failure.message : failure)
  process.exitCode = 1
}
