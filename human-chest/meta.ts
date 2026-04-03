import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-chest",
  {
    desc: `
Грудная клетка.
Верхняя часть туловища, к которой крепятся шея и руки.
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
      <meta-for src="person/human-neck" />
      <meta-for src="person/human-shoulder-left" />
      <meta-for src="person/human-shoulder-right" />
    `,
  )
  .bulk()
