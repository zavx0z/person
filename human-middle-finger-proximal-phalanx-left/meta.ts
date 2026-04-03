import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-middle-finger-proximal-phalanx-left",
  {
    desc: `
Проксимальная фаланга среднего пальца левой руки.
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
      <meta-for src="person/human-middle-finger-middle-phalanx-left" />
    `,
  )
  .bulk()
