import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-thigh-right",
  {
    desc: `
Правое бедро.
Верхняя часть правой ноги между тазобедренным суставом и коленом.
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
      <meta-for src="person/human-knee-right" />
    `,
  )
  .bulk()
