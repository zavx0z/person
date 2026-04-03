import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-lower-leg-right",
  {
    desc: `
Правая голень.
Нижняя часть правой ноги между коленом и стопой.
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
      <meta-for src="person/human-ankle-right" />
    `,
  )
  .bulk()
