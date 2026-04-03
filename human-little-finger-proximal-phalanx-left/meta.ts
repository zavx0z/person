import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-little-finger-proximal-phalanx-left",
  {
    desc: `
Проксимальная фаланга мизинца левой руки.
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
      <meta-for src="person/human-little-finger-middle-phalanx-left" />
    `,
  )
  .bulk()
