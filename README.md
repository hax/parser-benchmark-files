# parser-benchmark-files

这是 [yuku-toolchain/parser-benchmark-files](https://github.com/yuku-toolchain/parser-benchmark-files) 的 fork。根目录的 `typescript.js`、`checker.ts`、`react.js`（以及 `lib-dom` 分支的 `lib.dom.d.ts`）是官方的解析器基准测试文件。

本 fork 追加的基准文件是 [`samples/binder.ts`](samples/binder.ts)（193,077 字节）：microsoft/TypeScript v5.3.3 的 `src/compiler/binder.ts`（Apache-2.0），来自 oxc 基准文件集（[oxc `TestFiles::minimal()`](https://github.com/oxc-project/oxc/blob/main/tasks/common/src/test_file.rs) 中普通 TS 大文件的代表）。直接取自上游 tag `v5.3.3`（SHA-256 `91bb31d3cd2a26e87a4890efbd2b39263ee314e2ba6a63a42d4825ae695bf90c`，与 jsdelivr/gh raw 双源核对一致），未做修改。收录原因：oxc SIMD lexer 在该文件上达到其基准集中的最高吞吐，用于跨工具链对照。

本 fork 在 [`samples/`](samples/) 目录下扩展了一套 26 份的代表性真实代码样本（30.4MB；AST 节点数合计未重算，见 samples 下的说明），用于 AST 节点频率与节点布局研究：24 份来自流行开源项目（逐份注明精确版本与 license），2 份为合成密度对照。样本说明见 [`samples/README.md`](samples/README.md)，权威构建记录见 [`samples/MANIFEST.md`](samples/MANIFEST.md)。
