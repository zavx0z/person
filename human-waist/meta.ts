import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-waist",
  {
    desc: `
Талия.
Соединяющий сегмент между тазом и нижней частью туловища.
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
      <meta-for src="person/human-abdomen" />
    `,
  )
  .bulk()
