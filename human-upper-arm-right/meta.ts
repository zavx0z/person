import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-upper-arm-right",
  {
    desc: `
Правая верхняя часть руки.
Сегмент правой руки между плечом и локтем.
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
      <meta-for src="person/human-elbow-right" />
    `,
  )
  .bulk()
