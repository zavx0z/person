import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-forefinger-middle-phalanx-right",
  {
    desc: `
Средняя фаланга указательного пальца правой руки.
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
      <meta-for src="person/human-forefinger-distal-phalanx-right" />
    `,
  )
  .bulk()
