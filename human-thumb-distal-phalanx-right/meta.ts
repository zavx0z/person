import { MetaFor } from "@metafor/dsl"

export default MetaFor(
  "human-thumb-distal-phalanx-right",
  {
    desc: `
Дистальная фаланга большого пальца правой руки.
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
