import { mkdir, readFile, writeFile } from "node:fs/promises"

const agiDir = new URL(".", import.meta.url)
const gltfPath = new URL("./bots.gltf", agiDir)
const gltf = JSON.parse(await readFile(gltfPath, "utf8"))
const nodes = gltf.nodes
const scene = gltf.scenes[gltf.scene]

function getNode(index) {
  const node = nodes[index]
  if (!node) throw new Error(`Node ${index} not found`)
  return node
}

function buildTree(index) {
  const node = getNode(index)
  return {
    name: node.name,
    children: (node.children ?? []).map(buildTree),
  }
}

function normalizeName(name) {
  if (name === "beta" || name === "alfa") return "human"
  if (name === "beta.joints" || name === "alfa.joints") return "joints"
  if (name === "beta.surface" || name === "alfa.surface") return "surface"
  return name
}

function normalizeTree(node, sortChildren = true) {
  const children = node.children.map((child) => normalizeTree(child, sortChildren))
  return {
    name: normalizeName(node.name),
    children: sortChildren ? children.sort((left, right) => left.name.localeCompare(right.name)) : children,
  }
}

function diffTrees(left, right, trail = []) {
  const path = [...trail, left?.name ?? "(missing-left)"].join(" > ")

  if (!left || !right) return `Tree mismatch at ${path}: one side is missing`
  if (left.name !== right.name) return `Tree mismatch at ${path}: ${left.name} !== ${right.name}`
  if (left.children.length !== right.children.length) {
    return `Tree mismatch at ${path}: child count ${left.children.length} !== ${right.children.length}`
  }

  for (let index = 0; index < left.children.length; index += 1) {
    const childDiff = diffTrees(left.children[index], right.children[index], [...trail, left.name])
    if (childDiff) return childDiff
  }

  return null
}

function resolveNodeIdentity(name) {
  const exact = {
    human: {
      repo: "human",
      title: "Нормализованная анатомическая модель человека",
      explanation: "Цельная структура тела, собранная из поверхности, суставного каркаса и основных частей тела",
    },
    joints: {
      repo: "human-joints",
      title: "Суставной каркас",
      explanation: "Опорные точки и сочленения, на которых держится и сгибается модель",
    },
    surface: {
      repo: "human-surface",
      title: "Внешняя форма тела",
      explanation: "Видимая форма человека, собранная из головы, шеи, корпуса, рук и ног",
    },
    Hips: {
      repo: "human-pelvis",
      title: "Таз",
      explanation: "Опорная часть корпуса, к которой крепятся позвоночник и ноги",
    },
    Spine: {
      repo: "human-lower-spine",
      title: "Нижний отдел позвоночника",
      explanation: "Нижняя часть позвоночного столба сразу над тазом",
    },
    Spine1: {
      repo: "human-middle-spine",
      title: "Средний отдел позвоночника",
      explanation: "Средняя часть позвоночного столба между нижним и верхним отделами",
    },
    Spine2: {
      repo: "human-upper-spine",
      title: "Верхний отдел позвоночника",
      explanation: "Верхняя часть позвоночного столба под шеей и плечами",
    },
    Neck: {
      repo: "human-neck",
      title: "Шея",
      explanation: "Участок между головой и верхним отделом позвоночника",
    },
    Head: {
      repo: "human-head",
      title: "Голова",
      explanation: "Верхняя часть тела, в которой размещаются череп и лицо",
    },
    HeadTop_End: {
      repo: "human-crown",
      title: "Макушка",
      explanation: "Самая верхняя точка головы",
    },
  }

  const exactIdentity = exact[name]
  if (exactIdentity) return exactIdentity

  const limb = name.match(/^(Left|Right)(Shoulder|Arm|ForeArm|Hand|UpLeg|Leg|Foot|ToeBase|Toe_End)$/)
  if (limb) {
    const side = limb[1].toLowerCase()
    const sideText = side === "left" ? "left" : "right"
    const kind = limb[2]

    const map = {
      Shoulder: {
        repo: `shoulder-${sideText}`,
        title: side === "left" ? "Левое плечо" : "Правое плечо",
        explanation: side === "left"
          ? "Участок, где левая рука соединяется с туловищем"
          : "Участок, где правая рука соединяется с туловищем",
      },
      Arm: {
        repo: `upper-arm-${sideText}`,
        title: side === "left" ? "Левое плечо руки" : "Правое плечо руки",
        explanation: side === "left"
          ? "Часть левой руки между плечом и локтем"
          : "Часть правой руки между плечом и локтем",
      },
      ForeArm: {
        repo: `forearm-${sideText}`,
        title: side === "left" ? "Левое предплечье" : "Правое предплечье",
        explanation: side === "left"
          ? "Часть левой руки между локтем и кистью"
          : "Часть правой руки между локтем и кистью",
      },
      Hand: {
        repo: `hand-${sideText}`,
        title: side === "left" ? "Левая кисть" : "Правая кисть",
        explanation: side === "left"
          ? "Часть левой руки, к которой крепятся пальцы"
          : "Часть правой руки, к которой крепятся пальцы",
      },
      UpLeg: {
        repo: `thigh-${sideText}`,
        title: side === "left" ? "Левое бедро" : "Правое бедро",
        explanation: side === "left"
          ? "Верхняя часть левой ноги между тазом и коленом"
          : "Верхняя часть правой ноги между тазом и коленом",
      },
      Leg: {
        repo: `lower-leg-${sideText}`,
        title: side === "left" ? "Левая голень" : "Правая голень",
        explanation: side === "left"
          ? "Нижняя часть левой ноги между коленом и стопой"
          : "Нижняя часть правой ноги между коленом и стопой",
      },
      Foot: {
        repo: `foot-${sideText}`,
        title: side === "left" ? "Левая стопа" : "Правая стопа",
        explanation: side === "left"
          ? "Нижняя опорная часть левой ноги"
          : "Нижняя опорная часть правой ноги",
      },
      ToeBase: {
        repo: `toes-${sideText}`,
        title: side === "left" ? "Пальцы левой стопы" : "Пальцы правой стопы",
        explanation: side === "left"
          ? "Передняя часть левой стопы, из которой выходят пальцы"
          : "Передняя часть правой стопы, из которой выходят пальцы",
      },
      Toe_End: {
        repo: `toe-tip-${sideText}`,
        title: side === "left" ? "Кончик пальцев левой стопы" : "Кончик пальцев правой стопы",
        explanation: side === "left"
          ? "Самая крайняя концевая часть пальцев левой стопы"
          : "Самая крайняя концевая часть пальцев правой стопы",
      },
    }[kind]

    if (!map) throw new Error(`Unsupported limb kind: ${kind}`)

    return {
      repo: `human-${map.repo}`,
      title: map.title,
      explanation: map.explanation,
    }
  }

  const finger = name.match(/^(Left|Right)Hand(Thumb|Index|Middle|Ring|Pinky)(\d)$/)
  if (finger) {
    const side = finger[1].toLowerCase()
    const sideText = side === "left" ? "left" : "right"
    const handText = side === "left" ? "левой руки" : "правой руки"
    const fingerName = finger[2]
    const index = Number(finger[3])

    const fingerMap = {
      Thumb: { repo: "thumb", genitive: "большого пальца" },
      Index: { repo: "forefinger", genitive: "указательного пальца" },
      Middle: { repo: "middle-finger", genitive: "среднего пальца" },
      Ring: { repo: "ring-finger", genitive: "безымянного пальца" },
      Pinky: { repo: "little-finger", genitive: "мизинца" },
    }[fingerName]

    if (!fingerMap) throw new Error(`Unsupported finger name: ${fingerName}`)

    const segmentMap =
      fingerName === "Thumb"
        ? {
            1: {
              repo: "metacarpal",
              title: `Пястная кость ${fingerMap.genitive} ${handText}`,
              explanation: "Часть кисти, которая соединяет палец с ладонью",
            },
            2: {
              repo: "proximal-phalanx",
              title: `Проксимальная фаланга ${fingerMap.genitive} ${handText}`,
              explanation: "Первая фаланга пальца, ближайшая к ладони",
            },
            3: {
              repo: "distal-phalanx",
              title: `Дистальная фаланга ${fingerMap.genitive} ${handText}`,
              explanation: "Концевая фаланга пальца перед самым кончиком",
            },
            4: {
              repo: "tip",
              title: `Кончик ${fingerMap.genitive} ${handText}`,
              explanation: "Самая крайняя часть пальца",
            },
          }
        : {
            1: {
              repo: "metacarpal",
              title: `Пястная кость ${fingerMap.genitive} ${handText}`,
              explanation: "Часть кисти, которая соединяет палец с ладонью",
            },
            2: {
              repo: "proximal-phalanx",
              title: `Проксимальная фаланга ${fingerMap.genitive} ${handText}`,
              explanation: "Первая фаланга пальца, ближайшая к ладони",
            },
            3: {
              repo: "middle-phalanx",
              title: `Средняя фаланга ${fingerMap.genitive} ${handText}`,
              explanation: "Фаланга между первой и конечной частью пальца",
            },
            4: {
              repo: "distal-phalanx",
              title: `Дистальная фаланга ${fingerMap.genitive} ${handText}`,
              explanation: "Концевая фаланга пальца перед ногтем и кончиком",
            },
          }

    const segment = segmentMap[index]
    if (!segment) throw new Error(`Unsupported finger index in ${name}`)

    return {
      repo: `human-${fingerMap.repo}-${segment.repo}-${sideText}`,
      title: segment.title,
      explanation: segment.explanation,
    }
  }

  throw new Error(`Unsupported node name: ${name}`)
}

function buildDescLiteral(lines) {
  return `\`\n${lines.join("\n")}\n\``
}

function formatMatter(children) {
  if (children.length === 0) return "  .matter()"

  const tags = children.map((child) => `      <meta-for src="${child.src}" />`).join("\n")

  return [
    "  .matter(",
    "    ({ html }) => html`",
    tags,
    "    `,",
    "  )",
  ].join("\n")
}

function buildMetaTs({ schemaName, descLines, children }) {
  return [
    'import { MetaFor } from "@metafor/dsl"',
    "",
    "export default MetaFor(",
    `  ${JSON.stringify(schemaName)},`,
    "  {",
    `    desc: ${buildDescLiteral(descLines)},`,
    "  },",
    ")",
    "  .fields((field) => ({}))",
    "  .superposition({})",
    "  .mass({})",
    "  .processes(() => [])",
    "  .reactions(() => [])",
    formatMatter(children),
    "  .bulk()",
    "",
  ].join("\n")
}

function buildPackageJson({ repoName, description }) {
  return `${JSON.stringify({
    name: `@person/${repoName}`,
    version: "0.1.0",
    description,
    type: "module",
    private: true,
    devDependencies: {
      "@metafor/dsl": "workspace:*",
      "@metafor/ast": "workspace:*",
    },
    scripts: {
      build: "metafor-build meta.ts --out meta.json",
    },
  }, null, 2)}\n`
}

function buildTsconfig() {
  return `${JSON.stringify({ extends: "../../../tsconfig.json" }, null, 2)}\n`
}

function buildIndexHtml({ title, src }) {
  return [
    "<!DOCTYPE html>",
    '<html lang="ru">',
    "<head>",
    '  <meta charset="UTF-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
    `  <title>${title}</title>`,
    "</head>",
    "<body>",
    `  <meta-for src="${src}"></meta-for>`,
    "</body>",
    "</html>",
    "",
  ].join("\n")
}

async function writeMetaTree(node) {
  const identity = resolveNodeIdentity(node.name)
  const repoName = identity.repo
  const dir = new URL(`./${repoName}/`, agiDir)
  const src = `person/${repoName}`
  const descLines = [
    `${identity.title}.`,
    `${identity.explanation}.`,
  ]

  const children = node.children.map((child) => ({
    src: `person/${resolveNodeIdentity(child.name).repo}`,
  }))

  await mkdir(dir, { recursive: true })
  await writeFile(new URL("./meta.ts", dir), buildMetaTs({ schemaName: repoName, descLines, children }))
  await writeFile(
    new URL("./package.json", dir),
    buildPackageJson({ repoName, description: descLines[0] ?? "Человек." }),
  )
  await writeFile(new URL("./tsconfig.json", dir), buildTsconfig())
  await writeFile(new URL("./index.html", dir), buildIndexHtml({ title: descLines[0] ?? "Человек.", src }))

  for (const child of node.children) {
    await writeMetaTree(child)
  }
}

const roots = scene.nodes.map(buildTree)
const betaRoot = roots.find((root) => root.name === "beta")
const alfaRoot = roots.find((root) => root.name === "alfa")

if (!betaRoot || !alfaRoot) {
  throw new Error("Expected both beta and alfa roots in bots.gltf")
}

const human = normalizeTree(betaRoot, false)
const diff = diffTrees(normalizeTree(betaRoot, true), normalizeTree(alfaRoot, true))

if (diff) {
  throw new Error(`beta/alfa hierarchy diverged: ${diff}`)
}

await writeMetaTree(human)
