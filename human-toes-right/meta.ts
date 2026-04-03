import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-toes-right",
  {
    desc: `
Пальцы правой стопы.
Передняя часть правой стопы, из которой выходят пальцы.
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
