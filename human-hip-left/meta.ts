import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-hip-left",
  {
    desc: `
Левый тазобедренный сустав.
Суставный сегмент между тазом и левым бедром.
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
      <meta-for src="person/human-thigh-left" />
    `,
  )
  .bulk()
