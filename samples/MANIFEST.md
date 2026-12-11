# yuku AST 节点频率普查语料清单

构建日期：2026-09-20（第一批 6 份 + 第二批 13 份，同日完成）。用途：为 yuku（Zig 实现的 JS/TS parser）的 AST 节点频率普查提供真实代码语料。
每份语料都是单文件形态：多个源文件按路径字典序（LC_ALL=C）排序后直接拼接，文件之间补一个换行符分隔，不加任何包装代码；拼接结果仍是语法合法的 program。第二批起，拼接前逐文件剥离 BOM 与 shebang 行（它们只在 program 起始处合法，拼接后会成为语法错误），并逐文件预解析，剔除解析失败的文件（剔除清单见各语料明细）。

## 总表（第一批，6 份）

| 语料 | 来源与精确版本 | 文件构成 | 字节数 | 解析验证（yuku，0 错误） | AST 节点数 |
|---|---|---|---:|---|---:|
| `lodash-es.js` | npm `lodash-es@4.18.1` | 包内全部 644 个顶层 `.js` | 632,244 | 通过（lang=js，module） | 44,230 |
| `d3-src.js` | npm `d3-array@3.2.4`、`d3-scale@4.0.2`、`d3-shape@3.2.0`、`d3-geo@3.1.1` | 四包 `src/**/*.js` 共 203 个文件 | 233,833 | 通过（lang=js，module） | 45,620 |
| `express.js` | npm `express@5.2.1` | `lib/*.js` 6 个 + `index.js`，共 7 个 | 61,504 | 通过（lang=js，module） | 6,042 |
| `react-dom.production.min.js` | npm `react-dom@18.2.0` | `cjs/react-dom.production.min.js` 单文件 | 131,737 | 通过（lang=js，module） | 45,351 |
| `nest-core.ts` | GitHub `nestjs/nest` @ `14b74ae7`（packages/core 版本 12.0.3） | `packages/core` 全部 191 个非 `*.spec.ts` 的 `.ts` | 515,364 | 通过（lang=ts，module） | 59,931 |
| `antd-components.tsx` | GitHub `ant-design/ant-design` @ `316e9d33`（仓库版本 6.6.5） | 4 个组件共 37 个 `.tsx` | 232,806 | 通过（lang=tsx，module） | 30,164 |

## 总表（第二批，13 份，每份标注代表性维度）

| 语料 | 来源与精确版本 | 文件数 | 字节数 | 解析验证 | AST 节点数 | 代表性维度 |
|---|---|---:|---:|---|---:|---|
| `vue-src.ts` | GitHub `vuejs/core` @ `4ab865a8`（3.5.43） | 111 | 892,950 | 通过（ts） | 109,252 | vue 生态运行时（响应式 + runtime + shared） |
| `zod-src.ts` | npm `zod@4.6.5`（tarball 自带 src） | 134 | 1,367,735 | 通过（ts） | 190,899 | TS 类型技巧重型库（复杂泛型/条件类型） |
| `ts-pattern.ts` | GitHub `gvergnaud/ts-pattern` @ `c92ca435`（5.9.0） | 18 | 124,641 | 通过（ts） | 15,458 | TS 重型模式匹配（小型但类型技巧密） |
| `effect-src.ts` | GitHub `effect-ts/effect` @ `8d40572d`（4.0.0-rc.116） | 25 | 1,599,133 | 通过（ts） | 171,277 | 函数式管道 + 重泛型风格 |
| `core-js.js` | npm `core-js@3.50.0` | 897 | 889,310 | 通过（js） | 108,873 | polyfill：老派 JS、环境探测、兼容 trick |
| `opencode.ts` | GitHub `sst/opencode` @ `ebb7b76e`（1.18.31） | 143 | 1,001,617 | 通过（ts） | 155,189 | code agent 应用型 TS（重 async、SDK 胶水） |
| `ghost-server.js` | GitHub `TryGhost/Ghost` @ `8e2eb8ab`（6.65.0-rc.0） | 753 | 1,560,357 | 通过（js） | 178,000 | 典型 CJS Node 业务应用（Ghost 服务端） |
| `highlightjs-languages.js` | npm `highlight.js@11.12.0` | 215 | 1,010,610 | 通过（js） | 58,329 | 正则/字符串/数据字面量密集的语言定义 |
| `formatjs-icu.ts` | GitHub `formatjs/formatjs` @ `687bff60`（icu-messageformat-parser 3.5.20） | 13 | 87,561 | 通过（ts） | 10,968 | 国际化：ICU 消息格式 parser + runtime |
| `i18next-src.js` | GitHub `i18next/i18next` @ `4ebd19d8`（26.4.2） | 16 | 102,226 | 通过（js） | 14,431 | 国际化：运行时复数规则与插值（CJS） |
| `ref-assemblyscript.ts` | 本地 `reference/assemblyscript` @ `b6bda05` | 23 | 1,648,822 | 通过（ts） | 208,973 | 编译器项目自身的 TS 源码（与 checker516 对照） |
| `ref-babel.ts` | 本地 `reference/babel` @ `a946b816` | 70 | 1,021,539 | 通过（ts） | 128,996 | 大型 monorepo 的解析器/遍历器源码 |
| `ref-acorn.js` | 本地 `reference/acorn` @ `5bd50cd7`（8.18.0） | 20 | 218,480 | 通过（js） | 31,537 | 小型手写解析器 |

两批合计 19 份，13,332,469 字节，1,613,520 个 AST 节点。全部在 module 模式、对应 lang 下零诊断通过。

## 各语料明细（第一批）

### lodash-es.js — 632,244 字节

- 来源：`https://registry.npmjs.org/lodash-es/-/lodash-es-4.18.1.tgz`（构建时 npm 最新版）。
- 构成：tarball 内 `package/` 根层全部 `.js` 文件，共 644 个（`lodash.js`、`add.js` 等每个方法一个文件的 ESM 源码，含 `_` 开头的内部模块），按文件名字典序拼接。

### d3-src.js — 233,833 字节

- 来源：四个包的 npm tarball（均为构建时最新版）。
- 构成：四个包都自带 `src/`，未动用 dist 降级。`d3-array/src` 61 个、`d3-scale/src` 24 个、`d3-shape/src` 60 个、`d3-geo/src` 58 个 `.js`，共 203 个；按包顺序（array → scale → shape → geo）、包内按路径字典序拼接。

### express.js — 61,504 字节

- 来源：`https://registry.npmjs.org/express/-/express-5.2.1.tgz`（构建时 npm 最新版，任务允许 4.x 或 5.x）。
- 构成：`lib/application.js`、`lib/express.js`、`lib/request.js`、`lib/response.js`、`lib/utils.js`、`lib/view.js` 加 `index.js`，共 7 个文件（express 5 的 router 已拆成独立依赖，lib 下只有这些）。CJS 源码；验证时在 module 模式下即零诊断，未动用 commonjs 模式。

### react-dom.production.min.js — 131,737 字节

- 来源：`https://registry.npmjs.org/react-dom/-/react-dom-18.2.0.tgz`。构建时 npm registry 报告的 18.x 最新版即 18.2.0（`npm view react-dom@18 version` 结果），非 18.3.x。
- 构成：`cjs/react-dom.production.min.js` 单文件直接复制，未做拼接。minified 语料。CJS 源码；验证时在 module 模式下即零诊断。

### nest-core.ts — 515,364 字节

- 来源：先查 npm `@nestjs/core@12.0.3` tarball，其中只有编译产物（`.js` + `.d.ts`），不含 TypeScript 源码，按预案降级为 GitHub 稀疏克隆：`git clone --depth 1 --filter=blob:none --sparse https://github.com/nestjs/nest`，`sparse-checkout packages/core`，commit `14b74ae705904626aa2bbe8ee30ad94f48d16381`，该 commit 的 `packages/core/package.json` 版本为 12.0.3，与 npm 最新一致。
- 构成：`git ls-files packages/core` 中 286 个 `.ts` 去掉 95 个 `*.spec.ts`（无 `.d.ts`），余 191 个全部拼接。其中 189 个是源码，另有 2 个小工具文件位于 `test/utils/`（`noop-adapter.ts`、`string.cleaner.ts`，合计约 1.6 KB），按「全部 .ts（排除 *.spec.ts）」的字面规则收入。
- 规模说明：任务目标 1–3 MB，实际 0.52 MB。packages/core 的源码总量就只有这么多（目录涵盖 injector、router、discovery、middleware、inspector 等全部子系统，已和 `git ls-files` 核对无遗漏）。如需逼近目标，可再收入 `packages/common` 等相邻包，本次未超出任务给定范围。

### antd-components.tsx — 232,806 字节

- 来源：`git clone --depth 1 --filter=blob:none --sparse https://github.com/ant-design/ant-design`，`sparse-checkout components/button components/input components/form components/table`，commit `316e9d330e4329ffa99dd8b6bcb9626cecdb0045`（antd 6.6.5）。
- 构成：四个组件目录下全部 `.tsx`，排除 `__tests__`、`demo`、`*.test.tsx`，共 37 个：button 6（Button.tsx、ButtonGroup.tsx 等）、input 8（Input.tsx、OTP 等）、form 11（Form.tsx、FormItem 等）、table 12（Table.tsx、InternalTable.tsx、hooks 等）。按 button → input → form → table 优先级拼接，table 全量收入（本身只有 103 KB，无需截断）。
- 规模说明：任务期望达到 1.5 MB、上限 3 MB，实际四组件合计只有 232.8 KB。antd 组件的样式代码是 `.ts`（不在收录范围），大量交互逻辑在独立的 `rc-*` 包（不在本仓库），所以这四个组件的 `.tsx` 体量天然有限，已和 `git ls-files` 核对无遗漏。如需扩充，只能增加更多组件目录，本次未超出任务给定的四个组件。

## 各语料明细（第二批）

统一排除规则：`test`/`tests`/`__tests__`/`demo`/`integration-tests`/`benchmark`/`tools` 目录，`*.spec.*`、`*.test.*`、`*.min.js`、`*.d.ts`，`dist/` 目录。带尺寸上限的语料按路径字典序累积收录，达到目标值即停。

### vue-src.ts — 892,950 字节，111 文件

- 来源：`git clone --depth 1 --filter=blob:none --sparse https://github.com/vuejs/core`，commit `4ab865a848a1da3d10fb674f857e5fff13094644`，`sparse-checkout packages/runtime-core packages/runtime-dom packages/reactivity packages/shared`。
- 构成：四个包 `src/**/*.ts`（排除 `__tests__`）全部，111 个文件。
- 规模说明：任务目标 1–2 MB，实际 0.89 MB。四个包的 `src/` 去掉测试后只有这么多。未收入 `compiler-*` 等未指定的包。

### zod-src.ts — 1,367,735 字节，134 文件

- 来源：npm `zod@4.6.5` tarball 自带 `src/`（无需 GitHub 降级）。
- 构成：`src/**/*.ts` 332 个文件中剔除 198 个测试文件（zod 的测试在 `v3/tests/`、`v4/*/tests/` 目录、以 `.test.ts` 命名），余 134 个全部拼接。保留了 `src/v4/locales/` 下的各国语言数据文件（数十个小 .ts，属于库的运行时数据）。

### ts-pattern.ts — 124,641 字节，18 文件

- 来源：npm `ts-pattern@5.9.0` tarball 不含 src（只有 dist），降级为 GitHub 稀疏克隆 `gvergnaud/ts-pattern` @ `c92ca435c7e1827e0fd55c539080ef1bfd6fe3f0`（版本与 npm 一致，5.9.0），`sparse-checkout src`。
- 构成：`src/**/*.ts` 排除 `__tests__`，18 个文件全部。

### effect-src.ts — 1,599,133 字节，25 文件

- 来源：`git clone --depth 1 --filter=blob:none --sparse https://github.com/effect-ts/effect` @ `8d40572de3762d51b142cfff30e6927ef21e37a3`，`sparse-checkout packages/effect/src`。
- 构成：effect 的 `src/` 是扁平结构（139 个顶层 .ts 共 5.7MB，另有 `internal/`、`testing/`、`unstable/` 子目录，全树 16.4MB），「子目录按字母序」的规则按文件级字典序执行：从 `Array.ts` 起累积至 1.5MB 即停，收到 `Effect.ts`（含）为止共 25 个文件，未触及子目录。

### core-js.js — 888,236 字节，896 文件

- 来源：npm `core-js@3.50.0` tarball。
- 构成：`internals/*.js` 全部 329 个，加上 `modules/` 全部 568 个 .js（`es.*` 317、`esnext.*` 225、`web.*` 26），合计 897 个文件也只有 889 KB。任务目标 1.5–2 MB 未达：core-js 的实现本体就这么大，包内其余顶层目录（`es/`、`features/`、`full/`）基本是一行式 `require` 转引桩文件，收入会显著稀释语料的信息量，故停在本体规模。此处对既定规则做了一处扩大执行（es.* → 全部 modules），特此记录。
- 排除规则的一处误伤修复：`modules/es.regexp.test.js` 是 `RegExp.prototype.test` 的 polyfill 模块而非测试文件，但它匹配 `*.test.*` 排除模式，已加白名单收入。

### opencode.ts — 1,001,617 字节，143 文件

- 来源：`git clone --depth 1 --filter=blob:none --sparse https://github.com/sst/opencode` @ `ebb7b76eca82342642c78645109e865614533827`，`sparse-checkout packages/opencode/src`。未动用降级方案（continuedev/continue）。
- 构成：`src/**/*.ts` 全树 365 个文件中剔除 222 个测试文件（`test/`、`tests/`、`*.test.ts`），余 2.7MB 源码按路径字典序累积至 1.0MB 目标值即停，共 143 个文件（覆盖到 `src/bun/`、`src/cli/`、`src/config/` 等前段目录）。

### ghost-server.js — 1,560,357 字节，753 文件

- 来源：`git clone --depth 1 --filter=blob:none --sparse https://github.com/TryGhost/Ghost` @ `8e2eb8abfccdc4c373d5d9b6192b7ca4aba5809d`，`sparse-checkout ghost/core/core/server`。未动用降级方案（hexojs/hexo）。
- 构成：按子目录单元字典序累积：根文件 + `adapters/` + `api/` + `data/` + `lib/` + `models/` 达到 1.5MB 目标即停（`services/`（1.7MB）、`web/`、`views/` 未收入）。
- 失败率说明（>1%）：候选 821 个文件中 68 个（8.3%）逐文件解析失败被剔除，全部是 `.ts` 文件——Ghost 6 的服务端正处于 JS→TS 迁移中，这些文件含 `import type`、类型标注等 TS 语法，而本语料是 `.js`（lang=js），TS 语法按设计剔除。纯 `.js` 文件零失败。被剔除者包括根部的 `ghost-server.ts`（含 `import type`）。
- 另有一处拼接修复：`data/tinybird/scripts/docker-analytics-manager.js` 以 shebang 开头，单文件解析合法、拼接后非法，已按通用规则剥离 shebang 行。

### highlightjs-languages.js — 1,010,610 字节，215 文件

- 来源：npm `highlight.js@11.12.0` tarball。
- 构成：`lib/languages/*.js`（CJS 语言定义）共 386 个、2.66MB，按文件名字典序累积至 1MB 目标即停，收录前 215 个（首文件 `1c.js`，末文件 `mel.js`；下一个 `mel.js.js` 起未收录——该文件是上游 tarball 里真实存在的一个 351 字节小文件，非本次构建产物）。

### formatjs-icu.ts — 87,561 字节，13 文件

- 来源：`git clone --depth 1 --filter=blob:none --sparse https://github.com/formatjs/formatjs` @ `687bff6053498f7e725c86c59c657877d43cb0c1`，`sparse-checkout packages/icu-messageformat-parser packages/intl-messageformat`。
- 构成：两个包的源码在包根而不是 `src/` 子目录：`icu-messageformat-parser` 根部 8 个 .ts（parser.ts、manipulator.ts 等）+ `intl-messageformat` 根部 5 个 .ts（core.ts、formatters.ts 等），排除 `tests/`、`integration-tests/`、`benchmark/`、`tools/` 后共 13 个全部。
- 规模说明：任务目标 0.5–1 MB，实际 87.6 KB。两个包的库本体源码只有这个量级（测试与 fixture 占了包内大部分体积，已按规则排除）。

### i18next-src.js — 102,226 字节，16 文件

- 来源：`git clone --depth 1 --filter=blob:none --sparse https://github.com/i18next/i18next` @ `4ebd19d89111fa558d7086f6be64eb748bad6327`（26.4.2），`sparse-checkout src`。源好取，未放弃。
- 构成：`src/` 下 15 个 `.js` + 1 个 `.cjs`（`index.cjs`）全部。

### ref-assemblyscript.ts — 1,648,822 字节，23 文件

- 来源：本地 `reference/assemblyscript`（只读），HEAD `b6bda05`（`chore: Update Binaryen and other dependencies (#3035)`）。
- 构成：`src/**/*.ts`（排除 `*.d.ts`）共 26 个候选，按路径字典序累积至 1.5MB 目标：先剔除 3 个解析失败文件（见下），余下顺序收录 23 个。
- 失败率说明（>1%）：3/26 = 11.5% 解析失败。`glue/wasm/{collections,float,i64}.ts` 使用 AssemblyScript 方言语法——把 `@global` 装饰器直接写在顶层 `const`/`function` 上（标准 TS 的装饰器只允许出现在类及其成员上，yuku 报 "Expected 'class' keyword"）。方言文件按规则剔除。

### ref-babel.ts — 1,021,539 字节，70 文件

- 来源：本地 `reference/babel`（只读），HEAD `a946b816`（`fix: improve for loop closure environment check (#18194)`）。
- 构成：`packages/babel-parser/src/**/*.ts` 41 个 + `packages/babel-traverse/src/**/*.ts` 29 个（排除 `*.d.ts`），共 70 个全部。
- 命名说明：任务预期 `ref-babel.js`（`.js` 语料），但 babel 源码已从 JS 迁移到 TypeScript（两个 src 下没有任何 `.js` 文件），故实际产出为 `.ts` 语料，lang=ts 验证。

### ref-acorn.js — 218,480 字节，20 文件

- 来源：本地 `reference/acorn`（只读），HEAD `5bd50cd7`，acorn 版本 8.18.0。
- 构成：`acorn/src/*.js` 顶层全部 20 个（`statement.js`、`expression.js`、`tokenize.js` 等；`src/generated/`、`src/bin/` 不在 `*.js` 顶层范围内）。任务估计 ~0.2MB，实测一致。

## 解析验证方法

- 工具：`yuku/npm/yuku-parser-wasm`（0.10.2）+ bun 1.3.13。任务指定的根目录入口 `yuku/yuku-parser.js` 加载的是 `yuku/zig-out/` 里的旧原生构建，`parse()` 返回序列化 ArrayBuffer，与检入的 `.d.ts`（返回 `{program, comments, diagnostics}`）不符；`yuku/npm/yuku-parser`（0.10.2）的 `decode.js` 与其捆绑原生 binding 的二进制格式不同步，解码直接抛 `RangeError`。wasm 包自带二进制与解码器、相互自洽，API 与 `.d.ts` 一致，parser 内核同为 yuku 0.10.2，验证结论成立。
- 选项：按扩展名选 lang（`.js`→js、`.ts`→ts、`.tsx`→tsx），`sourceType: "module"`，`preserveParens: true`；CJS 语料（express、react-dom、core-js、highlightjs-languages、ghost-server、i18next）在 module 模式下均零诊断，未动用 commonjs 模式。
- 第一批：直接解析拼接后的语料文件，检查零诊断，节点数经 `walk()` 统计。各份解析耗时（wasm 单次）：16.6 / 5.8 / 3.1 / 4.1 / 11.1 / 5.6 ms（顺序同总表）。
- 第二批：先逐文件解析（失败文件剔除并记录，失败率 >1% 的语料在明细中说明原因），再解析拼接后的语料文件确认零诊断，节点数经 `walk()` 统计。各份解析耗时（wasm 单次）：vue 13.2 / zod 15.5 / ts-pattern 1.3 / effect 11.6 / core-js 15.3 / opencode 9.7 / ghost 22.2 / highlightjs 4.6 / formatjs 0.9 / i18next 0.8 / assemblyscript 12.0 / babel 9.2 / acorn 1.8 ms。
- 顺带产出：本批新拉取的文件树（vue 的 packages/shared、effect、opencode、ghost）已按 `../per-file/` 的既定规则补入逐文件分布数据集（`../per-file/files.jsonl` 由 1,824 行扩到 4,153 行，`stats.json` 与 `summary.md` 已重算；扩充后样本 4,153 文件、30.5MB，u16 小文件模式覆盖率为文件数 98.87%、字节 63.68%、节点 77.67%）。

## 追加样本（1 份，2026-12-11）

本节记录后续追加的 `binder.ts`，不改变上文前两批 19 份的构建记录与合计。

| 语料 | 来源与精确版本 | 文件数 | 字节数 | 解析验证 | AST 节点数 | 代表性维度 |
|---|---|---:|---:|---|---:|---|
| `binder.ts` | `microsoft/TypeScript` v5.3.3（`src/compiler/binder.ts`） | 1 | 193,077 | 未重测 | 未统计 | tsc 前端 binder：巨型函数 + 查找表分派；oxc 基准集中吞吐最高的 TS 文件 |

- 来源：microsoft/TypeScript 上游 tag `v5.3.3` 的 `src/compiler/binder.ts`，经 oxc 基准文件集（[`TestFiles::minimal()`](https://github.com/oxc-project/oxc/blob/main/tasks/common/src/test_file.rs)）收录。单文件直接复制，未拼接、未改动。
- 校验：SHA-256 `91bb31d3cd2a26e87a4890efbd2b39263ee314e2ba6a63a42d4825ae695bf90c`（与 jsdelivr/gh raw 双源核对一致），字节数 193,077。
- License：Apache-2.0。
- 语言与形态：TS（手写编译器前端，含大量类型标注与泛型调用）；binder 以巨型函数和 switch/查找表分派为主，与函数式风格的 `checker516.ts` 形成对照。
- 合计：追加后本目录 26 份样本合计 30,440,499 字节（逐文件累加）；AST 节点数合计未重算——原有 25 份的 4,657,486 个不变，`binder.ts` 的节点数待用同一 yuku parser 版本补测。前两批 19 份的合计仍为 13,332,469 字节。
