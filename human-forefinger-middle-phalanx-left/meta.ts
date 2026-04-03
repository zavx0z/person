import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-forefinger-middle-phalanx-left",
  {
    desc: `
Средняя фаланга указательного пальца левой руки.
Фаланга между первой и конечной частью пальца.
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
      <meta-for src="person/human-forefinger-distal-phalanx-left" />
    `,
  )
  .bulk()
