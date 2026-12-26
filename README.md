# Awesome Visual Prompts

**30 bilingual exercises for learning how to direct an image.** Keep the subject fixed, change one decision, and inspect a specific part of the result. Each study includes a complete prompt, a reference and a question to test.

[English exercises](examples/en.md) · [中文练习](examples/zh.md) · [Open the prompt builder](https://visualprompts.ai/en/tools/prompt-generator) · [免费作品库](https://visualprompts.ai/free-prompts)

| Paper Pavilion | Iris in Light | Pocket Garden Keeper |
| --- | --- | --- |
| [<img src="https://visualprompts.ai/art/thumbs/paper-landmark.webp" alt="Layered paper pavilion" width="225">](https://visualprompts.ai/en/art/paper-landmark) | [<img src="https://visualprompts.ai/art/thumbs/botanical-study.webp" alt="Iris study" width="225">](https://visualprompts.ai/en/art/botanical-study) | [<img src="https://visualprompts.ai/art/thumbs/pocket-garden-keeper.webp" alt="Pocket garden character" width="225">](https://visualprompts.ai/en/art/pocket-garden-keeper) |
| Trace the stair shadows | Find the focal plane | Check the grip |

The pictures link to the original references. The exercises are new interpretations, so expect variations.

## First study · 纸上山亭

[Open this exercise](https://visualprompts.ai/en/tools/prompt-generator#paper-landmark). Generate a baseline image in your preferred image tool. Keep the model, aspect ratio and seed fixed when possible. Change the light from upper left to upper right, keeping everything else the same. The stairs give you a row of small shadows to compare. If the camera moved instead, try specifying the viewpoint more precisely.

[在生成器中练习](https://visualprompts.ai/tools/prompt-generator#paper-landmark)。先用默认提示词出一张图，第二张只把光线从左上改为右上。观察楼梯下方的投影是否跟着换边。如果两张图的视角也变了，先明确观察位置，再重复这组实验。

## Choose a study · 选择题材

| Subject | Scene | Practice |
| --- | --- | --- |
| Architecture · 建筑 | [Paper pavilion](https://visualprompts.ai/en/tools/prompt-generator#paper-landmark) | Shadow direction · 投影方向 |
| Nature · 自然 | [Iris](https://visualprompts.ai/en/tools/prompt-generator#botanical-study) | Focus shift · 焦点转移 |
| Product · 产品 | [Clay diffuser](https://visualprompts.ai/en/tools/prompt-generator#capillary-clay-diffuser) | Surface detail · 表面质感 |
| Education · 科普 | [Connected vessels](https://visualprompts.ai/en/tools/prompt-generator#communicating-vessels-model) | Water levels · 水位关系 |
| Character design · 品牌角色 | [Garden keeper](https://visualprompts.ai/en/tools/prompt-generator#pocket-garden-keeper) | Hand placement · 手掌位置 |
| Storytelling · 人物叙事 | [Lantern corridor](https://visualprompts.ai/en/tools/prompt-generator#lantern-corridor-memory) | Depth · 纵深 |
| Objects · 器物 | [Celadon cup](https://visualprompts.ai/en/tools/prompt-generator#celadon-cup-watercolor-field) | Negative space · 留白 |

## Run offline · 离线使用

Use Node.js 22.13+ with TypeScript stripping. No packages or API key required. The command prints text. Paste it into your preferred image tool to make the image.

使用 Node.js 22.13 或更新版本，无需安装依赖。命令只输出文本。复制到你使用的图像模型中即可开始试验。

```sh
node --experimental-strip-types cli.mjs --list
node --experimental-strip-types cli.mjs paper-landmark zh
node --experimental-strip-types cli.mjs botanical-study en Midjourney
node --experimental-strip-types cli.mjs paper-landmark en SDXL "A folded paper lighthouse" "watermark"
node --experimental-strip-types test.mjs
```

The arguments are the study ID, language, format, optional replacement subject and optional exclusions. Custom text stays in its original language. Edit [the study data](prompt-examples.json) to try new settings. [The formatter](prompt-lab.ts) contains the available options.

参数依次为练习编号、语言、格式、自定义主题和排除内容，最后两项可省略。自填文字保留原文。可在 JSON 内修改场景参数，选项见 TypeScript 文件。

## Format notes · 模型使用提示

| Format | What to do |
| --- | --- |
| Universal | Start with the scene and controls. Set the canvas size in your tool. 通用格式可先在工具里确认画幅。 |
| ChatGPT / Gemini | Use the instruction, then ask for one edit at a time. 用自然语言逐次修改一个条件。 |
| Midjourney | Check the trailing `--ar` and optional `--no` flags before adding your own. 检查末尾参数，避免重复指定比例。 |
| FLUX | The medium comes first. Describe the desired appearance in positive terms. 先说媒材，再说明希望保留的特征。 |
| SDXL | If your UI has a separate negative field, move the text after `Negative prompt:` there. 将排除内容放进工具对应的负面提示词栏。 |

These are text formats. Results vary by model and version. If several features drift at once, simplify the subject, keep one light source and compare two trials before adjusting the palette.

如果画面变化过大，可以先精简主体，保留一个光源，对比两次结果后再调整配色。不同版本的效果可能有差异。更多方法见[提示词写作指南](https://visualprompts.ai/guide/visual-prompts)。

## License · 许可

[MIT](LICENSE) covers the code and original written exercises in this repository. Linked images, site materials and members-only prompts retain their own terms. No membership or billing code is included.

MIT 许可仅适用于此仓库内的代码和原创文字练习。外链图片、站内作品和会员提示词仍按原有条款使用。
