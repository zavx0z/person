import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-foot-left",
  {
    desc: `
Левая стопа.
Нижняя опорная часть левой ноги.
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
      <meta-for src="person/human-toes-left" />
    `,
  )
  .bulk()
