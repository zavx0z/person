import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-foot-right",
  {
    desc: `
Правая стопа.
Нижняя опорная часть правой ноги.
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
      <meta-for src="person/human-toes-right" />
    `,
  )
  .bulk()
