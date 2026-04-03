import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-ring-finger-proximal-phalanx-right",
  {
    desc: `
Проксимальная фаланга безымянного пальца правой руки.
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
      <meta-for src="person/human-ring-finger-middle-phalanx-right" />
    `,
  )
  .bulk()
