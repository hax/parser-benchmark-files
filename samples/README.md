# 扩展样本集

本目录是为 [yuku](https://github.com/yuku-toolchain/yuku) parser 的 AST 节点频率与节点布局研究构建的代表性真实代码语料。连同本仓库官方的 4 份基准文件（`main` 分支根目录的 `typescript.js`、`checker.ts`、`react.js`，以及 `lib-dom` 分支的 `lib.dom.d.ts`），全套语料共 31 份文件：官方 4 份加上本目录 27 份——26 份样本和 1 个生成脚本 [`generators/gen_pd_dense.ts`](generators/gen_pd_dense.ts)。其中 `class-dense.js` 与 `pd-dense.ts` 是合成对照，其余 24 份全部来自流行的开源项目。

26 份样本合计 30,440,499 字节源码（本次逐文件重新累加）。AST 节点数合计未重算：原有 25 份合计 4,657,486 个（由 yuku parser 0.10.2 统计），新增 `binder.ts` 的节点数未统计。

[`MANIFEST.md`](MANIFEST.md) 是权威构建记录：精确来源与版本、文件构成、逐份剔除记录、解析验证方法。本 README 是同一信息的摘要。

## 设计原则

语料结论的可信度取决于样本，单一样本会把结论带偏：官方的 `typescript.js`（8.2MB）只有 33 个 `class` 节点（占 0.004%），单看它会把一切 class 相关优化判为无用；而合成的 `class-dense.js` 的 class 占比 2.22%，是前者的 550 倍。因此选样不靠「再加一个流行库」堆数量，而是按会改变 AST 节点分布的差异维度，每个维度挑一个真实、流行的代表项目：

- **语言变体**——JS / TS / TSX / d.ts 决定可用的节点变体集合：TS 引入 `ts_*` 变体族，TSX 引入 `jsx_*` 族，d.ts 把分布压向声明类节点、几乎没有函数体。
- **范式**——OOP 抬高 `class` / `method_definition` / `property_definition` / `member_expression` 的占比；函数式抬高 `call_expression` / function 系 / `identifier_reference`；纯声明几乎没有可执行体。
- **生产方式**——手写 / 编译产物（tsc、Angular fesm）/ minified：编译产物擦除类型、风格统一；minified 把语句合并成逗号表达式、标识符极短、无注释。
- **模块形态**——ESM 产生 `import`/`export` 声明；CJS/UMD 以 `require` 调用、`module.exports` 赋值和包装 IIFE 的表达式形态出现。
- **注释密度**——注释不是 AST 节点，但注释附着是节点 span 的近全量消费者，因此两个极端（手写库与 minified）都要在场。
- **TS 类型技巧密度**——复杂泛型、条件类型、映射类型（zod、ts-pattern、effect）。
- **领域形态**——polyfill（core-js）、业务应用（Ghost、opencode）、国际化（formatjs、i18next）、编译器/解析器项目自身（tsc checker/binder、AssemblyScript、Babel、Acorn）、正则与数据字面量密集（highlight.js 语言定义）。

两份合成样本的作用是把单一变量推到真实项目不会出现的极限密度：`class-dense.js` 对应 `class`，`pd-dense.ts` 对应 `property_definition`。

## 样本总表

全部样本中，除新增的 `binder.ts`（本次未重测）外，均经 yuku 0.10.2 解析验证（`sourceType: "module"`，按扩展名选语言），零诊断；CJS 样本在 module 模式下同样零诊断。AST 节点数由 yuku parser 统计，验证方法见 `MANIFEST.md`。

| 文件 | 来源（精确版本） | License | 字节数 | AST 节点数 | 语言 | 代表性形态 |
|---|---|---|---:|---:|---|---|
| `angular-all.mjs` | npm `@angular/{animations,common,compiler,core,forms,platform-browser,router}` 20.3.31（fesm2022 产物） | MIT | 2,078,126 | 204,032 | JS（ESM） | 编译成 fesm 的 OOP 框架：class 密集、decorator 已擦除 |
| `antd-components.tsx` | `ant-design/ant-design` @ `316e9d33`（6.6.5） | MIT | 232,806 | 30,164 | TSX | 组件库；语料中 `jsx_*` 节点的唯一来源 |
| `binder.ts` | `microsoft/TypeScript` v5.3.3（`src/compiler/binder.ts`） | Apache-2.0 | 193,077 | 未统计 | TS | tsc 前端 binder：巨型函数 + 查找表分派；oxc 基准集中吞吐最高的 TS 文件⁹ |
| `checker516.ts` | `microsoft/TypeScript` v5.1.6（`src/compiler/checker.ts`） | Apache-2.0 | 2,851,839 | 255,942 | TS | tsc 编译器源码：手写函数式 TS，类型与实现混合 |
| `class-dense.js` | 合成对照（见脚注 8） | —（合成） | 5,776,910 | 1,350,001 | JS | `class` 极限密度（30,000 个 class，占 2.22%），对照组 |
| `core-js.js` | npm `core-js@3.50.0` | MIT | 889,310 | 108,873 | JS（CJS） | polyfill：老派 JS、环境探测与兼容 trick |
| `d3-src.js` | npm `d3-array@3.2.4` + `d3-scale@4.0.2` + `d3-shape@3.2.0` + `d3-geo@3.1.1`（`src/`） | ISC | 233,833 | 45,620 | JS（ESM） | 数学/数据密集的函数式库 |
| `effect-src.ts` | `effect-ts/effect` @ `8d40572d`（4.0.0-rc.116） | MIT | 1,599,133 | 171,277 | TS | 函数式管道、重泛型风格 |
| `express.js` | npm `express@5.2.1` | MIT | 61,504 | 6,042 | JS（CJS） | 经典 CJS 中间件/回调风格 |
| `formatjs-icu.ts` | `formatjs/formatjs` @ `687bff60`（icu-messageformat-parser 3.5.20） | MIT + BSD-3-Clause¹ | 87,561 | 10,968 | TS | 国际化：ICU 消息格式 parser + runtime |
| `ghost-server.js` | `TryGhost/Ghost` @ `8e2eb8ab`（6.65.0-rc.0） | MIT | 1,560,357 | 178,000 | JS（CJS） | 典型 CJS Node 业务应用（Ghost 服务端）² |
| `highlightjs-languages.js` | npm `highlight.js@11.12.0` | BSD-3-Clause | 1,010,610 | 58,329 | JS（CJS） | 正则/字符串/数据字面量密集的语言定义 |
| `i18next-src.js` | `i18next/i18next` @ `4ebd19d8`（26.4.2） | MIT | 102,226 | 14,431 | JS（CJS） | 国际化：运行时复数规则与插值 |
| `libdom516.d.ts` | npm `typescript@5.1.6`（`lib/lib.dom.d.ts`） | Apache-2.0 | 1,295,202 | 111,001 | d.ts | 纯声明：接口/签名密集，无函数体 |
| `lodash-es.js` | npm `lodash-es@4.18.1` | MIT | 632,244 | 44,230 | JS（ESM） | 纯函数工具库，无 class |
| `nest-core.ts` | `nestjs/nest` @ `14b74ae7`（`@nestjs/core` 12.0.3） | MIT | 515,364 | 59,931 | TS | 手写 TS OOP 框架内部实现³ |
| `opencode.ts` | `sst/opencode` @ `ebb7b76e`（1.18.31） | MIT | 1,001,617 | 155,189 | TS | 应用型 TS：code agent，重 async、SDK 胶水 |
| `pd-dense.ts` | 合成对照（[生成脚本](generators/gen_pd_dense.ts)） | —（合成） | 4,807,780 | 1,113,612 | TS | `property_definition` 极限密度（占 2.87%），归因分析专用对照组 |
| `react-dom.production.min.js` | npm `react-dom@18.2.0` | MIT | 131,737 | 45,351 | JS（minified） | minified：极限表达式密度、零注释 |
| `react1702.js` | npm `react@17.0.2`（`umd/react.development.js`） | MIT | 105,096 | 9,378 | JS（UMD） | 手写组件式库源码 |
| `ref-acorn.js` | `acornjs/acorn` @ `5bd50cd7`（8.18.0） | MIT | 218,480 | 31,537 | JS（ESM） | 小型手写解析器；真实样本中 class 族占比最高 |
| `ref-assemblyscript.ts` | `AssemblyScript/assemblyscript` @ `b6bda05` | Apache-2.0 | 1,648,822 | 208,973 | TS | 编译器项目自身的 TS 源码（与 `checker516.ts` 对照）⁴ |
| `ref-babel.ts` | `babel/babel` @ `a946b816`（babel-parser + babel-traverse） | MIT | 1,021,539 | 128,996 | TS | 大型 monorepo 的解析器/遍历器源码⁵ |
| `ts-pattern.ts` | `gvergnaud/ts-pattern` @ `c92ca435`（5.9.0） | MIT | 124,641 | 15,458 | TS | 小型但类型技巧密的模式匹配库 |
| `vue-src.ts` | `vuejs/core` @ `4ab865a8`（3.5.43） | MIT | 892,950 | 109,252 | TS | Vue 生态运行时（响应式 + runtime + shared） |
| `zod-src.ts` | npm `zod@4.6.5`（tarball 自带 `src/`） | MIT | 1,367,735 | 190,899 | TS | TS 类型技巧重型库：复杂泛型/条件类型 |

脚注：

1. `formatjs-icu.ts` 拼接了 formatjs monorepo 里 license 不同的两个包：`icu-messageformat-parser` 为 MIT，`intl-messageformat` 为 BSD-3-Clause（New BSD）。
2. `ghost-server.js`：候选 821 个文件中 68 个（8.3%）逐文件预解析失败被剔除，全部是 Ghost 正处于 JS→TS 迁移中的 `.ts` 文件，按设计不属于 `.js` 语料；纯 `.js` 文件零失败。另按构建规则剥离了一处 shebang 行。
3. `nest-core.ts` 按「全部 `.ts`（排除 `*.spec.ts`）」的字面规则，收入了 `test/utils/` 下 2 个小工具文件（约 1.6KB）。
4. `ref-assemblyscript.ts`：26 个候选中 3 个（11.5%）被剔除——`glue/wasm/{collections,float,i64}.ts` 使用 AssemblyScript 方言语法（在顶层 `const`/`function` 上直接写 `@global` 装饰器，标准 TS 不允许）。
5. `ref-babel.ts` 原计划是 `.js` 语料，但 babel 源码已从 JS 迁移到 TypeScript，实际产出为 `.ts`。
6. 有尺寸上限的样本按路径字典序累积收录至目标值：`effect-src.ts`（139+ 个候选中收 25 个，1.5MB）、`opencode.ts`（143 个，1.0MB）、`highlightjs-languages.js`（386 个中收 215 个，1MB）、`ghost-server.js`（1.5MB）、`ref-assemblyscript.ts`（1.5MB）。反之，`antd-components.tsx`（232.8KB）与 `formatjs-icu.ts`（87.6KB）低于目标值，是因为选定源码树里符合条件的代码就这么多；`nest-core.ts`（515KB）已是 `packages/core` 全量。
7. `core-js.js` 有意收入 `modules/es.regexp.test.js`：它虽匹配 `*.test.*` 排除模式，但实为 `RegExp.prototype.test` 的 polyfill 模块而非测试文件。
8. `class-dense.js` 为临时生成、未保留生成脚本，形态：30,000 个 class `C0..C29999`，各 `extends BaseN`，带 constructor、一个普通方法、一个 static 方法、一个 getter。`pd-dense.ts` 是同思路的 TS 版：16,000 个 class × 2 个字段，字段在十种 modifier 组合（`static`/`readonly`/`private`/`protected`/`public`/`accessor`/`?`/`!`，部分带 decorator 或初始化表达式）中轮换；生成脚本见 [`generators/gen_pd_dense.ts`](generators/gen_pd_dense.ts)（`bun generators/gen_pd_dense.ts 16000 2 pd-dense.ts`）。
9. `binder.ts` 为单文件样本，直接取自 microsoft/TypeScript v5.3.3 的 `src/compiler/binder.ts`，未拼接、未修改；经 oxc 基准文件集（[`TestFiles::minimal()`](https://github.com/oxc-project/oxc/blob/main/tasks/common/src/test_file.rs)）收录，SHA-256 `91bb31d3cd2a26e87a4890efbd2b39263ee314e2ba6a63a42d4825ae695bf90c`（与 jsdelivr/gh raw 双源核对一致）。选样原因：oxc SIMD lexer 在该文件上达到其基准集的最高吞吐，用于跨工具链对照。

## 构建方式

每份样本都是单文件形态：多个上游源文件按路径字典序（`LC_ALL=C`）排序后直接拼接，文件之间补一个换行符分隔，不加任何包装代码；拼接结果仍是语法合法的 program。第二批起（即 `MANIFEST.md` 记录的 19 份），拼接前逐文件剥离 BOM 与 shebang 行（它们只在 program 起始处合法，拼接后会成为语法错误），并逐文件预解析、剔除解析失败的文件（剔除清单与原因见 `MANIFEST.md` 各样本明细）。文件内容未做其他修改：不改格式、不删注释或类型。

本语料仅用于本地基准测量与 AST 统计。

## 许可与致谢

这些文件是各开源项目的源码，各按上表所列的 license 收录（均对照实际 npm 包或 GitHub 仓库在所记录版本下的 LICENSE 文件逐一核实），版权归各项目作者所有；出处已在表中逐份注明。本语料仅用于 parser 性能研究与 AST 统计。

两份合成样本（`class-dense.js`、`pd-dense.ts`）与生成脚本为本研究制作，以 CC0 发布，可自由使用与重新生成。
