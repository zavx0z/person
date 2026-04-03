import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-wrist-right",
  {
    desc: `
Правое запястье.
Суставный сегмент между предплечьем и кистью.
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
      <meta-for src="person/human-hand-right" />
    `,
  )
  .bulk()
