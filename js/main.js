/* ==========================================================================
   马克思主义中国化的历程 · 专题展示网站
   交互脚本：导航高亮 / 首页视频暂停 / 折叠 / 时间轴 / 地图热点 / 长文展开 / 动效 / 回顶
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. 移动端汉堡菜单
  ------------------------------------------------------------------ */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // 点击导航项后收起菜单
    navLinks.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------
     2. 导航高亮（滚动到对应屏时高亮当前项）
  ------------------------------------------------------------------ */
  const sections = Array.prototype.slice.call(
    document.querySelectorAll(".screen")
  );
  const navLinkEls = Array.prototype.slice.call(
    document.querySelectorAll(".nav-link")
  );

  function highlightNav() {
    const scrollPos = window.scrollY + window.innerHeight * 0.4;
    let currentId = sections[0] ? sections[0].id : "home";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinkEls.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }

  /* ------------------------------------------------------------------
     3. 首页视频暂停：滚动离开首屏后暂停（视频插入后自动生效）
  ------------------------------------------------------------------ */
  function pauseHeroVideo() {
    const hero = document.getElementById("home");
    const video = document.querySelector("video.hero-video");
    if (!hero || !video) return;
    if (window.scrollY > hero.offsetHeight * 0.8) {
      if (!video.paused) video.pause();
    } else {
      if (video.paused) video.play().catch(function () {});
    }
  }

  /* 首页时导航透明，离开首页恢复白底 */
  function updateNavStyle() {
    const nav = document.getElementById("nav");
    const hero = document.getElementById("home");
    if (!nav || !hero) return;
    nav.classList.toggle("transparent", window.scrollY < hero.offsetHeight * 0.85);
  }

  /* ------------------------------------------------------------------
     4. 卡片淡入（IntersectionObserver）
  ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ------------------------------------------------------------------
     5. 理论脉络时间轴
  ------------------------------------------------------------------ */
  const timelineData = [
    {
      en: "MARXISM IN CHINA",
      name: "马克思主义传入中国",
      proposition: "十月革命一声炮响，给中国送来了马克思列宁主义。",
      reading: "理论不会自动落地。马克思主义传入中国，首先遇到的是“中国向何处去”的现实问题。正是旧民主主义革命的反复失败，使先进知识分子认识到，只有用新的世界观重新审视中国社会，才能找到出路。这是实践对理论的“召唤”，也是理论对实践的“回应”。"
    },
    {
      en: "MAO ZEDONG THOUGHT",
      name: "毛泽东思想",
      proposition: "马克思主义基本原理同中国具体实际相结合，开辟农村包围城市、武装夺取政权的革命道路。",
      reading: "教条主义地照搬“城市中心论”行不通，因为中国的矛盾结构不同于俄国。毛泽东在《矛盾论》中强调抓主要矛盾、具体问题具体分析，正是把马克思主义的立场观点方法“化”为中国革命的实践逻辑。理论的生命力，在于它能否解释并改变此时此地的现实。"
    },
    {
      en: "DENG XIAOPING THEORY",
      name: "邓小平理论",
      proposition: "解放思想，实事求是，走自己的路，建设有中国特色的社会主义。",
      reading: "什么是社会主义、怎样建设社会主义，这是邓小平理论回答的根本问题。它把“实践是检验真理的唯一标准”重新确立为思想路线，意味着理论不再从本本出发，而是从中国所处的社会主义初级阶段出发。改革开放的实践，在视觉上被压缩为一枚指纹——它是制度调整留下的痕迹，也是理论落地为现实的证据。"
    },
    {
      en: "THREE REPRESENTS",
      name: "“三个代表”重要思想",
      proposition: "党要始终代表中国先进生产力的发展要求、先进文化的前进方向、最广大人民的根本利益。",
      reading: "这一命题把党的先进性问题放在生产力与生产关系、经济基础与上层建筑的矛盾运动中理解。先进性不是自我宣称，而是看党是否推动生产力发展、是否引领文化方向、是否回应人民利益。这是历史唯物主义关于社会发展动力的具体化。"
    },
    {
      en: "SCIENTIFIC OUTLOOK ON DEVELOPMENT",
      name: "科学发展观",
      proposition: "坚持以人为本，全面、协调、可持续发展。",
      reading: "发展不是单一维度的经济增长，而是人与自然、人与社会、人与人之间关系的系统协调。科学发展观回应的是高速增长积累的结构性矛盾，体现了唯物辩证法关于普遍联系和全面看问题的要求。发展观的变化，本质是对“什么算发展”这一价值判断的重新校准。"
    },
    {
      en: "XI JINPING THOUGHT",
      name: "习近平新时代中国特色社会主义思想",
      proposition: "坚持和发展中国特色社会主义，实现中华民族伟大复兴。",
      reading: "新时代面临的是“强起来”之后的新矛盾——发展不平衡不充分与人民美好生活需要之间的矛盾。这一思想以“以人民为中心”为价值原点，统筹国内国际两个大局、发展和安全两件大事，是在新的历史条件下对马克思主义国家学说、发展理论的系统推进。理论的中国化，在这一节点上表现为对“中国式现代化”道路的自觉建构。"
    }
  ];

  const timelineNodes = Array.prototype.slice.call(
    document.querySelectorAll(".timeline-node")
  );
  const timelineDetail = document.getElementById("timelineDetail");
  const theoryBgWord = document.getElementById("theoryBgWord");
  const pagerCurrent = document.getElementById("pagerCurrent");
  const pagerPrev = document.getElementById("pagerPrev");
  const pagerNext = document.getElementById("pagerNext");

  let timelineIndex = 0;

  function pad2(n) { return n < 10 ? "0" + n : "" + n; }

  function showTimeline(index) {
    index = (index + timelineData.length) % timelineData.length;
    timelineIndex = index;
    const d = timelineData[index];

    timelineNodes.forEach(function (node, i) {
      node.classList.toggle("active", i === index);
    });

    // 更新详情并触发淡入动效
    timelineDetail.classList.remove("fade");
    void timelineDetail.offsetWidth; // 重置动画
    timelineDetail.innerHTML =
      '<p class="detail-en">' + d.en + "</p>" +
      '<h3 class="detail-name">' + d.name + "</h3>" +
      '<p class="detail-line"><strong>核心命题：</strong>' + d.proposition + "</p>" +
      '<p class="detail-line"><strong>哲学解读：</strong>' + d.reading + "</p>";
    timelineDetail.classList.add("fade");

    theoryBgWord.textContent = d.en;
    pagerCurrent.textContent = pad2(index + 1);
  }

  timelineNodes.forEach(function (node) {
    node.addEventListener("click", function () {
      showTimeline(parseInt(node.getAttribute("data-index"), 10));
    });
  });
  if (pagerPrev) pagerPrev.addEventListener("click", function () { showTimeline(timelineIndex - 1); });
  if (pagerNext) pagerNext.addEventListener("click", function () { showTimeline(timelineIndex + 1); });

  /* ------------------------------------------------------------------
     6. 上海印记缩略图导航切换
  ------------------------------------------------------------------ */
  const landmarkData = [
    {
      name: "中共一大会址",
      sub: "兴业路 76 号",
      img: "中共一大.jpg",
      desc: "1921 年 7 月，中国共产党第一次全国代表大会在此开幕，13 名代表代表全国 50 多名党员，通过了党的第一个纲领，选举产生中央局。石库门建筑、青红砖外墙、黑漆大门，如今仍保持着当年的格局。这里是党的诞生地，也是马克思主义中国化进程的起点——理论要改变中国，首先需要一个能够承担这一任务的组织力量。"
    },
    {
      name: "《共产党宣言》首译本出版地",
      sub: "又新印刷所旧址",
      img: "又新印刷所.png",
      desc: "1920 年 8 月，陈望道翻译的《共产党宣言》中文全译本在辣斐德路成裕里 12 号的“又新”印刷所出版，首印一千册，封面印有水红色马克思肖像。这是马克思主义经典著作第一次以完整面貌呈现给中文读者。一本小册子，成为无数革命者信仰的起点。理论的中国化，从“翻译”开始，但不止于翻译。"
    },
    {
      name: "渔阳里",
      sub: "团中央机关旧址 / 《新青年》编辑部",
      img: "渔阳里.png",
      desc: "淮海中路 567 弄的渔阳里，是老渔阳里 2 号与新渔阳里 6 号所在。1920 年，中国第一个共产党早期组织在此成立，《新青年》在此编辑，《共产党》月刊在此创刊；不远处的新渔阳里 6 号，俞秀松等 8 名青年发起成立了中国第一个社会主义青年团。理论需要青年，青年需要组织。渔阳里的意义，在于它把“思想传播”与“组织建设”放在了同一条弄堂里。"
    },
    {
      name: "中共二大会址",
      sub: "老成都北路 7 弄 30 号",
      img: "中共二大.png",
      desc: "1922 年 7 月，中共二大在此召开，创造了党史上的多个“第一”，包括制定第一部党章。如果说一大解决了“建党”问题，二大则开始回答“这个党要做什么、怎么做”。马克思主义中国化在组织层面的体现，就是从纲领到章程、从理念到制度的具体化。石库门里的纪念馆，如今仍保留着 1915 年始建时的建筑风貌。"
    },
    {
      name: "龙华烈士陵园",
      sub: "徐汇区 · 龙华",
      img: "龙华.png",
      desc: "1927 年至 1937 年，国民党淞沪警备司令部看守所设于此，数以千计的革命志士曾被关押，罗亦农、彭湃、陈延年、赵世炎等在此就义。龙华的意义不在于某一理论命题，而在于它呈现了理论落地所需的代价。马克思主义中国化不是书斋里的推演，它的每一步推进，都伴随着真实的牺牲。陵园纪念碑上“丹心碧血为人民”七个字，是这种代价的凝结。"
    },
    {
      name: "鲁迅纪念馆",
      sub: "虹口区鲁迅公园内",
      img: "鲁迅纪念馆.png",
      desc: "上海鲁迅纪念馆 1951 年对外开放，是新中国成立后最早建立的人物类纪念馆之一，同时管理鲁迅墓与上海鲁迅故居。鲁迅不是马克思主义理论家，但他所代表的左翼文化运动，为马克思主义在中国的传播提供了文化土壤和批判武器。理论的中国化不仅发生在政治领域，也发生在文学、思想与青年阅读之中。鲁迅的“横眉冷对”，与《宣言》的“全世界无产者联合起来”，在 1930 年代的上海共享着同一种精神气候。"
    }
  ];

  const thumbs = Array.prototype.slice.call(
    document.querySelectorAll(".thumb")
  );
  const landmarkImg = document.getElementById("landmarkImg");
  const landmarkName = document.getElementById("landmarkName");
  const landmarkSub = document.getElementById("landmarkSub");
  const landmarkDesc = document.getElementById("landmarkDesc");

  function showLandmark(index) {
    const d = landmarkData[index];
    thumbs.forEach(function (h, i) { h.classList.toggle("active", i === index); });
    landmarkImg.src = d.img;
    landmarkImg.alt = d.name;
    landmarkName.textContent = d.name;
    landmarkSub.textContent = d.sub;
    landmarkDesc.textContent = d.desc;
  }

  thumbs.forEach(function (h) {
    h.addEventListener("click", function () {
      showLandmark(parseInt(h.getAttribute("data-index"), 10));
    });
    h.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showLandmark(parseInt(h.getAttribute("data-index"), 10));
      }
    });
  });

  /* ------------------------------------------------------------------
     7. 时政链接：阅读全文展开
  ------------------------------------------------------------------ */
  document.querySelectorAll(".news-card").forEach(function (card) {
    const toggle = card.querySelector(".news-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      const open = card.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector(".news-toggle-icon").textContent = open ? "－" : "＋";
    });
  });

  /* ------------------------------------------------------------------
     8. 回顶按钮
  ------------------------------------------------------------------ */
  const backTop = document.getElementById("backTop");
  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------
     滚动统一处理（节流）
  ------------------------------------------------------------------ */
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        highlightNav();
        pauseHeroVideo();
        updateNavStyle();
        if (backTop) {
          backTop.classList.toggle("show", window.scrollY > window.innerHeight);
        }
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener("scroll", onScroll);
  window.addEventListener("load", onScroll);
  onScroll();

  /* 初始渲染 */
  showTimeline(0);
  showLandmark(0);
})();
