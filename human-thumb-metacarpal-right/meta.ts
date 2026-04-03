import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-thumb-metacarpal-right",
  {
    desc: `
Пястная кость большого пальца правой руки.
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
      <meta-for src="person/human-thumb-proximal-phalanx-right" />
    `,
  )
  .bulk()
