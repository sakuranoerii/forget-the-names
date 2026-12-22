# 在 DeepSeek Harness 中使用 Forget the Names

[English](dsh.en.md) · [项目首页](../README.md) · [插件配置](../dsh-cognition-profile/README.md)

如果你已经启用了插件，直接打开 **设置 → 科学家群像探索**。第一次使用时保留内置卡库和自适应算力即可。

![DSH 中的科学家群像探索设置页](images/ftn-zh.png)

## 从项目索引安装

在支持自定义插件索引的 DSH 中，可以直接安装 FTN。若没有这个选项，按下一节从本地安装即可。两种方式任选一种。

1. 在 **插件 → 实验性插件** 中启用 **自定义插件索引**。
2. 打开 **发现 → 添加索引源**，粘贴以下地址。这个索引由 FTN 项目维护。

   ```text
   https://raw.githubusercontent.com/sakuranoerii/forget-the-names/dsh-index/index.json
   ```

3. 选择 **Forget the Names · 科学家群像探索**，在安装确认框中核对仓库 `sakuranoerii/forget-the-names` 和目录 `dsh-cognition-profile`，然后安装并启用。
4. 打开 **设置 → 科学家群像探索**。开始讨论前，请先在 DSH 中配置模型。

## 从本地安装

以下路径在 DSH Web 0.3.0-rc.4、Node.js 24.24.0 下验证。实际讨论还需要在 DSH 配置模型。其他宿主版本的菜单和在线检查能力可能不同。

1. 从[仓库首页](https://github.com/sakuranoerii/forget-the-names)选择 **Code → Download ZIP**，解压后在项目根目录打开终端。运行以下命令安装插件依赖并检查工具能否加载。

   ```sh
   cd dsh-cognition-profile
   npm install --ignore-scripts
   npm run smoke
   ```

2. 在 DSH 网页进入 **插件**，打开“添加插件”旁的下拉菜单，选择 **安装第三方插件**。填写上一步进入的插件目录的绝对路径。它应直接包含 `index.js`、`package.json` 和 `cordis.patch.yml`。保留这个目录。
3. 启用 **Forget the Names · 科学家群像探索**，确认插件详情中的组件显示“运行中”。如果只显示“已安装”并提示缺少 `@deepseek-ai/schemastery`，请先在插件目录补装依赖，再重启 DSH。
4. 从组件进入配置，或打开全局设置中的“科学家群像探索”。如果你已经通过 [TGZ 和插件工作区](../dsh-cognition-profile/README.md) 接入，请跳过本地安装，避免重复加载。

## 与 AI 一起研究

点击“查看指令”，可以先读一遍主持讨论的要求。点击“复制指令”后把它粘贴到新会话，接着写下你自己的问题。还在犹豫怎么表述时，可以从一条反常观察、一个猜想或推导中的困难写起。附加材料时请考虑宿主和模型服务的可见范围。

一轮默认讨论先让三个视角分别起草，再由第四个视角结合原题与三份稿件独立审视。主持者可以把争议交给原作者复核，也可以请另一方接过尚未完成的推演。最后看看哪些证据改变了原来的判断，哪些分歧仍有必要保留。

插件提供 `cognition_spark` 工具，模型推演与独立会话由主持端安排。可以请它说明各席是否在看到其他稿件之前独立完成了初稿。如果宿主无法分开会话，可按[分步示例](../examples/README.md)手动派发。

## 核对正在使用的材料

- **内置卡库** 含 165 张摘要卡和 65 份完整画像。164 张可用卡中有 47 位也有完整画像，合并去重后共 182 位可指定人选。默认自动选择来自完整画像。
- **自定义卡库** 请填宿主上的目录或该目录中的 `build/personas.json`。配套 `lenses/` 可与 `build/` 并列，或与卡库目录并列。按回车预览，检查来源和数量后再点“应用此卡库”。只更换摘要时，默认自动选择仍会使用内置画像。
- **恢复内置** 先点“更换卡库”，再点“恢复内置”，核对预览后确认。换库后请从新会话开始。若宿主无法在线检查，可在插件目录运行 `node scripts/check-library.mjs "/path/to/library"`，再按[接入指南](../INTEGRATION.md)配置。页面和检查脚本单次最多核读 16 MiB。
- **探索算力建议** 选择后自动保存。需要短计算时，模型仍要通过宿主调用实际的计算工具。更重的计算需要另行明确批准。
