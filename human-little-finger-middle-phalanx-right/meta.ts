import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-little-finger-middle-phalanx-right",
  {
    desc: `
Средняя фаланга мизинца правой руки.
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
      <meta-for src="person/human-little-finger-distal-phalanx-right" />
    `,
  )
  .bulk()
