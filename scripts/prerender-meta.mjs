// Gera um index.html por rota com title, description e canonical proprios.
// Sem isso o HTML cru de toda rota aponta o canonical para a home.
// Rota nova: adicionar aqui, no App.tsx, no RouteMeta.tsx e no sitemap.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const ORIGIN = 'https://ergonoseg.com.br'
const routes = [
  {
    "path": "/quem-somos",
    "title": "Quem Somos – ERGONOSEG | Assessoria em Segurança do Trabalho",
    "description": "Conheça a Ergonoseg: assessoria em Segurança do Trabalho, Ergonomia e Prevenção de Incêndio, com atendimento nacional a empresas."
  },
  {
    "path": "/politica-de-privacidade",
    "title": "Política de Privacidade – ERGONOSEG",
    "description": "Política de Privacidade da Ergonoseg: como tratamos dados pessoais e cookies neste site."
  },
  {
    "path": "/termos-de-uso",
    "title": "Termos de Uso – ERGONOSEG",
    "description": "Termos de Uso do site da Ergonoseg."
  },
  {
    "path": "/lgpd",
    "title": "LGPD – Proteção de Dados – ERGONOSEG",
    "description": "Proteção de dados e direitos do titular (LGPD) na Ergonoseg."
  },
  {
    "path": "/cursos/pericia-judicial",
    "title": "Formação de Perito Judicial e Assistente Técnico – ERGONOSEG",
    "description": "Curso de formação de Perito Judicial e Assistente Técnico, pela Ergonoseg."
  },
  {
    "path": "/cursos/pericia-assistencia-ergonomia",
    "title": "Curso de Perícia e Assistência Técnica em Ergonomia – ERGONOSEG",
    "description": "Curso de Perícia e Assistência Técnica em Ergonomia, pela Ergonoseg."
  }
]

const base = readFileSync('dist/index.html', 'utf8')

function swap(html, regex, value) {
  if (!regex.test(html)) throw new Error(`prerender-meta: nao encontrei ${regex}`)
  return html.replace(regex, (_, before, after) => before + value + after)
}

for (const { path, title, description } of routes) {
  let html = swap(base, /(<title>)[^<]*(<\/title>)/, title)
  html = swap(html, /(<meta name="description" content=")[^"]*(")/, description)
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, ORIGIN + path)
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, ORIGIN + path)
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}/index.html`, html)
}
console.log(`prerender-meta: ${routes.length} rotas`)
