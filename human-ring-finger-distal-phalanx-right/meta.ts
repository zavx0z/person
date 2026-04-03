import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-ring-finger-distal-phalanx-right",
  {
    desc: `
Дистальная фаланга безымянного пальца правой руки.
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
