import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-middle-finger-middle-phalanx-right",
  {
    desc: `
Средняя фаланга среднего пальца правой руки.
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
      <meta-for src="person/human-middle-finger-distal-phalanx-right" />
    `,
  )
  .bulk()
