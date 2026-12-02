import type { FilterTag, Recipe } from '../types/kitchen';

export const DEFAULT_SITE_URL = 'https://jintian-chisha.pages.dev';

export interface CollectionMeta {
  readonly slug: string;
  readonly tag: Exclude<FilterTag, '全部'>;
  readonly seoTitle: string;
  readonly description: string;
  readonly intro: string;
}

export const COLLECTION_PAGES: readonly CollectionMeta[] = [
  {
    slug: '15-minutes',
    tag: '15 分钟快手',
    seoTitle: '15 分钟快手家常菜推荐合集_下班省时食谱_今天吃啥',
    description:
      '精选 15 分钟内即可出锅的中式快手家常菜，包含青椒土豆丝、番茄炒蛋、葱油拌面、麻婆豆腐等，附详细食材与烹饪倒计时。',
    intro: '下班回家不想点外卖？这组 15 分钟快手菜备料简单、火候好掌握，洗切炒一刻钟内端上热腾腾的晚饭。',
  },
  {
    slug: 'hard-dishes',
    tag: '下饭硬菜',
    seoTitle: '下饭硬菜家常菜谱合集_经典聚餐拿手菜_今天吃啥',
    description:
      '汇集外婆红烧肉、宫保鸡丁、川味麻婆豆腐、经典糖醋排骨、番茄土豆炖牛腩等经典下饭硬菜，含秘制调味比例与做法步骤。',
    intro: '想好好犒劳自己或招待亲友？这批酱香浓郁、酸甜适口的国民级下饭硬菜，配上热白米饭最解馋。',
  },
  {
    slug: 'light-fit',
    tag: '清淡减脂',
    seoTitle: '清淡减脂低卡家常菜谱_高蛋白健康餐推荐_今天吃啥',
    description:
      '低脂高蛋白中式减脂餐菜谱合集，涵盖蒜蓉西兰花炒虾仁、葱油清蒸鲈鱼、蒜香嫩煎鸡胸肉、鲜嫩豆腐煲青菜等健康菜品。',
    intro: '减脂期也能吃得热乎满足：精选高蛋白、少油少糖的清蒸与快炒菜式，清楚标注热量参考与少油技巧。',
  },
  {
    slug: 'soups',
    tag: '汤羹',
    seoTitle: '家常暖胃汤羹做法合集_清炖鲜汤与快手蛋花汤_今天吃啥',
    description:
      '精选清炖玉米排骨汤、冬瓜丸子鲜汤、番茄紫菜蛋花汤、鲜嫩豆腐煲青菜等家常滋补暖胃汤羹，步骤清晰零失败。',
    intro: '不管是 6 分钟搞定的快手紫菜蛋花汤，还是小火慢炖的玉米排骨砂锅汤，一碗热汤下肚最抚凡人心。',
  },
  {
    slug: 'solo',
    tag: '一人食',
    seoTitle: '一人食晚餐菜谱推荐_简单好吃不浪费_今天吃啥',
    description:
      '专为独居上班族打造的一人食菜谱合集，包含番茄滑蛋牛肉饭、日式照烧鸡腿饭、黄金什锦蛋炒饭、葱油拌面等一锅端美味。',
    intro: '一个人吃饭也要有烟火气：份量刚刚好、不剩菜不洗一堆锅，既有盖饭拌面也有有菜有汤的快手组合。',
  },
  {
    slug: 'combo',
    tag: '两菜一汤',
    seoTitle: '家常两菜一汤搭配推荐_每日晚餐菜单灵感_今天吃啥',
    description:
      '适合 2–3 人家庭晚餐的两菜一汤经典搭配菜谱，荤素均衡、汤菜相宜，支持一键生成分类买菜清单。',
    intro: '一家人围坐吃饭的温馨标配：这里精选适合两菜一汤组合搭配的硬菜、爽口素菜与清鲜好汤。',
  },
];

export const TAG_TO_SLUG_MAP: Readonly<Record<Exclude<FilterTag, '全部'>, string>> = {
  '15 分钟快手': '15-minutes',
  '下饭硬菜': 'hard-dishes',
  '清淡减脂': 'light-fit',
  '汤羹': 'soups',
  '一人食': 'solo',
  '两菜一汤': 'combo',
};

export interface RecipeFaqItem {
  readonly question: string;
  readonly answer: string;
}

export function getRecipeFaqs(recipe: Recipe): readonly RecipeFaqItem[] {
  const mainIngredients = recipe.ingredients
    .filter((item) => !item.optional)
    .slice(0, 4)
    .map((item) => item.name)
    .join('、');

  return [
    {
      question: `做「${recipe.title}」需要准备哪些主要食材和多少时间？`,
      answer: `${recipe.title}适合 ${recipe.servings}，总耗时约 ${recipe.prepMinutes} 分钟（共 ${recipe.steps.length} 个步骤，参考热量约 ${recipe.calories} kcal），核心必备食材包括：${mainIngredients}。`,
    },
    {
      question: `「${recipe.title}」怎样做才更好吃不容易翻车？`,
      answer: recipe.chefTip,
    },
  ];
}
