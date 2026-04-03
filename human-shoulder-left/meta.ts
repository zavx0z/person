import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-shoulder-left",
  {
    desc: `
Левое плечо.
Участок, где левая рука соединяется с туловищем.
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
      <meta-for src="person/human-upper-arm-left" />
    `,
  )
  .bulk()
