import {stripTypeScriptTypes} from 'node:module'
import fs from 'node:fs'
fs.writeFileSync('dist/core.js',stripTypeScriptTypes(fs.readFileSync('core.ts','utf8')))
