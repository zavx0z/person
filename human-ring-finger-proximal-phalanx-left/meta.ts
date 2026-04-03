import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-ring-finger-proximal-phalanx-left",
  {
    desc: `
Проксимальная фаланга безымянного пальца левой руки.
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
      <meta-for src="person/human-ring-finger-middle-phalanx-left" />
    `,
  )
  .bulk()
