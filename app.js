const STORAGE_KEY = "tesla-model-y-juniper-delivery-v1";
const MODE_KEY = "tesla-delivery-inspection-mode-v1";
const ACTIVE_KEY = "tesla-delivery-active-vehicle-v1";
const THEME_KEY = "tesla-delivery-theme-v1";
const {spec:vehicles,buildSections} = window.deliveryFleet;

const legacySections = [
  {
    id: "bring",
    nav: "Overview",
    title: "WHAT TO BRING",
    zone: "overview",
    groups: [{ title: "WHAT TO BRING", items: ["Payment (Tesla App)", "Proof of Insurance", "Driver License", "Phone", "Tesla App Logged In", "Trade-In Keys (if applicable)", "Checklist Available"] }]
  },
  {
    id: "documents",
    nav: "Documents",
    title: "PRE-DELIVERY DOCUMENTS",
    zone: "documents",
    groups: [{ title: "PRE-DELIVERY DOCUMENTS", items: ["Verify Full Name", "Verify Address", "Verify VIN", "Verify Price", "Verify Configuration"] }]
  },
  {
    id: "exterior-front",
    nav: "Exterior",
    title: "EXTERIOR FRONT",
    zone: "front",
    groups: [
      { title: "EXTERIOR FRONT", items: ["Paint", "Scratches", "Marks", "Dents", "Abrasions", "Hood Alignment", "Front Bumper", "Panel Gaps", "Headlight Alignment", "Lights", "Headlights", "High Beams", "Hazards", "DRLs", "Condensation Check"] },
      { title: "Frunk", items: ["Tow Hook Present", "Drain Plug Present", "LED Light Works", "Weather Seals", "Hinges"] },
      { title: "Windshield", items: ["Cracks", "Wiper Installation", "Front Camera", "Bumper Camera"] },
      { title: "Roof Glass", items: ["Alignment", "Cracks", "Distortion"] }
    ]
  },
  {
    id: "exterior-sides",
    nav: "Exterior",
    title: "EXTERIOR SIDES",
    zone: "sides",
    groups: [
      { title: "EXTERIOR SIDES", items: ["Paint", "Door Panels", "Panel Gaps", "Charge Port Alignment", "Pillars", "Side Cameras", "Mirrors", "Mirror Trim", "Auto-Dimming Border", "Doors", "Handles Flush", "Door Trim", "Charge Port Opens", "Windows", "Scratches", "Distortion", "Wheels", "Correct Wheels Installed", "Rim Damage", "Valve Stem Caps", "Plastic Fender Inspection"] },
      { title: "ADDITIONAL CHECKS FROM LEGACY LIST", items: ["Inspect Tires For Debris", "Inspect Rocker Panels", "Inspect Wheel Wells", "Inspect Undercarriage", "Inspect Windshield Alignment"] }
    ]
  },
  {
    id: "exterior-rear",
    nav: "Exterior",
    title: "EXTERIOR REAR",
    zone: "rear",
    groups: [{ title: "EXTERIOR REAR", items: ["Rear Paint", "Rear Bumper", "Roof Alignment", "Glass Roof", "Tail Light Alignment", "Tail Light Condensation", "Brake Lights", "Rear Camera", "Badging", "TESLA Badge", "Dual Motor Badge (if applicable)", "Launch Badge (if applicable)"] }]
  },
  {
    id: "interior-doors-seats",
    nav: "Interior",
    title: "INTERIOR DOORS AND SEATS",
    zone: "interior-rear",
    groups: [
      { title: "Front Doors", items: ["Operation", "Door Seals", "Door Jamb Paint", "Window Operation", "Emergency Release", "RGB Lighting"] },
      { title: "Front Seats", items: ["Seat Upholstery", "Seat Belts", "Seat Movement", "Lumbar Support", "Lights", "Floor Mats Present"] },
      { title: "Rear Doors", items: ["Operation", "Door Seals", "Window Operation", "Emergency Release", "RGB Lighting"] },
      { title: "Rear Seats", items: ["Seat Alignment", "Seat Belts", "Recline", "Fold Function", "Rear Screen", "Coat Hooks"] }
    ]
  },
  {
    id: "interior-front",
    nav: "Interior",
    title: "INTERIOR FRONT",
    zone: "interior-front",
    groups: [
      { title: "INTERIOR FRONT", items: ["Mirror Adjustment", "Rearview Mirror", "Sun Visors", "Vanity Lights", "Manual Gear Shifter", "Dashboard Alignment", "Center Console", "Wireless Chargers", "USB-C Ports", "12V Outlet"] },
      { title: "Display", items: ["Errors", "Scratches", "Dead Pixels", "Touch Responsiveness", "Phantom Touches"] },
      { title: "Glovebox", items: ["USB Drive Present", "J1772 Adapter Present"] },
      { title: "Climate", items: ["Heating", "Cooling", "Biodefense Mode", "Oscillating Vent", "Rear Airflow", "Ventilated Seats", "Heated Seats", "Heated Steering Wheel"] },
      { title: "Speakers", items: ["Balance Test", "Subwoofer Test", "Distortion Check", "Exterior Speaker Test"] },
      { title: "Cameras", items: ["Front", "Side", "Rear"] },
      { title: "Steering Wheel", items: ["Buttons", "Voice Command", "Horn", "Wipers", "Washer Fluid", "Turn Signals"] },
      { title: "Headliner", items: ["Stains", "Sagging", "Alignment"] },
      { title: "ADDITIONAL LEGACY CHECKS", items: ["Speaker Corner Testing", "Seat Seam Inspection", "Backup Camera Quality"] }
    ]
  },
  {
    id: "trunk-frunk",
    nav: "Trunk & Frunk",
    title: "TRUNK AND FRUNK",
    zone: "trunk",
    groups: [{ title: "TRUNK AND FRUNK", items: ["Frunk Open Close", "Tow Hook Included", "Weather Seals", "Trunk Open Close", "Trunk Latch", "Partial Close Function", "Seat Fold Buttons", "Trunk Lights", "Trunk Wells", "Parcel Shelf", "12V Outlet", "Front License Plate Mount"] }]
  },
  {
    id: "connectivity",
    nav: "Charging",
    title: "CONNECTIVITY",
    zone: "charging",
    groups: [{ title: "CONNECTIVITY", items: ["Key Card 1", "Key Card 2", "Bluetooth Pairing", "Phone Key Setup"] }]
  },
  {
    id: "charging",
    nav: "Charging",
    title: "CHARGING",
    zone: "charging",
    groups: [{ title: "CHARGING", items: ["Charge Port Alignment", "Charge Port Open Close", "Charge Indicator Light", "J1772 Adapter", "Tesla Charger Test", "Supercharger Test Placeholder"] }]
  },
  {
    id: "final-review",
    nav: "Final Review",
    title: "FINAL REVIEW",
    zone: "final",
    groups: [{ title: "FINAL REVIEW", items: ["Vehicle Marked Delivered", "Documentation Saved", "Service Requests Logged", "Photos Saved", "Delivery Accepted"] }]
  }
];

const originalZoneLinks = [
  { id: "front", label: "Front", target: "exterior-front" },
  { id: "driver", label: "Driver Side", target: "exterior-sides" },
  { id: "passenger", label: "Passenger Side", target: "exterior-sides" },
  { id: "rear", label: "Rear", target: "exterior-rear" },
  { id: "interior-front", label: "Interior Front", target: "interior-front" },
  { id: "interior-rear", label: "Interior Rear", target: "interior-doors-seats" },
  { id: "frunk", label: "Frunk", target: "exterior-front" },
  { id: "trunk", label: "Trunk", target: "trunk-frunk" },
  { id: "charging", label: "Charging", target: "charging" }
];

let sections=[], zoneLinks=[], itemMeta=[], quickNames=new Map();
let mode="quick";
try { if(localStorage.getItem(MODE_KEY)==="full") mode="full"; } catch { /* default to Quick Check */ }
const visibleItems=()=>mode==="quick"?itemMeta.filter(item=>quickNames.has(item.id)):itemMeta;
const visibleSections=()=>{
  const visibleIds=new Set(visibleItems().map(item=>item.sectionId));
  return sections.filter(section=>visibleIds.has(section.id));
};
const isReviewed=item=>itemState(item.id).status!=="not";
const isFlagged=item=>["attention","failed"].includes(itemState(item.id).status);
let cleanupViewer;
function selectVehicle(id) {
  activeId=id;
  try { localStorage.setItem(ACTIVE_KEY,id); } catch { /* private browsing */ }
  active=vehicles[id];
  sections=buildSections(legacySections,id);
  zoneLinks=originalZoneLinks.map(z=>id==="ct" && z.id==="trunk"?{...z,label:"Bed & Tailgate"}:z);
  itemMeta=sections.flatMap(section=>section.groups.flatMap(group=>group.items.map((name,i)=>({
    id: `${section.id}-${slug(group.title)}-${i}`, name, sectionId:section.id,
    sectionTitle:section.title, groupTitle:group.title, nav:section.nav, zone:section.zone
  }))));
  quickNames=window.deliveryQuickCheck(id,itemMeta);
  state=loadState();
  releasePhotoUrls();
  photosByItem=new Map();
  photoStorageReady=null;
  document.querySelector(`[name="deliveryVehicle"][value="${id}"]`).checked=true;
  document.getElementById("activeVehicleTitle").textContent=`${active.name} Delivery`;
  const sources=document.getElementById("vehicleSources");
  sources.replaceChildren(...active.sources.map(([name,href])=>{
    const li=document.createElement("li"),link=document.createElement("a");
    link.href=href;link.textContent=name;link.target="_blank";link.rel="noopener";li.append(link);return li;
  }));
  cleanupViewer?.();
  document.getElementById("vehicleZones").replaceChildren();
  render();
  void refreshPhotos(id);
}

const defaultState = {
  theme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  startedAt: Date.now(),
  completedAt: null,
  vin: "",
  deliveryDate: new Date().toISOString().slice(0, 10),
  items: {},
  sectionNotes: {}
};

let state,activeId,active;
const inMemory = new Map();
let initialVehicle = "y";
try {
  const stored=localStorage.getItem(ACTIVE_KEY);
  if (Object.hasOwn(vehicles,stored)) initialVehicle=stored;
} catch { /* use the default */ }
let toastTimer;

function slug(text) {
  return text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function activeStorageKey(){return activeId==="y"?STORAGE_KEY:`tesla-delivery-${activeId}-v1`;}
function loadState() {
  let saved=inMemory.get(activeId),theme;
  try {
    saved=JSON.parse(localStorage.getItem(activeStorageKey()))||saved;
    theme=localStorage.getItem(THEME_KEY)||JSON.parse(localStorage.getItem(STORAGE_KEY))?.theme;
  } catch { /* use the in-memory state */ }
  return { ...defaultState, startedAt:Date.now(), ...saved, theme:theme||saved?.theme||defaultState.theme,
    items:saved?.items||{}, sectionNotes:saved?.sectionNotes||{} };
}
function saveState() {
  inMemory.set(activeId,state);
  try {
    localStorage.setItem(activeStorageKey(),JSON.stringify(state));
    localStorage.setItem(THEME_KEY,state.theme);
  } catch { /* still usable for this visit */ }
}

function itemState(id) {
  const current = state.items[id] || {};
  return {
    status: current.status || "not",
    notes: current.notes || "",
    photoTaken: current.photoTaken ?? current.photo ?? false,
    updatedAt: current.updatedAt || null
  };
}

function setItemState(id, patch) {
  state.items[id] = { ...itemState(id), ...patch, updatedAt: new Date().toISOString() };
  if (allItemsComplete() && !state.completedAt) state.completedAt = Date.now();
  if (!allItemsComplete()) state.completedAt = null;
  saveState();
  renderStats();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
}
function statusLabel(status) {
  return {
    not: "Not Checked",
    pass: "Pass",
    attention: "Needs Attention",
    failed: "Failed",
    na: "Not applicable"
  }[status];
}

function nextStatus(current) {
  return current === "not" ? "pass" : current === "pass" ? "attention" : current === "attention" ? "failed" : "not";
}

function completedItems() {
  return itemMeta.filter((item) => itemState(item.id).status !== "not");
}

function failedItems() {
  return itemMeta.filter((item) => itemState(item.id).status === "failed");
}

function notedItems() {
  return itemMeta.filter((item) => itemState(item.id).notes.trim());
}

function allItemsComplete() {
  return completedItems().length === itemMeta.length;
}

function render() {
  document.documentElement.dataset.theme = state.theme;
  document.getElementById("vinInput").value = state.vin;
  document.getElementById("deliveryDateInput").value = state.deliveryDate;
  renderVehicle();
  document.getElementById("quickCount").textContent=quickNames.size;
  document.getElementById("fullCount").textContent=itemMeta.length;
  document.getElementById("vehicleAnnouncement").textContent=`${active.name} ${mode==="quick"?"Quick Check":"full inspection"}, ${visibleItems().length} items.`;
  document.getElementById("modeDescription").textContent=mode==="quick"
    ?"Start with the essentials before you leave. Your progress carries over to the full inspection."
    :"See every inspection item, including the ones already reviewed in Quick Check.";
  document.querySelectorAll("button[data-mode]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.mode===mode)));
  document.getElementById("progressLabel").textContent=mode==="quick"?"Quick Check progress":"Full inspection progress";
  renderNav();
  renderChecklist();
  renderStats();
}

function renderVehicle() {
  const wrap = document.getElementById("vehicleZones");
  if (wrap.childElementCount) return;
  const button = (zone, pin = false) => `<button class="zone ${pin ? "vehicle-pin" : "zone-chip"}"
    data-zone="${zone.id}" data-target="${zone.target}" ${pin ? `data-pin="${zone.id}" hidden` : ""} type="button">
    ${pin ? '<span class="pin-ring" aria-hidden="true"></span>' : '<span class="zone-dot" aria-hidden="true"></span>'}
    <span class="${pin ? "pin-label" : ""}">${zone.label}</span></button>`;
  wrap.innerHTML = `
    <div class="vehicle-stage">
      <p class="viewer-loading" role="status">Loading ${active.name}…</p>
      <canvas tabindex="0" role="img" aria-label="${active.name}. Use arrow keys to rotate." aria-describedby="vehicleHelp"></canvas>
      <div class="vehicle-badge" aria-hidden="true"><b>${active.name.toUpperCase()}</b><span>${active.caption}</span></div>
      ${zoneLinks.map(zone => button(zone, true)).join("")}
      <p class="viewer-fallback">The 3D viewer is unavailable. Choose an area below.</p>
    </div>
    <div class="viewer-toolbar" aria-label="Vehicle view controls">
      <button type="button" data-view="left" aria-label="Rotate left" title="Rotate left">↶</button>
      <button type="button" data-view="right" aria-label="Rotate right" title="Rotate right">↷</button>
      <button type="button" data-view="top">Top view</button>
      <button type="button" data-view="reset">Reset view</button>
    </div>
    <p class="viewer-help" id="vehicleHelp">Drag to rotate · Tap a marker</p>
    <div class="inspection-zones" aria-label="All inspection areas">${zoneLinks.map(zone => button(zone)).join("")}</div>
    <p class="model-credit"><a href="assets/${active.file}.LICENSE.txt">3D model credits</a></p>
  `;
  wrap.querySelectorAll("[data-zone]").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.zone;
      wrap.querySelectorAll("[data-zone]").forEach(node => {
        node.classList.toggle("is-selected", node.dataset.zone === id);
      });
      openSection(button.dataset.target);
      document.getElementById(button.dataset.target)?.querySelector("summary")?.focus({preventScroll: true});
    });
  });
  const stage = wrap.querySelector(".vehicle-stage");
  if (window.initJuniperInspection) cleanupViewer = window.initJuniperInspection(stage,{...active,id:activeId});
  else stage.classList.add("is-unavailable");
}

function renderNav() {
  const shownSections=visibleSections();
  const navNames = [...new Set(shownSections.map(section=>section.nav))];
  const nav = document.getElementById("sectionNav");
  nav.innerHTML = navNames.map((name) => {
    const target = name === "Overview" ? "overview" : shownSections.find((section) => section.nav === name)?.id;
    return `<a class="nav-link" href="#${target}" data-nav="${name}">${name} <small>0%</small></a>`;
  }).join("");
}

function rowId(sectionId,groupTitle,index){return `${sectionId}-${slug(groupTitle)}-${index}`;}
function renderGroup(section,group) {
  const items=group.items.map((name,i)=>({id:rowId(section.id,group.title,i),name}))
    .filter(item=>mode==="full"||quickNames.has(item.id));
  if(!items.length) return "";
  return `<div class="subsection">${mode==="full"?`<h3>${group.title}</h3>`:""}
    ${items.map(({id,name})=>itemMarkup(id,name,mode==="quick"?quickNames.get(id):name)).join("")}</div>`;
}
function renderChecklist() {
  const checklist = document.getElementById("checklist");
  checklist.dataset.mode=mode;
  checklist.innerHTML = visibleSections().map((section, sectionIndex) => `
    <details class="accordion" id="${section.id}" ${mode==="quick"||sectionIndex<2?"open":""}>
      <summary>
        <span class="summary-title">
          <strong>${section.title}</strong>
          <span>${section.nav}</span>
        </span>
        <span class="section-count" data-section-count="${section.id}">0 of 0 complete</span>
      </summary>
      <div class="section-body">
        ${mode==="full"?`<label class="section-notes">
          ${titleCase(section.title)} Notes
          <textarea data-section-note="${section.id}" placeholder="Add section notes"></textarea>
          <span class="note-time" data-section-note-time="${section.id}"></span>
        </label>`:""}
        ${section.groups.map(group=>renderGroup(section,group)).join("")}
      </div>
    </details>
  `).join("");

  checklist.querySelectorAll("[data-item]").forEach(attachItemHandlers);
  renderPhotoRows();
  checklist.querySelectorAll("[data-section-note]").forEach((field) => {
    const note = state.sectionNotes[field.dataset.sectionNote] || { text: "", updatedAt: null };
    field.value = note.text;
    field.addEventListener("input", () => {
      state.sectionNotes[field.dataset.sectionNote] = { text: field.value, updatedAt: new Date().toISOString() };
      saveState();
      renderStats();
    });
  });
}

const {deliveryPhotos}=window;
const photoJobs=new Set(), photoPickTargets=new WeakMap();
let photosByItem=new Map(), photoUrls=new Map(), photoStorageReady=null, photoRefresh=0;
const photoPreview=document.getElementById("photoPreview");
const largePhoto=document.getElementById("largePhoto");
function releasePhotoUrls(){
  if(photoPreview.open)photoPreview.close();
  for(const url of photoUrls.values())URL.revokeObjectURL(url);
  photoUrls.clear();
}
function photoSummary(id){
  const count=photosByItem.get(id)?.length||0;
  return count?String(count):itemState(id).photoTaken?"Marked taken; no file":photoStorageReady===false?"Unavailable":"None";
}
async function refreshPhotos(vehicle){
  const stamp=++photoRefresh;
  let records;
  try{records=await deliveryPhotos.list(vehicle);}
  catch{
    if(vehicle===activeId&&stamp===photoRefresh){
      photoStorageReady=false;renderPhotoRows();renderCriticalList();
    }
    return;
  }
  if(vehicle!==activeId||stamp!==photoRefresh)return;
  photoStorageReady=true;
  const live=new Set(records.map(photo=>photo.id));
  for(const [id,url] of photoUrls){
    if(!live.has(id)){URL.revokeObjectURL(url);photoUrls.delete(id);}
  }
  photosByItem=new Map();
  for(const photo of records){
    if(!photosByItem.has(photo.item))photosByItem.set(photo.item,[]);
    photosByItem.get(photo.item).push(photo);
    if(!photoUrls.has(photo.id))photoUrls.set(photo.id,URL.createObjectURL(photo.blob));
  }
  renderPhotoRows();renderCriticalList();
}
function renderPhotoRows(){
  const locked=photoJobs.has(activeId);
  for(const holder of document.querySelectorAll("[data-photo-manager]")){
    const id=holder.dataset.photoManager;
    const records=photosByItem.get(id)||[];
    const disabled=locked||photoStorageReady!==true||records.length>=deliveryPhotos.ITEM_LIMIT;
    const notice=photoStorageReady===false?"Photos can’t be saved in this browser right now.":!records.length&&itemState(id).photoTaken?"Previously marked taken. No picture was attached.":"";
    holder.innerHTML=`
      <div class="photo-row-actions">
        <button class="secondary-action" type="button" data-photo-input="camera" ${disabled?"disabled":""}>Take photo</button>
        <button class="secondary-action" type="button" data-photo-input="choose" ${disabled?"disabled":""}>Choose photo</button>
        ${records.length?`<span class="photo-count">${records.length} / ${deliveryPhotos.ITEM_LIMIT}</span>`:""}
      </div>
      ${notice?`<p class="photo-hint">${notice}</p>`:""}
      ${records.length?`<div class="photo-list">${records.map((photo,index)=>`
        <div class="photo-card">
          <button class="photo-preview-button" type="button" data-view-photo="${photo.id}" aria-label="View saved photo ${index+1}">
            <img src="${photoUrls.get(photo.id)}" alt="" loading="lazy" decoding="async">
          </button>
          <button class="photo-remove" type="button" data-remove-photo="${photo.id}" aria-label="Remove saved photo ${index+1}" ${locked?"disabled":""}>Remove</button>
        </div>`).join("")}</div>`:""}`;
    const badge=document.querySelector(`[data-quick-photo-count="${id}"]`);
    if(badge)badge.textContent=records.length?` · ${records.length} photo${records.length===1?"":"s"}`:"";
  }
}
function photoError(error){
  if(error?.name==="QuotaExceededError")return "This browser is out of space. Export your report and remove photos to free space.";
  return error?.name==="Error"?error.message:"Couldn’t save photos in this browser.";
}
function previewPhoto(id,item){
  const url=photoUrls.get(id);
  if(!url)return;
  const label=itemMeta.find(row=>row.id===item)?.name||"Inspection attachment";
  largePhoto.alt=label;largePhoto.src=url;
  document.getElementById("savePhoto").href=url;
  photoPreview.showModal();
}
document.getElementById("closePhoto").addEventListener("click",()=>photoPreview.close());
photoPreview.addEventListener("close",()=>{
  largePhoto.removeAttribute("src");document.getElementById("savePhoto").removeAttribute("href");
});
const cameraInput=document.getElementById("cameraPhotoInput"), fileInput=document.getElementById("choosePhotoInput");
document.getElementById("checklist").addEventListener("click",async event=>{
  const button=event.target.closest("button");
  const holder=button?.closest("[data-photo-manager]");
  if(!holder)return;
  const item=holder.dataset.photoManager, vehicle=activeId;
  if(button.dataset.photoInput){
    const pick=button.dataset.photoInput==="camera"?cameraInput:fileInput;
    photoPickTargets.set(pick,{vehicle,item});
    pick.value="";pick.click();
  }else if(button.dataset.viewPhoto){
    previewPhoto(button.dataset.viewPhoto,item);
  }else if(button.dataset.removePhoto && !photoJobs.has(vehicle)){
    if(!confirm("Remove this saved photo from your inspection?"))return;
    photoJobs.add(vehicle);renderPhotoRows();
    try{
      await deliveryPhotos.remove(vehicle,button.dataset.removePhoto);
      if(vehicle===activeId)await refreshPhotos(vehicle);
      showToast("Photo removed");
    }catch{showToast("Couldn’t remove this photo. Try again.");}
    finally{photoJobs.delete(vehicle);if(vehicle===activeId)renderPhotoRows();}
  }
});
for(const input of [cameraInput,fileInput]){
  input.addEventListener("change",async()=>{
    const target=photoPickTargets.get(input),file=input.files?.[0];
    input.value="";photoPickTargets.delete(input);
    if(!target||!file||photoJobs.has(target.vehicle))return;
    photoJobs.add(target.vehicle);if(activeId===target.vehicle)renderPhotoRows();
    showToast("Saving photo on this device…");
    try{
      const image=await deliveryPhotos.normalize(file);
      await deliveryPhotos.add(target.vehicle,target.item,image);
      if(activeId===target.vehicle)await refreshPhotos(target.vehicle);
      showToast("Photo saved on this device");
    }catch(error){showToast(photoError(error));}
    finally{photoJobs.delete(target.vehicle);if(activeId===target.vehicle)renderPhotoRows();}
  });
}

function itemMarkup(id,name,displayName) {
  const label=escapeHTML(displayName);
  const optional=/\(if |\(when /i.test(name);
  const actionLabel=optional?"Issue, notes, photos or N/A":"Issue, notes or photos";
  const extra=`
    <div class="item-actions">
      <button class="status-button" data-status="${id}" type="button">Status</button>
      <button class="issue-button" data-issue="${id}" type="button">Issue</button>
      ${optional ? `<button class="na-button" data-na="${id}" aria-label="Mark ${label} not applicable" aria-pressed="false" type="button">N/A</button>` : ""}

    </div>
    <textarea class="item-notes" data-notes="${id}" placeholder="Notes" aria-label="Notes for ${label}"></textarea>
    <span class="note-time" data-note-time="${id}"></span>
    <div class="photo-row" data-photo-manager="${id}"></div>`;
  return `
    <article class="check-item" data-item="${id}">
      <div class="item-top">
        <input id="check-${id}" class="check-toggle" data-check="${id}" type="checkbox" aria-label="Mark ${label} as passed" />
        <label class="item-name" for="check-${id}">${label}</label>
        <span class="status-chip" data-status-chip="${id}">Not Checked</span>
      </div>
      ${mode==="quick"?`<details class="quick-item-tools"><summary aria-label="${actionLabel} for ${label}">${actionLabel}<span class="quick-photo-count" data-quick-photo-count="${id}"></span></summary>${extra}</details>`:extra}
    </article>
  `;
}

function attachItemHandlers(node) {
  const id = node.dataset.item;
  const checkbox = node.querySelector(`[data-check="${id}"]`);
  const statusButton = node.querySelector(`[data-status="${id}"]`);
  const issueButton = node.querySelector(`[data-issue="${id}"]`);
  const na = node.querySelector(`[data-na="${id}"]`);
  const notes = node.querySelector(`[data-notes="${id}"]`);

  checkbox.addEventListener("change", () => setItemState(id, { status: checkbox.checked ? "pass" : "not" }));
  statusButton.addEventListener("click", () => setItemState(id, { status: nextStatus(itemState(id).status) }));
  issueButton.addEventListener("click", () => setItemState(id, { status: itemState(id).status === "failed" ? "attention" : "failed" }));
  na?.addEventListener("click", () => setItemState(id,{status:itemState(id).status==="na"?"not":"na"}));
  notes.addEventListener("input", () => setItemState(id, { notes: notes.value }));
}

function renderStats() {
  const shown=visibleItems();
  const done=shown.filter(isReviewed).length;
  const total=shown.length;
  const failed = failedItems();
  const sectionNotes = Object.values(state.sectionNotes).filter((note) => note.text.trim()).length;
  const noteCount = notedItems().length + sectionNotes;
  const percent = total ? Math.round((done / total) * 100) : 0;
  const remaining = total-done;

  document.getElementById("overallCount").textContent = `${done} / ${total} Items`;
  document.getElementById("overallPercent").textContent = `${percent}%`;
  document.getElementById("overallBar").style.width = `${percent}%`;
  document.getElementById("remainingCount").textContent=remaining;
  document.getElementById("nextCheck").disabled=remaining===0;
  document.getElementById("criticalCount").textContent = failed.length;
  document.getElementById("notesCount").textContent = noteCount;

  shown.forEach((item) => renderItem(item.id));
  visibleSections().forEach((section) => renderSectionProgress(section));
  renderNavProgress();
  renderZoneStates();
  renderCriticalList();
  renderCompletion();
}

function renderItem(id) {
  const current = itemState(id);
  const checkbox = document.querySelector(`[data-check="${id}"]`);
  const chip = document.querySelector(`[data-status-chip="${id}"]`);
  const issue = document.querySelector(`[data-issue="${id}"]`);
  const notes = document.querySelector(`[data-notes="${id}"]`);
  const noteTime = document.querySelector(`[data-note-time="${id}"]`);
  if (!checkbox) return;
  checkbox.checked = current.status === "pass";
  chip.textContent = statusLabel(current.status);
  chip.className = `status-chip status-${current.status}`;
  issue.classList.toggle("active", current.status === "failed");
  document.querySelector(`[data-na="${id}"]`)?.setAttribute("aria-pressed",String(current.status==="na"));
  if (document.activeElement !== notes) notes.value = current.notes || "";
  noteTime.textContent = current.updatedAt ? `Updated ${formatTime(current.updatedAt)}` : "";
}

function renderSectionProgress(section) {
  const items = visibleItems().filter(item=>item.sectionId===section.id);
  const done = items.filter((item) => itemState(item.id).status !== "not").length;
  const count = document.querySelector(`[data-section-count="${section.id}"]`);
  const noteTime = document.querySelector(`[data-section-note-time="${section.id}"]`);
  const noteField = document.querySelector(`[data-section-note="${section.id}"]`);
  const sectionNote = state.sectionNotes[section.id] || { text: "", updatedAt: null };
  if (count) count.textContent = `${done} of ${items.length} complete`;
  if (noteTime) noteTime.textContent = sectionNote.updatedAt ? `Updated ${formatTime(sectionNote.updatedAt)}` : "";
  if (noteField && document.activeElement !== noteField) noteField.value = sectionNote.text || "";
}

function renderNavProgress() {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const name = link.dataset.nav;
    const items=visibleItems().filter(item=>name==="Overview"||item.nav===name);
    const done = items.filter((item) => itemState(item.id).status !== "not").length;
    const percent = items.length ? Math.round((done / items.length) * 100) : 0;
    link.querySelector("small").textContent = `${percent}%`;
  });
}

function renderZoneStates() {
  document.querySelectorAll("[data-zone]").forEach((button) => {
    const zone = button.dataset.zone;
    const relevant = sections.find((section) => section.id === button.dataset.target);
    const items=relevant?visibleItems().filter(item=>item.sectionId===relevant.id):[];
    const stateName = getAggregateState(items);
    button.dataset.state = stateName;
    const label = zoneLinks.find(link => link.id === zone)?.label;
    const status = { "not-started": "Not started", "in-progress": "In progress", complete: "Complete", issue: "Issue found" };
    if (label) button.setAttribute("aria-label", `${label}, ${status[stateName]}`);
  });
}

function getAggregateState(items) {
  if (!items.length) return "not-started";
  if (items.some((item) => itemState(item.id).status === "failed")) return "issue";
  const done = items.filter((item) => itemState(item.id).status !== "not").length;
  if (done === 0) return "not-started";
  if (done === items.length) return "complete";
  return "in-progress";
}

function renderCriticalList() {
  const list = document.getElementById("criticalList");
  const failed = failedItems();
  if (!failed.length) {
    list.innerHTML = `<div class="empty-state">No failed items yet. Any failed checklist item will appear here automatically.</div>`;
    return;
  }
  list.innerHTML = failed.map((item) => {
    const current = itemState(item.id);
    return `
      <article class="critical-item">
        <strong>${item.name}</strong>
        <div class="critical-meta">
          <span>Location: ${item.sectionTitle} / ${item.groupTitle}</span>
          <span>Priority: Critical</span>
          <span>Photos: ${photoSummary(item.id)}</span>
        </div>
        <p>${escapeHTML(current.notes.trim()) || "No notes added."}</p>
      </article>
    `;
  }).join("");
}

function renderCompletion() {
  const card = document.getElementById("completionCard");
  const done = completedItems().length;
  const issues = failedItems().length;
  const quick=visibleItems(), finished=document.getElementById("quickFinished");
  finished.hidden=!(mode==="quick"&&quick.length>0&&quick.every(isReviewed));
  if(!finished.hidden){
    const flags=quick.filter(isFlagged).length;
    document.getElementById("quickFinishedSummary").textContent=`${quick.length} priority checks reviewed.${flags?` ${flags} flagged for follow-up.`:""} Continue with the full inspection if you have time.`;
  }
  const complete = mode==="full"&&done === itemMeta.length;
  card.hidden = !complete;
  if (!complete) return;
  document.getElementById("completionSummary").textContent = `Total Items Checked: ${done} · Issues Found: ${issues}`;
  document.getElementById("completionTime").textContent = `Completion Time: ${elapsedMinutes()} min`;
  drawConfetti();
}

function openSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section?.tagName === "DETAILS") section.open = true;
  section?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

function formatTime(dateString) {
  return new Date(dateString).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

function titleCase(text) {
  return text.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function elapsedMinutes() {
  const end = state.completedAt || Date.now();
  return Math.max(1, Math.round((end - state.startedAt) / 60000));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

let reportBusy=false, reportFilename="tesla-delivery-report.html";
const reportDialog=document.getElementById("reportDialog");
function deliveryTimeLabel(){return state.completedAt?`${elapsedMinutes()} min`:"In progress";}
async function generateReport(issuesOnly=false) {
  if(reportBusy||reportDialog.open)return;
  if(photoJobs.has(activeId)){showToast("Wait for the photo to finish saving, then export the report.");return;}
  reportBusy=true;
  const vehicle=activeId;
  let attachments=[], photoError=false;
  try{attachments=await deliveryPhotos.list(vehicle);}
  catch{photoError=true;}
  if(vehicle!==activeId){reportBusy=false;return;}
  const done=completedItems(), failed=failedItems();
  const passed=itemMeta.filter(i=>itemState(i.id).status==="pass");
  const attention=itemMeta.filter(i=>itemState(i.id).status==="attention");
  const included=issuesOnly?itemMeta.filter(isFlagged):itemMeta;
  const attachmentMap=new Map();
  for(const photo of attachments){
    if(!attachmentMap.has(photo.item))attachmentMap.set(photo.item,[]);
    attachmentMap.get(photo.item).push(photo);
  }
  const noted=[
    ...Object.entries(state.sectionNotes).filter(([,note])=>note.text.trim()).map(([id,note])=>({
      location:sections.find(section=>section.id===id)?.title||id,text:note.text
    })),
    ...notedItems().map(item=>({location:`${item.sectionTitle} / ${item.name}`,text:itemState(item.id).notes}))
  ];
  const rows=items=>items.map(item=>{
    const current=itemState(item.id), count=attachmentMap.get(item.id)?.length||0;
    const evidence=count?String(count):current.photoTaken?"Marked taken; no file":"None";
    return `<tr><td>${escapeHTML(item.name)}</td><td>${escapeHTML(item.sectionTitle)}</td><td>${statusLabel(current.status)}</td><td>${evidence}</td><td>${escapeHTML(current.notes||"")}</td></tr>`;
  }).join("");
  const table=items=>items.length?`<table><thead><tr><th>Item</th><th>Location</th><th>Status</th><th>Photos</th><th>Notes</th></tr></thead><tbody>${rows(items)}</tbody></table>`:"<p>No items recorded.</p>";
  const html=`
    <h1>${issuesOnly?"Delivery Issue Report":"Delivery Inspection Report"}</h1>
    <p><strong>Vehicle:</strong> Tesla ${active.name} ${active.generation}</p>
    <p><strong>VIN:</strong> ${escapeHTML(state.vin||"Not entered")}</p>
    <p><strong>Delivery date:</strong> ${escapeHTML(state.deliveryDate||"Not entered")}</p>
    <p><strong>Full inspection:</strong> ${done.length} / ${itemMeta.length} reviewed · ${passed.length} passed · ${attention.length} need attention · ${failed.length} failed</p>
    ${issuesOnly?"":`<p><strong>Completion:</strong> ${deliveryTimeLabel()}</p>`}
    <h2>Issues and follow-ups</h2>
    ${table(included.filter(isFlagged))}
    ${issuesOnly?"":`<h2>Passed items</h2>${table(passed)}
      <h2>Notes</h2>${noted.length?noted.map(note=>`<h3>${escapeHTML(note.location)}</h3><p>${escapeHTML(note.text)}</p>`).join(""):"<p>No notes added.</p>"}`}
  `;
  reportFilename=`tesla-${slug(active.name)}-${issuesOnly?"issues":"inspection"}.html`;
  try{
    const gallery=[];
    for(const item of included){
      const records=attachmentMap.get(item.id)||[];
      if(!records.length)continue;
      const figures=[];
      for(const [index,record] of records.entries()){
        try{
          const url=await deliveryPhotos.dataURL(record.blob);
          if(typeof url!=="string"||!url.startsWith("data:image/jpeg;base64,"))throw Error("Unexpected image format");
          figures.push(`<figure><img src="${url}" alt="Photo ${index+1}: ${escapeHTML(item.name)}"><figcaption>Photo ${index+1}</figcaption></figure>`);
        }catch{photoError=true;}
      }
      if(figures.length)gallery.push(`<section class="report-photo-group"><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.sectionTitle)} / ${escapeHTML(item.groupTitle)}</p><div class="report-photos">${figures.join("")}</div></section>`);
    }
    if(vehicle!==activeId)return;
    document.getElementById("reportContent").innerHTML=html+
      "<h2>Inspection photos</h2>"+
      (photoError?"<p>Some local photos could not be read and are not included.</p>":"")+
      (gallery.length?gallery.join(""):"<p>No attached photos in this report.</p>");
    reportDialog.showModal();
  }finally{reportBusy=false;}
}
function downloadInspectionReport(){
  const article=document.getElementById("reportContent").innerHTML;
  const markup=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Tesla delivery report</title><style>body{font:16px system-ui,sans-serif;color:#17202c;max-width:880px;margin:32px auto;padding:0 18px;line-height:1.45}table{border-collapse:collapse;width:100%;font-size:.9em}th,td{padding:8px;border:1px solid #b7c1ce;text-align:left;vertical-align:top;overflow-wrap:anywhere}h2{border-bottom:1px solid #b7c1ce;padding-bottom:6px}.report-photos{display:flex;flex-wrap:wrap;gap:12px}figure{margin:0;flex:1 1 210px;max-width:360px;break-inside:avoid}img{display:block;max-width:100%;max-height:45vh;object-fit:contain}figcaption{font-size:.85em;color:#526071}@media print{body{margin:0}}</style><body>${article}</body></html>`;
  const link=document.createElement("a");
  const url=URL.createObjectURL(new Blob([markup],{type:"text/html;charset=utf-8"}));
  link.href=url;link.download=reportFilename;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}

function drawConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * scale));
  canvas.height = Math.max(1, Math.floor(rect.height * scale));
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const colors = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b"];
  for (let i = 0; i < 60; i += 1) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = 0.85;
    ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 7 * scale, 3 * scale);
  }
}

document.getElementById("themeToggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  render();
});

document.getElementById("vinInput").addEventListener("input", (event) => {
  state.vin = event.target.value;
  saveState();
});

document.getElementById("deliveryDateInput").addEventListener("change", (event) => {
  state.deliveryDate = event.target.value;
  saveState();
});

document.getElementById("expandAll").addEventListener("click", () => {
  document.querySelectorAll("#checklist > details").forEach((details) => details.open = true);
});

document.getElementById("collapseAll").addEventListener("click", () => {
  document.querySelectorAll("#checklist > details").forEach((details) => details.open = false);
});

function setInspectionMode(next){
  if(next===mode)return;
  mode=next;
  try { localStorage.setItem(MODE_KEY,mode); } catch { /* keep it for this visit */ }
  render();
}
document.querySelectorAll("button[data-mode]").forEach(button=>button.addEventListener("click",()=>setInspectionMode(button.dataset.mode)));
document.getElementById("continueFull").addEventListener("click",()=>{
  setInspectionMode("full");
  const toggle=document.querySelector('button[data-mode="full"]');
  toggle.focus();
});
document.getElementById("nextCheck").addEventListener("click",()=>{
  const item=visibleItems().find(item=>!isReviewed(item));
  if(!item)return;
  const row=document.querySelector(`[data-item="${item.id}"]`);
  if(!row)return;
  row.closest(".accordion").open=true;
  row.querySelector("input").focus({preventScroll:true});
  row.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
});
document.getElementById("resetProgress").addEventListener("click",async()=>{
  const vehicle=activeId;
  if(photoJobs.has(vehicle)){showToast("Wait for the photo to finish saving.");return;}
  if (!confirm(`Reset the ${active.name} inspection and remove its saved photos from this browser? Other vehicles are not affected.`)) return;
  const button=document.getElementById("resetProgress");
  button.disabled=true;
  photoJobs.add(vehicle);
  try{
    await deliveryPhotos.clear(vehicle);
    const resetState={...defaultState,theme:state.theme,deliveryDate:new Date().toISOString().slice(0,10),
      startedAt:Date.now(),items:{},sectionNotes:{}};
    inMemory.set(vehicle,resetState);
    try{localStorage.setItem(vehicle==="y"?STORAGE_KEY:`tesla-delivery-${vehicle}-v1`,JSON.stringify(resetState));}catch{ /* still reset for this visit */ }
    if(vehicle===activeId){state=resetState;render();await refreshPhotos(vehicle);}
    showToast("Inspection and local photos reset");
  }catch{showToast("Couldn’t clear photo storage. Nothing was reset.");}
  finally{photoJobs.delete(vehicle);button.disabled=false;if(vehicle===activeId)renderPhotoRows();}
});

document.getElementById("exportIssues").addEventListener("click", () => generateReport(true));
document.getElementById("generateReportComplete").addEventListener("click", () => generateReport(false));
document.getElementById("downloadReport").addEventListener("click",downloadInspectionReport);
reportDialog.addEventListener("close",()=>{document.getElementById("reportContent").replaceChildren();});
document.getElementById("printReport").addEventListener("click", () => window.print());
document.getElementById("closeReport").addEventListener("click", () => document.getElementById("reportDialog").close());

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

document.querySelectorAll('[name="deliveryVehicle"]').forEach(input=>{
  input.addEventListener("change",()=>{if(input.checked && activeId!==input.value) selectVehicle(input.value);});
});
selectVehicle(initialVehicle);
