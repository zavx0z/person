import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-ring-finger-metacarpal-right",
  {
    desc: `
Пястная кость безымянного пальца правой руки.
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
      <meta-for src="person/human-ring-finger-proximal-phalanx-right" />
    `,
  )
  .bulk()
