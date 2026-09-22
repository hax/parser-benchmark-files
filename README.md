# parser-benchmark-files

这是 [yuku-toolchain/parser-benchmark-files](https://github.com/yuku-toolchain/parser-benchmark-files) 的 fork。根目录的 `typescript.js`、`checker.ts`、`react.js`（以及 `lib-dom` 分支的 `lib.dom.d.ts`）是官方的解析器基准测试文件。

本 fork 在 [`samples/`](samples/) 目录下扩展了一套 25 份的代表性真实代码样本（30.2MB、约 466 万 AST 节点），用于 AST 节点频率与节点布局研究：23 份来自流行开源项目（逐份注明精确版本与 license），2 份为合成密度对照。样本说明见 [`samples/README.md`](samples/README.md)，权威构建记录见 [`samples/MANIFEST.md`](samples/MANIFEST.md)。
