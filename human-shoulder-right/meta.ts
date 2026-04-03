import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-shoulder-right",
  {
    desc: `
Правое плечо.
Участок, где правая рука соединяется с туловищем.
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
      <meta-for src="person/human-upper-arm-right" />
    `,
  )
  .bulk()
