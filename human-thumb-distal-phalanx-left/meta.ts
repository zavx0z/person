import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-thumb-distal-phalanx-left",
  {
    desc: `
Дистальная фаланга большого пальца левой руки.
Концевая фаланга пальца перед самым кончиком.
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
