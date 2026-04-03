import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-ring-finger-metacarpal-left",
  {
    desc: `
Пястная кость безымянного пальца левой руки.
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
      <meta-for src="person/human-ring-finger-proximal-phalanx-left" />
    `,
  )
  .bulk()
