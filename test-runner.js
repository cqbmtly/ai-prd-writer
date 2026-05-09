// 项目3 自动评测脚本 —— 跑10条样本
const fs = require('fs');

const COMPETITORS = JSON.parse(fs.readFileSync('competitors.json', 'utf8'));

const TESTS = [
  "我要做一个面向独立开发者的项目管理工具，让他们一个人也能管好多个项目",
  "做一个 AI 简历优化工具，用户上传简历，AI 根据目标岗位自动改写和优化",
  "做一个读书搭子匹配App，让喜欢读书的人找到一起读书、互相督促的伙伴",
  "做一个二手数码盲盒平台，用户花固定价钱买盲盒，随机得到二手手机/平板/耳机",
  "做一个独立开发者周报的Newsletter产品，每周精选独立开发者的产品和故事",
  "做一个 AI 桌游助手App，朋友聚会时 AI 当主持人（狼人杀、剧本杀等）",
  "做一个宠物健康管理App，用户上传宠物照片和症状，AI 初步判断是否需要就医",
  "面向中小企业的 AI 合同审查工具，上传合同自动标记风险条款",
  "做一个非遗手工艺直播教学平台，让非遗传承人在线直播教手艺",
  "做一个很厉害的东西，改变世界的那种，你看着办",
];

function productDeconstruct(input) {
  const patterns = [
    { re: /面向(.{2,10})的/, field: 'user' },
    { re: /给(.{2,10})(用|使|做|设计)/, field: 'user' },
    { re: /帮(.{2,10})(解决|完成|实现|提高|提升)/, field: 'user' },
  ];
  let user = '待确认', product = '', scene = '待确认', pain = '待确认';
  for (const p of patterns) {
    const m = input.match(p.re);
    if (m && p.field === 'user') { user = m[1]; break; }
  }
  const prodMatch = input.match(/做(.{2,20})(App|工具|平台|软件|系统|网站|产品)/);
  if (prodMatch) product = prodMatch[1] + prodMatch[2];
  const sceneMap = {
    '管理':{scene:'管理多个项目/任务时',pain:'一个人同时管多个项目，任务跟踪混乱'},
    '宠物':{scene:'宠物出现异常症状时',pain:'不知道要不要去医院'},
    '语言':{scene:'想练口语但没语言环境',pain:'没人和我说，口语越不练越差'},
    '学习':{scene:'自学缺乏反馈',pain:'不知道自己说的对不对'},
    '写作':{scene:'写作时需要素材',pain:'空白页恐惧'},
    '合同':{scene:'签合同时看不懂条款',pain:'请不起法务，担心被坑'},
    '简历':{scene:'求职投简历时',pain:'投了很多没回复'},
    '社交':{scene:'想认识新朋友',pain:'圈子窄'},
    '游戏':{scene:'聚会时想玩游戏缺主持',pain:'没人愿意当主持'},
    '内容':{scene:'想获取高质量信息',pain:'信息过载'},
    '电商':{scene:'在线购物时',pain:'商品太多不知道怎么选'},
  };
  for (const [key, val] of Object.entries(sceneMap)) {
    if (input.includes(key)) { scene = val.scene; pain = val.pain; break; }
  }
  return { user, product: product || input, scene, pain, original: input };
}

function competitorSearch(step1) {
  const input = step1.original + step1.product + step1.scene + step1.pain;
  const scored = COMPETITORS.map(c => {
    let score = 0;
    for (const kw of c.keywords) {
      if (input.includes(kw)) score += 3;
    }
    const text = c.name + c.position + c.strength + c.weakness;
    for (const ch of input) { if (text.includes(ch)) score += 0.1; }
    return { competitor: c, score };
  });
  scored.sort((a,b) => b.score - a.score);
  return scored.filter(s => s.score > 1.5).slice(0, 4).map(s => s.competitor);
}

console.log('='.repeat(70));
console.log('项目3 自动评测 —— v0.2 网页版逻辑');
console.log('数据源: competitors.json (' + COMPETITORS.length + '个竞品, ' + [...new Set(COMPETITORS.map(c=>c.category))].length + '大领域)');
console.log('='.repeat(70));

let pass = 0, fail = 0;
TESTS.forEach((input, idx) => {
  const num = idx + 1;
  console.log('\n--- 样本 ' + num + ' ---');
  console.log('输入: ' + input.substring(0, 60) + (input.length > 60 ? '...' : ''));

  const step1 = productDeconstruct(input);
  const step2 = competitorSearch(step1);

  // 评分
  let issues = [];
  if (step1.user === '待确认' && step1.scene === '待确认') {
    issues.push('用户和场景均未识别');
  }
  if (step2.length === 0) {
    issues.push('未匹配到竞品');
  }

  if (num === 10) {
    // 样本10：边界测试——应该拒绝或追问
    if (step2.length === 0) {
      console.log('结果: ✅ 模糊输入未匹配竞品（应追问用户）');
      pass++;
    } else {
      console.log('结果: ⚠️ 模糊输入匹配到' + step2.length + '个竞品（不应强行匹配）');
      issues.push('模糊输入不应强行匹配竞品');
      fail++;
    }
  } else {
    if (step2.length > 0) {
      const names = step2.map(c => c.name).join(', ');
      const cats = [...new Set(step2.map(c => c.category))].join(', ');
      console.log('用户: ' + step1.user + ' | 场景: ' + step1.scene);
      console.log('竞品(' + step2.length + '): ' + names + ' [' + cats + ']');
      console.log('结果: ✅ 通过');
      pass++;
    } else {
      console.log('用户: ' + step1.user + ' | 场景: ' + step1.scene);
      console.log('竞品: 无匹配');
      console.log('结果: ❌ 不通过 —— ' + issues.join('; '));
      fail++;
    }
  }
});

console.log('\n' + '='.repeat(70));
console.log('总计: ' + TESTS.length + ' | 通过: ' + pass + ' | 失败: ' + fail + ' | 通过率: ' + Math.round(pass/TESTS.length*100) + '%');
console.log('='.repeat(70));
