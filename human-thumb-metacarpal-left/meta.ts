import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-thumb-metacarpal-left",
  {
    desc: `
Пястная кость большого пальца левой руки.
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
      <meta-for src="person/human-thumb-proximal-phalanx-left" />
    `,
  )
  .bulk()
