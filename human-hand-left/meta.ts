import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-hand-left",
  {
    desc: `
Левая кисть.
Часть левой руки, к которой крепятся пальцы.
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
      <meta-for src="person/human-thumb-metacarpal-left" />
      <meta-for src="person/human-forefinger-metacarpal-left" />
      <meta-for src="person/human-middle-finger-metacarpal-left" />
      <meta-for src="person/human-ring-finger-metacarpal-left" />
      <meta-for src="person/human-little-finger-metacarpal-left" />
    `,
  )
  .bulk()
