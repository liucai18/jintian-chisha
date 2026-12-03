import { buildSync } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SITE_URL = (process.env.VITE_SITE_URL || 'https://haochi.eu.cc').replace(/\/+$/, '');
const TODAY_ISO = new Date().toISOString().slice(0, 10);

async function loadProjectData() {
  const tempBundle = path.join(ROOT_DIR, 'node_modules/.cache/seo-data.mjs');
  fs.mkdirSync(path.dirname(tempBundle), { recursive: true });

  buildSync({
    stdin: {
      contents: `
        export { RECIPES, PANTRY_CATALOG, APP_META } from './src/data/mockData.ts';
        export { COLLECTION_PAGES, TAG_TO_SLUG_MAP, getRecipeFaqs, getRecipesForCollection } from './src/data/seoData.ts';
      `,
      resolveDir: ROOT_DIR,
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile: tempBundle,
  });

  const mod = await import(`${pathToFileURL(tempBundle).href}?t=${Date.now()}`);
  return mod;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function replaceOrInjectTag(html, regex, replacement, anchorRegex) {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace(anchorRegex, `${replacement}\n    $1`);
}

function injectPageMeta(template, { title, description, canonicalUrl, ogImage, ogType = 'website', jsonLd, rootHtml }) {
  let out = template;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = replaceOrInjectTag(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    /(<\/head>)/
  );
  out = replaceOrInjectTag(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    /(<\/head>)/
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
    /(<\/head>)/
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    /(<\/head>)/
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    /(<\/head>)/
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    /(<\/head>)/
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    /(<\/head>)/
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    /(<\/head>)/
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    /(<\/head>)/
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    /(<\/head>)/
  );

  const jsonLdScript = `<script type="application/ld+json">${escapeJsonLd(jsonLd)}</script>`;
  out = out.replace('</head>', `  ${jsonLdScript}\n  </head>`);
  out = out.replace('<div id="root"></div>', `<div id="root">${rootHtml}</div>`);
  return out;
}

function buildRobotsTxt() {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}

function buildSitemapXml(recipes, collections) {
  const urls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'daily' },
    ...collections.map((c) => ({
      loc: `${SITE_URL}/collections/${c.slug}`,
      priority: '0.8',
      changefreq: 'weekly',
    })),
    ...recipes.map((r) => ({
      loc: `${SITE_URL}/recipes/${r.id}`,
      priority: '0.9',
      changefreq: 'monthly',
    })),
  ];

  const items = urls
    .map(
      (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${TODAY_ISO}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>
`;
}

function buildLlmsTxt(recipes, collections) {
  const collectionLines = collections
    .map((c) => `- [${c.label}](${SITE_URL}/collections/${c.slug}): ${c.description}`)
    .join('\n');

  const recipeLines = recipes
    .map(
      (r) =>
        `- [${r.title}](${SITE_URL}/recipes/${r.id}): ${r.tagline}（耗时 ${r.prepMinutes} 分钟，${r.steps.length} 步，约 ${r.calories} kcal）`
    )
    .join('\n');

  return `# 今天吃啥（What to Eat Today）

> 温暖现代烟火气的每日中式家常菜推荐、冰箱清库存智能配菜与分类买菜清单工具（支持 PWA 离线安装与深浅色双模式，无广告、免登录）。

- 主站入口: ${SITE_URL}/
- 完整菜谱知识库: ${SITE_URL}/llms-full.txt
- 站点地图: ${SITE_URL}/sitemap.xml

## 核心工具能力
- **今日推荐随机翻牌**（「帮我选一道」）：按耗时与风味筛选并自动避开最近吃过的菜品。
- **冰箱清库存配菜**：勾选家里现有蔬菜、肉蛋与调料，实时推荐「现在就能做」与仅差少量配料的菜谱，一键将缺料加入买菜清单。
- **分类买菜清单与烹饪计时器**：自动按蔬菜、肉蛋、调料汇总待买清单，每道菜内置分步烹饪倒计时器。

## 精选专题合集
${collectionLines}

## 全部家常菜谱（共 ${recipes.length} 道）
${recipeLines}
`;
}

function buildLlmsFullTxt(recipes, getRecipeFaqs) {
  const sections = recipes.map((r) => {
    const ingredients = r.ingredients
      .map((i) => `  - ${i.name}：${i.amount}${i.optional ? '（可选）' : ''}`)
      .join('\n');
    const steps = r.steps
      .map(
        (s, idx) =>
          `  ${idx + 1}. **${s.title}**${s.timerMinutes ? `（约 ${s.timerMinutes} 分钟）` : ''}：${s.detail}`
      )
      .join('\n');
    const faqs = getRecipeFaqs(r)
      .map((f) => `  - **问：${f.question}**\n    答：${f.answer}`)
      .join('\n');

    return `## ${r.title}
- 链接: ${SITE_URL}/recipes/${r.id}
- 简介: ${r.tagline}
- 分类: ${r.categories.join('、')}
- 耗时: ${r.prepMinutes} 分钟 | 份量: ${r.servings} | 难度: ${r.difficulty} | 参考热量: ${r.calories} kcal

### 所需食材
${ingredients}

### 做法步骤
${steps}

### 主厨贴士
${r.chefTip}

### 常见问题
${faqs}
`;
  });

  return `# 今天吃啥 — 完整中式家常菜谱库（共 ${recipes.length} 道）

主站: ${SITE_URL}/

${sections.join('\n---\n\n')}
`;
}

async function main() {
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const { RECIPES, COLLECTION_PAGES, TAG_TO_SLUG_MAP, getRecipeFaqs, getRecipesForCollection } = await loadProjectData();
  const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');

  // 1. Write robots.txt, sitemap.xml, llms.txt, llms-full.txt to both public/ and dist/
  const staticArtifacts = {
    'robots.txt': buildRobotsTxt(),
    'sitemap.xml': buildSitemapXml(RECIPES, COLLECTION_PAGES),
    'llms.txt': buildLlmsTxt(RECIPES, COLLECTION_PAGES),
    'llms-full.txt': buildLlmsFullTxt(RECIPES, getRecipeFaqs),
  };

  for (const [filename, content] of Object.entries(staticArtifacts)) {
    fs.writeFileSync(path.join(PUBLIC_DIR, filename), content, 'utf-8');
    fs.writeFileSync(path.join(DIST_DIR, filename), content, 'utf-8');
  }

  // 2. Enrich homepage dist/index.html with WebApplication + ItemList JSON-LD and semantic fallback content
  const homeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: '今天吃啥',
      url: `${SITE_URL}/`,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'All',
      inLanguage: 'zh-CN',
      description: '温暖现代烟火气每日做菜推荐、冰箱清库存配菜与分类买菜清单，支持离线安装 PWA。',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '今天吃啥精选家常菜谱',
      numberOfItems: RECIPES.length,
      itemListElement: RECIPES.map((r, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/recipes/${r.id}`,
        name: r.title,
      })),
    },
  ];

  const homeRootHtml = `
    <main style="max-width:960px;margin:0 auto;padding:24px;font-family:sans-serif">
      <h1>今天吃啥 · 每日做菜灵感与冰箱清库存工具</h1>
      <p>提供随机翻牌选菜、冰箱现有食材智能配菜、分步烹饪倒计时与自动汇总分类买菜清单，共收录 ${RECIPES.length} 道高清家常菜谱。</p>
      <section>
        <h2>专题菜谱合集</h2>
        <ul>
          ${COLLECTION_PAGES.map((c) => `<li><a href="/collections/${c.slug}">${escapeHtml(c.label)}</a>：${escapeHtml(c.description)}</li>`).join('')}
        </ul>
      </section>
      <section>
        <h2>全部家常菜谱</h2>
        <ul>
          ${RECIPES.map((r) => `<li><a href="/recipes/${r.id}">${escapeHtml(r.title)}</a> — ${escapeHtml(r.tagline)}（${r.prepMinutes} 分钟 · ${r.steps.length} 步）</li>`).join('')}
        </ul>
      </section>
    </main>
  `;

  const enrichedHomeHtml = injectPageMeta(templateHtml, {
    title: '今天吃啥 · 每日做菜灵感',
    description: '今天吃啥 · 温暖现代烟火气每日做菜推荐、冰箱清库存配菜与分类买菜清单，支持离线安装 PWA。',
    canonicalUrl: `${SITE_URL}/`,
    ogImage: `${SITE_URL}/images/dishes/tomato-egg-beef-rice.jpg`,
    jsonLd: homeJsonLd,
    rootHtml: homeRootHtml,
  });
  fs.writeFileSync(path.join(DIST_DIR, 'index.html'), enrichedHomeHtml, 'utf-8');

  // 3. Pre-render all 21 individual recipe pages: dist/recipes/<id>/index.html
  for (const recipe of RECIPES) {
    const canonicalUrl = `${SITE_URL}/recipes/${recipe.id}`;
    const imageUrl = `${SITE_URL}${recipe.imageUrl}`;
    const faqs = getRecipeFaqs(recipe);
    const primaryCat = recipe.categories.find((c) => c !== '全部');
    const primarySlug = primaryCat ? TAG_TO_SLUG_MAP[primaryCat] : null;

    const recipeJsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: recipe.title,
        description: `${recipe.tagline}。${recipe.chefTip}`,
        image: [imageUrl],
        inLanguage: 'zh-CN',
        prepTime: `PT${recipe.prepMinutes}M`,
        totalTime: `PT${recipe.prepMinutes}M`,
        recipeYield: recipe.servings,
        recipeCategory: recipe.categories.join(' / '),
        recipeCuisine: '中餐家常菜',
        nutrition: {
          '@type': 'NutritionInformation',
          calories: `${recipe.calories} calories`,
        },
        recipeIngredient: recipe.ingredients.map((i) => `${i.name} ${i.amount}`),
        recipeInstructions: recipe.steps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.title,
          text: s.detail,
          url: `${canonicalUrl}#step-${idx + 1}`,
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '今天吃啥', item: `${SITE_URL}/` },
          ...(primaryCat && primarySlug
            ? [{ '@type': 'ListItem', position: 2, name: primaryCat, item: `${SITE_URL}/collections/${primarySlug}` }]
            : []),
          {
            '@type': 'ListItem',
            position: primaryCat && primarySlug ? 3 : 2,
            name: recipe.title,
            item: canonicalUrl,
          },
        ],
      },
    ];

    const recipeRootHtml = `
      <article style="max-width:860px;margin:0 auto;padding:24px;font-family:sans-serif">
        <nav><a href="/">今天吃啥首页</a>${primaryCat && primarySlug ? ` / <a href="/collections/${primarySlug}">${escapeHtml(primaryCat)}</a>` : ''} / <span>${escapeHtml(recipe.title)}</span></nav>
        <h1>${escapeHtml(recipe.title)}</h1>
        <p>${escapeHtml(recipe.tagline)}（耗时 ${recipe.prepMinutes} 分钟 · ${escapeHtml(recipe.servings)} · 约 ${recipe.calories} kcal）</p>
        <img src="${escapeHtml(recipe.imageUrl)}" alt="${escapeHtml(recipe.title)}成品高清图" width="1376" height="768" />
        <h2>所需食材</h2>
        <ul>${recipe.ingredients.map((i) => `<li>${escapeHtml(i.name)}：${escapeHtml(i.amount)}</li>`).join('')}</ul>
        <h2>详细烹饪步骤</h2>
        <ol>${recipe.steps.map((s) => `<li><strong>${escapeHtml(s.title)}</strong>：${escapeHtml(s.detail)}</li>`).join('')}</ol>
        <p><strong>主厨小贴士：</strong>${escapeHtml(recipe.chefTip)}</p>
        <h2>常见问题</h2>
        <dl>${faqs.map((f) => `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`).join('')}</dl>
      </article>
    `;

    const outDir = path.join(DIST_DIR, 'recipes', recipe.id);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, 'index.html'),
      injectPageMeta(templateHtml, {
        title: `${recipe.title}的做法（${recipe.prepMinutes}分钟）_今天吃啥`,
        description: `${recipe.title}：${recipe.tagline}。耗时 ${recipe.prepMinutes} 分钟，共 ${recipe.steps.length} 步。${recipe.chefTip}`,
        canonicalUrl,
        ogImage: imageUrl,
        ogType: 'article',
        jsonLd: recipeJsonLd,
        rootHtml: recipeRootHtml,
      }),
      'utf-8'
    );
  }

  // 4. Pre-render all collection pages: dist/collections/<slug>/index.html
  for (const col of COLLECTION_PAGES) {
    const colRecipes = getRecipesForCollection(RECIPES, col);
    const canonicalUrl = `${SITE_URL}/collections/${col.slug}`;
    const ogImage = colRecipes[0] ? `${SITE_URL}${colRecipes[0].imageUrl}` : `${SITE_URL}/images/dishes/tomato-egg-beef-rice.jpg`;

    const colJsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${col.label}菜谱推荐`,
        description: col.description,
        url: canonicalUrl,
        inLanguage: 'zh-CN',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `${col.label}菜谱列表`,
        numberOfItems: colRecipes.length,
        itemListElement: colRecipes.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}/recipes/${r.id}`,
          name: r.title,
        })),
      },
    ];

    const colRootHtml = `
      <main style="max-width:960px;margin:0 auto;padding:24px;font-family:sans-serif">
        <nav><a href="/">今天吃啥首页</a> / <span>${escapeHtml(col.label)}</span></nav>
        <h1>${escapeHtml(col.label)}菜谱推荐（共 ${colRecipes.length} 道）</h1>
        <p>${escapeHtml(col.intro)}</p>
        <ul>
          ${colRecipes.map((r) => `<li><a href="/recipes/${r.id}">${escapeHtml(r.title)}</a> — ${escapeHtml(r.tagline)}（${r.prepMinutes} 分钟）</li>`).join('')}
        </ul>
      </main>
    `;

    const outDir = path.join(DIST_DIR, 'collections', col.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, 'index.html'),
      injectPageMeta(templateHtml, {
        title: col.seoTitle,
        description: col.description,
        canonicalUrl,
        ogImage,
        jsonLd: colJsonLd,
        rootHtml: colRootHtml,
      }),
      'utf-8'
    );
  }

  console.log(
    `SEO/GEO build complete: 1 home + ${RECIPES.length} recipe pages + ${COLLECTION_PAGES.length} collection pages + robots.txt + sitemap.xml + llms.txt + llms-full.txt (SITE_URL=${SITE_URL})`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
