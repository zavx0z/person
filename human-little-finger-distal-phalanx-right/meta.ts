import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-little-finger-distal-phalanx-right",
  {
    desc: `
Дистальная фаланга мизинца правой руки.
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
