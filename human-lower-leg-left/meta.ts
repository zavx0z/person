import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-lower-leg-left",
  {
    desc: `
Левая голень.
Нижняя часть левой ноги между коленом и стопой.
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
      <meta-for src="person/human-ankle-left" />
    `,
  )
  .bulk()
