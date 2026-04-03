import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-little-finger-metacarpal-left",
  {
    desc: `
Пястная кость мизинца левой руки.
Часть кисти, которая соединяет палец с ладонью.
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
      <meta-for src="person/human-little-finger-proximal-phalanx-left" />
    `,
  )
  .bulk()
