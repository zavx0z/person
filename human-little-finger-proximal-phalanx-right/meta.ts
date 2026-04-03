import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-little-finger-proximal-phalanx-right",
  {
    desc: `
Проксимальная фаланга мизинца правой руки.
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
      <meta-for src="person/human-little-finger-middle-phalanx-right" />
    `,
  )
  .bulk()
