(() => {
  "use strict";
  const data = window.STUDIO_DATA;
  const $ = id => document.getElementById(id);
  let language = 0;
  let selected = "all";
  const words = {
    navPrices:["价目","Prices"], navGallery:["例图","Gallery"], navTerms:["须知","Terms"], navQueue:["排单","Queue"],
    edition:["ARTIST EDITION · 001","ARTIST EDITION · 001"],
    heroTitle:["浣熊<br>漫画宇宙","Raccoon<br>Comic Universe"],
    heroSub:["你的角色，下一格的主角。","Your character, the next comic star."],
    heroDesc:["翻开画册，探索委托项目、参考价格与创作流程。","Explore commission options, reference prices and the creative process."],
    artCaption:["THE RACCOON ARTIST","THE RACCOON ARTIST"],
    viewPrices:["查看价目","View prices"], viewGallery:["翻开例图","View gallery"],
    prices:["委托价目","Commission prices"], pricesDesc:["点击项目，查看价格与备注。","Select a project for prices and notes."],
    gallery:["作品画册","Art gallery"], galleryDesc:["选择分类，浏览对应的例图。","Filter artwork by category."],
    notionExamples:["在原 Notion 页面查看例图 ↗","View samples on the original Notion page ↗"],
    terms:["委托须知","Commission terms"], termsDesc:["委托前请阅读以下说明。","Please read before commissioning."],
    scope:["接稿范围","Commission scope"], rules:["委托条款","Terms"], payment:["付款方式","Payment methods"],
    process:["委托流程","Commission process"], queue:["排单面板","Waitlist board"],
    demoNotice:["以下为演示排单，发布前请换成自己的记录。","This board contains demo entries."],
    contact:["联系画师","Contact the artist"], contactDesc:["准备好角色参考、动作与表情要求后，可以联系画师询问。","Have character references, poses and expressions ready when you inquire."],
    all:["全部","All"], empty:["暂无例图。","No samples yet."], placeholder:["装饰示意 · 待添加作品","Decorative cover · artwork to be added"],
    details:["查看详情","Details"], from:["底价","From"], waiting:["未开始","Not started"], progress:["进行中","In progress"], done:["完成","Done"],
    noQueue:["暂无项目","No entries"], updated:["更新日期","Updated"], copy:["已复制 Discord 用户名","Discord username copied"],
    copyFailed:["请手动复制 Discord 用户名","Please copy the Discord username manually"]
  };
  const tr = pair => Array.isArray(pair) ? pair[language] : String(pair ?? "");
  const w = key => tr(words[key]);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const cat = id => data.categories.find(c => c.id === id);
  const art = id => {
    const stroke = 'stroke="#34251c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
    const head = '<path d="M43 39 37 17l20 12q17-6 31 1l20-14-4 24q13 11 12 24-2 26-37 30-35-3-39-28l-8-5 9-9Z" fill="#e5bd79"/><path d="M43 49q16-14 33 0 16-16 35-1-6 18-21 19L76 58 62 68Q47 65 43 49Z" fill="#60432e"/><path d="M64 71q13-13 27 0-7 15-14 16-8-4-13-16Z" fill="#fff0ce"/><path d="m70 70 8-4 8 4-8 6Z" fill="#34251c"/><circle cx="59" cy="51" r="4" fill="#fff0ce"/><circle cx="95" cy="50" r="4" fill="#fff0ce"/>';
    let drawing;
    if (id === "day") {
      drawing = '<path d="M36 29 106 18l13 73-71 10Z" fill="#a75a35"/><path d="m43 24 70-10 10 69-70 12Z" fill="#fff0ce"/><path d="m52 28 52-8 8 56-53 9Z" fill="#e4a943"/><path d="m78 34 6 12 15 2-10 10 2 15-13-7-12 7 2-15-10-10 15-2Z" fill="#fff0ce"/>';
    } else if (id === "combo") {
      drawing = '<path d="m21 26 54-8 9 72-54 8Z" fill="#fff0ce"/><path d="m81 15 52 7-8 71-52-8Z" fill="#b57b43"/><path d="m38 39 23-4 5 34-23 4Z" fill="#d89a43"/><path d="m99 35 14 2-3 15-11-2Zm-3 20 15 2-5 21-12-2Z" fill="#fff0ce"/>';
    } else {
      const body = id === "head" ? "" : '<path d="M49 74q-16 9-22 29h97q-5-22-25-31Z" fill="#a85c32"/><path d="m56 78 19 18 19-18-8 25H64Z" fill="#fff0ce"/>';
      const scale = id === "chibi" ? 'transform="translate(-1 -2) scale(1.03)"' : "";
      drawing = body + '<g '+scale+'>'+head+'</g>';
      if (id === "half") drawing += '<path d="M29 99q-4-17 10-28m76 29q8-17-2-29" fill="none"/>';
    }
    return '<svg viewBox="0 0 150 115" aria-hidden="true"><g '+stroke+'>'+drawing+'</g></svg>';
  };
  const priceText = v => (v.from ? w("from")+" " : "")+"RM "+v.rm;
  function showDialog(content) {
    $("dialogContent").innerHTML = content;
    if (!$("detailDialog").open) $("detailDialog").showModal();
  }
  function renderPrices() {
    $("priceGrid").innerHTML = data.categories.map((c,i) =>
      '<button class="price-card" type="button" data-price="'+esc(c.id)+'"><div class="card-art" style="--card-bg:'+esc(c.color)+'"><span class="issue-no">NO. '+String(i+1).padStart(2,"0")+'</span>'+art(c.id)+'</div><div class="card-body"><h3>'+esc(tr(c.name))+'</h3><p>'+esc(c.name[1-language])+'</p><div class="price-line"><span>'+esc(priceText({...c.variants.reduce((a,b)=>a.rm<b.rm?a:b),from:c.variants.length>1||c.variants[0].from}))+'</span><span class="arrow" aria-hidden="true">↗</span></div></div></button>'
    ).join("");
    $("priceGrid").querySelectorAll("[data-price]").forEach(b=>b.addEventListener("click",()=>{
      const c=cat(b.dataset.price);
      showDialog('<div class="chapter">PRICE GUIDE</div><h3>'+esc(tr(c.name))+'</h3><ul>'+
        c.variants.map(v=>'<li><strong>'+esc(tr(v.name))+'</strong> · '+esc(priceText(v))+' / NT$ '+v.ntd+'</li>').join("")+
        '</ul>'+c.notes.map(n=>'<p>'+esc(tr(n))+'</p>').join(""));
    }));
  }
  function renderGallery() {
    const filters = [{id:"all",name:words.all},...data.categories.filter(c=>data.gallery.some(g=>g.category===c.id))];
    $("filters").innerHTML=filters.map(c=>'<button type="button" class="filter" aria-pressed="'+(selected===c.id)+'" data-filter="'+esc(c.id)+'">'+esc(tr(c.name))+'</button>').join("");
    $("filters").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.filter;renderGallery()}));
    const entries=data.gallery.filter(g=>selected==="all"||g.category===selected);
    $("galleryGrid").innerHTML=entries.length ? entries.map((g,i)=>{
      const c=cat(g.category);
      const visual=g.image ? '<img class="gallery-image" src="'+esc(g.image)+'" alt="'+esc(tr(g.title))+'">' : art(g.category);
      return '<button type="button" class="gallery-card" data-gallery="'+i+'"><div class="card-art" style="--card-bg:'+esc(c?.color||"#f2ca72")+'"><span class="issue-no">'+(g.image?"ART":"SAMPLE")+'</span>'+visual+'</div><div class="card-body"><h3>'+esc(tr(g.title))+'</h3><p>'+esc(g.image?tr(g.caption):w("placeholder"))+'</p></div></button>';
    }).join("") : '<p>'+esc(w("empty"))+'</p>';
    $("galleryGrid").querySelectorAll("[data-gallery]").forEach(b=>b.addEventListener("click",()=>{
      const g=entries[Number(b.dataset.gallery)];
      showDialog('<div class="chapter">ART GALLERY</div><h3>'+esc(tr(g.title))+'</h3>'+
        (g.image?'<img src="'+esc(g.image)+'" alt="'+esc(tr(g.title))+'">':'<div class="card-art">'+art(g.category)+'</div><p>'+esc(w("placeholder"))+'</p>')+
        '<p>'+esc(tr(g.caption))+'</p>');
    }));
  }
  function renderTerms() {
    for (const key of ["scope","rules","payment"]) {
      $(key+"Content").innerHTML="<ul>"+data[key].map(p=>"<li>"+esc(tr(p))+"</li>").join("")+"</ul>";
    }
    $("processList").innerHTML=data.process.map(p=>"<li>"+esc(tr(p))+"</li>").join("");
  }
  function renderQueue() {
    $("demoNotice").hidden=!data.queue.demo;
    $("queueUpdated").textContent=data.queue.updated ? w("updated")+" · "+data.queue.updated : "";
    $("queueBoard").innerHTML=["waiting","progress","done"].map(status=>{
      const items=data.queue.items.filter(q=>q.status===status);
      return '<div class="queue-col"><div class="queue-title"><span>'+esc(w(status))+'</span><span class="queue-count">'+items.length+'</span></div><div class="queue-items">'+
        (items.length?items.map(q=>'<div class="queue-item">'+esc(q.id)+' · '+esc(tr(q.type))+'</div>').join(""):'<p class="empty">'+esc(w("noQueue"))+'</p>')+'</div></div>';
    }).join("");
  }
  function render() {
    document.documentElement.lang=language?"en":"zh-Hans";
    document.querySelectorAll("[data-i]").forEach(el=>{
      const key=el.dataset.i;
      if (key==="heroTitle") el.innerHTML=w(key);
      else if(words[key]) el.textContent=w(key);
    });
    $("language").textContent=language?"中文":"EN";
    $("language").setAttribute("aria-label",language?"切换中文":"Switch to English");
    $("copyDiscord").textContent="Discord · "+data.contact.discord;
    document.querySelector(".contact-actions a").href=data.contact.facebook;
    renderPrices();renderGallery();renderTerms();renderQueue();
  }
  $("language").addEventListener("click",()=>{language=1-language;render()});
  document.querySelector(".close").addEventListener("click",()=>$("detailDialog").close());
  $("detailDialog").addEventListener("click",e=>{if(e.target===$("detailDialog")) $("detailDialog").close()});
  let timer;
  function toast(message) {
    $("toast").textContent=message;$("toast").classList.add("show");
    clearTimeout(timer);timer=setTimeout(()=>$("toast").classList.remove("show"),2500);
  }
  $("copyDiscord").addEventListener("click",async()=>{
    try { await navigator.clipboard.writeText(data.contact.discord);toast(w("copy")); }
    catch { toast(w("copyFailed")); }
  });
  if(data.heroImage) {
    const img=$("mascot");
    img.classList.add("custom");
    img.addEventListener("error",()=>{img.classList.remove("custom");img.src="assets/raccoon.svg"},{once:true});
    img.src=data.heroImage;
  }
  const panel=$("heroArt");
  panel.addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r=panel.getBoundingClientRect();
    panel.style.setProperty("--shift-x",((e.clientX-r.left)/r.width-.5)*9+"px");
    panel.style.setProperty("--shift-y",((e.clientY-r.top)/r.height-.5)*7+"px");
  });
  panel.addEventListener("pointerleave",()=>{
    panel.style.setProperty("--shift-x","0px");
    panel.style.setProperty("--shift-y","0px");
  });
  if(window.IntersectionObserver) {
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting) {
        document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("active",a.hash==="#"+entry.target.id));
      }
    },{rootMargin:"-20% 0px -55% 0px"});
    document.querySelectorAll("#prices,#gallery,#terms,#queue").forEach(el=>observer.observe(el));
  }
  render();
})();
