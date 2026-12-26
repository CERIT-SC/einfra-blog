const purgeImport = require('@fullhuman/postcss-purgecss')
const purgeCSSPlugin = purgeImport.purgeCSSPlugin || purgeImport.default || purgeImport
const purgecss = purgeCSSPlugin({
  content: ['./hugo_stats.json'],
  defaultExtractor: (content) => {
    const els = JSON.parse(content).htmlElements
    return [...(els.tags || []), ...(els.classes || []), ...(els.ids || [])]
  },
  dynamicAttributes: [
    'aria-expanded',
    'data-bs-theme',
    'data-bs-main-theme',
    'data-bs-theme-animate',
    'data-transparent',
    'role',
    'type',
    'class'
  ],
  fontFace: false,
  safelist: {
    standard: [
      'was-validated',
      'show',
      'showing',
      'hiding',
      'active',
      'disabled',
      'collapsed',
      'collapsing',
      'no-header',
      'no-footer',
      'th-inner',
      'sortable',
      'sortable-center',
      'both',
      'desc',
      'asc',
      'table-wrap',
      'table-border-bottom-wrap',
      'd-none',
      'search-data-table',
      'search-input',
      'float-right',
      'float-left'
    ],
    deep: [
      /modal/,
      /dropdown/,
      /carousel/,
      /tooltip/,
      /popover/,
      /collapse/,
      /offcanvas/,
      /datatable/,
      /form-select/,
      /form-control/,
      /btn-group/,
      /table-responsive/,
      /chroma/,
      /syntax-highlight/,
      /codeblock/
    ],
    greedy: [
      /^fa-/,
      /^leaflet-/,
      /^katex-/,
      /^mermaid/,
      /datatable/,
      /^cky-/,
      /clipboard-/,
      /command-/,
      /search-/,
      /suggestion__/,
      /testimonial-/,
      /preview-/,
      /^hljs-/,
      /^language-/,
      /page-item/,
      /page-link/,
      /pagination/,
      /nav-item/,
      /nav-link/,
      /navbar-/,
      /^nav-/,
      /table-responsive/,
      /^d-none-/,
      /fade/,
      /^translate/
    ]
  }
})
const autoprefixer = require('autoprefixer')({})
const cssnano = require('cssnano')({
  preset: ['default', { mergeLonghand: false }]
})

module.exports = {
  plugins: [
    purgecss,
    autoprefixer,
    cssnano
  ]
}
