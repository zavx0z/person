import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-middle-finger-distal-phalanx-right",
  {
    desc: `
Дистальная фаланга среднего пальца правой руки.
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
