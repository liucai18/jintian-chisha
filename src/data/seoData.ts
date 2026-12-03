import type { FilterTag, Recipe, RecipeFaq } from '../types/kitchen';

export const DEFAULT_SITE_URL = 'https://haochi.eu.cc';

export interface CollectionMeta {
  readonly slug: string;
  readonly tag?: Exclude<FilterTag, '全部'>;
  readonly label: string;
  readonly ingredientKeywords?: readonly string[];
  readonly seoTitle: string;
  readonly description: string;
  readonly intro: string;
}

export const COLLECTION_PAGES: readonly CollectionMeta[] = [
  {
    slug: '15-minutes',
    tag: '15 分钟快手',
    label: '15 分钟快手',
    seoTitle: '15 分钟快手家常菜推荐合集_下班省时食谱_今天吃啥',
    description:
      '精选 15 分钟内即可出锅的中式快手家常菜，包含青椒土豆丝、番茄炒蛋、葱油拌面、麻婆豆腐等，附详细食材与烹饪倒计时。',
    intro: '下班回家不想点外卖？这组 15 分钟快手菜备料简单、火候好掌握，洗切炒一刻钟内端上热腾腾的晚饭。',
  },
  {
    slug: 'hard-dishes',
    tag: '下饭硬菜',
    label: '下饭硬菜',
    seoTitle: '下饭硬菜家常菜谱合集_经典聚餐拿手菜_今天吃啥',
    description:
      '汇集外婆红烧肉、宫保鸡丁、川味麻婆豆腐、经典糖醋排骨、番茄土豆炖牛腩等经典下饭硬菜，含秘制调味比例与做法步骤。',
    intro: '想好好犒劳自己或招待亲友？这批酱香浓郁、酸甜适口的国民级下饭硬菜，配上热白米饭最解馋。',
  },
  {
    slug: 'light-fit',
    tag: '清淡减脂',
    label: '清淡减脂',
    seoTitle: '清淡减脂低卡家常菜谱_高蛋白健康餐推荐_今天吃啥',
    description:
      '低脂高蛋白中式减脂餐菜谱合集，涵盖蒜蓉西兰花炒虾仁、葱油清蒸鲈鱼、蒜香嫩煎鸡胸肉、鲜嫩豆腐煲青菜等健康菜品。',
    intro: '减脂期也能吃得热乎满足：精选高蛋白、少油少糖的清蒸与快炒菜式，清楚标注热量参考与少油技巧。',
  },
  {
    slug: 'soups',
    tag: '汤羹',
    label: '暖胃汤羹',
    seoTitle: '家常暖胃汤羹做法合集_清炖鲜汤与快手蛋花汤_今天吃啥',
    description:
      '精选清炖玉米排骨汤、冬瓜丸子鲜汤、番茄紫菜蛋花汤、鲜嫩豆腐煲青菜等家常滋补暖胃汤羹，步骤清晰零失败。',
    intro: '不管是 6 分钟搞定的快手紫菜蛋花汤，还是小火慢炖的玉米排骨砂锅汤，一碗热汤下肚最抚凡人心。',
  },
  {
    slug: 'solo',
    tag: '一人食',
    label: '一人食',
    seoTitle: '一人食晚餐菜谱推荐_简单好吃不浪费_今天吃啥',
    description:
      '专为独居上班族打造的一人食菜谱合集，包含番茄滑蛋牛肉饭、日式照烧鸡腿饭、黄金什锦蛋炒饭、葱油拌面等一锅端美味。',
    intro: '一个人吃饭也要有烟火气：份量刚刚好、不剩菜不洗一堆锅，既有盖饭拌面也有有菜有汤的快手组合。',
  },
  {
    slug: 'combo',
    tag: '两菜一汤',
    label: '两菜一汤',
    seoTitle: '家常两菜一汤搭配推荐_每日晚餐菜单灵感_今天吃啥',
    description:
      '适合 2–3 人家庭晚餐的两菜一汤经典搭配菜谱，荤素均衡、汤菜相宜，支持一键生成分类买菜清单。',
    intro: '一家人围坐吃饭的温馨标配：这里精选适合两菜一汤组合搭配的硬菜、爽口素菜与清鲜好汤。',
  },
  {
    slug: 'air-fryer',
    tag: '空气炸锅',
    label: '空气炸锅',
    seoTitle: '空气炸锅食谱大全_温度时间参数与零失败做法_今天吃啥',
    description:
      '高搜索量空气炸锅家常食谱合集，包含空气炸锅蒜香鸡翅、脆烤薯角、蒜蓉烤茄子，明确标注烘烤温度与翻面时间。',
    intro: '不用起油锅、不沾满手油烟：每道空气炸锅食谱都写清了精确温度、时间与中途翻面提醒，厨房新手也能一次烤外酥里嫩。',
  },
  {
    slug: 'rice-cooker',
    tag: '电饭煲焖饭',
    label: '电饭煲焖饭',
    seoTitle: '电饭煲懒人一锅焖饭合集_租房党有饭有菜食谱_今天吃啥',
    description:
      '专为租房党和上班族准备的电饭煲一锅焖饭大全，包含香菇滑鸡焖饭、整个番茄腊肠焖饭、排骨土豆焖饭，一键煮好饭菜全齐。',
    intro: '只有一个电饭煲也能吃得超丰盛！米和菜肉同锅焖熟，少洗三口锅，揭盖满屋飘香。',
  },
  {
    slug: 'microwave',
    tag: '微波炉快手',
    label: '微波炉快手',
    seoTitle: '微波炉 5–8 分钟快手菜谱_宿舍办公室也能做_今天吃啥',
    description:
      '无明火微波炉懒人快手食谱，包含零蜂窝水蒸蛋、蒜蓉金针菇粉丝等，附火候分段加热技巧，不炸锅不干柴。',
    intro: '没有燃气灶也没关系：用好微波炉的中高火分段定时和保鲜膜扎孔技巧，几分钟就能吃上嫩滑热乎的家常菜。',
  },
  {
    slug: 'eggs',
    label: '鸡蛋神仙吃法',
    ingredientKeywords: ['鸡蛋'],
    seoTitle: '鸡蛋的家常做法大全_冰箱有鸡蛋还能做什么菜_今天吃啥',
    description:
      '汇总冰箱里最常备食材“鸡蛋”的多种做法：番茄滑蛋牛肉饭、家常番茄炒蛋、黄金什锦蛋炒饭、番茄紫菜蛋花汤、微波炉水蒸蛋。',
    intro: '冰箱里永远有鸡蛋，却吃腻了煎蛋？这里把盖饭、炒饭、滑蛋、蛋花汤与水蒸蛋一次集齐。',
  },
  {
    slug: 'tofu',
    label: '豆腐家常做法',
    ingredientKeywords: ['豆腐'],
    seoTitle: '豆腐的家常做法合集_嫩豆腐煎炖煲食谱推荐_今天吃啥',
    description:
      '汇聚高蛋白平价食材“豆腐”的经典家常菜：川味麻婆豆腐、鲜嫩豆腐煲青菜、香煎葱烧豆腐，附豆腐焯水防碎秘诀。',
    intro: '几块钱一盒豆腐既能下饭也能减脂：掌握淡盐水焯水定型技巧，煎、烧、炖都不易碎。',
  },
  {
    slug: 'chicken',
    label: '鸡肉高蛋白合集',
    ingredientKeywords: ['鸡胸肉', '鸡腿肉', '鸡翅'],
    seoTitle: '鸡肉家常菜谱大全_鸡胸肉鸡腿鸡翅高蛋白做法_今天吃啥',
    description:
      '涵盖鸡胸肉、去骨鸡腿与鸡翅的热门家常菜合集：宫保鸡丁、日式照烧鸡腿饭、蒜香嫩煎鸡胸肉、空气炸锅鸡翅、香菇滑鸡焖饭。',
    intro: '高蛋白又不贵的主力肉类：从减脂香煎鸡胸肉到解馋照烧鸡腿、空气炸锅鸡翅一应俱全。',
  },
];

export const TAG_TO_SLUG_MAP: Readonly<Record<Exclude<FilterTag, '全部'>, string>> = {
  '15 分钟快手': '15-minutes',
  '下饭硬菜': 'hard-dishes',
  '清淡减脂': 'light-fit',
  '汤羹': 'soups',
  '一人食': 'solo',
  '两菜一汤': 'combo',
  '空气炸锅': 'air-fryer',
  '电饭煲焖饭': 'rice-cooker',
  '微波炉快手': 'microwave',
};

export function getRecipesForCollection(
  recipes: readonly Recipe[],
  collection: CollectionMeta
): readonly Recipe[] {
  if (collection.ingredientKeywords && collection.ingredientKeywords.length > 0) {
    return recipes.filter((recipe) =>
      recipe.ingredients.some((ing) =>
        collection.ingredientKeywords!.some((kw) => ing.name.includes(kw))
      )
    );
  }
  if (collection.tag) {
    return recipes.filter((recipe) => recipe.categories.includes(collection.tag!));
  }
  return recipes;
}

export function getRecipeFaqs(recipe: Recipe): readonly RecipeFaq[] {
  const mainIngredients = recipe.ingredients
    .filter((item) => !item.optional)
    .slice(0, 4)
    .map((item) => item.name)
    .join('、');

  const hasWine = recipe.ingredients.some((i) => i.name.includes('料酒'));
  const hasOyster = recipe.ingredients.some((i) => i.name.includes('蚝油'));
  const hasBeanPaste = recipe.ingredients.some((i) => i.name.includes('豆瓣酱'));

  let subHint = '如果没有生抽或老抽，可用普通酱油加少许白糖提鲜；缺小葱可用洋葱末或香菜替代增香。';
  if (hasBeanPaste) {
    subHint = '如果家里没有豆瓣酱，可用黄豆酱加小米辣/干辣椒末替代；没有水淀粉可用玉米淀粉或土豆淀粉按 1:3 兑水调匀。';
  } else if (hasWine) {
    subHint = '如果没有料酒，可用几片生姜配少许高度白酒、啤酒或葱姜水去腥；没有蚝油可用生抽加半勺白糖代替提鲜。';
  } else if (hasOyster) {
    subHint = '如果没有蚝油，可用 1 勺生抽加少许白糖或鸡精提鲜替代；若无淀粉勾芡，直接大火收浓汤汁也可。';
  }

  const baseFaqs: RecipeFaq[] = [
    {
      question: `做「${recipe.title}」需要准备哪些主要食材和多少时间？`,
      answer: `${recipe.title}适合 ${recipe.servings}，总耗时约 ${recipe.prepMinutes} 分钟（共 ${recipe.steps.length} 个步骤，参考热量约 ${recipe.calories} kcal），核心必备食材包括：${mainIngredients}。`,
    },
    {
      question: `「${recipe.title}」怎样做才更好吃、怎么判断熟没熟？`,
      answer: recipe.chefTip,
    },
    {
      question: `做「${recipe.title}」时如果缺少部分调料可以用什么代替？`,
      answer: subHint,
    },
  ];

  if (recipe.customFaqs && recipe.customFaqs.length > 0) {
    return [...recipe.customFaqs, baseFaqs[0], baseFaqs[2]].slice(0, 3);
  }

  return baseFaqs;
}
