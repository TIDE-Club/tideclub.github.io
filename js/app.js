
(function () {
  const DATA = window.TIDE_DATA || { club: {}, domains: [] };
  const app = document.getElementById('app');

  const APPLY_LINK_DEFAULT = 'https://tideclub26.feishu.cn/share/base/form/shrcnYVMC76jFL0oD5ChfRJbBff';
  const APPLY_LINK_YUHONG = 'https://tideclub26.feishu.cn/share/base/form/shrcnlmjpcnAIq55M84kT2YtrTe';
  const PROJECT_PORTAL_LINK = 'https://tide-club.github.io/studygroup.github.io/';
  const PROJECT_SITE_LINK = 'https://tide-club.github.io/joinprojects.github.io/';
  const RA_RECRUITMENT_LINK = 'https://tide-club.github.io/ResearchAssistantRecruit.github.io/';
  const DEADLINE = new Date('2026-06-14T12:00:00+08:00').getTime();

  const guideSteps = [
    {
      title: '兴趣小组',
      description: '如果你希望围绕某个兴趣方向发起持续学习、交流或实践的小组，请填写这份问卷。运营团队将与你联系，协助明确主题、寻找成员并推动小组立项。',
      link: 'https://tideclub26.feishu.cn/share/base/form/shrcn7qEHYRwqSsBOmefwyEpRJb',
      buttonText: '兴趣小组立项报名表'
    },
    {
      title: '成熟想法 · 立项',
      description: '如果你已有成熟想法，并希望在 TIDE 正式立项，请填写这份问卷。运营团队将与你联系，协助你组建项目团队。',
      link: 'https://tideclub26.feishu.cn/share/base/form/shrcnpx1p2COaAHvGWCPaSXgxb4',
      buttonText: '立项申请表'
    },
    {
      title: '加入已有项目',
      description: '如果你想加入已有的 TIDE 项目，请前往独立项目网站浏览当前项目与招募信息，并按页面指引提交申请。',
      link: PROJECT_SITE_LINK,
      buttonText: '浏览招募项目'
    },
    {
      title: '学习小组',
      description: '学习小组是一种以同学们为主体的共同学习机制，提供自学支持、同伴交流、工具入门、主题探索与成果沉淀。TIDE 为各小组提供平台、资料、工具与流程支持。',
      link: PROJECT_PORTAL_LINK,
      buttonText: '前往学习小组'
    },
    {
      title: 'RA招募',
      description: '面向校内教授与研究团队的研究助理岗位发布平台。这里将集中呈现研究方向、工作内容、能力要求与申请渠道。',
      link: RA_RECRUITMENT_LINK,
      buttonText: '前往RA招募'
    }
  ];

  const trialStats = [
    ['70+ → 150+', '成员规模增长'],
    ['500+', '活动总覆盖人次'],
    ['6+', '公开活动与交流'],
    ['7', '2026 暑期实践项目'],
    ['20+', '校企合作课题'],
    ['9', '企业暑期实习推荐']
  ];

  const activityHighlights = [
    {
      image: './assets/images/showcase-expert-lecture.jpg',
      title: '专家学术讲座',
      description: '面向在校学生开展 AI 与城市决策等主题分享，连接学术前沿与现实场景。'
    },
    {
      image: './assets/images/showcase-workshop.jpg',
      title: '学术 Workshop',
      description: '由专家引导走向朋辈教学，让成员从知识接受者成长为内容组织者与分享者。'
    },
    {
      image: './assets/images/showcase-campus-visit.jpg',
      title: '高校参访',
      description: '由在读研究生成员带队，分享科研学习、校园生活与升学经验。'
    },
    {
      image: './assets/images/showcase-company-visit.jpg',
      title: '科技企业参访',
      description: '走进企业展厅与业务一线，理解 AI 在真实行业场景中的落地实践。'
    }
  ];

  const practiceAreas = [
    ['智慧航运', 'ETA 预测、VTS 智能体、运力大模型与海运网络异常检测'],
    ['城市交通', '公交韧性、应急资源优化与灾后交通管控'],
    ['工业智能', '工业数据建模、加热炉节能与 APC 自适应升级'],
    ['医疗 AI', '医学数据分析、临床指南智能化与精准医疗探索'],
    ['数据空间', '跨机构数据空间互联与受控文件传输原型']
  ];

  const teamTiers = [
    ['决策层 · 主席团', '发展规划、重大决策与资源协调'],
    ['管理层 · 部门负责人', '运营规划、项目推进与成员培养'],
    ['执行层 · 项目组与成员团队', '活动执行、成果产出与项目落地']
  ];

  const developmentPlans = [
    {
      period: '短期目标 · 1 年内',
      items: [
        ['完善运行机制', '建立成员培养、项目管理、成果记录与年度总结机制'],
        ['深化学院资源结合', '推进科研招募、学术分享、技能培训与学生科研培养'],
        ['扩大项目实践规模', '拓展校企合作与学生自主项目，增加真实场景实践']
      ]
    },
    {
      period: '长期目标 · 3 年内',
      items: [
        ['建设学院特色实践平台', '贯通兴趣培养、技能学习、项目实践与成果输出'],
        ['形成稳定产学研生态', '拓展企业、科研机构与校内实验室合作'],
        ['构建校友资源交流体系', '促进校友分享、职业交流、项目合作与经验传承']
      ]
    }
  ];

  function esc(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function paragraphs(text) {
    return String(text || '')
      .split(/\n+/)
      .map(s => s.trim())
      .filter(Boolean)
      .map(s => `<p>${esc(s)}</p>`)
      .join('');
  }

  function btn(href, label, variant = 'primary', extra = '') {
    const external = /^https?:\/\//.test(href);
    const target = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a class="btn btn-${variant} ${extra}" href="${esc(href)}"${target}>${esc(label)} <span aria-hidden="true">→</span></a>`;
  }

  function list(items) {
    if (!items || !items.length) return '';
    return `<ul class="clean">${items.map(item => `<li><span>${esc(item)}</span></li>`).join('')}</ul>`;
  }

  function getAllProjects() {
    return (DATA.domains || []).flatMap(domain => (domain.projects || []).map(project => ({ ...project, domain })));
  }

  function findProject(projectId) {
    return getAllProjects().find(project => project.id === projectId);
  }

  function findSubProject(projectId, subId) {
    const project = findProject(projectId);
    if (!project || !project.subProjects) return null;
    const sub = project.subProjects.find(item => item.id === subId);
    return sub ? { ...sub, parent: project } : null;
  }

  function applyLink(project) {
    return project && project.id === 'yuhong-agent-main' ? APPLY_LINK_YUHONG : APPLY_LINK_DEFAULT;
  }

  function statusBadge(progress) {
    const text = progress || '进行中';
    const cls = /招募中|开放|进行/.test(text) ? 'success' : /截止|结束/.test(text) ? 'warning' : 'primary';
    return `<span class="badge ${cls}">${esc(text)}</span>`;
  }

  function renderCountdown() {
    const left = DEADLINE - Date.now();
    if (left <= 0) return `<div class="countdown">⏱ 部分项目报名已截止</div>`;
    const d = Math.floor(left / 86400000);
    const h = Math.floor((left % 86400000) / 3600000);
    const m = Math.floor((left % 3600000) / 60000);
    return `<div class="countdown">⏱ 距离项目截止报名还剩：${d} 天 ${h} 时 ${m} 分</div>`;
  }

  function projectCard(project, showDomain = true) {
    const domainName = project.domain?.name || '';
    const textForSearch = [project.name, project.description, domainName, project.partner, project.leader].join(' ').toLowerCase();
    return `<article class="card card-pad project-card" data-project-card data-domain="${esc(project.domain?.id || '')}" data-search="${esc(textForSearch)}">
      <div>
        <div class="pill-row" style="margin-bottom:14px;">
          ${showDomain ? `<span class="badge primary">${esc(domainName)}</span>` : ''}
          ${statusBadge(project.progress)}
        </div>
        <h3>${esc(project.name)}</h3>
        <p class="muted small" style="margin-top:12px;">${esc(project.description || '').slice(0, 168)}${(project.description || '').length > 168 ? '...' : ''}</p>
      </div>
      <div class="project-meta">
        <span>📅 <b>${esc(project.period || '待定')}</b></span>
        <span>👥 ${esc(project.members || '待定')}</span>
        <span>🤝 ${esc(project.partner || 'TIDE Club')}</span>
      </div>
      <div class="pill-row">
        ${btn(`#/projects/${project.id}`, '查看详情', 'primary', 'btn-sm')}
      </div>
    </article>`;
  }

  function renderShowcaseSections() {
    return `
      <section class="section showcase-results">
        <div class="container">
          <div class="showcase-heading">
            <p class="showcase-kicker">试运行成果</p>
            <h2>从兴趣连接到真实实践</h2>
            <p class="lead">一年来，TIDE 已形成可量化的活动、成员与项目成果，并逐步建立连接课堂知识、真实问题与个人成长的实践路径。</p>
          </div>
          <div class="impact-stats">
            ${trialStats.map(([value, label]) => `<div class="impact-stat"><strong>${esc(value)}</strong><span>${esc(label)}</span></div>`).join('')}
          </div>
          <div class="achievement-strip">
            <span>代表性成果</span>
            <p>2024 冬季仿真全球挑战赛全球第一名 · 2025 冬季仿真全球挑战赛全球第四名 · ICML 2026 收录</p>
          </div>

          <div class="showcase-subheading">
            <h3>课堂之外的学习现场</h3>
            <p>通过专家分享、朋辈教学、高校科研环境与产业应用需求，让学习发生在真实交流和真实场景中。</p>
          </div>
          <div class="activity-gallery">
            ${activityHighlights.map(item => `<figure class="activity-item">
              <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />
              <figcaption><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></figcaption>
            </figure>`).join('')}
          </div>

          <div class="practice-layout">
            <div class="practice-intro">
              <p class="showcase-kicker">产学研项目</p>
              <h3>真实场景驱动实践</h3>
              <p>成员在真实数据清洗、模型构建、算法研发、系统开发和项目汇报中理解科研与产业问题。</p>
            </div>
            <div class="practice-areas">
              ${practiceAreas.map(([title, description], index) => `<div class="practice-area"><span>${String(index + 1).padStart(2, '0')}</span><div><h4>${esc(title)}</h4><p>${esc(description)}</p></div></div>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="section team-section">
        <div class="container">
          <div class="showcase-heading">
            <p class="showcase-kicker">团队建设</p>
            <h2>教师指导，学生自主运营</h2>
            <p class="lead">由黄建华教授担任总顾问及指导教授，学生团队负责日常运营、项目推进、技术支持与成果交付。</p>
          </div>
          <div class="team-layout">
            <div class="team-tiers">
              ${teamTiers.map(([title, description], index) => `<div class="team-tier"><span>${String(index + 1).padStart(2, '0')}</span><div><h3>${esc(title)}</h3><p>${esc(description)}</p></div></div>`).join('')}
            </div>
            <div class="team-functions">
              <div><h3>运营与项目部</h3><p>日常运营、学习小组、校企项目与品牌宣传</p></div>
              <div><h3>技术与开发部</h3><p>工具开发、数据支持、平台建设与技术保障</p></div>
              <p class="team-note"><strong>18 人核心团队</strong><br />覆盖社团运营、项目管理、技术开发与活动组织，为持续发展提供组织保障。</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section development-section">
        <div class="container">
          <div class="showcase-heading">
            <p class="showcase-kicker">发展规划</p>
            <h2>与学院进一步紧密结合</h2>
            <p class="lead">连接学生培养、科研实践与产业创新，持续服务学院人才培养目标。</p>
          </div>
          <div class="development-grid">
            ${developmentPlans.map(plan => `<div class="development-column"><h3>${esc(plan.period)}</h3><ol>${plan.items.map(([title, description]) => `<li><div><h4>${esc(title)}</h4><p>${esc(description)}</p></div></li>`).join('')}</ol></div>`).join('')}
          </div>
        </div>
      </section>`;
  }

  function renderHome() {
    const club = DATA.club || {};
    const missions = club.missions || [];

    return `<div class="fade-in">
      <section class="hero">
        <div class="hero-bg"></div>
        <div class="container hero-inner">
          <div class="hero-copy">
            <h1>${esc(club.name || 'TIDE Club')}</h1>
            <p class="hero-slogan">${esc(club.slogan || 'A Community for Tech, Innovation, Design and Education')}</p>
            <div class="hero-description">${paragraphs(club.description)}</div>
          </div>
          <aside class="hero-panel">
            <h2>TIDE 俱乐部行动纲领</h2>
            <div class="mission-mini-grid">
              ${missions.map((mission, index) => {
                const parts = String(mission).split('：');
                const title = parts.shift() || mission;
                const description = parts.join('：');
                return `<div class="mission-mini"><span class="icon-bubble">${index + 1}</span><div><h3>${esc(title)}</h3>${description ? `<p class="muted small">${esc(description)}</p>` : ''}</div></div>`;
              }).join('')}
            </div>
          </aside>
        </div>
      </section>

      <section class="section" style="background:#fff;">
        <div class="container">
          <div class="section-header">
            <h2>加入我们</h2>
            <p class="lead">无论你是对正在招募的项目感兴趣想加入到项目团队中一起共同协作，还是已有一个比较成熟的idea想自己组建团队合作互助，亦或是从一个初步的想法开始寻找伙伴共同对一个话题钻研探索，TIDE 欢迎所有怀揣这些想法和热情的同学通过申请问卷进行投递报名并加入我们。</p>
          </div>
          <div class="guide-list">
            ${guideSteps.map((step, index) => `<article class="card guide-card">
              <span class="step-num">${index + 1}</span>
              <div><h3>${esc(step.title)}</h3><p class="muted small" style="margin-top:8px;">${esc(step.description)}</p></div>
              ${btn(step.link, step.buttonText, 'primary', 'btn-sm')}
            </article>`).join('')}
          </div>
          <p style="text-align:center;margin-top:28px;font-weight:800;">TIDE Club 欢迎你的加入！</p>
        </div>
      </section>

      ${renderShowcaseSections()}
    </div>`;
  }

  function renderProjectsPage() {
    const projects = getAllProjects();
    const domains = DATA.domains || [];
    return `<div class="fade-in">
      <section class="section-tight">
        <div class="container">
          <div class="breadcrumb"><a href="#/">首页</a><span>/</span><span>项目列表</span></div>
          <div class="page-title">
            <h1 style="font-size:clamp(34px,4vw,52px);">TIDE 项目列表</h1>
            <p class="lead" style="margin-top:14px;">查找正在展示和招募的项目，进入项目详情页查看岗位、目标、产出与报名入口。</p>
          </div>
          <div class="card search-panel">
            <input class="search-input" id="project-search" type="search" placeholder="搜索项目、合作方、负责人或关键词..." />
            <div class="filter-row" id="domain-filters">
              <button class="filter-btn active" data-domain-filter="all">全部方向</button>
              ${domains.map(domain => `<button class="filter-btn" data-domain-filter="${esc(domain.id)}">${esc(domain.name)}</button>`).join('')}
            </div>
          </div>
          <div class="grid project-list-grid" id="project-grid">${projects.map(project => projectCard(project)).join('')}</div>
          <div class="empty-state no-results" id="no-results"><h2>没有找到匹配项目</h2><p class="muted">可以换一个关键词，或切换到“全部方向”。</p></div>
        </div>
      </section>
    </div>`;
  }

  function metaBox(label, value) {
    if (!value) return '';
    return `<div class="meta-box"><div class="meta-label">${esc(label)}</div><div class="meta-value">${esc(value)}</div></div>`;
  }

  function renderObjectives(items) {
    if (!items || !items.length) return '';
    return `<section class="section-tight"><div class="container"><div class="section-header"><h2>核心目标</h2></div><div class="grid grid-2">${items.map((item, index) => `<article class="card objective-card"><span class="number">${index + 1}</span><h3>${esc(item.title || `目标 ${index + 1}`)}</h3><p class="muted small">${esc(item.content || item.description || '')}</p></article>`).join('')}</div></div></section>`;
  }

  function renderRecruitment(project) {
    const r = project.recruitment;
    if (!r) return '';
    const groups = [
      ['技能要求', r.skillRequirements],
      ['时间投入', r.timeRequirements],
      ['能力素质', r.qualityRequirements],
      ['预期收获', r.expectedGains]
    ];
    return `<section class="section-tight"><div class="container">
      <div class="section-header"><h2>开放招募岗位</h2><p class="lead">加入真实项目，积累产学研实战经验。</p></div>
      <div class="grid grid-3" style="margin-bottom:20px;">
        ${metaBox('招募人数', r.count)}
        ${metaBox('招聘岗位', r.position)}
        ${metaBox('报名通信', r.contact)}
      </div>
      ${r.positionDescription ? `<div class="card card-pad" style="margin-bottom:20px;"><p class="muted">${esc(r.positionDescription)}</p></div>` : ''}
      ${r.roles && r.roles.length ? `<div class="card card-pad" style="margin-bottom:20px;"><h3>招募角色</h3><div class="grid grid-3" style="margin-top:16px;">${r.roles.map(role => `<div class="meta-box"><div class="meta-label">${esc(role.count || '')}</div><div class="meta-value">${esc(role.name || '')}</div><p class="muted small" style="margin-top:8px;">${esc(role.description || '')}</p></div>`).join('')}</div></div>` : ''}
      <div class="recruitment-grid">
        ${groups.filter(([, items]) => items && items.length).map(([title, items]) => `<article class="card card-pad"><h3>${esc(title)}</h3><div style="margin-top:14px;">${list(items)}</div></article>`).join('')}
      </div>
      ${project.priorityConditions && project.priorityConditions.length ? `<div class="card card-pad" style="margin-top:20px;"><h3>优先条件</h3><div style="margin-top:14px;">${list(project.priorityConditions)}</div></div>` : ''}
    </div></section>`;
  }

  function renderSpecialSections(project) {
    let html = '';
    if (project.jobResponsibilities && project.jobResponsibilities.length) {
      html += `<section class="section-tight"><div class="container"><div class="section-header"><h2>工作职责</h2></div><div class="content-list">${project.jobResponsibilities.map(group => `<article class="responsibility"><h3>${esc(group.category)}</h3>${list(group.items || [])}</article>`).join('')}</div></div></section>`;
    }
    if (project.researchGroups && project.researchGroups.length) {
      html += `<section class="section-tight"><div class="container"><div class="section-header"><h2>研究分组</h2></div><div class="grid grid-2">${project.researchGroups.map(group => `<article class="card card-pad"><span class="badge primary">${esc(group.name)}</span><h3 style="margin-top:12px;">${esc(group.direction)}</h3><p class="muted small" style="margin-top:10px;">${esc(group.tasks)}</p></article>`).join('')}</div></div></section>`;
    }
    return html;
  }

  function renderSubProjects(project) {
    if (!project.subProjects || !project.subProjects.length) return '';
    return `<section class="section-tight"><div class="container"><div class="section-header"><h2>专项子项目</h2><p class="lead">按方向进入专项详情，查看更具体的任务与产出。</p></div><div class="grid grid-3">${project.subProjects.map(sub => `<article class="card card-pad project-card"><div><span class="badge primary">专项方向</span><h3 style="margin-top:12px;">${esc(sub.name)}</h3><p class="muted small" style="margin-top:10px;">${esc(sub.description || '').slice(0,150)}${(sub.description || '').length > 150 ? '...' : ''}</p></div><div class="project-meta"><span>📅 ${esc(sub.period || '')}</span><span>👥 ${esc(sub.members || '')}</span></div>${btn(`#/projects/${project.id}/sub/${sub.id}`, '查看专项详情', 'primary', 'btn-sm')}</article>`).join('')}</div></div></section>`;
  }

  function renderProjectDetail(projectId) {
    const project = findProject(projectId);
    if (!project) return renderNotFound('项目未找到', '该项目可能已被移除或不存在。');
    const externalLinks = [
      project.partnerUrl ? btn(project.partnerUrl, '合作方链接', 'secondary', 'btn-sm') : '',
      project.sribdUrl ? btn(project.sribdUrl, 'SRIBD 链接', 'secondary', 'btn-sm') : ''
    ].join('');
    return `<div class="fade-in">
      <section class="section-tight"><div class="container">
        <div class="breadcrumb"><a href="#/">首页</a><span>/</span><a href="#/projects">项目列表</a><span>/</span><span>${esc(project.name)}</span></div>
        <article class="card detail-hero">
          <div class="detail-title-row">
            <div>
              <div class="pill-row" style="margin-bottom:14px;"><span class="badge primary">${esc(project.domain?.name || '')}</span>${statusBadge(project.progress)}</div>
              <h1 style="font-size:clamp(30px,4vw,52px);">${esc(project.name)}</h1>
              <p class="lead" style="margin-top:16px;">${esc(project.description)}</p>
            </div>
            <div class="pill-row" style="flex-shrink:0;">${btn(applyLink(project), '点击报名', 'primary')}${externalLinks}</div>
          </div>
          <div class="detail-meta-grid">
            ${metaBox('项目周期', project.period)}
            ${metaBox('负责人', project.leader)}
            ${metaBox('指导老师', project.supervisor)}
            ${metaBox('项目成员', project.members)}
            ${metaBox('合作方', project.partner)}
            ${metaBox('录取方式', project.achievements)}
          </div>
          ${project.techIndicators ? `<div class="meta-box"><div class="meta-label">技术指标</div><div class="meta-value">${esc(project.techIndicators)}</div></div>` : ''}
          ${project.expectedOutcome ? `<div class="meta-box"><div class="meta-label">预期产出</div><div class="meta-value">${esc(project.expectedOutcome)}</div></div>` : ''}
        </article>
      </div></section>
      ${renderObjectives(project.coreObjectives)}
      ${renderRecruitment(project)}
      ${renderSpecialSections(project)}
      ${renderSubProjects(project)}
    </div>`;
  }

  function renderSubProjectDetail(projectId, subId) {
    const sub = findSubProject(projectId, subId);
    if (!sub) return renderNotFound('专项未找到', '该专项可能已被移除或不存在。');
    const parent = sub.parent;
    return `<div class="fade-in">
      <section class="section-tight"><div class="container">
        <div class="breadcrumb"><a href="#/">首页</a><span>/</span><a href="#/projects">项目列表</a><span>/</span><a href="#/projects/${esc(parent.id)}">${esc(parent.name)}</a><span>/</span><span>${esc(sub.name)}</span></div>
        <article class="card detail-hero">
          <div class="detail-title-row">
            <div>
              <div class="pill-row" style="margin-bottom:14px;"><span class="badge primary">专项子项目</span>${statusBadge(sub.progress || parent.progress)}</div>
              <h1 style="font-size:clamp(30px,4vw,50px);">${esc(sub.name)}</h1>
              <p class="lead" style="margin-top:16px;">${esc(sub.description)}</p>
            </div>
            <div class="pill-row" style="flex-shrink:0;">${btn(APPLY_LINK_DEFAULT, '报名申请', 'primary')}</div>
          </div>
          <div class="detail-meta-grid">
            ${metaBox('项目周期', sub.period)}
            ${metaBox('负责人', sub.leader)}
            ${metaBox('项目成员', sub.members)}
            ${metaBox('合作方', sub.partner)}
          </div>
          ${sub.techIndicators ? `<div class="meta-box"><div class="meta-label">技术指标</div><div class="meta-value">${esc(sub.techIndicators)}</div></div>` : ''}
          ${sub.expectedOutcome ? `<div class="meta-box"><div class="meta-label">预期产出</div><div class="meta-value">${esc(sub.expectedOutcome)}</div></div>` : ''}
        </article>
      </div></section>
      ${renderObjectives(sub.coreObjectives)}
      ${sub.recruitment ? renderRecruitment(sub) : ''}
    </div>`;
  }

  function renderNotFound(title = '页面未找到', desc = '你访问的页面不存在。') {
    return `<section class="section"><div class="container"><div class="empty-state card"><h1>${esc(title)}</h1><p class="muted" style="margin:14px 0 24px;">${esc(desc)}</p>${btn('#/', '返回首页', 'primary')}</div></div></section>`;
  }

  function parseRoute() {
    const raw = (window.location.hash || '#/').replace(/^#\/?/, '').replace(/^\//, '');
    const parts = raw.split('/').filter(Boolean).map(decodeURIComponent);
    if (!parts.length) return { name: 'home' };
    if (parts[0] === 'projects' && parts.length === 1) return { name: 'projects' };
    if (parts[0] === 'projects' && parts.length >= 2 && parts[2] === 'sub') return { name: 'subproject', projectId: parts[1], subId: parts[3] };
    if (parts[0] === 'projects' && parts.length >= 2) return { name: 'project', projectId: parts[1] };
    return { name: 'notfound' };
  }

  function updateNav(routeName) {
    const navKey = routeName === 'home' ? 'home' : 'projects';
    document.querySelectorAll('[data-nav]').forEach(item => {
      item.classList.toggle('active', item.dataset.nav === navKey);
    });
  }

  function initProjectFilters() {
    const input = document.getElementById('project-search');
    const filters = document.getElementById('domain-filters');
    if (!input || !filters) return;
    let activeDomain = 'all';
    const apply = () => {
      const q = input.value.trim().toLowerCase();
      let visible = 0;
      document.querySelectorAll('[data-project-card]').forEach(card => {
        const matchDomain = activeDomain === 'all' || card.dataset.domain === activeDomain;
        const matchText = !q || (card.dataset.search || '').includes(q);
        const show = matchDomain && matchText;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      const noResults = document.getElementById('no-results');
      if (noResults) noResults.classList.toggle('show', visible === 0);
    };
    input.addEventListener('input', apply);
    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-domain-filter]');
      if (!button) return;
      activeDomain = button.dataset.domainFilter;
      filters.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      apply();
    });
  }

  function render() {
    const route = parseRoute();
    let html = '';
    if (route.name === 'home') html = renderHome();
    else if (route.name === 'projects') html = renderProjectsPage();
    else if (route.name === 'project') html = renderProjectDetail(route.projectId);
    else if (route.name === 'subproject') html = renderSubProjectDetail(route.projectId, route.subId);
    else html = renderNotFound();
    app.innerHTML = html;
    updateNav(route.name);
    initProjectFilters();
    app.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    document.querySelector('.mobile-nav')?.classList.remove('open');
    document.querySelector('.mobile-menu-button')?.setAttribute('aria-expanded', 'false');
  }

  document.querySelector('.mobile-menu-button')?.addEventListener('click', function () {
    const nav = document.querySelector('.mobile-nav');
    const open = nav.classList.toggle('open');
    this.setAttribute('aria-expanded', String(open));
    this.textContent = open ? '×' : '☰';
  });

  window.addEventListener('hashchange', render);
  render();
})();
