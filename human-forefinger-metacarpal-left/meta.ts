import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-forefinger-metacarpal-left",
  {
    desc: `
Пястная кость указательного пальца левой руки.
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
      <meta-for src="person/human-forefinger-proximal-phalanx-left" />
    `,
  )
  .bulk()
