import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-elbow-right",
  {
    desc: `
Правый локоть.
Суставный сегмент между верхней частью руки и предплечьем.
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
      <meta-for src="person/human-forearm-right" />
    `,
  )
  .bulk()
