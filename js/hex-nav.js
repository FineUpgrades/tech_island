/**
 * hex-nav.js
 * Builds the floating concentric-hexagon quick-navigation widget (`#ti-hex-nav`):
 * - 13 intersection nodes (1 center hub + 6 inner ring + 6 outer ring)
 * - Weighted graph & Dijkstra shortest-path routing along hexagon grid lines
 * - Animated glowing orb & stroke-dashoffset trail between nodes before navigating
 * - SessionStorage persistence for active node & cross-page arrival banner
 */
"use strict";

(() => {
  // Resolve the site root URL relative to this script tag so navigation works from any subfolder or file:// URL
  const currentScript = document.currentScript;
  const siteRoot =
    currentScript instanceof HTMLScriptElement && currentScript.src
      ? new URL("../", currentScript.src)
      : new URL("./", window.location.href);
  const isFileProtocol = window.location.protocol === "file:";

  const STORAGE_ACTIVE = "tiHexActiveNode";
  const STORAGE_ARRIVAL = "tiHexArrival";
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Geometry matching the concentric hexagon + 6 radial spokes sketch
  const CX = 210;
  const CY = 192;
  const R_IN = 78;
  const R_OUT = 138;
  const ANGLES_DEG = [-90, -30, 30, 90, 150, -150];

  // Converts polar coordinates (radius, angle in degrees) into SVG (x, y) coordinates around (CX, CY)
  const polar = (radius, deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: Math.round((CX + radius * Math.cos(rad)) * 100) / 100,
      y: Math.round((CY + radius * Math.sin(rad)) * 100) / 100,
    };
  };

  // 13 intersection nodes: 1 center + 6 inner vertices + 6 outer vertices
  const NODES = [
    {
      id: "center",
      label: "Hub",
      title: "Techisland Home",
      ring: "Center Hub",
      path: "",
      hash: "#top",
      x: CX,
      y: CY,
      labelDx: 0,
      labelDy: 16,
      anchor: "middle",
      kind: "center",
    },
    // Inner ring (core site navigation)
    {
      id: "i0",
      label: "Approach",
      title: "Our Approach",
      ring: "Inner Ring",
      path: "",
      hash: "#approach",
      ...polar(R_IN, ANGLES_DEG[0]),
      labelDx: 0,
      labelDy: -12,
      anchor: "middle",
      kind: "inner",
    },
    {
      id: "i1",
      label: "Services",
      title: "Our Services",
      ring: "Inner Ring",
      path: "",
      hash: "#services",
      ...polar(R_IN, ANGLES_DEG[1]),
      labelDx: -10,
      labelDy: -10,
      anchor: "end",
      kind: "inner",
    },
    {
      id: "i2",
      label: "Spaces",
      title: "Smart Spaces",
      ring: "Inner Ring",
      path: "smart-spaces/",
      hash: "",
      ...polar(R_IN, ANGLES_DEG[2]),
      labelDx: -10,
      labelDy: 15,
      anchor: "end",
      kind: "inner",
    },
    {
      id: "i3",
      label: "Design",
      title: "Design My Home",
      ring: "Inner Ring",
      path: "",
      hash: "#consultation",
      ...polar(R_IN, ANGLES_DEG[3]),
      labelDx: 0,
      labelDy: 17,
      anchor: "middle",
      kind: "inner",
    },
    {
      id: "i4",
      label: "Products",
      title: "Products Catalog",
      ring: "Inner Ring",
      path: "products/",
      hash: "",
      ...polar(R_IN, ANGLES_DEG[4]),
      labelDx: 10,
      labelDy: 15,
      anchor: "start",
      kind: "inner",
    },
    {
      id: "i5",
      label: "Process",
      title: "The Process",
      ring: "Inner Ring",
      path: "",
      hash: "#process",
      ...polar(R_IN, ANGLES_DEG[5]),
      labelDx: 10,
      labelDy: -10,
      anchor: "start",
      kind: "inner",
    },
    // Outer ring (specialized solutions & live demos)
    {
      id: "o0",
      label: "Solutions",
      title: "Special Solutions",
      ring: "Outer Ring",
      path: "special-solutions/",
      hash: "",
      ...polar(R_OUT, ANGLES_DEG[0]),
      labelDx: 0,
      labelDy: -14,
      anchor: "middle",
      kind: "outer",
    },
    {
      id: "o1",
      label: "Energy",
      title: "Energy & Solar",
      ring: "Outer Ring",
      path: "energy/",
      hash: "",
      ...polar(R_OUT, ANGLES_DEG[1]),
      labelDx: 12,
      labelDy: -2,
      anchor: "start",
      kind: "outer",
    },
    {
      id: "o2",
      label: "Security",
      title: "Perimeter Security",
      ring: "Outer Ring",
      path: "security/",
      hash: "",
      ...polar(R_OUT, ANGLES_DEG[2]),
      labelDx: 12,
      labelDy: 7,
      anchor: "start",
      kind: "outer",
    },
    {
      id: "o3",
      label: "Gate",
      title: "Electric Gate",
      ring: "Outer Ring",
      path: "electric-gate/",
      hash: "",
      ...polar(R_OUT, ANGLES_DEG[3]),
      labelDx: 0,
      labelDy: 20,
      anchor: "middle",
      kind: "outer",
    },
    {
      id: "o4",
      label: "Sonos",
      title: "Sonos Audio",
      ring: "Outer Ring",
      path: "sonos/",
      hash: "",
      ...polar(R_OUT, ANGLES_DEG[4]),
      labelDx: -12,
      labelDy: 7,
      anchor: "end",
      kind: "outer",
    },
    {
      id: "o5",
      label: "Elderly Care",
      title: "Elderly Safety",
      ring: "Outer Ring",
      path: "elderly-safety/",
      hash: "",
      ...polar(R_OUT, ANGLES_DEG[5]),
      labelDx: -12,
      labelDy: -2,
      anchor: "end",
      kind: "outer",
    },
  ];

  const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

  // Graph edges matching the diagram's lines
  const EDGES = [];
  for (let i = 0; i < 6; i += 1) {
    const next = (i + 1) % 6;
    EDGES.push(["center", `i${i}`]);
    EDGES.push([`i${i}`, `i${next}`]);
    EDGES.push([`i${i}`, `o${i}`]);
    EDGES.push([`o${i}`, `o${next}`]);
  }

  // Weighted adjacency list (true Euclidean distance along lines)
  const ADJ = Object.fromEntries(NODES.map((n) => [n.id, []]));
  EDGES.forEach(([a, b]) => {
    const na = NODE_MAP[a];
    const nb = NODE_MAP[b];
    const dist = Math.hypot(nb.x - na.x, nb.y - na.y);
    ADJ[a].push({ id: b, dist });
    ADJ[b].push({ id: a, dist });
  });

  // Dijkstra's algorithm: finds the shortest sequence of node IDs from `startId` to `endId` along grid edges
  const findShortestPath = (startId, endId) => {
    if (!NODE_MAP[startId] || !NODE_MAP[endId]) return [endId];
    if (startId === endId) return [startId];

    const dist = {};
    const prev = {};
    const unvisited = new Set(NODES.map((n) => n.id));

    NODES.forEach((n) => {
      dist[n.id] = Infinity;
      prev[n.id] = null;
    });
    dist[startId] = 0;

    while (unvisited.size > 0) {
      let current = null;
      let best = Infinity;
      unvisited.forEach((id) => {
        if (dist[id] < best) {
          best = dist[id];
          current = id;
        }
      });

      if (current === null || current === endId || best === Infinity) break;
      unvisited.delete(current);

      ADJ[current].forEach((edge) => {
        if (!unvisited.has(edge.id)) return;
        const alt = dist[current] + edge.dist;
        if (alt < dist[edge.id]) {
          dist[edge.id] = alt;
          prev[edge.id] = current;
        }
      });
    }

    const path = [];
    let step = endId;
    while (step) {
      path.unshift(step);
      step = prev[step];
    }
    return path[0] === startId ? path : [startId, endId];
  };

  // Builds an absolute URL for a target node (appending `index.html` when opened via `file://`)
  const buildTargetUrl = (node) => {
    let relPath = node.path || "";
    if (isFileProtocol) {
      relPath = relPath ? `${relPath}index.html` : "index.html";
    }
    const url = new URL(relPath, siteRoot);
    if (node.hash) url.hash = node.hash;
    return url;
  };

  // Checks whether the current browser location is the site's root/homepage
  const isHomepage = () => {
    const rootPath = siteRoot.pathname.replace(/index\.html$/, "");
    const curPath = window.location.pathname.replace(/index\.html$/, "");
    return curPath === rootPath;
  };

  // Determines which hex node corresponds to the current URL path, hash, or saved session state
  const detectCurrentNodeId = () => {
    const pathLower = window.location.pathname.toLowerCase();
    const matchedPage = NODES.find(
      (n) => n.path && pathLower.includes(`/${n.path.replace(/\/$/, "")}`)
    );
    if (matchedPage) return matchedPage.id;

    // Map remaining Special Solutions pages to the Solutions hub node
    const otherSolutionSlugs = [
      "doors-windows",
      "pet-release",
      "pool-automation",
      "sprinklers",
      "video-doorbell",
    ];
    if (otherSolutionSlugs.some((slug) => pathLower.includes(`/${slug}`))) {
      return "o0";
    }

    if (isHomepage()) {
      const hash = window.location.hash;
      const hashNode = NODES.find((n) => !n.path && n.hash === hash);
      if (hashNode) return hashNode.id;
    }

    try {
      const saved = sessionStorage.getItem(STORAGE_ACTIVE);
      if (saved && NODE_MAP[saved]) {
        const savedNode = NODE_MAP[saved];
        if (!savedNode.path && isHomepage()) return saved;
      }
    } catch (err) {
      // Ignore storage errors in restricted environments
    }

    return "center";
  };

  // Helper to create an SVG element with attributes in the SVG XML namespace
  const svgEl = (tag, attrs = {}) => {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  };

  // Converts an array of node IDs into an SVG path `d` string (`M x y L x y ...`)
  const pathDFromIds = (ids) =>
    ids
      .map((id, idx) => {
        const pt = NODE_MAP[id];
        return `${idx === 0 ? "M" : "L"}${pt.x} ${pt.y}`;
      })
      .join(" ");

  // Smooth cubic easing function (0..1 -> 0..1) for the traveling light orb animation
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  // Builds the floating trigger + SVG hex panel, wires hover/click/keyboard events, and mounts to <body>
  const initHexNav = () => {
    if (document.getElementById("ti-hex-nav")) return;

    let activeNodeId = detectCurrentNodeId();
    let isAnimating = false;
    let activeRaf = 0;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const root = document.createElement("aside");
    root.id = "ti-hex-nav";
    root.className = "ti-hex-root";
    root.setAttribute("aria-label", "Hexagonal quick navigation");

    // Floating trigger bubble
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "ti-hex-trigger";
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", "ti-hex-panel");
    trigger.innerHTML = `
      <span class="ti-hex-trigger-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 20.6,7 20.6,17 12,22 3.4,17 3.4,7" stroke="#d4e5ae" stroke-width="1.5"/>
          <polygon points="12,6.5 16.8,9.25 16.8,14.75 12,17.5 7.2,14.75 7.2,9.25" stroke="#d4e5ae" stroke-width="1.2" opacity="0.85"/>
          <line x1="12" y1="2" x2="12" y2="22" stroke="#d4e5ae" stroke-width="1.1" opacity="0.7"/>
          <line x1="3.4" y1="7" x2="20.6" y2="17" stroke="#d4e5ae" stroke-width="1.1" opacity="0.7"/>
          <line x1="20.6" y1="7" x2="3.4" y2="17" stroke="#d4e5ae" stroke-width="1.1" opacity="0.7"/>
          <circle cx="12" cy="12" r="2" fill="#ffffff"/>
        </svg>
      </span>
      <span class="ti-hex-trigger-text">
        <span class="ti-hex-trigger-label" id="ti-hex-trigger-label">${NODE_MAP[activeNodeId].label}</span>
      </span>
    `;

    // Expandable panel
    const panel = document.createElement("div");
    panel.id = "ti-hex-panel";
    panel.className = "ti-hex-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Techisland hexagonal navigation map");
    panel.hidden = true;

    panel.innerHTML = `
      <div class="ti-hex-head">
        <div class="ti-hex-head-meta">
          <span class="ti-hex-kicker">Interactive Hex Navigation</span>
          <span class="ti-hex-current">You are at: <strong id="ti-hex-active-name">${NODE_MAP[activeNodeId].title}</strong></span>
        </div>
        <button type="button" class="ti-hex-close" aria-label="Close hex navigation">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <path d="M6 6l12 12M18 6L6 18"/>
          </svg>
        </button>
      </div>
      <div class="ti-hex-stage"></div>
      <div class="ti-hex-foot">
        <div class="ti-hex-route-info">
          <span class="ti-hex-route-title" id="ti-hex-route-title">Select any intersection to travel</span>
          <span class="ti-hex-route-path" id="ti-hex-route-path">Shortest-path pulse follows the grid lines</span>
        </div>
        <span class="ti-hex-ring-badge" id="ti-hex-ring-badge">${NODE_MAP[activeNodeId].ring}</span>
      </div>
    `;

    const stage = panel.querySelector(".ti-hex-stage");
    const closeBtn = panel.querySelector(".ti-hex-close");
    const triggerLabel = trigger.querySelector("#ti-hex-trigger-label");
    const activeNameEl = panel.querySelector("#ti-hex-active-name");
    const routeTitleEl = panel.querySelector("#ti-hex-route-title");
    const routePathEl = panel.querySelector("#ti-hex-route-path");
    const ringBadgeEl = panel.querySelector("#ti-hex-ring-badge");

    // Build SVG
    const svg = svgEl("svg", {
      class: "ti-hex-svg",
      viewBox: "0 0 420 380",
      role: "navigation",
      "aria-label": "Concentric hexagon site map",
    });

    const defs = svgEl("defs");

    const trailGrad = svgEl("linearGradient", {
      id: "tiHexTrailGrad",
      x1: "0%",
      y1: "0%",
      x2: "100%",
      y2: "100%",
    });
    trailGrad.appendChild(
      svgEl("stop", { offset: "0%", "stop-color": "#d4e5ae", "stop-opacity": "0.35" })
    );
    trailGrad.appendChild(
      svgEl("stop", { offset: "50%", "stop-color": "#d4e5ae", "stop-opacity": "0.95" })
    );
    trailGrad.appendChild(
      svgEl("stop", { offset: "100%", "stop-color": "#ffffff", "stop-opacity": "1" })
    );
    defs.appendChild(trailGrad);

    const orbGrad = svgEl("radialGradient", { id: "tiHexOrbGrad" });
    orbGrad.appendChild(
      svgEl("stop", { offset: "0%", "stop-color": "#ffffff", "stop-opacity": "1" })
    );
    orbGrad.appendChild(
      svgEl("stop", { offset: "38%", "stop-color": "#d4e5ae", "stop-opacity": "0.95" })
    );
    orbGrad.appendChild(
      svgEl("stop", { offset: "100%", "stop-color": "#d4e5ae", "stop-opacity": "0" })
    );
    defs.appendChild(orbGrad);

    const glowFilter = svgEl("filter", {
      id: "tiHexOrbGlow",
      x: "-80%",
      y: "-80%",
      width: "260%",
      height: "260%",
    });
    glowFilter.appendChild(
      svgEl("feGaussianBlur", { stdDeviation: "3.5", result: "blur" })
    );
    const merge = svgEl("feMerge");
    merge.appendChild(svgEl("feMergeNode", { in: "blur" }));
    merge.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
    glowFilter.appendChild(merge);
    defs.appendChild(glowFilter);

    svg.appendChild(defs);

    // 1. Wireframe structure: outer hex, inner hex, 6 full radial spokes
    const wireGroup = svgEl("g", { "aria-hidden": "true" });
    const outerPts = ANGLES_DEG.map((_, i) => {
      const n = NODE_MAP[`o${i}`];
      return `${n.x},${n.y}`;
    }).join(" ");
    wireGroup.appendChild(
      svgEl("polygon", {
        points: outerPts,
        class: "ti-hex-wire ti-hex-wire-outer",
      })
    );

    const innerPts = ANGLES_DEG.map((_, i) => {
      const n = NODE_MAP[`i${i}`];
      return `${n.x},${n.y}`;
    }).join(" ");
    wireGroup.appendChild(
      svgEl("polygon", { points: innerPts, class: "ti-hex-wire" })
    );

    for (let i = 0; i < 6; i += 1) {
      const outer = NODE_MAP[`o${i}`];
      wireGroup.appendChild(
        svgEl("line", {
          x1: CX,
          y1: CY,
          x2: outer.x,
          y2: outer.y,
          class: "ti-hex-wire",
        })
      );
    }
    svg.appendChild(wireGroup);

    // 2. Preview & active travel paths
    const previewPath = document.createElementNS(SVG_NS, "path");
    previewPath.setAttribute("class", "ti-hex-preview-path");
    previewPath.setAttribute("d", "");
    previewPath.setAttribute("aria-hidden", "true");

    const travelPath = document.createElementNS(SVG_NS, "path");
    travelPath.setAttribute("class", "ti-hex-travel-path");
    travelPath.setAttribute("d", "");
    travelPath.setAttribute("filter", "url(#tiHexOrbGlow)");
    travelPath.setAttribute("aria-hidden", "true");

    svg.appendChild(previewPath);
    svg.appendChild(travelPath);

    // 3. Ripple layer (per node)
    const rippleLayer = svgEl("g", { "aria-hidden": "true" });
    const rippleEls = {};
    NODES.forEach((node) => {
      const r = svgEl("circle", {
        cx: node.x,
        cy: node.y,
        r: 6,
        class: "ti-hex-ripple",
      });
      rippleEls[node.id] = r;
      rippleLayer.appendChild(r);
    });
    svg.appendChild(rippleLayer);

    // 4. Intersection nodes
    const nodesLayer = svgEl("g");
    const nodeGroups = {};

    NODES.forEach((node) => {
      const g = svgEl("g", {
        class: `ti-hex-node ti-hex-node--${node.kind}`,
        tabindex: "0",
        role: "link",
        "data-node-id": node.id,
        "aria-label": `${node.title} (${node.ring})`,
      });

      g.appendChild(
        svgEl("circle", {
          cx: node.x,
          cy: node.y,
          r: 17,
          class: "ti-hex-node-hit",
        })
      );

      g.appendChild(
        svgEl("circle", {
          cx: node.x,
          cy: node.y,
          r: node.kind === "center" ? 11 : 9,
          class: "ti-hex-node-halo",
        })
      );

      g.appendChild(
        svgEl("circle", {
          cx: node.x,
          cy: node.y,
          r: node.kind === "center" ? 6.2 : node.kind === "inner" ? 5 : 5.4,
          class: "ti-hex-node-dot",
        })
      );

      const label = svgEl("text", {
        x: node.x + node.labelDx,
        y: node.y + node.labelDy,
        "text-anchor": node.anchor,
        class: "ti-hex-node-label",
        style:
          "paint-order: stroke fill; stroke: #102b24; stroke-width: 4.5px; stroke-linejoin: round;",
      });
      label.textContent = node.label;
      g.appendChild(label);

      nodeGroups[node.id] = g;
      nodesLayer.appendChild(g);
    });
    svg.appendChild(nodesLayer);

    // 5. Light ball orb
    const orbGroup = svgEl("g", {
      class: "ti-hex-orb",
      transform: `translate(${NODE_MAP[activeNodeId].x}, ${NODE_MAP[activeNodeId].y})`,
      "aria-hidden": "true",
    });
    orbGroup.appendChild(
      svgEl("circle", {
        cx: 0,
        cy: 0,
        r: 13,
        fill: "url(#tiHexOrbGrad)",
        filter: "url(#tiHexOrbGlow)",
      })
    );
    orbGroup.appendChild(
      svgEl("circle", {
        cx: 0,
        cy: 0,
        r: 4.2,
        fill: "#ffffff",
      })
    );
    svg.appendChild(orbGroup);

    stage.appendChild(svg);
    root.appendChild(panel);
    root.appendChild(trigger);
    document.body.appendChild(root);

    // Fires the expanding CSS ripple ring animation on a given node
    const triggerRipple = (nodeId) => {
      const r = rippleEls[nodeId];
      if (!r) return;
      r.classList.remove("is-firing");
      void r.getBoundingClientRect();
      r.classList.add("is-firing");
    };

    // Updates active node highlight and header/trigger labels
    const syncActiveUi = () => {
      Object.entries(nodeGroups).forEach(([id, g]) => {
        g.classList.toggle("is-active", id === activeNodeId);
        g.classList.remove("is-target", "is-passed");
      });
      const active = NODE_MAP[activeNodeId];
      triggerLabel.textContent = active.label;
      activeNameEl.textContent = active.title;
      ringBadgeEl.textContent = active.ring;
    };

    // Draws the dashed route preview line and hop path when hovering/focusing a node
    const showRoutePreview = (targetId) => {
      if (isAnimating) return;
      const target = NODE_MAP[targetId];
      if (!target) return;

      const pathIds = findShortestPath(activeNodeId, targetId);
      if (pathIds.length > 1) {
        previewPath.setAttribute("d", pathDFromIds(pathIds));
        previewPath.classList.add("is-visible");
        routePathEl.textContent = pathIds
          .map((id) => NODE_MAP[id].label)
          .join(" → ");
      } else {
        previewPath.classList.remove("is-visible");
        routePathEl.textContent = "Current location";
      }

      routeTitleEl.textContent = target.title;
      ringBadgeEl.textContent = target.ring;
    };

    // Clears the route preview line and restores default footer instructions
    const clearRoutePreview = () => {
      if (isAnimating) return;
      previewPath.classList.remove("is-visible");
      routeTitleEl.textContent = "Select any intersection to travel";
      routePathEl.textContent = "Shortest-path pulse follows the grid lines";
      ringBadgeEl.textContent = NODE_MAP[activeNodeId].ring;
    };

    // Saves arrival state, then either smooth-scrolls (if on homepage) or navigates to the target page
    const executeNavigation = (targetNode) => {
      try {
        sessionStorage.setItem(STORAGE_ACTIVE, targetNode.id);
        sessionStorage.setItem(
          STORAGE_ARRIVAL,
          JSON.stringify({
            fromId: activeNodeId,
            toId: targetNode.id,
            ts: Date.now(),
          })
        );
      } catch (err) {
        // Ignore storage errors
      }

      activeNodeId = targetNode.id;
      syncActiveUi();

      // Same-page section jump when already on the homepage
      if (!targetNode.path && isHomepage()) {
        const hash = targetNode.hash || "#top";
        if (hash === "#top") {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        } else {
          const section = document.querySelector(hash);
          if (section) {
            section.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
              block: "start",
            });
          }
        }
        if (window.history && window.history.pushState) {
          window.history.pushState(null, "", hash);
        }
        routeTitleEl.textContent = `Arrived at ${targetNode.title}`;
        routePathEl.textContent = "Select another intersection to travel";
        ringBadgeEl.textContent = targetNode.ring;
        // On narrow mobile screens, close panel after scrolling so it doesn't cover content
        if (window.innerWidth <= 600) {
          setOpen(false);
        }
        return;
      }

      const dest = buildTargetUrl(targetNode).href;
      window.location.href = dest;
    };

    // Animates the glowing orb and trail along the shortest path, then calls `executeNavigation`
    const travelToNode = (targetId) => {
      const targetNode = NODE_MAP[targetId];
      if (!targetNode || isAnimating) return;

      const pathIds = findShortestPath(activeNodeId, targetId);
      const routeNames = pathIds.map((id) => NODE_MAP[id].label).join(" → ");

      if (prefersReducedMotion || pathIds.length <= 1) {
        triggerRipple(targetId);
        executeNavigation(targetNode);
        return;
      }

      isAnimating = true;
      previewPath.classList.remove("is-visible");
      Object.values(nodeGroups).forEach((g) =>
        g.classList.remove("is-target", "is-passed")
      );
      nodeGroups[targetId].classList.add("is-target");

      routeTitleEl.textContent = `Routing to ${targetNode.title}…`;
      routePathEl.textContent = routeNames;
      ringBadgeEl.textContent = `${pathIds.length - 1} ${
        pathIds.length - 1 === 1 ? "hop" : "hops"
      }`;

      const d = pathDFromIds(pathIds);
      travelPath.setAttribute("d", d);
      const totalLength = travelPath.getTotalLength();

      travelPath.style.strokeDasharray = `${totalLength}`;
      travelPath.style.strokeDashoffset = `${totalLength}`;
      travelPath.classList.add("is-animating");
      orbGroup.classList.add("is-animating");

      // Precompute cumulative distance at each intersection along the path
      const cumDist = [0];
      for (let i = 1; i < pathIds.length; i += 1) {
        const prevPt = NODE_MAP[pathIds[i - 1]];
        const curPt = NODE_MAP[pathIds[i]];
        cumDist.push(
          cumDist[i - 1] + Math.hypot(curPt.x - prevPt.x, curPt.y - prevPt.y)
        );
      }

      let nextVertexIdx = 1;
      triggerRipple(pathIds[0]);

      const duration = Math.min(620, Math.max(340, totalLength * 1.45));
      const startTime = performance.now();

      const tick = (now) => {
        const raw = Math.min(1, (now - startTime) / duration);
        const eased = easeInOutCubic(raw);
        const dist = totalLength * eased;

        const pt = travelPath.getPointAtLength(dist);
        orbGroup.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
        travelPath.style.strokeDashoffset = `${Math.max(0, totalLength - dist)}`;

        while (
          nextVertexIdx < pathIds.length &&
          dist >= cumDist[nextVertexIdx] - 2
        ) {
          const passedId = pathIds[nextVertexIdx];
          nodeGroups[passedId].classList.add("is-passed");
          triggerRipple(passedId);
          nextVertexIdx += 1;
        }

        if (raw < 1) {
          activeRaf = requestAnimationFrame(tick);
        } else {
          activeRaf = 0;
          window.setTimeout(() => {
            travelPath.classList.remove("is-animating");
            orbGroup.classList.remove("is-animating");
            isAnimating = false;
            executeNavigation(targetNode);
          }, 150);
        }
      };

      activeRaf = requestAnimationFrame(tick);
    };

    // Opens or closes the hex navigation panel (cancelling any in-flight animation on close)
    const setOpen = (open) => {
      if (open) {
        panel.hidden = false;
        requestAnimationFrame(() => {
          root.classList.add("is-open");
        });
        trigger.setAttribute("aria-expanded", "true");
        syncActiveUi();
      } else {
        if (activeRaf) {
          cancelAnimationFrame(activeRaf);
          activeRaf = 0;
        }
        isAnimating = false;
        travelPath.classList.remove("is-animating");
        orbGroup.classList.remove("is-animating");
        root.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        clearRoutePreview();
        window.setTimeout(() => {
          if (!root.classList.contains("is-open")) {
            panel.hidden = true;
          }
        }, 260);
      }
    };

    // Event wiring
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!root.classList.contains("is-open"));
    });

    closeBtn.addEventListener("click", () => {
      setOpen(false);
      trigger.focus();
    });

    document.addEventListener("click", (e) => {
      if (
        root.classList.contains("is-open") &&
        e.target instanceof Node &&
        !root.contains(e.target)
      ) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && root.classList.contains("is-open")) {
        setOpen(false);
        trigger.focus();
      }
    });

    NODES.forEach((node) => {
      const g = nodeGroups[node.id];
      g.addEventListener("mouseenter", () => showRoutePreview(node.id));
      g.addEventListener("mouseleave", clearRoutePreview);
      g.addEventListener("focus", () => showRoutePreview(node.id));
      g.addEventListener("blur", clearRoutePreview);
      g.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        travelToNode(node.id);
      });
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          travelToNode(node.id);
        }
      });
    });

    // If arriving from a cross-page hex jump, show a welcome note if panel opens
    try {
      const rawArrival = sessionStorage.getItem(STORAGE_ARRIVAL);
      if (rawArrival) {
        const arrival = JSON.parse(rawArrival);
        if (
          arrival &&
          Date.now() - arrival.ts < 4000 &&
          NODE_MAP[arrival.fromId] &&
          NODE_MAP[arrival.toId]
        ) {
          routeTitleEl.textContent = `Arrived at ${NODE_MAP[arrival.toId].title}`;
          routePathEl.textContent = `From ${NODE_MAP[arrival.fromId].label} → ${NODE_MAP[arrival.toId].label}`;
        }
        sessionStorage.removeItem(STORAGE_ARRIVAL);
      }
    } catch (err) {
      // Ignore storage errors
    }

    syncActiveUi();
  };

  // Initialize once the DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHexNav);
  } else {
    initHexNav();
  }
})();
