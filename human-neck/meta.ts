import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-neck",
  {
    desc: `
Шея.
Участок между головой и верхним отделом позвоночника.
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
      <meta-for src="person/human-head" />
    `,
  )
  .bulk()
