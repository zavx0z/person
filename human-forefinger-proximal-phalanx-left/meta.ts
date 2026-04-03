import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-forefinger-proximal-phalanx-left",
  {
    desc: `
Проксимальная фаланга указательного пальца левой руки.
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
      <meta-for src="person/human-forefinger-middle-phalanx-left" />
    `,
  )
  .bulk()
