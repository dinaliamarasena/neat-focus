/* ================= OWNER PANEL: photos upload / delete (Supabase) =================
   Logo eka 5 parak tap karanakota ho site.com/#admin walin open wenawa.
   Password eka code eke naha; Supabase account eken check wenawa. */
(function(){
  const API = SUPABASE_URL.replace(/\/+$/, "");
  const modal = $("adminModal"), msg = $("adminMsg");
  const read = () => { try { return JSON.parse(sessionStorage.getItem("nf_session")); } catch { return null; } };
  let session = read();
  const keep = s => {
    session = s;
    try { s ? sessionStorage.setItem("nf_session", JSON.stringify(s)) : sessionStorage.removeItem("nf_session"); } catch {}
  };
  const say = text => msg.textContent = text;

  function show(){
    const ready = SUPABASE_URL && SUPABASE_KEY;
    $("adminSetup").hidden = !!ready;
    $("adminLogin").hidden = !ready || !!session;
    $("adminPanel").hidden = !ready || !session;
    if (ready && session) drawThumbs();
  }
  function open(){ say(""); show(); modal.classList.add("active"); document.body.style.overflow = "hidden"; }
  function close(){
    modal.classList.remove("active"); document.body.style.overflow = "";
    if (location.hash === "#admin") history.replaceState(null, "", location.pathname);
  }

  async function auth(type, body){
    const r = await fetch(API + "/auth/v1/token?grant_type=" + type, {
      method:"POST", headers:{apikey:SUPABASE_KEY, "Content-Type":"application/json"}, body:JSON.stringify(body)
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error_description || j.msg || "Login fail");
    keep({token:j.access_token, refresh:j.refresh_token, expires:Date.now() + (j.expires_in - 60) * 1000});
  }
  async function storage(method, path, body, type){
    if (Date.now() > session.expires){
      try { await auth("refresh_token", {refresh_token:session.refresh}); }
      catch { keep(null); show(); throw new Error("Aye login wenna"); }
    }
    const headers = {apikey:SUPABASE_KEY, Authorization:"Bearer " + session.token};
    if (type){ headers["Content-Type"] = type; headers["cache-control"] = "max-age=31536000"; }
    const r = await fetch(API + "/storage/v1/object/" + BUCKET + "/" + path, {method, headers, body});
    if (!r.ok){
      const j = await r.json().catch(() => ({}));
      throw new Error(j.message || "HTTP " + r.status);
    }
  }

  // loku camera photos upload karanna kalin 2000px walata podi karanawa
  async function shrink(file){
    const bmp = await createImageBitmap(file, {imageOrientation:"from-image"});
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close();
    return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("resize fail")), "image/jpeg", .85));
  }

  function drawThumbs(){
    const k = $("adminCat").value, list = cloud[k] || [];
    $("adminExtra").innerHTML = list.map(src =>
      `<div><img src="${src}" alt="" loading="lazy"><button type="button" data-del="${src.split("/").pop()}" aria-label="Delete photo">✕</button></div>`).join("");
    $("adminCount").textContent = list.length ? "Oya upload karapu photos (✕ eken delete karanna)" : "Me category ekata thawama photos upload karala naha.";
  }

  $("adminCat").innerHTML = Object.entries(CATS).map(([k,c]) => `<option value="${k}">${c.label}</option>`).join("");
  $("adminCat").onchange = () => { say(""); drawThumbs(); };

  $("adminLogin").onsubmit = async e => {
    e.preventDefault(); say("Login wenawa...");
    try {
      await auth("password", {email:$("adminEmail").value.trim(), password:$("adminPass").value});
      $("adminPass").value = ""; say(""); show();
    } catch (err) { say(err.message); }
  };

  $("adminAdd").onclick = async () => {
    const k = $("adminCat").value, files = [...$("adminFiles").files];
    if (!files.length) return say("Mulinma photos select karanna.");
    const failed = [];
    $("adminAdd").disabled = true;
    for (let i = 0; i < files.length; i++){
      say(`Upload wenawa ${i + 1} / ${files.length}...`);
      try {
        const blob = await shrink(files[i]);
        await storage("POST", `${k}/${Date.now()}-${i}.jpg`, blob, "image/jpeg");
      } catch (err) { failed.push(files[i].name + " (" + err.message + ")"); }
    }
    await loadCloudPhotos();
    $("adminAdd").disabled = false; $("adminFiles").value = "";
    say(failed.length ? "Upload wune naha: " + failed.join(", ") : files.length + " photo(s) add una ✓");
    drawThumbs();
  };

  $("adminExtra").onclick = async e => {
    const name = e.target.dataset.del;
    if (!name || !confirm("Me photo eka delete karanawada?")) return;
    try {
      await storage("DELETE", $("adminCat").value + "/" + name);
      await loadCloudPhotos(); say("Delete una ✓"); drawThumbs();
    } catch (err) { say("Delete fail: " + err.message); }
  };

  $("adminLogout").onclick = () => { keep(null); say(""); show(); };
  $("adminClose").onclick = close;
  // logo eka 5 parak ikmanata tap karanawanam owner login eka open wenawa (visitors ta kisima link ekak penne naha)
  let taps = 0, tapTimer;
  $("logo").addEventListener("click", () => {
    taps++; clearTimeout(tapTimer); tapTimer = setTimeout(() => taps = 0, 1500);
    if (taps >= 5){ taps = 0; open(); }
  });
  addEventListener("hashchange", () => { if (location.hash === "#admin") open(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("active")) close(); });
  if (location.hash === "#admin") open();
})();
