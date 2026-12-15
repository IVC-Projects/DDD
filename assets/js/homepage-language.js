(function localizedSite(translations) {
  const button = document.getElementById('switch-language');
  const title = document.title;
  if(document.getElementById("students")) document.querySelector("#site-nav .visible-links li:last-child a").setAttribute("aria-current","page");
  const localized = [];
  const key = text => text.trim().replace(/\s+/g,' ').slice(0,30);
  function register(node) {
    const newsHeading = node.nodeType === 3 && node.textContent.trim() === '🔥 News';
    const zh = newsHeading ? '🔥 最新动态' : translations[key(node.textContent)];
    if (typeof zh !== 'string') return;
    const field = node.nodeType === 3 ? 'textContent' : 'innerHTML';
    const en = node[field];
    localized.push(isChinese => {
      node[field] = isChinese ? (field === 'textContent' ? en.replace(en.trim(),zh) : zh) : en;
    });
  }
  document.querySelectorAll('#site-nav a,.author__name,.author__bio,#-about-me,#-about-me + p,#-about-me + p + p,#-about-me + p + p + p,#-news-more-news a,#-news-more-news + ul li,#-full-news-list,#-full-news-list + ul li,#-honors-and-awards,#-educations,#-professional-experience,#-honors-and-awards + ul p,#-educations + ul p,#-professional-experience + ul p,.page__content a[href="/"]').forEach(register);
  document.querySelectorAll('.author__urls li,.author__urls a,#-news-more-news').forEach(el => {
    el.childNodes.forEach(n => { if (n.nodeType === 3) register(n); });
  });
  const archive = document.getElementById('-full-news-list');
  const papers = document.querySelector('.slide-group');
  if (papers) { papers.lang = 'en'; papers.translate = false; }
  function apply(zh) {
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.title = zh ? (document.getElementById('students') ? '毕业生去向 · 丁丹丹' : archive ? '全部动态 · 丁丹丹' : '丁丹丹的个人主页') : title;
    localized.forEach(set => set(zh));
    button.textContent = zh ? 'English' : '中文';
    button.lang = zh ? 'en' : 'zh-CN';
    try { localStorage.setItem('ddd-language',zh ? 'zh' : 'en'); } catch {}
  }
  let saved;
  try { saved = localStorage.getItem('ddd-language'); } catch {}
  if (saved === 'zh') apply(true);
  button.addEventListener('click', () => apply(document.documentElement.lang !== 'zh-CN'));
})({
  "Homepage": "首页",
  "About Me": "个人简介",
  "News": "最新动态",
  "Publications": "论文",
  "Honors and Awards": "荣誉与奖励",
  "Educations": "教育经历",
  "Professional Experience": "工作经历",
  "Dandan Ding": "丁丹丹",
  "ProfessorHangzhou Normal Unive": "教授<br>杭州师范大学",
  "Hangzhou, China": "中国杭州",
  "Google Scholar": "谷歌学术",
  "👨‍🎓 About Me": "👨‍🎓 个人简介",
  "I am currently a professor at ": "我是杭州师范大学信息科学与技术学院教授，负责智能视频编码（IVC）实验室。我的研究聚焦视觉媒体表示与处理，主要方向包括图像与视频编码、点云压缩、三维表示与重建，以及 AI 硬件加速。",
  "I have published over 90 high-": "已在 Proceedings of the IEEE、TPAMI、TIP、TVCG、TCSVT、TMM 等期刊和 CVPR、ICML、AAAI、IJCAI、ACM MM 等会议发表论文 90 余篇。自 2007 年起参与国际视频编码标准化工作，早期参与 MPEG 可重构视频编码（RVC），并于 2011 年获 MPEG 表彰奖。",
  "I am an IEEE Senior Member and": "我是 IEEE 高级会员，并担任 IEEE 电路与系统学会<a href=\"https://ieee-cas.org/technical-committee/visual-signal-processing-and-communications-vspc\">视觉信号处理与通信技术委员会</a>和 IEEE 信号处理学会<a href=\"https://signalprocessingsociety.org/community-involvement/multimedia-signal-processing\">多媒体信号处理技术委员会</a>成员。曾任 ICME 2023 和 ICIP 2026 研讨会组织联合主席，以及 IEEE MMSP 2024 国际联络联合主席。现任 <a href=\"https://signalprocessingsociety.org/publications-resources/ieee-signal-processing-letters/editorial-board\">IEEE Signal Processing Letters（SPL）</a>和 <a href=\"https://signalprocessingsociety.org/publications-resources/ieee-transactions-multimedia/editorial-board\">IEEE Transactions on Multimedia（TMM）</a>副编辑。",
  "more news": "更多动态",
  "2026.12: 📢 Appointed as an As": "<strong>2026.12</strong>: &nbsp;📢 获任 TMM 副编辑，任期自 2026 年 12 月 1 日起，为期两年。",
  "2026.11: 📄 iCATS (fast video ": "<strong>2026.11</strong>: &nbsp;📄 <a href=\"https://openreview.net/forum?id=PtTQa5xo9Q\">iCATS</a>（快速视频生成）将在 NeurIPS 2026 发表。",
  "2026.11: 📢 Serving as Area Ch": "<strong>2026.11</strong>: &nbsp;📢 担任 IEEE ICASSP 2027 领域主席。",
  "2026.09: 🤝 Co-organized the F": "<strong>2026.09</strong>: &nbsp;🤝 共同组织 IEEE ICIP 2026 卫星研讨会 <a href=\"https://www.ieeecfm.org/\">第四届 IEEE Coding for Machines（CfM）研讨会</a>。",
  "2026.07: 📄 Gameleon (on-deman": "<strong>2026.07</strong>: &nbsp;📄 <a href=\"https://doi.org/10.1145/3829340.3842343\">Gameleon</a>（按需 4D 流式传输）获 SIGGRAPH Asia 2026 接收。",
  "2026.07: 📄 EDRIC (real-time L": "<strong>2026.07</strong>: &nbsp;📄 <a href=\"https://doi.org/10.1109/TIP.2026.3719469\">EDRIC</a>（实时 LiDAR 反射率压缩）获 IEEE Transactions on Image Processing 接收。",
  "2026.06: 📄 BitRIC (LiDAR rang": "<strong>2026.06</strong>: &nbsp;📄 <a href=\"https://link.springer.com/chapter/10.1007/978-3-032-37174-4_32\">BitRIC</a>（LiDAR 距离图像压缩）获 ECCV 2026 接收。",
  "2026.04: 📄 PACE (learned LiDA": "<strong>2026.04</strong>: &nbsp;📄 <a href=\"https://icml.cc/virtual/2026/poster/61275\">PACE</a>（学习式 LiDAR 点云压缩）获 ICML 2026 接收。",
  "2026.01: 📢 Serving as Area Ch": "<strong>2026.01</strong>: &nbsp;📢 担任 ICASSP 2026 和 ICME 2026 领域主席。",
  "2025.10: 📄 Paper on \"GeoQE\" (": "<strong>2025.10</strong>: &nbsp;📄 点云流式传输论文 GeoQE 获 ACM MM 2025 接收。",
  "2025.07: 🎉 One paper on LiDAR": "<strong>2025.07</strong>: &nbsp;🎉 一篇 LiDAR 反射率压缩论文获 ICML 2025 接收。",
  "2025.06: 🚀 Presented \"Reno\" (": "<strong>2025.06</strong>: &nbsp;🚀 在 CVPR 2025 报告实时神经压缩工作 Reno。",
  "2025.01: 📑 Research on Multis": "<strong>2025.01</strong>: &nbsp;📑 多尺度点云压缩器研究发表于 IEEE TPAMI。",
  "2024.12: 📢 Serving as Area Ch": "<strong>2024.12</strong>: &nbsp;📢 担任 MMSP 2025 领域主席。",
  "2024.06: 🏆 Paper \"ELIM\" nomin": "<strong>2024.06</strong>: &nbsp;🏆 ELIM 入围 IEEE PCS 2024 最佳论文奖。",
  "2023.10: 📄 Two papers on G-PC": "<strong>2023.10</strong>: &nbsp;📄 G-PCC++ 和 YOGA 获 ACM MM 2023 接收。",
  "2020.12: 🏫 Promoted to Associ": "<strong>2020.12</strong>: &nbsp;🏫 晋升为杭州师范大学副教授。",
  "🎖 Honors and Awards": "🎖 荣誉与奖励",
  "2024.06 Best Paper Award Final": "<em>2024.06</em> 入围 IEEE PCS 2024 最佳论文奖。",
  "2011.06 ISO/IEC Appreciation P": "<em>2011.06</em> 因在 MPEG 标准化工作中的领导贡献，获 ISO/IEC 表彰奖。",
  "📖 Educations": "📖 教育经历",
  "2006.09 - 2011.06, Zhejiang Un": "<em>2006.09 - 2011.06</em>，<strong>浙江大学</strong>，通信与信息系统博士。",
  "2007.07 - 2008.05, EPFL, Switz": "<em>2007.07 - 2008.05</em>，瑞士<strong>洛桑联邦理工学院（EPFL）</strong>，GR-LSM 联合培养博士。",
  "2002.09 - 2006.06, Zhejiang Un": "<em>2002.09 - 2006.06</em>，<strong>浙江大学</strong>，通信工程学士。",
  "💻 Professional Experience": "💻 工作经历",
  "2026.01 - Present, Professor, ": "<em>2026.01 - 至今</em>，杭州师范大学，<strong>教授</strong>。",
  "2020.12 - 2025.12, Associate P": "<em>2020.12 - 2025.12</em>，杭州师范大学，<strong>副教授</strong>。",
  "2015.12 - 2020.11, Lecturer, H": "<em>2015.12 - 2020.11</em>，杭州师范大学，<strong>讲师</strong>。",
  "2013.07 - 2015.11, Assistant P": "<em>2013.07 - 2015.11</em>，浙江大学，<strong>助理教授</strong>。",
  "📢 Full News List": "📢 全部动态",
  "← Back to Home": "← 返回首页"
});
