import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-pelvis",
  {
    desc: `
Таз.
Центральная опорная часть нижнего отдела тела, соединенная с талией и тазобедренными суставами.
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
      <meta-for src="person/human-waist" />
      <meta-for src="person/human-hip-left" />
      <meta-for src="person/human-hip-right" />
    `,
  )
  .bulk()
