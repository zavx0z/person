import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-middle-finger-metacarpal-right",
  {
    desc: `
Пястная кость среднего пальца правой руки.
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
      <meta-for src="person/human-middle-finger-proximal-phalanx-right" />
    `,
  )
  .bulk()
