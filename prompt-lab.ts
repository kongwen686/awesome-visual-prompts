export type Language = 'zh' | 'en';
export type Bilingual = Record<Language, string>;

export const options = {
  medium: {
    paper: [
      '层叠纸雕，露出切边厚度和层间投影',
      'Layered paper sculpture with visible cut edges and shadows between layers',
    ],
    photo: [
      '自然摄影，保留真实纹理和柔和的焦外过渡',
      'Natural photography with fine texture and a gentle transition out of focus',
    ],
    studio: [
      '棚拍静物，用反射与接触阴影交代材质',
      'Studio still life with controlled reflections and contact shadows',
    ],
    wash: [
      '透明水彩，保留纸纹和干湿笔触',
      'Transparent watercolor with paper grain and varied wet and dry strokes',
    ],
    ink: [
      '水墨与拼贴，用墨色浓淡区分层次',
      'Ink wash and collage with tonal layers',
    ],
    felt: [
      '毛毡与手工纸，表现纤维和缝线',
      'Felt and handmade paper with fine fibers and visible stitching',
    ],
    model: [
      '实体微缩模型，交代部件的连接与支撑',
      'Physical miniature with clear connections and support points',
    ],
    beads: [
      '拼豆造型，保留小孔和均匀排列的网格',
      'Fuse beads with visible holes and regular spacing',
    ],
    print: [
      '实物与木刻对照，保留可辨认的刀痕',
      'Object and relief print study with legible carved marks',
    ],
  },
  composition: {
    diagonal: [
      '沿对角线引导视线，明确起点与终点',
      'Guide the eye along a diagonal with a clear start and end',
    ],
    center: [
      '主体居中，四周保留呼吸空间',
      'Center the subject with clear margins',
    ],
    thirds: [
      '三分构图，留出一侧负空间',
      'Place the subject on a third and leave one side open',
    ],
    front: [
      '正面平视，保持水平基准线',
      'Straight-on view with a level horizon',
    ],
    depth: [
      '用前景框住主体，让路径通向远景',
      'Frame the subject in the foreground with a path into the distance',
    ],
    iso: [
      '斜上方等距视图，展示顶面与两个侧面',
      'Isometric view from above showing the top and two sides',
    ],
    overhead: [
      '垂直俯拍，物件边缘互不遮挡',
      'Overhead view with unobstructed outlines',
    ],
    pair: [
      '上下双联，保持两幅主体的比例与朝向一致',
      'Two stacked panels with matching subject scale and orientation',
    ],
    grid: [
      '二乘二网格，均分四格，统一视角和边距',
      'Two by two grid with equal cells, matching viewpoints and margins',
    ],
  },
  light: {
    side: [
      '左上方侧光，阴影向右下延伸',
      'Side light from upper left with shadows falling to the lower right',
    ],
    right: [
      '右上方侧光，阴影向左下延伸',
      'Side light from upper right with shadows falling to the lower left',
    ],
    soft: [
      '大面积柔光，明暗缓和过渡',
      'Broad diffused light with soft transitions',
    ],
    mist: [
      '薄雾中的清晨散射光，远景对比度降低',
      'Diffuse morning light in mist with lower contrast in the distance',
    ],
    back: [
      '侧逆光勾勒轮廓，保留亮部细节',
      'Rim light from behind with detail in the highlights',
    ],
    dusk: [
      '暗环境中的局部暖光，保留阴影细节',
      'A pool of warm light in dim surroundings with detail in the shadows',
    ],
  },
  palette: {
    natural: [
      '沿用主体的固有色，背景降低饱和度',
      'Natural subject colors against a muted background',
    ],
    verm: [
      '墨黑与纸白为主，朱红点缀',
      'Ink black and paper white with vermilion accents',
    ],
    earth: [
      '陶土、蜂蜜与米白，暖色低饱和',
      'Muted terracotta, honey and warm ivory',
    ],
    cool: [
      '钴蓝、青灰与冷白，少量暖色点缀',
      'Cobalt, slate and cool white with a warm accent',
    ],
    moss: [
      '苔绿、青瓷与亚麻色，柔和低对比',
      'Moss, celadon and linen with soft contrast',
    ],
  },
} as const;

export const formats = [
  'Universal',
  'ChatGPT / Gemini',
  'Midjourney',
  'FLUX',
  'SDXL',
] as const;
export const ratios = ['1:1', '3:4', '4:3', '9:16', '16:9'] as const;
export type Settings = {
  [K in keyof typeof options]: keyof (typeof options)[K];
} & { ratio: (typeof ratios)[number] };
export type Example = Settings & {
  id: string;
  subject: Bilingual;
  exercise: Bilingual;
};

export function isExample(
  item: { id: string; subject: Bilingual; exercise: Bilingual } & Record<
    keyof Settings,
    string
  >,
): item is Example {
  return Boolean(
    item.subject.zh &&
    item.subject.en &&
    item.exercise.zh &&
    item.exercise.en &&
    ratios.some((r) => r === item.ratio) &&
    (Object.keys(options) as (keyof typeof options)[]).every((k) =>
      Object.hasOwn(options[k], item[k]),
    ),
  );
}

export function composePrompt(
  settings: Settings,
  subject: string,
  language: Language,
  format: (typeof formats)[number],
  exclude = '',
) {
  const zh = language === 'zh';
  const n = zh ? 0 : 1;
  const scene = subject.trim().replace(/[。.,，]+$/u, '');
  if (!scene) return '';
  const details = [
    options.medium[settings.medium][n],
    options.composition[settings.composition][n],
    options.light[settings.light][n],
    options.palette[settings.palette][n],
  ];
  const ratio = settings.ratio;
  const negative = exclude.trim().replace(/[。.,，]+$/u, '');
  if (format === 'Midjourney') {
    return (
      [scene, ...details].join(zh ? '，' : ', ') +
      ' --ar ' +
      ratio +
      (negative ? ' --no ' + negative : '')
    );
  }
  const prefix =
    format === 'ChatGPT / Gemini'
      ? zh
        ? '请按以下场景创作一幅图像。'
        : 'Create a single image of the following scene. '
      : '';
  const parts = [
    scene,
    ...details,
    zh ? '画幅 ' + ratio : 'Aspect ratio ' + ratio,
  ];
  if (format === 'FLUX') {
    return (
      [
        details[0],
        scene,
        ...details.slice(1),
        zh ? '画幅 ' + ratio : 'Aspect ratio ' + ratio,
        ...(negative ? [(zh ? '画面中排除' : 'Exclude ') + negative] : []),
      ].join(zh ? '。' : '. ') + (zh ? '。' : '.')
    );
  }
  if (format === 'SDXL') {
    return (
      parts.join(zh ? '，' : ', ') +
      (negative ? '\n\nNegative prompt: ' + negative : '')
    );
  }
  if (negative) parts.push((zh ? '避免出现' : 'Avoid ') + negative);
  return prefix + parts.join(zh ? '。' : '. ') + (zh ? '。' : '.');
}
