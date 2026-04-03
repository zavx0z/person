import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-ring-finger-middle-phalanx-right",
  {
    desc: `
Средняя фаланга безымянного пальца правой руки.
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
      <meta-for src="person/human-ring-finger-distal-phalanx-right" />
    `,
  )
  .bulk()
