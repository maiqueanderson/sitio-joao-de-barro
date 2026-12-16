// Pré-renderiza o HTML no build: o Google (e quem abre o site) recebe o
// conteúdo completo já na primeira resposta, sem depender de JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const indexPath = new URL('../dist/index.html', import.meta.url)
const html = readFileSync(indexPath, 'utf-8')
const appHtml = render()
writeFileSync(indexPath, html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`))
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true })
console.log(`Pré-render OK: ${(appHtml.length / 1024).toFixed(1)} KB de HTML no index`)
