import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-knee-left",
  {
    desc: `
Левое колено.
Суставный сегмент между бедром и голенью.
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
      <meta-for src="person/human-lower-leg-left" />
    `,
  )
  .bulk()
