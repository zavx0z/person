import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-forearm-left",
  {
    desc: `
Левое предплечье.
Часть левой руки между локтем и кистью.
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
      <meta-for src="person/human-wrist-left" />
    `,
  )
  .bulk()
