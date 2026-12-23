{
  const $ = id => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const ICONS = {
    // Product logos from Simple Icons (CC0). Trademarks belong to their owners.
    odoo: '<path class="logo odoo" transform="translate(-9.6 -11.4) scale(2.8)" d="M21.1002 15.7957c-1.6015 0-2.8997-1.2983-2.8997-2.8998s1.2983-2.8997 2.8997-2.8997c1.6015 0 2.8998 1.2982 2.8998 2.8997 0 1.5999-1.2979 2.8998-2.8998 2.8998zm0-1.2c.9388.0006 1.7003-.7601 1.7008-1.6989.0004-.9388-.7602-1.7003-1.699-1.7007h-.0018c-.9388.0004-1.6994.7619-1.699 1.7007.0005.9381.761 1.6985 1.699 1.699zm-6.0655 1.2c-1.6014 0-2.8997-1.2983-2.8997-2.8998s1.2983-2.8997 2.8997-2.8997c1.6015 0 2.8998 1.2982 2.8998 2.8997 0 1.5999-1.2999 2.8998-2.8998 2.8998zm0-1.2c.9389.0006 1.7003-.7601 1.7008-1.6989.0005-.9388-.7602-1.7003-1.699-1.7007h-.0018c-.9388.0004-1.6994.7619-1.699 1.7007.0005.9381.761 1.6985 1.699 1.699zM11.865 12.858c0 1.6199-1.2979 2.9378-2.8977 2.9378s-2.8998-1.314-2.8998-2.9358 1.1799-2.8597 2.8998-2.8597c.6359 0 1.2239.134 1.6998.484v-1.68a.6.6 0 0 1 1.2 0v4.0537h-.002zm-2.8977 1.7399c.9388.0005 1.7002-.7602 1.7007-1.699.0005-.9388-.7602-1.7003-1.699-1.7007h-.0017c-.9389.0004-1.6995.7619-1.699 1.7007.0004.9381.7608 1.6985 1.699 1.699zm-6.0675 1.1979C1.2983 15.7957 0 14.4974 0 12.8959s1.2983-2.8997 2.8998-2.8997 2.8997 1.2982 2.8997 2.8997c0 1.5999-1.2999 2.8998-2.8997 2.8998zm0-1.2c.9388.0006 1.7002-.7601 1.7007-1.699.0005-.9387-.7602-1.7002-1.699-1.7006h-.0017c-.9388.0004-1.6995.7619-1.699 1.7007.0004.9381.7608 1.6985 1.699 1.699z"/>',
    n8n: '<path class="logo n8n" transform="scale(2)" d="M21.4737 5.6842c-1.1772 0-2.1663.8051-2.4468 1.8947h-2.8955c-1.235 0-2.289.893-2.492 2.111l-.1038.623a1.263 1.263 0 0 1-1.246 1.0555H11.289c-.2805-1.0896-1.2696-1.8947-2.4468-1.8947s-2.1663.8051-2.4467 1.8947H4.973c-.2805-1.0896-1.2696-1.8947-2.4468-1.8947C1.1311 9.4737 0 10.6047 0 12s1.131 2.5263 2.5263 2.5263c1.1772 0 2.1663-.8051 2.4468-1.8947h1.4223c.2804 1.0896 1.2696 1.8947 2.4467 1.8947 1.1772 0 2.1663-.8051 2.4468-1.8947h1.0008a1.263 1.263 0 0 1 1.2459 1.0555l.1038.623c.203 1.218 1.257 2.111 2.492 2.111h.3692c.2804 1.0895 1.2696 1.8947 2.4468 1.8947 1.3952 0 2.5263-1.131 2.5263-2.5263s-1.131-2.5263-2.5263-2.5263c-1.1772 0-2.1664.805-2.4468 1.8947h-.3692a1.263 1.263 0 0 1-1.246-1.0555l-.1037-.623A2.52 2.52 0 0 0 13.9607 12a2.52 2.52 0 0 0 .821-1.4794l.1038-.623a1.263 1.263 0 0 1 1.2459-1.0555h2.8955c.2805 1.0896 1.2696 1.8947 2.4468 1.8947 1.3952 0 2.5263-1.131 2.5263-2.5263s-1.131-2.5263-2.5263-2.5263m0 1.2632a1.263 1.263 0 0 1 1.2631 1.2631 1.263 1.263 0 0 1-1.2631 1.2632 1.263 1.263 0 0 1-1.2632-1.2632 1.263 1.263 0 0 1 1.2632-1.2631M2.5263 10.7368A1.263 1.263 0 0 1 3.7895 12a1.263 1.263 0 0 1-1.2632 1.2632A1.263 1.263 0 0 1 1.2632 12a1.263 1.263 0 0 1 1.2631-1.2632m6.3158 0A1.263 1.263 0 0 1 10.1053 12a1.263 1.263 0 0 1-1.2632 1.2632A1.263 1.263 0 0 1 7.579 12a1.263 1.263 0 0 1 1.2632-1.2632m10.1053 3.7895a1.263 1.263 0 0 1 1.2631 1.2632 1.263 1.263 0 0 1-1.2631 1.2631 1.263 1.263 0 0 1-1.2632-1.2631 1.263 1.263 0 0 1 1.2632-1.2632"/>',
    // Two-tone pictograms on a 48 grid: a = main, b = accent, w = cut-out.
    book: '<path class="logo zoho" d="M12 3h27a3 3 0 0 1 3 3v36a3 3 0 0 1-3 3H12a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6z"/><path class="w" d="M12 36h26v5H12a2.500 2.500 0 0 1 0-5z"/><rect class="w" x="15" y="10" width="20" height="4" rx="1"/><rect class="w" x="15" y="18" width="8" height="4" rx="1"/><rect class="w" x="27" y="18" width="8" height="4" rx="1"/><rect class="w" x="15" y="26" width="8" height="4" rx="1"/><rect class="w" x="27" y="26" width="8" height="4" rx="1"/>',
    spark: '<rect class="b" x="1" y="22" width="6" height="12" rx="3"/><rect class="b" x="41" y="22" width="6" height="12" rx="3"/><path class="b" d="M22.500 6h3v8h-3z"/><circle class="b" cx="24" cy="5" r="4"/><rect class="a" x="6" y="12" width="36" height="32" rx="10"/><circle class="w" cx="17" cy="26" r="4"/><circle class="w" cx="31" cy="26" r="4"/><rect class="w" x="16" y="35" width="16" height="3.500" rx="1.750"/>',
    chart: '<rect class="a" x="2" y="5" width="44" height="32" rx="6"/><path class="a" d="M18 36h12l2 9H16z"/><rect class="w" x="9" y="22" width="6" height="9" rx="1.500"/><rect class="w" x="18" y="17" width="6" height="14" rx="1.500"/><rect class="b" x="27" y="11" width="6" height="20" rx="1.500"/><rect class="w" x="36" y="19" width="5" height="12" rx="1.500"/>'
  };

  /* ---------- Wires between nodes ---------- */
  // Every wire joins a side node to the hub; `out` wires leave the hub.
  function wire(box, hub, sides) {
    const svg = box.querySelector(".wires");
    svg.innerHTML = sides.map((s, i) => `<path></path><path class="pulse" pathLength="100" style="--d:${(s.out ? -1.3 : 0) - i * .37}s"></path>`).join("");
    const paths = svg.querySelectorAll("path");
    const draw = () => {
      const hx = hub.offsetLeft, hy = hub.offsetTop, hw = hub.offsetWidth / 2;
      sides.forEach((s, i) => {
        const n = s.el, dir = n.offsetLeft < hx ? 1 : -1;
        const a = [n.offsetLeft + dir * n.offsetWidth / 2, n.offsetTop], b = [hx - dir * hw, hy + (n.offsetTop - hy) * .18];
        const [p, q] = s.out ? [b, a] : [a, b], mid = (p[0] + q[0]) / 2;
        const d = `M${p}C${mid},${p[1]} ${mid},${q[1]} ${q}`;
        paths[i * 2].setAttribute("d", d);
        paths[i * 2 + 1].setAttribute("d", d);
      });
    };
    const ro = new ResizeObserver(draw);
    ro.observe(box);
    draw();
  }

  /* ---------- Hero name: letters stretch toward the pointer ---------- */
  const name = $("name");
  let n = 0;
  name.querySelectorAll(".word").forEach(w => {
    w.innerHTML = [...w.textContent].map(c => `<i aria-hidden="true" style="--i:${n++}">${c}</i>`).join("");
  });
  const letters = [...name.querySelectorAll("i")];
  if (!calm.matches && matchMedia("(hover: hover)").matches) {
    const width = letters.map(() => 85);
    let px = null, raf = 0;
    const step = () => {
      raf = 0;
      let moving = false;
      const spots = letters.map(l => { const r = l.getBoundingClientRect(); return r.left + r.width / 2; });
      letters.forEach((l, i) => {
        const target = px === null ? 85 : 78 + 52 * Math.exp(-(((spots[i] - px) / 130) ** 2));
        width[i] += (target - width[i]) * .16;
        if (Math.abs(target - width[i]) > .4) moving = true;
        l.style.setProperty("--w", width[i].toFixed(1));
      });
      if (moving) raf = requestAnimationFrame(step);
    };
    const kick = x => { px = x; if (!raf) raf = requestAnimationFrame(step); };
    name.addEventListener("pointermove", e => kick(e.clientX));
    name.addEventListener("pointerleave", () => kick(null));
  }

  /* ---------- Hero orbit ---------- */
  // The icons circle the portrait. Whichever is at the bottom is highlighted and explained under the canvas.
  const hero = $("heroFlow"), count = SYSTEMS.length, GAP = Math.PI * 2 / count, LAP = 28;
  hero.innerHTML = `<svg class="wires" aria-hidden="true"><ellipse class="ring"/>${SYSTEMS.map((s, i) => `<path></path><path class="pulse" pathLength="100" style="--d:${-i * .5}s"></path>`).join("")}</svg>
    <div class="node me" style="--x:50%;--y:50%"><img src="assets/portrait.jpg" width="600" height="600" alt="Portrait of Naitik Vithalani"></div>` +
    SYSTEMS.map(s => `<button type="button" class="node" aria-pressed="false" aria-label="${s.name}" title="${s.name}" style="--x:50%;--y:50%"><svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[s.icon]}</svg></button>`).join("");
  const nodes = [...hero.querySelectorAll("button")], lines = [...hero.querySelectorAll(".wires path")], ring = hero.querySelector(".ring");

  let turn = 0, goal = null, current = -1, playing = !calm.matches, hovering = false, visible = true;
  let size = null;
  const measure = () => {
    const r = nodes[0].offsetWidth / 2, w = hero.clientWidth, h = hero.clientHeight, ry = h / 2 - r * 1.12 - 8;
    size = { r, w, h, ry, rx: Math.min(w / 2 - r * 1.12 - 8, ry * 1.55), hub: hero.querySelector(".me").offsetWidth / 2 };
    for (const [k, v] of Object.entries({ cx: w / 2, cy: h / 2, rx: size.rx, ry })) ring.setAttribute(k, v);
  };
  const place = () => {
    nodes.forEach((b, i) => {
      const a = Math.PI / 2 + turn - i * GAP, x = Math.cos(a) * size.rx, y = Math.sin(a) * size.ry;
      b.style.translate = `calc(-50% + ${x.toFixed(2)}px) calc(-50% + ${y.toFixed(2)}px)`;
      const len = Math.hypot(x, y) || 1, at = d => `${(size.w / 2 + x / len * d).toFixed(1)},${(size.h / 2 + y / len * d).toFixed(1)}`;
      const d = `M${at(size.hub)}L${at(len - size.r)}`;
      lines[i * 2].setAttribute("d", d);
      lines[i * 2 + 1].setAttribute("d", d);
    });
    const k = ((Math.round(turn / GAP) % count) + count) % count;
    if (k === current) return;
    current = k;
    nodes.forEach((b, i) => { b.classList.toggle("on", i === k); b.setAttribute("aria-pressed", i === k); lines[i * 2].classList.toggle("hot", i === k); });
    $("fact").textContent = SYSTEMS[k].fact;
    if (!calm.matches) $("fact").animate([{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "ease-out" });
  };
  const setPlaying = on => {
    playing = on;
    document.body.classList.toggle("paused", !on);
    $("play").setAttribute("aria-label", on ? "Pause the animation" : "Play the animation");
    $("play").innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${on ? "M3 2h4v12H3zM9 2h4v12H9z" : "M4 2l10 6-10 6z"}"/></svg>`;
  };

  let last = 0;
  const orbit = now => {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    if (goal !== null) {
      turn += (goal - turn) * Math.min(1, dt * 6);
      if (Math.abs(goal - turn) < .002) { turn = goal; goal = null; }
      place();
    } else if (playing && !hovering && visible) {
      turn += dt * Math.PI * 2 / LAP;
      place();
    }
    requestAnimationFrame(orbit);
  };

  // Choosing an icon brings it to the bottom by the shorter way round and stops there.
  nodes.forEach((b, i) => b.addEventListener("click", () => {
    let away = (i * GAP - turn) % (Math.PI * 2);
    if (away > Math.PI) away -= Math.PI * 2;
    if (away < -Math.PI) away += Math.PI * 2;
    setPlaying(false);
    if (calm.matches) { turn += away; place(); } else goal = turn + away;
  }));
  $("play").addEventListener("click", () => { goal = null; setPlaying(!playing); });
  hero.addEventListener("pointerenter", e => hovering = e.pointerType === "mouse");
  hero.addEventListener("pointerleave", () => hovering = false);
  const seen = new IntersectionObserver(([e]) => visible = e.isIntersecting);
  seen.observe(hero);
  const fit = new ResizeObserver(() => { measure(); place(); });
  fit.observe(hero);
  measure();
  place();
  setPlaying(playing);
  requestAnimationFrame(orbit);

  /* ---------- World map ---------- */
  const W = 1240, STEP = W / 140, H = 52 * STEP;
  const spot = ([lon, lat]) => [((lon + 168) / 2.5 + .5) * STEP, ((74 - lat) / 2.5 + .5) * STEP];
  let dots = "";
  LAND.forEach((hex, r) => {
    [...hex].map(h => parseInt(h, 16).toString(2).padStart(4, "0")).join("").split("").forEach((bit, c) => {
      if (bit === "1") dots += `M${((c + .5) * STEP).toFixed(1)} ${((r + .5) * STEP).toFixed(1)}h0`;
    });
  });
  const home = spot(HOME);
  const arcs = PLACES.filter(p => p.at !== HOME).map((p, i) => {
    const q = spot(p.at), lift = Math.hypot(q[0] - home[0], q[1] - home[1]) * .32;
    const d = `M${home}Q${(home[0] + q[0]) / 2},${Math.max(-10, (home[1] + q[1]) / 2 - lift)} ${q}`;
    return `<g><path class="arc" d="${d}"/><path class="spark" pathLength="100" style="--d:${-i * .6}s" d="${d}"/></g>`;
  }).join("");
  $("map").innerHTML = `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="World map with lines from Vadodara, India to the project countries"><path class="land" d="${dots}"/>${arcs}</svg>` +
    PLACES.map(p => { const [x, y] = spot(p.at); return `<div class="pin ${p.cls}" style="left:${x / W * 100}%;top:${y / H * 100}%"><span>${p.name}</span></div>`; }).join("");

  /* ---------- Cases ---------- */
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  $("cases").innerHTML = CASES.map((c, i) => {
    const [ins, hub, outs] = c.flow;
    const col = (list, x) => list.map((t, k) => `<div class="node side-node" style="--x:${x}%;--y:${14 + k * 36}%">${esc(t)}</div>`).join("");
    return `<article class="case ${["a", "b", "c"][i % 3]}" style="--k:${i}">
      <div>
        <p class="where">${esc(c.sector)} · ${esc(c.place)}</p>
        <h3>${esc(c.title)}</h3>
        <p class="need">${esc(c.need)}</p>
        <ul>${c.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
      </div>
      <div class="side">
        <div class="sizes">${c.sizes.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
        <div class="flow"><svg class="wires" aria-hidden="true"></svg>${col(ins, 15.5)}<div class="node hub" style="--x:50%;--y:50%">${hub}</div>${col(outs, 84.5)}</div>
      </div>
    </article>`;
  }).join("");
  const cards = [...document.querySelectorAll(".case")];
  cards.forEach(card => wire(card.querySelector(".flow"), card.querySelector(".hub"), [...card.querySelectorAll(".side-node")].map((el, k) => ({ el, out: k > 2 }))));


  /* ---------- Skills, experience, certificates ---------- */
  $("skillGrid").innerHTML = SKILLS.map(s => `<div class="skill" style="--move:${s.move}"><svg viewBox="0 0 72 72" aria-hidden="true">${s.art}</svg><h3>${s.name}</h3><ul>${s.list.map(l => `<li>${l}</li>`).join("")}</ul></div>`).join("");

  const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  const today = new Date(), now = [today.getFullYear(), today.getMonth() + 1];
  const num = ([y, m]) => y + (m - 1) / 12;
  const T0 = 2014, T1 = Math.max(2027, now[0] + 1), pct = v => (v - T0) / (T1 - T0) * 100;
  for (let y = T0; y < T1; y += 3) $("axis").insertAdjacentHTML("beforeend", `<span style="left:${pct(y)}%">${y}</span>`);
  const label = d => `${MONTHS[d[1] - 1]} ${d[0]}`;
  $("jobs").innerHTML = JOBS.map(j => {
    const a = num(j.from), b = num(j.to || now);
    return `<li class="job"><div><h3>${j.role}</h3><p>${j.org}</p><p>${label(j.from)} – ${j.to ? label(j.to) : "present"} · ${j.place}</p></div>
      <div><div class="track" aria-hidden="true"><i style="--l:${pct(a)}%;--n:${pct(b) - pct(a)}%"></i></div><ul>${j.did.map(d => `<li>${d}</li>`).join("")}</ul></div></li>`;
  }).join("");

  $("certGrid").innerHTML = CERTS.map(c => `<article class="cert${c.key ? " key" : ""}"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linejoin="round" aria-hidden="true"><path d="M13 24l-3 13 10-5 10 5-3-13"/><circle cx="20" cy="15" r="12"/><path d="M15 15l4 4 7-8" stroke-linecap="round"/></svg>
    <h3>${c.name}</h3><p>${c.by}</p>${c.url ? `<a href="${c.url}" target="_blank" rel="noopener" aria-label="Verify ${c.name}">Verify</a>` : ""}</article>`).join("");
  if (!calm.matches && matchMedia("(hover: hover)").matches) document.querySelectorAll(".cert").forEach(c => {
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 14 + "deg");
      c.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 14 + "deg");
    });
    c.addEventListener("pointerleave", () => { c.style.setProperty("--ry", "0deg"); c.style.setProperty("--rx", "0deg"); });
  });

  /* ---------- Contact ---------- */
  $("copy").addEventListener("click", async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText("naitikvithlani@gmail.com"); b.textContent = "Email address copied"; }
    catch { b.textContent = "Copy failed, select it above"; }
    setTimeout(() => b.textContent = "Copy email address", 2500);
  });
}
