import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-ankle-right",
  {
    desc: `
Правый голеностопный сустав.
Суставный сегмент между голенью и стопой.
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
      <meta-for src="person/human-foot-right" />
    `,
  )
  .bulk()
