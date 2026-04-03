import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-forearm-right",
  {
    desc: `
Правое предплечье.
Часть правой руки между локтем и кистью.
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
      <meta-for src="person/human-wrist-right" />
    `,
  )
  .bulk()
