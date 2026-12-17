{
  const all = (s, r = document) => [...r.querySelectorAll(s)], one = (s) => document.querySelector(s);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const onceSeen = (el, run) => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); run(); } }, { threshold: .35 }); o.observe(el); };

  // Home: a terminal or a desk shows the chapter being read
  const steps = all(".steps > li"), scene = one(".scene");
  if (steps.length) {
    const c=(k,t)=>`<b style="color:${k}">${t}</b>`,G="var(--a3)",B="var(--a0)",Y="var(--a1)",P="var(--a2)",S="#a5a9ab";
const scr=[["cat electronics.sig",[c(B,"  .-.       .-.       .-.\n /   \\     /   \\     /   \\\n/     \\   /     \\   /     \\\n       `-'       `-'"),"",c(B,"  __    __    __    __\n_|  |__|  |__|  |__|  |__"),"",c(S,"analog in, digital out")]],
["python manage.py runserver",[c(S,"Starting development server..."),"",`${c(Y,"GET ")} /orders/     ${c(G,"200")}`,`${c(Y,"POST")} /orders/     ${c(G,"201")}`,`${c(Y,"GET ")} /orders/42/  ${c(G,"200")}`,"",c(S,"works on my machine")]],
["kubectl get pods",[c(S,"NAME      READY   STATUS"),`web       1/1     ${c(G,"Running")}`,`api       1/1     ${c(G,"Running")}`,`worker    0/1     ${c(P,"CrashLoopBackOff")}`,"",c(S,"# more memory, then try again"),`worker    1/1     ${c(G,"Running")}`]],
["vllm serve llama-3.1-8b",[c(S,"Loading model..."),c(G,"Ready"),"",`${c(B,"you")}    what can I cook with eggs`,"       and rice?",`${c(G,"model")}  Egg fried rice. It takes`,"       about ten minutes.","",c(S,"# still learning")]]];
    const HOLD=4200,list=one(".steps"),phone=matchMedia("(max-width: 619px)"),names=["Terminal","Desk"],drawing=one(".desk").innerHTML;
    const words="I'm learning to run AI models".split(" "),PASS=1250,REST=2600,ease=(x)=>x<0?0:x>1?1:x*x*(3-2*x);
    // A small neural network: every time a signal crosses it, it writes the next word
    const network=(box)=>{const nodes=all(".nd",box).map((g)=>({l:+g.dataset.l,x:+g.dataset.x,y:+g.dataset.y,halo:g.children[0],core:g.children[2]})),layer=[0,1,2,3,4].map((l)=>nodes.filter((n)=>n.l===l)),paths=all(".route path",box),sparks=all(".sparks circle",box),line=all(".line",box)[0],cur=all(".cur",box)[0];
      let x=152;const spots=words.map((w)=>{const t=document.createElementNS("http://www.w3.org/2000/svg","text");t.textContent=w;line.append(t);const s={t,x,w:w.length*10.2};x+=s.w+10.2;return s});
      // Which nodes light up is different for every word
      const picks=words.map((_,w)=>layer.map((ns,l)=>l===4?[ns[(w*2+1)%3]]:ns.filter((_,i)=>(i*5+w*3+l*2)%ns.length<(l===0?2:3))));let was=-1;
      return(at)=>{const T=words.length*PASS,t=still?T+1:at%(T+REST),w=Math.min(words.length-1,Math.floor(t/PASS)),done=t>=T,u=done?1:t/PASS-w,front=u/.7*4;
        if(w!==was){was=w;paths.forEach((p,l)=>p.setAttribute("d",picks[w][l].map((a)=>picks[w][l+1].map((b)=>`M${a.x} ${a.y}L${b.x} ${b.y}`).join("")).join("")))}
        nodes.forEach((n)=>{const hit=picks[w][n.l].includes(n),d=front-n.l,wave=done?.5+.5*Math.sin((t-T)/260-n.l*1.1):0,k=done?(still?.8:.3+.6*wave):hit&&d>-.25?Math.max(0,d<0?1+d*4:1-Math.max(0,d-.6)*.55):0;n.core.setAttribute("opacity",(.28+.72*k).toFixed(2));n.halo.setAttribute("opacity",(.3*k).toFixed(2))});
        paths.forEach((p,l)=>{const d=front-l;p.setAttribute("opacity",done||d<0?0:Math.max(0,d<1?.75*d:.75-(d-1)*.4).toFixed(2))});
        const l=Math.floor(front);sparks.forEach((s,i)=>{if(done||l>3){s.setAttribute("opacity",0);return}const A=picks[w][l],B=picks[w][l+1],a=A[i%A.length],b=B[(i+(i>>1))%B.length],f=ease(front-l);s.setAttribute("opacity",1);s.setAttribute("cx",a.x+(b.x-a.x)*f);s.setAttribute("cy",a.y+(b.y-a.y)*f)});
        let end=spots[0].x-12;spots.forEach((s,i)=>{const f=done||i<w?1:i>w?0:ease((u-.7)/.28),o=picks[i][4][0];s.t.setAttribute("opacity",f&&Math.min(1,f*2));s.t.setAttribute("x",o.x-s.w/2+(s.x-o.x+s.w/2)*f);s.t.setAttribute("y",o.y+(77-o.y)*f);if(f>.6)end=s.x+s.w});
        cur.setAttribute("x",end+6);cur.setAttribute("opacity",done&&!still&&Math.floor(t/450)%2?0:1)}};
    // The picture. It can show all four chapters
    const picture=(box,only)=>{let kind=0,now=only??0,at=0,key="",net=null;
      const build=()=>{key="";at=0;if(kind===0)box.innerHTML='<div class="term"></div>';else{box.innerHTML=drawing.replace(/osc/g,"osc"+(only??""));if(only!=null)all(".sc",box).forEach((s,i)=>{if(i!==only)s.remove()});net=all(".net",box)[0]&&network(all(".net",box)[0])}show()};
      const show=()=>{if(kind===1)all(".sc",box).forEach((s,i)=>s.classList.toggle("on",only!=null||i===now));draw()};
      const draw=()=>{const q=still?1:Math.min(1,at/HOLD);
        if(kind===0){const [cmd,out]=scr[now],n=Math.floor(q*HOLD/50),lines=Math.max(0,Math.floor((q*HOLD-cmd.length*50-200)/230)),blink=!still&&Math.floor(performance.now()/500)%2,k=[now,Math.min(n,cmd.length),Math.min(lines,out.length),blink].join();if(k===key)return;key=k;box.firstChild.innerHTML=`${c(G,"sandhra")}:${c(B,"~")}$ ${cmd.slice(0,n)}${n<=cmd.length||blink?"\u258b":""}\n\n${out.slice(0,lines).join("\n")}`}
        else if(now===3&&net)net(at)};
      return{box,to:(i)=>{if(i===now)return;now=i;at=0;show()},use:(k)=>{kind=k;build()},step:(dt)=>{if(box.seen){at+=dt;draw()}}}};
    const eye=new IntersectionObserver((es)=>es.forEach((e)=>{e.target.seen=e.isIntersecting}),{threshold:.35});
    const main=picture(one(".view"));let pics=[main],kind=0;eye.observe(main.box);one(".desk").remove();
    const choose=(k)=>{kind=(k+names.length)%names.length;pics.forEach((p)=>p.use(kind));scene.classList.toggle("light",kind===1);list.classList.toggle("light",kind===1);return names[kind]};
    const space=()=>{const h=scene.offsetHeight;list.style.paddingBlock=phone.matches?"":`${Math.max(0,(h-steps[0].offsetHeight)/2)}px ${Math.max(0,(h-steps[3].offsetHeight)/2)}px`};
    // The picture changes when a chapter reaches its middle. On a phone the picture stays above the text
    const follow=()=>{const r=scene.getBoundingClientRect(),y=phone.matches?r.bottom+(innerHeight-r.bottom)*.3:r.top+r.height/2+16;let i=0;steps.forEach((s,k)=>{if(s.getBoundingClientRect().top<=y)i=k});steps.forEach((s,k)=>s.classList.toggle("now",k===i));main.to(i)};
    new ResizeObserver(()=>{space();follow()}).observe(list.parentElement);addEventListener("scroll",follow,{passive:true});
    let last=performance.now();const tick=(t)=>{const dt=Math.min(50,t-last);last=t;pics.forEach((p)=>p.step(dt));requestAnimationFrame(tick)};
    choose(document.documentElement.dataset.animation === "terminal" ? 0 : 1);space();follow();if(!still)requestAnimationFrame(tick);
  }

  // The links on the left start level with the middle of the intro. A light copy shows over the dark sections
  const rail = one(".rail"), hero = one(".hero");
  if (rail && hero) {
    const light = rail.cloneNode(true); light.classList.add("over"); light.setAttribute("aria-hidden", "true"); light.inert = true; rail.after(light);
    all("a", rail).forEach((a, i) => ["mouseenter", "mouseleave"].forEach((e) => a.addEventListener(e, () => light.children[i].classList.toggle("hot", e === "mouseenter"))));
    const place = () => { const r = hero.getBoundingClientRect(), y = Math.max(62, Math.min(r.top + scrollY + r.height / 2 - 22, innerHeight - 168)); [rail, light].forEach((n) => { n.style.top = `${y}px`; }); paint(); };
    const paint = () => { const y = light.offsetTop; light.style.clipPath = `path("M0 0${all(".hero, .foot").map((b) => { const r = b.getBoundingClientRect(); return `M-9 ${r.top - y}H60V${r.bottom - y + (b.matches(".foot") ? 999 : 0)}H-9Z`; }).join("")}")`; };
    addEventListener("scroll", paint, { passive: true }); addEventListener("resize", place); new ResizeObserver(place).observe(document.body); place();
  }

  // The CV page shows the PDF itself, so replacing the PDF in the repo is all it takes to update it
  let cvReady = null, cvPlay = 0;
  const cvFrame = one(".cv .frame");
  // A terminal opens the file: it types the command, then fills the bar while the PDF is getting ready
  const playOpening = () => new Promise((done) => {
    const me = ++cvPlay, load = one(".opening"), cmd = one(".opening .cmd"), bar = one(".opening u"), find = one(".opening .find"), text = "open cv.pdf", from = performance.now(); let ready = false;
    load.hidden = false; cvReady.finally(() => { ready = true; });
    const step = (now) => {
      if (me !== cvPlay) return; const t = now - from, full = Math.min(1, Math.max(0, t - 900) / 1300), p = ready ? full : Math.min(.9, full);
      cmd.textContent = text.slice(0, Math.floor(t / 70)); bar.style.width = `${Math.round((1 - (1 - p) ** 2) * 100)}%`; find.textContent = t < 900 ? "\u00a0" : p < 1 ? "finding the good parts..." : "here you go";
      if (p < 1 || t < 2550) requestAnimationFrame(step); else done();
    };
    requestAnimationFrame(step);
  });
  const openCv = async () => {
    const note = one(".cvnote"); note.classList.remove("show"); note.textContent = "Opening my CV"; cvFrame.classList.add("wait");
    cvReady ??= loadCv();
    try { await Promise.all([cvReady, playOpening()]); one(".opening").hidden = true; note.textContent = ""; cvFrame.classList.remove("wait"); }
    catch (e) { console.warn(e); cvReady = null; cvPlay++; one(".cv .pages").replaceChildren(); one(".opening").hidden = true; note.classList.add("show"); note.textContent = "The CV couldn't be shown here. Please use the Keep a copy button above."; }
  };
  const loadCv = async () => {
      const box = one(".cv .pages"), file = one(".cvbar a[download]").getAttribute("href");
      const lib = await import(new URL("pdfjs/pdf.js", document.baseURI)); lib.GlobalWorkerOptions.workerSrc = new URL("pdfjs/pdf.worker.js", document.baseURI).href;
      const got = await fetch(file, { cache: "no-cache" }); if (!got.ok) throw new Error(`CV file: ${got.status}`);
      const pdf = await lib.getDocument({ data: await got.arrayBuffer(), isEvalSupported: false }).promise;
      const fit = () => all(".sheet-page", box).forEach((p) => p.style.setProperty("--scale-factor", p.clientWidth / p.dataset.w));
      for (let n = 1; n <= pdf.numPages; n++) {
        const page = await pdf.getPage(n), v = page.getViewport({ scale: 1 }), div = document.createElement("div"), canvas = document.createElement("canvas"), text = document.createElement("div");
        div.className = "sheet-page"; div.dataset.w = v.width; div.style.aspectRatio = `${v.width} / ${v.height}`; text.className = "textLayer"; canvas.setAttribute("aria-hidden", "true"); div.append(canvas, text); box.append(div); fit();
        // Sharp enough for zooming in on a phone
        const big = page.getViewport({ scale: Math.min(2400, Math.max(1500, box.clientWidth * devicePixelRatio * 1.5)) / v.width }); canvas.width = big.width; canvas.height = big.height;
        await page.render({ canvasContext: canvas.getContext("2d"), viewport: big }).promise;
        await new lib.TextLayer({ textContentSource: page.streamTextContent(), container: text, viewport: v }).render();
        // Web and email addresses become links even if the PDF has them as plain text
        all("span", text).forEach((s) => { const t = s.textContent.trim(), url = /^https?:\/\/\S+$/.test(t) ? t : /^[^\s@]+@[^\s@]+\.[a-z]+$/i.test(t) ? `mailto:${t}` : ""; if (url) { const l = document.createElement("a"); l.href = url; l.target = "_blank"; l.rel = "noopener"; l.textContent = s.textContent; s.replaceChildren(l); } });
        (await page.getAnnotations()).filter((a) => a.url).forEach((a) => { const [x1, y1, x2, y2] = v.convertToViewportRectangle(a.rect), l = document.createElement("a"); l.href = a.url; l.target = "_blank"; l.rel = "noopener"; l.setAttribute("aria-label", a.url.replace("mailto:", "Email ")); l.style.cssText = `left:${Math.min(x1, x2) / v.width * 100}%;top:${Math.min(y1, y2) / v.height * 100}%;width:${Math.abs(x2 - x1) / v.width * 100}%;height:${Math.abs(y2 - y1) / v.height * 100}%`; div.append(l); });
      }
      new ResizeObserver(fit).observe(box); fit();
  };

  // Project stories and the CV open over the page, each with its own address such as #llm-serving
  const sheets = all(".sheet");
  if (sheets.length) {
    let back = null;
    const route = () => {
      const id = location.hash.slice(1), open = sheets.find((s) => s.dataset.id === id), was = sheets.find((s) => !s.hidden);
      if (open && !was) back = document.activeElement;
      sheets.forEach((s) => { s.hidden = s !== open; }); document.documentElement.classList.toggle("locked", !!open);
      all("body > .nav, body > .foot, .page").forEach((e) => { e.inert = !!open; });
      if (open) { if (id === "cv") openCv(); open.scrollTop = 0; open.tabIndex = -1; (id === "cv" ? open : open.querySelector(".shut")).focus({ preventScroll: true }); }
      else if (was) { if (back && back.focus) back.focus({ preventScroll: true }); if (id) document.getElementById(id)?.scrollIntoView(); }
    };
    addEventListener("hashchange", route); route();
    const shut = () => { const y = scrollY; history.replaceState(null, "", "#work"); route.call(); scrollTo({ top: y, behavior: "instant" }); };
    all(".shut").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); shut(); if (b.matches(".home")) scrollTo({ top: 0, behavior: "instant" }); })); addEventListener("keydown", (e) => { if (e.key === "Escape" && sheets.some((s) => !s.hidden)) shut(); });
  }

  // Project pages: light up the steps of a request, one after another
  const flow = one(".flow");
  if (flow) { const li = all("li", flow); if (still) li.forEach((x) => x.classList.add("lit")); else onceSeen(flow, () => { let i = -1; const t = () => { i = (i + 1) % (li.length + 2); li.forEach((x, k) => x.classList.toggle("lit", k <= i && i < li.length + 1)); }; t(); setInterval(t, 1100); }); }

  // Load test, from results/results.md in llm-serving-k8s
  const bars = one(".bars");
  if (bars) {
    const people = [1, 5, 10, 20, 40, 64], data = {
      rps: [[.71, 3.04, 5.12, 8.08, 12.2, 13], (v) => v === 13 ? "13.0" : v, "The same GPU answers far more people when it works on their questions together. After about 40, there is little left to gain."],
      p95: [[1.43, 1.61, 1.96, 2.47, 3.29, 4.99], (v) => v + " s", "Sharing has a price. This is how long it takes for 95% of replies to finish, and it climbs quickly after 40 people."],
      cost: [[.27, .062, .037, .024, .016, .015], (v) => "$" + v, "An idle GPU is expensive and a busy one is cheap. Cost per 1,000 replies, at the AWS hourly price I used ($0.684)."] };
    bars.innerHTML = people.map((p) => `<div${p === 40 ? ' class="best"' : ""}><b></b><i></i><span>${p}</span></div>`).join("");
    const cols = all("div", bars), draw = (k, flat) => { const [v, f, text] = data[k], top = Math.max(...v); cols.forEach((c, i) => { c.children[0].textContent = f(v[i]); c.children[1].style.height = flat ? 0 : `${Math.max(1, v[i] / top * 78)}%`; }); one("#loadnote").textContent = text; };
    draw("rps", true); let picked = false; onceSeen(bars, () => picked || draw("rps"));
    all("[data-load]").forEach((b) => b.addEventListener("click", () => { all("[data-load]").forEach((x) => x.setAttribute("aria-pressed", x === b)); picked = true; draw(b.dataset.load); }));
  }
  all(".spec").forEach((s) => onceSeen(s, () => all("i", s).forEach((i) => { i.style.width = i.dataset.w + "%"; })));

  // Where requests go when a second copy of the model starts
  const road = one("#road");
  if (road) {
    let smart = false, seen = false, t0 = performance.now(); const dots = Array.from({ length: 8 }, () => { const c = document.createElementNS("http://www.w3.org/2000/svg", "circle"); c.setAttribute("r", 7); c.setAttribute("fill", "var(--accent)"); road.append(c); return c; });
    const note = () => { one("#roadnote").textContent = smart ? "With a router that chooses for every request, the second copy answered 248 of 910 requests. That is about half of them from the moment it was ready." : "With a normal Kubernetes Service, the second copy answered 0 of 980 requests. It was running, healthy and completely ignored."; one("#two").setAttribute("opacity", smart ? 1 : .45); };
    const place = (now) => { dots.forEach((c, i) => { const p = still ? (i + .5) / 8 : ((now - t0) / 3200 + i / 8) % 1, turn = still ? i : Math.floor((now - t0) / 3200 + i / 8) + i, y2 = smart && turn % 2 ? 165 : 55; let x, y; if (p < .4) { x = 120 + p / .4 * 125; y = 110; } else { const q = (p - .4) / .6; x = 245 + q * 185; y = 110 + (y2 - 110) * (1 - Math.cos(Math.PI * Math.min(1, q * 1.3))) / 2; } c.setAttribute("cx", x); c.setAttribute("cy", y); }); };
    const loop = (now) => { if (seen) place(now); requestAnimationFrame(loop); }; note(); place(t0);
    if (!still) { new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(road); requestAnimationFrame(loop); }
    all("[data-road]").forEach((b) => b.addEventListener("click", () => { smart = b.dataset.road === "1"; all("[data-road]").forEach((x) => x.setAttribute("aria-pressed", x === b)); note(); if (still) place(t0); }));
  }

  // Triage agent: replay one real run
  const run = one(".run");
  if (run) {
    const li = all(":scope > li", run), said = one(".said"); let timers = [];
    const play = () => { timers.forEach(clearTimeout); said.textContent = ""; if (still) return; run.classList.add("play"); li.forEach((x) => x.classList.remove("in")); timers = li.map((x, i) => setTimeout(() => x.classList.add("in"), 300 + i * 1100)); };
    if (!still) { run.classList.add("play"); onceSeen(one(".fig"), play); } one("#again").hidden = still; one("#again").addEventListener("click", play);
    one("#yes").addEventListener("click", () => { said.textContent = "Approved and recorded. The agent still doesn't run the command. A person does."; });
    one("#no").addEventListener("click", () => { said.textContent = "Rejected. The run is handed to a person, with your reason saved next to it."; });
  }
  const g = one(".grid36");
  if (g) {
    g.innerHTML = "<i></i>".repeat(36); const c = all("i", g);
    let latest = 0; const set = (on) => { const me = ++latest; c.forEach((x, i) => setTimeout(() => { if (me !== latest) return; x.className = on ? (i < 34 ? "yes" : "half") : ""; }, still ? 0 : i * 25)); one("#gridnote").textContent = on ? "Each circle is one test run. With its tools the agent named the right root cause in 34 of 36 runs, and got close in the other 2, according to the judge." : "The same model with only the alert text and no tools. It answered \"unknown\" all 36 times."; };
    g.setAttribute("role", "img"); g.setAttribute("aria-label", "36 test runs. With tools 34 are correct and 2 partly correct. Without tools none are."); one("#gridnote").textContent = ""; let picked = false; onceSeen(g, () => picked || set(true));
    all("[data-tools]").forEach((b) => b.addEventListener("click", () => { all("[data-tools]").forEach((x) => x.setAttribute("aria-pressed", x === b)); picked = true; set(b.dataset.tools === "1"); }));
  }
}
