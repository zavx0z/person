import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-head",
  {
    desc: `
Голова.
Верхняя часть тела, в которой размещаются череп и лицо.
`,
  },
)
  .fields((field) => ({}))
  .superposition({})
  .mass({})
  .processes(() => [])
  .reactions(() => [])
  .matter()
  .bulk()
