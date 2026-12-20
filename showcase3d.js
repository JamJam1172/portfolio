/* ==========================================================================
   MorphUI 2.0 Controller (showcase3d.js — V4)
   - Desktop: Real MorphUI offline HTML demos (?showcase=1) + scroll guard + fullscreen
   - Mobile (<=768px): Same-source vertical branch reader from assets/blueprints.json
     with real graph BFS delay propagation + 1-click toggle to enter real 3D iframe
   ========================================================================== */

(function () {
  const REAL_DEMOS = {
    impact: {
      url: "demos/impact.html?showcase=1",
      fullUrl: "demos/impact.html",
      badge: "真实界面 · 依赖影响分析",
      question: "点「查看延期影响」，追踪哪些任务会被卡住。",
      bpKey: "impact",
    },
    bp: {
      url: "demos/product-bp-3d.html?showcase=1",
      fullUrl: "demos/product-bp-3d.html",
      badge: "真实界面 · 商业计划 3D",
      question: "模拟商业计划。点选业务方向，查看交付物与风险。",
      bpKey: "bp",
    },
    mindmap: {
      url: "demos/mindmap.html?showcase=1",
      fullUrl: "demos/mindmap.html",
      badge: "真实界面 · 2D 思维导图",
      question: "同源蓝图的 2D 思维导图模式，支持聚焦分支、配色切换与完整编辑导出",
      bpKey: "mindmap",
    },
  };

  let interactive = false;
  let currentTask = "impact";
  let delaySimulated = false;
  let blueprintsCache = null;

function traceImpact(nodes, links, root) {
  const byId = new Map(nodes.map(n => [n.id,n]));
  if (!byId.has(root)) return null;
  const out = new Map(nodes.map(n => [n.id,[]]));
  for (const edge of links) {
    if (byId.has(edge.to)) out.get(edge.from)?.push(edge);
  }
  const depth = new Map([[root,0]]), parents = new Map(), queue = [root];
  for (let i=0; i<queue.length; i++) {
    const id = queue[i], next = depth.get(id)+1;
    for (const edge of out.get(id)) {
      if (!depth.has(edge.to)) {
        depth.set(edge.to,next);
        parents.set(edge.to,[]);
        queue.push(edge.to);
      }
      if (depth.get(edge.to) === next) parents.get(edge.to).push(edge);
    }
  }
  // Peel the reachable subgraph to detect cycles without enumerating paths.
  const indegree = new Map(queue.map(id => [id,0]));
  for (const id of queue) for (const {to} of out.get(id)) indegree.set(to,indegree.get(to)+1);
  const ready = queue.filter(id => !indegree.get(id));
  for (let i=0; i<ready.length; i++) {
    for (const {to} of out.get(ready[i])) {
      indegree.set(to,indegree.get(to)-1);
      if (!indegree.get(to)) ready.push(to);
    }
  }
  return {root, byId, depth, parents, cyclic: ready.length !== queue.length,
    direct: queue.filter(id => depth.get(id)===1),
    indirect: queue.filter(id => depth.get(id)>1),
    outside: nodes.filter(n => !depth.has(n.id)).map(n=>n.id)};
}

// A weaker shortcut must never displace a longer, fully blocking path.
function analyzeImpact(nodes,links,root,schedule=false){
  const reach=traceImpact(nodes,links.filter(e=>e.dependency!=='reference'),root);
  if(!reach)return null;
  const hard=schedule?traceImpact(nodes,links.filter(e=>e.dependency==='blocking'),root):reach;
  const depth=new Map(reach.depth), parents=new Map(reach.parents);
  for(const [id,d] of hard.depth){
    depth.set(id,d);
    if(d)parents.set(id,hard.parents.get(id));
  }
  const potential=[...reach.depth.keys()].filter(id=>!hard.depth.has(id));
  return {...reach,depth,parents,potential,potentialSet:new Set(potential),
    direct:hard.direct,indirect:hard.indirect,allParents:reach.parents};
}


  function computeImpactStates(bp,sourceId) {
    const impact=analyzeImpact(bp.nodes,bp.links,sourceId,true);
    const states=new Map([[sourceId,'source']]);
    if(impact)for(const key of ['direct','indirect','potential'])for(const id of impact[key])states.set(id,key);
    return states;
  }
  function renderMobileBranch(taskKey) {
    const treeEl = document.getElementById("mbTree");
    const badgeEl = document.getElementById("mbBadge");
    const summaryEl = document.getElementById("mbSummary");
    const simBtn = document.getElementById("mbSimulateDelayBtn");
    if (!treeEl || !blueprintsCache) return;

    const cfg = REAL_DEMOS[taskKey] || REAL_DEMOS.impact;
    const bp = blueprintsCache[cfg.bpKey];
    if (!bp) return;

    if (badgeEl) badgeEl.textContent = `同源蓝图 · ${bp.title || cfg.badge}`;
    if (simBtn) {
      simBtn.hidden = taskKey !== "impact";
      simBtn.textContent = delaySimulated ? "恢复正常排期状态" : "查看延期影响";
    }

    const impactMap = taskKey === "impact" && delaySimulated ? computeImpactStates(bp, "permissions") : new Map();

    if (summaryEl) {
      if (taskKey === "impact" && delaySimulated) {
        let direct = 0, indirect = 0, potential = 0;
        impactMap.forEach((st) => {
          if (st === "direct") direct++;
          if (st === "indirect") indirect++; if(st==="potential")potential++;
        });
        summaryEl.hidden = false;
        summaryEl.textContent = `权限审核延期 · 直接阻塞 ${direct} 项，间接阻塞 ${indirect} 项，潜在影响 ${potential} 项。汇合任务只计一次。`;
      } else {
        summaryEl.hidden = true;
      }
    }

    const layers = bp.layers || [];
    const grouped = new Map();
    (bp.nodes || []).forEach((n) => {
      const lIdx = typeof n.layer === "number" ? n.layer : 0;
      if (!grouped.has(lIdx)) grouped.set(lIdx, []);
      grouped.get(lIdx).push(n);
    });

    const sortedLayers = Array.from(grouped.keys()).sort((a, b) => a - b);
    treeEl.innerHTML = sortedLayers
      .map((lIdx, idx) => {
        const layerObj = layers[lIdx];
        const layerTitle = layerObj ? `${layerObj.id || `L${lIdx}`} · ${layerObj.name}` : `层级 ${lIdx}`;
        const nodes = grouped.get(lIdx) || [];
        const openAttr = idx === 0 || (taskKey === "impact" && delaySimulated) ? "open" : "";
        const nodesHtml = nodes
          .map((n) => {
            const st = impactMap.get(n.id);
            const cls = st === "source" ? "is-source" : st === "direct" ? "is-blocked" : (st === "indirect" || st==="potential") ? "is-indirect" : "";
            const pill =
              st === "source"
                ? "延期起点"
                : st === "direct"
                ? "直接阻塞"
                : st === "indirect"
                ? "间接阻塞" : st==="potential" ? "潜在影响"
                : n.source_ref || "";
            const quote = n.source_quote ? `<p>原文依据：${n.source_quote}</p>` : "";
            return `
              <div class="mb-node ${cls}">
                <div class="mb-node-title">
                  <span>${n.title}</span>
                  ${pill ? `<span class="mb-status-pill">${pill}</span>` : ""}
                </div>
                ${n.summary ? `<p>${n.summary}</p>` : ""}
                ${quote}
              </div>
            `;
          })
          .join("");

        return `
          <details class="mb-group" ${openAttr}>
            <summary>
              <span>${layerTitle}</span>
              <span class="mb-group-meta">${nodes.length} 节点 ▾</span>
            </summary>
            <div class="mb-children">${nodesHtml}</div>
          </details>
        `;
      })
      .join("");
  }

  window.initMorphShowcase = function initMorphShowcase() {
    const iframe = document.getElementById("realMorphIframe");
    const badgeEl = document.getElementById("scTaskBadge");
    const questionEl = document.getElementById("scTaskQuestion");
    const newTabLink = document.getElementById("morphNewTabLink");
    const guard = document.getElementById("scrollGuardOverlay");
    const toggleBtn = document.getElementById("scInteractToggle");
    const fullBtn = document.getElementById("scFullscreenBtn");
    const shell = document.getElementById("showcaseShell");
    const mobileBranch = document.getElementById("mobileBranchShell");
    const mbToggleIframe = document.getElementById("mbToggleIframeBtn");
    const mbBackBtn = document.getElementById("mbBackToBranchBtn");
    const mbSimBtn = document.getElementById("mbSimulateDelayBtn");

    if (!iframe) return;

    blueprintsCache=window.BLUEPRINTS;
    if(blueprintsCache)renderMobileBranch('impact');
    else document.getElementById('mbTree').textContent='分支数据未载入，请打开独立工作台。';
    window.addEventListener('message',e=>{
      if(e.source===iframe.contentWindow && e.origin===location.origin && e.data==='morph:release')setInteractive(false);
    });
    function setInteractive(active) {
      interactive = active;
      if (guard) guard.hidden = active;
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", String(active));
        toggleBtn.classList.toggle("is-active", active);
        toggleBtn.textContent = active ? "退出操作" : "开始操作";
      }
    }

    document.querySelectorAll(".task-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.task;
        const cfg = REAL_DEMOS[key];
        if (!cfg) return;
        currentTask = key;
        delaySimulated = false;
        if(innerWidth<=768 && shell.classList.contains("is-mobile-open")) mbBackBtn.click();
        setInteractive(false);
        document.querySelectorAll(".task-tab").forEach((t) => {
          const act = t === tab;
          t.classList.toggle("is-active", act);
          t.setAttribute("aria-selected", String(act));
        });

        if (iframe.getAttribute("src") !== cfg.url) {
          iframe.setAttribute("src", cfg.url);
        }
        if (badgeEl) badgeEl.textContent = cfg.badge;
        if (questionEl) questionEl.textContent = cfg.question;
        if (newTabLink) newTabLink.setAttribute("href", cfg.fullUrl);
        renderMobileBranch(key);
      });
    });

    mbSimBtn?.addEventListener("click", () => {
      delaySimulated = !delaySimulated;
      renderMobileBranch(currentTask);
    });

    mbToggleIframe?.addEventListener("click", () => {
      shell?.classList.add("is-mobile-open");
      mobileBranch?.classList.add("is-hidden-mobile");
      if (mbBackBtn) mbBackBtn.hidden = false;
      setInteractive(true);shell.scrollIntoView({block:"center"});
    });

    mbBackBtn?.addEventListener("click", () => {
      shell?.classList.remove("is-mobile-open");
      mobileBranch?.classList.remove("is-hidden-mobile");
      mbBackBtn.hidden = true;
      setInteractive(false);
    });

    guard?.addEventListener("click", () => setInteractive(true));
    toggleBtn?.addEventListener("click", () => setInteractive(!interactive));

    fullBtn?.addEventListener("click", () => {
      setInteractive(true);
      if (!document.fullscreenElement) {
        if(shell.requestFullscreen) shell.requestFullscreen().catch(()=>newTabLink.click());else newTabLink.click();
      } else {
        document.exitFullscreen?.();
      }
    });

    document.addEventListener("fullscreenchange", () => {
      if(!document.fullscreenElement)setInteractive(false);
      if (fullBtn) {
        fullBtn.textContent = document.fullscreenElement ? "退出全屏" : "全屏";
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (document.fullscreenElement) {
          document.exitFullscreen?.();
        } else if (interactive) {
          setInteractive(false);
        }
      }
    });

    setInteractive(false);
  };
})();
