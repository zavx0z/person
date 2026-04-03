import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-thumb-proximal-phalanx-right",
  {
    desc: `
Проксимальная фаланга большого пальца правой руки.
Первая фаланга пальца, ближайшая к ладони.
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
      <meta-for src="person/human-thumb-distal-phalanx-right" />
    `,
  )
  .bulk()
