import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-little-finger-distal-phalanx-left",
  {
    desc: `
Дистальная фаланга мизинца левой руки.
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
