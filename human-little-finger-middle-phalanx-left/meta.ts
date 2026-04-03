import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-little-finger-middle-phalanx-left",
  {
    desc: `
Средняя фаланга мизинца левой руки.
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
      <meta-for src="person/human-little-finger-distal-phalanx-left" />
    `,
  )
  .bulk()
