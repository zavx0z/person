import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-forefinger-distal-phalanx-right",
  {
    desc: `
Дистальная фаланга указательного пальца правой руки.
Концевая фаланга пальца перед ногтем и кончиком.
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
