import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-hand-right",
  {
    desc: `
Правая кисть.
Часть правой руки, к которой крепятся пальцы.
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
      <meta-for src="person/human-thumb-metacarpal-right" />
      <meta-for src="person/human-forefinger-metacarpal-right" />
      <meta-for src="person/human-middle-finger-metacarpal-right" />
      <meta-for src="person/human-ring-finger-metacarpal-right" />
      <meta-for src="person/human-little-finger-metacarpal-right" />
    `,
  )
  .bulk()
