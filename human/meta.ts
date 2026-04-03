import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human",
  {
    desc: `
Физическая анатомическая модель человека.
Каноническое дерево тела, собранное только из реальных частей тела.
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
      <meta-for src="person/human-pelvis" />
    `,
  )
  .bulk()
