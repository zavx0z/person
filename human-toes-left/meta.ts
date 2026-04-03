import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-toes-left",
  {
    desc: `
Пальцы левой стопы.
Передняя часть левой стопы, из которой выходят пальцы.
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
