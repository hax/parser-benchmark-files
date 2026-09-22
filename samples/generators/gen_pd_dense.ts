// 生成 property_definition 密集的合成语料 pd-dense.ts。
// 用法: bun .scratch-exact/gen_pd_dense.ts <classCount> <fieldsPerClass> <outPath>
// 思路仿照 class-dense.js: 大量 class(每个带 extends、constructor、普通方法、
// static 方法、getter、setter), 另加 fieldsPerClass 个带 modifier 的字段,
// modifier 组合(static/readonly/private/protected/public/accessor/?/!)轮换,
// 部分字段带 decorator、部分带初始化表达式。
// 生成后用 .scratch-exact/pd_census.zig(或 census)验证 property_definition 占比。

const [classesArg, fieldsArg, outArg] = process.argv.slice(2);
const classCount = Number(classesArg ?? "16000");
const fieldsPerClass = Number(fieldsArg ?? "2");
const outPath = outArg ?? ".scratch-exact/pd-dense.ts";

const forms: ((name: string, i: number, j: number) => string)[] = [
  (n) => `${n}: number;`,
  (n, i) => `static ${n} = ${i};`,
  (n) => `readonly ${n}: string = "a";`,
  (n) => `private ${n}: boolean;`,
  (n) => `protected readonly ${n}?: number;`,
  (n) => `public ${n}!: number;`,
  (n, i) => `accessor ${n}: number = ${i};`,
  (n) => `private static readonly ${n}: number[] = [];`,
  (n, i) => `@dec ${n}: number = ${i};`,
  (n) => `@dec static ${n}?: string;`,
];

const parts: string[] = [];
parts.push(
  `// pd-dense.ts: 合成 property_definition 密集语料。\n` +
    `// 由 .scratch-exact/gen_pd_dense.ts 生成: bun gen_pd_dense.ts ${classCount} ${fieldsPerClass} <out>\n` +
    `// 每个 class: extends + constructor/m/static/get/set + ${fieldsPerClass} 个带 modifier 的字段\n` +
    `// (static/readonly/private/protected/public/accessor/?/! 十种组合轮换, 部分带 decorator/初始化表达式)。\n`,
);
parts.push(`function dec(..._args: any[]): any {}\n`);

for (let i = 0; i < classCount; i++) {
  const lines: string[] = [];
  lines.push(`class C${i} extends Base${i} {`);
  lines.push(`  constructor() { super(); this.x${i} = ${i}; }`);
  lines.push(`  m${i}() { return this.x${i} + 1; }`);
  lines.push(`  static s${i}() { return ${i}; }`);
  lines.push(`  get g${i}() { return this.x${i}; }`);
  lines.push(`  set g${i}(v: number) { this.x${i} = v; }`);
  for (let j = 0; j < fieldsPerClass; j++) {
    const form = forms[(i * fieldsPerClass + j) % forms.length];
    lines.push(`  ${form(`f${i}_${j}`, i, j)}`);
  }
  lines.push(`}`);
  parts.push(lines.join("\n"));
}

await Bun.write(outPath, parts.join("\n") + "\n");
console.log(`wrote ${outPath}: ${classCount} classes x ${fieldsPerClass} fields`);
