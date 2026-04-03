import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-hip-right",
  {
    desc: `
Правый тазобедренный сустав.
Суставный сегмент между тазом и правым бедром.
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
      <meta-for src="person/human-thigh-right" />
    `,
  )
  .bulk()
