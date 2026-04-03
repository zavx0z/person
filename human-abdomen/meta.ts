import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-abdomen",
  {
    desc: `
Живот.
Средняя часть туловища между грудной клеткой и тазом.
`,
  },
)
  .fields((field) => ({}))
  .superposition({})
  .mass({})
  .processes(() => [])
  .reactions(() => [])
  .matter(
    ({ html }) => html`
      <meta-for src="person/human-chest" />
    `,
  )
  .bulk()
