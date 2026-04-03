import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-upper-arm-left",
  {
    desc: `
Левая верхняя часть руки.
Сегмент левой руки между плечом и локтем.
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
      <meta-for src="person/human-elbow-left" />
    `,
  )
  .bulk()
