import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-forefinger-metacarpal-right",
  {
    desc: `
Пястная кость указательного пальца правой руки.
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
      <meta-for src="person/human-forefinger-proximal-phalanx-right" />
    `,
  )
  .bulk()
