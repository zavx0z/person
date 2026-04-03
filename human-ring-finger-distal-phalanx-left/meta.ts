import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-ring-finger-distal-phalanx-left",
  {
    desc: `
Дистальная фаланга безымянного пальца левой руки.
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
