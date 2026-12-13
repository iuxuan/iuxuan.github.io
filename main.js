const projects = [
  {
    group: 'ai', repo: 'iuxuan/weather-agent-showcase', tags: ['ReAct', 'RAG', 'MCP'],
    name: ['气象智能 Agent 平台', 'Weather Agent'],
    brief: ['把气象知识检索、标准报告生成和辅助预报接入同一个问答流程。', 'One assistant for weather knowledge, structured reports and forecast guidance.'],
    detail: [
      ['预报员既要查资料，也要看模型结果。我开发了后端接口和 ReAct 执行循环，让智能体按问题选择工具，校验参数，并通过 SSE 流式返回结果。', 'Forecasters need both reference documents and model output. I built the backend and ReAct loop that selects tools, validates parameters and streams responses over SSE.'],
      ['文档检索同时走向量和 BM25 两条路径，用 RRF 合并候选，再对结果重排。我还参与了预报模型的训练、评估和服务接入，并把报告任务封装成可异步调用的工具。', 'I combined vector and BM25 retrieval with RRF and reranking. I also worked on training, evaluating and serving forecast models, and exposed report generation as an asynchronous tool.']
    ],
    images: [
      ['overview.png', '气象智能平台首页', 'Platform overview'],
      ['assistant.png', '气象知识问答', 'Knowledge assistant'],
      ['radar.png', '雷达回波外推', 'Radar echo extrapolation'],
      ['reports.png', '标准报告', 'Structured reports']
    ]
  },
  {
    group: 'ai', repo: 'iuxuan/weather-digital-human-showcase', tags: ['GPT-SoVITS', 'Whisper', 'FFmpeg'],
    name: ['气象影视数字人克隆系统', 'Virtual Weather Presenter'],
    brief: ['从一篇气象文稿出发，完成配音、口型驱动、字幕校对与视频合成。', 'A production workflow from forecast scripts to voiced, lip-synced and captioned weather videos.'],
    detail: [
      ['天气预报里的日期、温度和计量单位，写法和读法并不总是一致。我在接入 GPT-SoVITS 时先规范这些内容的读法，再用 HeyGem 驱动口型、Whisper 校对字幕、FFmpeg 合成成片。', 'Dates, temperatures and units often sound different from the way they are written. I normalized scripts for GPT-SoVITS narration and linked HeyGem, Whisper and FFmpeg for lip sync, caption checks and rendering.'],
      ['我用 Dify 和 Ollama 编排任务，加入状态轮询、超时重试和中间产物复用。后续步骤失败时，已完成的配音等内容可以继续使用。', 'I orchestrated tasks with Dify and Ollama, adding progress polling, timeout retries and reusable intermediate files so a later failure would not invalidate a finished recording.']
    ],
    images: [['studio.jpg', '气象影视数字人制作界面', 'Weather video production interface']]
  },
  {
    group: 'research', repo: 'WyuAILab/MambaMSF', tags: ['Mamba', 'PyTorch', 'HSI'],
    name: ['MambaMSF', 'MambaMSF'],
    brief: ['在多种尺度下提取并融合特征，用 Mamba 识别高光谱影像中的地物。', 'Multi-scale feature fusion with Mamba for hyperspectral image classification.'],
    detail: [
      ['同一张遥感影像里，地块的整体轮廓和局部的光谱细节都能帮助判断地物类别。MambaMSF 把不同尺度的特征结合起来，用于高光谱图像分类。', 'Both the outline of a field and local spectral details help identify land cover. MambaMSF brings features from multiple scales into a Mamba-based classifier.'],
      ['实验室公开了 PyTorch 实现、运行环境和数据集组织方式，可从仓库查看实验配置。', 'The lab repository includes a PyTorch implementation, environment requirements and dataset layouts for running experiments.']
    ]
  },
  {
    group: 'research', repo: 'WyuAILab/PCAS', tags: ['PyTorch', 'Open Set', 'HSI'],
    name: ['PCAS', 'PCAS'],
    brief: ['通过原型引导的条件对齐与分离，让模型区分已知和未知地物。', 'Prototype-guided alignment and separation for open-set domain adaptation.'],
    detail: [
      ['在一个地区训练的分类器换到另一个地区时，可能遇到从没见过的地物。PCAS 利用类别原型引导条件对齐与分离，研究如何迁移已知类别，同时把未知类别区分出来。', 'A model trained in one region may encounter unfamiliar land cover in another. PCAS uses class prototypes to guide conditional alignment and separation, transferring known classes while keeping unknown ones distinct.'],
      ['公开仓库提供了框架图、数据集配置和多组跨场景实验的复现命令。', 'The repository provides a framework diagram, dataset configuration and commands to reproduce cross-scene experiments.']
    ]
  },
  {
    group: 'research', repo: 'WyuAILab/FSCA', tags: ['PyTorch', 'Domain Adaptation'],
    name: ['FSCA', 'FSCA'],
    brief: ['在没有标注的完整目标场景中，选择适合跨域对齐的地物类别。', 'Selective class-wise alignment across entire unlabeled hyperspectral scenes.'],
    detail: [
      ['如果直接把新场景里的所有像素都对齐到训练数据，未知地物也可能被误分到已有类别。FSCA 在完整目标场景上使用自适应门控，选择性地进行类别级对齐。', 'Aligning every target pixel can force unfamiliar land cover into known categories. FSCA uses adaptive gating to selectively align classes across a complete unlabeled target scene.'],
      ['实验室仓库提供了方法框架、训练代码和实验环境配置。', 'The lab repository includes the framework, training code and experiment environment.']
    ]
  },
  {
    group: 'oss', repo: 'Lee-xeo/Claude-Cage/pull/1339', tags: ['PR #1339', 'Chromium', 'WebKit'],
    name: ['Claude-Cage', 'Claude-Cage'],
    brief: ['修复 Token 用量曲线在后台刷新时引发的工作台崩溃，补充回归测试。', 'Fixed a dashboard crash during chart refresh and added a browser regression check.'],
    detail: [
      ['鼠标停在曲线上的某一点时，后台刷新可能刚好移除了那个数据点。我让曲线按最新数据检查悬停位置：点已不存在就收起辅助线，数值为零则照常显示。', 'A refresh could remove the data point under the pointer. I changed the chart to check the latest series, clearing the hover guide for missing points while still showing valid zero values.'],
      ['我在 Chromium 和 WebKit 中用模拟接口复现并验证了这个交互场景。修复与回归测试已通过 PR #1339 合并。', 'I checked this interaction in Chromium and WebKit with simulated API responses. The fix and regression test were merged in PR #1339.']
    ]
  }
];

const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
const languages = [...document.querySelectorAll('[data-en]')].map(node => [node, node.innerHTML]);
let en = false;
let filter = 'all';
const t = (zh, english) => en ? english : zh;
const icon = name => '<i data-lucide="' + name + '"></i>';
const labels = p => '<div class="tags">' + p.tags.map(tag => '<span>' + tag + '</span>').join('') + '</div>';

// The covers share one 2-by-3 print sheet. Inset the edges to avoid bleeding between panels.
function cover(index) {
  const x = index % 2 ? 99.6 : 0.4;
  const y = [0.3, 50, 99.7][Math.floor(index / 2)];
  return `<span class="cover" aria-hidden="true" style="--x:${x}%;--y:${y}%"></span>`;
}

function renderProjects() {
  const visible = projects.filter(p => filter === 'all' || p.group === filter);
  $('h2 sup').textContent = String(visible.length).padStart(2, '0');
  $('#projects').innerHTML = visible.map(p => {
    const index = projects.indexOf(p);
    return `<button class="project" type="button" data-index="${index}" aria-haspopup="dialog">
      ${cover(index)}
      <h3>${t(...p.name)} ${icon('arrow-up-right')}</h3>
      <p>${t(...p.brief)}</p>
      ${labels(p)}
    </button>`;
  }).join('');
  lucide.createIcons();
}

function showProject(index) {
  const p = projects[index];
  const type = {
    ai: t('气象应用 · 项目展示', 'Weather AI · Showcase'),
    research: t('WyuAILab · 遥感研究', 'WyuAILab · Research'),
    oss: t('开源贡献 · 已合并', 'Open source · Merged')
  };
  const source = {
    ai: t('查看原始展示', 'View showcase'),
    research: t('查看研究仓库', 'View repository'),
    oss: t('查看 PR #1339', 'View PR #1339')
  };
  const photos = (p.images || []).map(([file, zh, english]) =>
    `<figure><a href="assets/${file}" target="_blank" rel="noopener"><img src="assets/${file}" alt="${t(zh, english)}" width="${file === 'studio.jpg' ? 3276 : 1776}" height="${file === 'studio.jpg' ? 4752 : 886}" loading="lazy"></a><figcaption>${t(zh, english)}</figcaption></figure>`
  ).join('');
  $('#case-body').innerHTML = `${cover(index)}<div class="case-text">
    <small>${type[p.group]}</small>
    <h2 id="case-title">${t(...p.name)}</h2>
    ${labels(p)}
    ${p.detail.map(pair => '<p>' + t(...pair) + '</p>').join('')}
    <a class="button primary" href="https://github.com/${p.repo}" target="_blank" rel="noopener">
      ${source[p.group]} ${icon('arrow-up-right')}
    </a>
    ${photos}
  </div>`;
  lucide.createIcons();
  dialog.showModal();
  dialog.scrollTop = 0;
}

$('.filters').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', item === button));
  renderProjects();
  updateCurrent();
});
$('#projects').addEventListener('click', event => {
  const card = event.target.closest('.project');
  if (card) showProject(Number(card.dataset.index));
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const {left, right, top, bottom} = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
});

function label(selector, text) {
  $(selector).setAttribute('aria-label', text);
  $(selector).title = text;
}

$('.language').addEventListener('click', () => {
  en = !en;
  document.documentElement.lang = t('zh-CN','en');
  document.title = 'Junyan Xuan · 禤俊延 | ' + t('个人作品集', 'Portfolio');
  languages.forEach(([node, zh]) => { node.innerHTML = t(zh, node.dataset.en); });
  $('.language span').textContent = t('EN','中文');
  label('.language', t('Switch to English','切换到中文'));
  label('.menu', t('菜单','Menu'));
  label('.copy', t('复制邮箱','Copy email'));
  label('.close', t('关闭','Close'));
  $('nav').setAttribute('aria-label', t('主导航','Main navigation'));
  $('.filters').setAttribute('aria-label', t('项目分类','Filter projects'));
  $('.contact small').textContent = '';
  renderProjects();
  updateCurrent();
});

function menu(open) {
  $('nav').classList.toggle('open', open);
  $('.menu').setAttribute('aria-expanded', open);
  $('.menu').innerHTML = icon(open ? 'x' : 'menu');
  lucide.createIcons();
}
document.addEventListener('click', event => {
  if (event.target.closest('.menu')) menu(!$('nav').classList.contains('open'));
  else if ($('nav').classList.contains('open')) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('nav').classList.contains('open')) {
    menu(false);
    $('.menu').focus();
  }
});

function updateCurrent() {
  const atEnd = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  let section = '#home';
  if ($('#work').getBoundingClientRect().top <= 100) section = '#work';
  if (atEnd || $('#about').getBoundingClientRect().top <= 100) section = '#about';
  document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    if (link.hash === section) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateCurrent, {passive:true});
window.addEventListener('resize', updateCurrent);

let clearMessage;
$('.copy').addEventListener('click', async () => {
  const address = $('.contact a');
  const status = $('.contact small');
  try {
    await navigator.clipboard.writeText(address.textContent);
    status.textContent = t('邮箱已复制','Email copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    status.textContent = t('已选中邮箱，请手动复制','Email selected for manual copying');
  }
  clearTimeout(clearMessage);
  clearMessage = setTimeout(() => { status.textContent = ''; }, 3200);
});
renderProjects();
updateCurrent();
