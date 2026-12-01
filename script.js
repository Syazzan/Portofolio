
/* ===== EDIT YOUR CONTENT HERE (single-file build; split into /assets, /css, /js if you self-host) ===== */
const CFG = {
    photo: "assets/images/hero-img/rmv-bg-gweh-.png", about: "assets/images/hero-img/gweh-hitam-putih.png", cv: "assets/documents/CV.pdf",
    email: "muhammadrafasyazani@gmail.com", // PLACEHOLDER: replace with your real email
    social: { Instagram: "https://www.instagram.com/syaznoels_", GitHub: "https://github.com/Syazzan", Discord: "https://discord.com/users/726262600069021787" }, // PLACEHOLDERS: add your profile URLs
    skills: [["HTML", 97, "Gua belajar nyusun struktur halaman web yang rapi dan gampang dipahami.", "assets/images/skill-img/html-log.png"], ["CSS", 90, "Gua bikin tampilan web yang menarik dan responsif, dari tata letak sampai animasi.", "assets/images/skill-img/css-logo.png"], ["JavaScript", 50, "Gua lagi belajar logika pemrograman, manipulasi DOM, dan bikin fitur interaktif.", "assets/images/skill-img/javascript-logo.png"], ["Canva", 85, "Gua Masih belajar ngedesain juga, biar gua ngerti Tataletak Desain ,Color combine Dll , biar website gua terstruktur rapih dan enak di liat user.", "assets/images/skill-img/canva-logo.png"], ["Basket", 99, "Wah, jangan di tanya ini mah hehehe.", "assets/images/skill-img/basketcat.png"]],
    tools: ["VS Code", "GitHub", "Canva", "Figma", "Copilot", "Claude"],
   
    projects: [
        { n: "01", name: "Personal Portfolio", cat: "Web Design / Frontend", f: "Development", tech: ["HTML", "CSS", "JavaScript", "GSAP"], desc: "Website portfolio pribadi buat ngenalin diri gua, nunjukin skill yang lagi gua pelajari, dan berbagi perjalanan gua di dunia web development.", link: "#", image: "assets/images/work-img/portofolio-image.png", bg: "#0b0b0b", art: '<div style="position:absolute;left:8%;top:16%;font:56px/.9 Bebas Neue,Impact;color:#F5F5F5">SYAZZ<br><span style="color:#D71920">PORTFOLIO</span></div>' },
        { n: "02", name: "E-Commerce Website", cat: "Web Development", f: "Development", tech: ["HTML", "CSS", "JavaScript"], desc: "Website toko sepatu online yang gua bikin, lengkap dengan katalog produk dan tampilan yang menyesuaikan berbagai ukuran layar.", link: "https://syazzan.github.io/Syazz-shoes/", image: "assets/images/work-img/E-commers-images.png", bg: "#ece9e4", art: '<div style="position:absolute;left:8%;top:18%;font:500 24px/1.15 Inter;color:#111">Shop<br>the<br>collection</div><div style="position:absolute;right:8%;bottom:10%;width:36%;height:55%;background:#a37a55"></div>' },
        { n: "03", name: "Kuliner Website", cat: "Website of culinary", f: "Development", tech: ["Figma", "HTML", "CSS"], desc: "Website kuliner yang gua bikin buat ngenalin makanan Nusantara lewat desain dan tampilan web.", link: "https://syazzan.github.io/kuliner-nusantara/", image: "assets/images/work-img/Kulinernusantara-image.png", bg: "#101010", art: '<div style="position:absolute;left:8%;top:20%;font:36px/1 Bebas Neue,Impact;color:#F5F5F5">POWER<br>MOTION<br><span style="color:#D71920">ASCENSION</span></div><div style="position:absolute;right:0;bottom:0;width:44%;height:90%;background:linear-gradient(160deg,#D71920,#6a0a10);clip-path:polygon(30% 0,70% 0,100% 100%,0 100%)"></div>' },
        { n: "04", name: "Galery Website", cat: "Galery Foto", f: "Development", tech: ["Figma", "HTML", "CSS", "Javascript"], desc: "Website Galeri untuk menapilkan foto-foto yang menakjubkan.", link: "https://syazzan.github.io/Galeri-foto/", image: "assets/images/work-img/Sisi-potret.png", bg: "#101010", art: '<div style="position:absolute;left:8%;top:20%;font:36px/1 Bebas Neue,Impact;color:#F5F5F5">POWER<br>MOTION<br><span style="color:#D71920">ASCENSION</span></div><div style="position:absolute;right:0;bottom:0;width:44%;height:90%;background:linear-gradient(160deg,#D71920,#6a0a10);clip-path:polygon(30% 0,70% 0,100% 100%,0 100%)"></div>' },
        { n: "05", name: "SYAZZ — Basketball Shoes Campaign", cat: "Dark Editorial, Cinematic Advertising, dan Sports Graphic Design.", f: "Graphic Design", tech: ["Canva", "Pintrest","Visual Design", "Typography"], desc: "Desain poster promosi sepatu basket dengan konsep Dark Editorial dan Cinematic Visual. Menggabungkan typography bold, dominasi warna merah-hitam, serta manipulasi visual untuk menciptakan kesan sporty, agresif, dan premium.", link: "", image: "assets/images/work-img/design/syazz.png", bg: "#111111" },
        { n: "06", name: "WELCOME TO RPL — Class Memories", cat: "Scrapbook Collage Design", f: "Graphic Design", tech: ["Canva", "Pinterest"], desc: "Desain poster dokumentasi kelas dengan gaya Scrapbook Collage. Menggabungkan foto kenangan, elemen dekoratif, typography 3D, dan warna cerah untuk menciptakan kesan playful, nostalgic, dan penuh kebersamaan.", link: "", image: "assets/images/work-img/design/Design kelas.jpg", bg: "#111111" },
        { n: "07", name: "CURUG — Travel & Personal Editorial Poster", cat: "Travel Editorial Design, Typography Masking, dan Minimalist Poster Design.", f: "Graphic Design", tech: ["Canva", "Pinterest"], desc: "Desain poster perjalanan dengan pendekatan Travel Editorial. Memadukan fotografi alam, typography masking, dan komposisi minimalis untuk menghadirkan suasana petualangan yang natural dan estetik.", link: "", image: "assets/images/work-img/design/Curug-edit.png", bg: "#111111" },
        { n: "08", name: "BASKARA — Event / Music Poster", cat: "Experimental Graphic Design, Grunge Collage, dan Contemporary Poster Design.", f: "Graphic Design", tech: ["Canva", "Pinterest"], desc: "Desain poster event dengan gaya Experimental Graphic Design. Menggabungkan photo manipulation, typography bold, tekstur grunge, dan warna kontras untuk menciptakan tampilan yang ekspresif, artistik, dan dinamis.", link: "", image: "assets/images/work-img/design/baskara-poster.png", bg: "#111111" },],

    journey: [[" THE BEGINNING", "Awal mula gua penasaran sama dunia web", " Waktu masih kelas 9 MTs, gua mulai tertarik sama yang namanya web development. Rasa penasaran ini yang akhirnya jadi starting point gua buat melangkah lebih jauh."], [" THE BIG DESICION", "Langkah berani demi ngejar passion.", "Pas lulus MTs, gua langsung mutusin buat pindah sekolah ke SMK Darussaadah di Bogor. Gua tahu ke mana path yang mau gua tuju."], [" Diving Deep into RPL", "Mulai megang kode dan ngebangun skillset.", " Di SMK, gua ambil jurusan RPL. Di sinilah gua mulai belajar the core concepts—gimana sebuah web bisa berjalan, growing, dan proses di balik layarnya."], [" Mastering the Fundamentals", "Mulai megang kode dan ngebangun skillset.", "Gua pun fokus belajar pondasi utamanya. Gua pelajarin cara bikin struktur pakai HTML, styling tampilan pakai CSS, sampai bikin web jadi interaktif pakai JavaScript."], [" The Result: This Portfolio!", "Bukti nyata dari proses yang gua laluin.", "Nah, website portofolio yang lagi lu lihat sekarang ini adalah milestone hasil belajar gua selama 6 bulan di SMK. This is just the beginning of my journey!."]],
    education: [
        { level: "Kecamatan Karawaci, Kota Tangerang", period: "SD 2017-2023", title: "AL-IJTIHAD", logo: "assets/images/education-img/logo-alijtihad_transparent.png", image: "assets/images/education-img/SD-ALIJTIHAD.jpg", description: "Gua memulai perjalanan pendidikan dasar di SD Al-Ijtihad, Tangerang, sebelum melanjutkan ke jenjang berikutnya.", tags: ["Sekolah Dasar"] },
        { level: "Kabupaten Pandeglang, Banten", period: "Mts 2023-2026", title: "PONPES LATANSA 3", logo: "assets/images/education-img/logo-latansa3_transparent.png", image: "assets/images/education-img/Mts-LATANSA3.jpg", description: "Setelah lulus SD, gua mau mencoba hal baru yaitu menjadi santri ponpes moderen dan gua memilih masuk ke La-Tansa 3, dan mulai belajar ilmu agama dan bahasa arab/inggris, dan dapat banyak pengalaman hebat.", tags: ["Pondok Pesantren"] },
        { level: "Sukaraja,Cisarua,Parung,bogor", period: "SMK 2026-2029", title: "SMK DARUSSADAH", logo: "assets/images/education-img/darussaadah_transparent.png", image: "assets/images/education-img/SMK-DARUSAADAH.jpg", description: "Gua ngerasa cukup dari 3 tahun mondok di ponpes latansa 3 dan gua memilih buat mengembangkan passion Ngoding dan Basket Gua dan gua memutuskan masuk ke SMK + Pondok.", tags: ["SMK + Pondok Pesantren"] }
    ]
};
/* ===== END CONTENT ===== */
const G = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined', RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ic = (p, w = 20) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const arr = '<svg width="34" height="10" viewBox="0 0 34 10" fill="none" stroke="currentColor"><path d="M0 5h33M28 1l5 4-5 4"/></svg>';
const bk = '<svg viewBox="0 0 100 100" fill="none" stroke="#D71920" stroke-width="2"><circle cx="50" cy="50" r="46"/><path d="M4 50h92M50 4v92M18 18q32 32 0 64M82 18q-32 32 0 64"/></svg>';
function img(el, src, alt) { el.innerHTML = bk; if (!src) return; const i = new Image(); i.alt = alt; i.loading = 'eager'; i.onload = () => { el.innerHTML = ''; el.appendChild(i) }; i.src = src }
// portrait fallback silhouette
const pt = $('#pt'); pt.src = CFG.photo; pt.onerror = () => { pt.onerror = null; pt.src = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><path d="M80 1000c10-170 70-250 190-290l90-50h80l90 50c120 40 180 120 190 290z" fill="#1c0e10"/><ellipse cx="400" cy="400" rx="130" ry="165" fill="#2a1719"/><path d="M262 370c-10-130 60-190 140-190s150 60 136 190c-30-70-80-100-136-100s-110 30-140 100z" fill="#100809"/></svg>') };
img($('#ph1'), CFG.about, 'Muhammad Rafa Syazani'); $('#cv').href = CFG.cv;
const links = [{ label: "HOME", id: "home" }, { label: "ABOUT", id: "about" }, { label: "SKILLS", id: "skills" }, { label: "PROJECTS", id: "projects" }, { label: "CONTACT", id: "contact" }];
$('#mm').innerHTML = links.map((l, i) => `<a class="font-display" style="--i:${i}" href="#${l.id}">${l.label}</a>`).join('');
$('#tl').insertAdjacentHTML('beforeend', CFG.journey.map((j, i) => `<article class="timeline-item reveal-on-scroll${i % 2 ? ' timeline-item--right' : ' timeline-item--left'}" tabindex="0" aria-label="Milestone ${i + 1}: ${j[1]}"><div class="timeline-node" aria-hidden="true"><i>0${i + 1}</i></div><div class="timeline-card"><span class="timeline-card__rail" aria-hidden="true"></span><div class="timeline-card__meta"><span class="text-accent text-label">${j[0]}</span><span class="timeline-card__index font-display" aria-hidden="true">0${i + 1}</span></div><h3>${j[1]}</h3><p>${j[2]}</p></div></article>`).join(''));
$('#sk').innerHTML = CFG.skills.map(s => `<div class="skill-item reveal-on-scroll"><div class="skill-heading"><img class="skill-icon" src="${s[3]}" alt="" aria-hidden="true" loading="lazy" decoding="async"><h3 class="font-display">${s[0]}</h3></div><span class="skill-percentage font-display">${s[1]}%</span><div class="skill-progress" role="progressbar" aria-label="${s[0]}" aria-valuenow="${s[1]}" aria-valuemin="0" aria-valuemax="100"><i data-w="${s[1]}"></i></div><p>${s[2]}</p></div>`).join('');
$('#tools').innerHTML = CFG.tools.map(t => `<span>${t}</span>`).join('');
$('#edu').innerHTML = `<div class="education-progress" aria-hidden="true"></div>` + CFG.education.map((e, i) => `<details class="education-card reveal-on-scroll"><summary><span class="education-card__node" aria-hidden="true"><i>0${i + 1}</i></span><div class="education-card__visual"><img src="${e.image}" alt="Foto sekolah ${e.title}" loading="lazy" decoding="async"><span class="education-card__period text-label">${e.period}</span></div><div class="education-card__content reveal-on-scroll"><div class="education-card__meta"><span class="text-accent text-label">${e.level}</span><span class="education-card__logo"><img src="${e.logo}" alt="Logo ${e.title}" loading="lazy" decoding="async"></span></div><h3 class="font-display">${e.title}</h3><span class="education-card__tag text-label">${e.tags[0]}</span><span class="education-card__hint text-label">Lihat detail</span></div></summary><div class="education-card__detail"><p>${e.description}</p><div class="education-card__tags">${e.tags.map(t => `<span>${t}</span>`).join('')}</div></div></details>`).join('');
const edu = $('#edu');
edu.addEventListener('toggle', e => {
    const opened = e.target;
    if (!(opened instanceof HTMLDetailsElement) || !opened.open || !opened.classList.contains('education-card')) return;
    $$('.education-card', edu).forEach(card => { if (card !== opened) card.open = false });
}, true);
// projects
const cats = ['All', 'Development', 'Graphic Design'];
$('#fl').innerHTML = cats.map((c, i) => `<button type="button" class="${i ? '' : 'is-active'}" data-c="${c}" aria-pressed="${!i}" {i === CFG.education.length - 1 ? ' open' : ''}   >${c}</button>`).join('');
$('#pg').innerHTML = CFG.projects.map((p, i) => {
    const graphic = p.f === 'Graphic Design';
    const preview = p.image ? `<img class="project-thumbnail-image" src="${p.image}" alt="${p.name} thumbnail" loading="lazy" decoding="async">` : (p.art || '');
    return `<button type="button" class="project-card reveal-on-scroll${graphic ? ' project-card--graphic' : ''}" data-i="${i}" data-f="${p.f}" aria-label="Open project preview: ${p.name}"><div class="project-thumbnail${graphic ? ' project-thumbnail--graphic' : ''}" style="background:${p.bg || '#111111'}"><div>${preview}</div><span class="project-card__overlay text-label" aria-hidden="true">View project ${ic('<path d="M7 17 17 7M7 7h10v10"/>', 18)}</span></div><div class="project-meta"><span class="project-number font-display">${p.n}</span><div><h3>${p.name}</h3><p>${p.cat}</p></div>${arr}</div></button>`;
}).join('');
$$('#pg .project-thumbnail-image').forEach(img => img.addEventListener('error', () => img.parentElement.classList.add('has-image-error'), { once: true }));
let activeProjectCategory = 'All';
function filterProjects(category) {
    activeProjectCategory = category;
    $$('#fl button').forEach(b => {
        const active = b.dataset.c === category;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active);
    });
    $$('.project-card').forEach(card => {
        const visible = category === 'All' || card.dataset.f === category;
        card.classList.toggle('is-filtered', !visible);
        card.style.display = visible ? '' : 'none';        i === CFG.education.length - 1 ? ' open' : ''
        if (G && !RM && visible) {
            gsap.killTweensOf(card);
            gsap.fromTo(card, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .42, ease: 'power2.out', clearProps: 'transform' });
        }
    });
}
$$('#fl button').forEach(b => b.onclick = () => filterProjects(b.dataset.c));
const md = $('#md'), viewerStage = $('#mth'), viewerThumbs = $('#mvthumbs');
let lastF, activeProjectIndex = -1, viewerScale = 1, viewerX = 0, viewerY = 0, closingTimer;
const viewerPointers = new Map();
let pinchStartDistance = 0, pinchStartScale = 1, swipeStart = null, lastTouchTap = null, lastTouchDoubleTapAt = 0;
function visibleProjectIndexes() {
    const activeProject = CFG.projects[activeProjectIndex];
    const category = activeProject && activeProject.f === 'Graphic Design'
        ? 'Graphic Design'
        : activeProjectCategory;
    return CFG.projects.map((project, index) => ({ project, index }))
        .filter(item => category === 'All' || item.project.f === category)
        .map(item => item.index);
}
function resetViewerZoom() {
    viewerScale = 1;
    viewerX = 0;
    viewerY = 0;
    applyViewerTransform();
}
function applyViewerTransform() {
    const canvas = $('#viewerCanvas', viewerStage);
    if (!canvas) return;
    const bounds = viewerStage.getBoundingClientRect();
    const maxX = bounds.width * (viewerScale - 1) / 2;
    const maxY = bounds.height * (viewerScale - 1) / 2;
    viewerX = Math.max(-maxX, Math.min(maxX, viewerX));
    viewerY = Math.max(-maxY, Math.min(maxY, viewerY));
    canvas.style.transform = `translate3d(${viewerX}px, ${viewerY}px, 0) scale(${viewerScale})`;
    viewerStage.classList.toggle('is-zoomed', viewerScale > 1);
    $('#mvreset').textContent = `${Math.round(viewerScale * 100)}%`;
    $('#mvzoomout').disabled = viewerScale <= 1;
    $('#mvzoomin').disabled = viewerScale >= 4;
}
function zoomViewer(nextScale, clientX, clientY) {
    const next = Math.max(1, Math.min(4, nextScale));
    const rect = viewerStage.getBoundingClientRect();
    const pointX = (clientX ?? rect.left + rect.width / 2) - rect.left - rect.width / 2;
    const pointY = (clientY ?? rect.top + rect.height / 2) - rect.top - rect.height / 2;
    const ratio = next / viewerScale;
    viewerX = pointX - (pointX - viewerX) * ratio;
    viewerY = pointY - (pointY - viewerY) * ratio;
    viewerScale = next;
    if (viewerScale === 1) {
        viewerX = 0;
        viewerY = 0;
    }
    applyViewerTransform();
}
function syncViewerNavigation() {
    const indexes = visibleProjectIndexes();
    const position = indexes.indexOf(activeProjectIndex);
    $('#mvpos').textContent = `${String(position + 1).padStart(2, '0')} / ${String(indexes.length).padStart(2, '0')}`;
    $$('#mvthumbs button').forEach(button => {
        const selected = Number(button.dataset.i) === activeProjectIndex;
        if (selected) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
    });
}
function renderViewer(index) {
    const p = CFG.projects[index];
    if (!p) return;
    activeProjectIndex = index;
    const graphic = p.f === 'Graphic Design';
    const preview = p.image
        ? `<img class="viewer-image" src="${p.image}" alt="${p.name} full-size preview" decoding="async">`
        : (p.art || '');
    viewerStage.innerHTML = `<div class="viewer-canvas${p.image ? '' : ' viewer-canvas--art'}" id="viewerCanvas" style="background:${p.bg || '#111111'}">${preview}</div>`;
    viewerStage.classList.toggle('project-thumbnail--graphic', graphic);
    viewerStage.classList.toggle('is-loading', !!p.image);
    viewerStage.setAttribute('aria-busy', !!p.image);
    viewerStage.setAttribute('aria-label', `${p.name} image preview. Use plus and minus to zoom; drag to pan.`);
    const modalPreview = $('.viewer-image', viewerStage);
    if (modalPreview) {
        modalPreview.addEventListener('load', () => {
            viewerStage.classList.remove('is-loading');
            viewerStage.setAttribute('aria-busy', 'false');
        }, { once: true });
        modalPreview.addEventListener('error', () => {
            viewerStage.classList.remove('is-loading');
            viewerStage.setAttribute('aria-busy', 'false');
            modalPreview.parentElement.classList.add('has-image-error');
            viewerStage.setAttribute('aria-label', `${p.name} artwork could not be loaded.`);
        }, { once: true });
        if (modalPreview.complete) {
            viewerStage.classList.remove('is-loading');
            viewerStage.setAttribute('aria-busy', 'false');
            if (!modalPreview.naturalWidth) {
                modalPreview.parentElement.classList.add('has-image-error');
                viewerStage.setAttribute('aria-label', `${p.name} artwork could not be loaded.`);
            }
        }
    }
    md.classList.toggle('is-graphic', graphic);
    md.classList.remove('show-design-details');
    $('#mvtoggle-details').setAttribute('aria-expanded', 'false');
    $('#mvtoggle-details').setAttribute('aria-label', 'Show design details');
    $('#mc').textContent = p.n + ' — ' + p.cat;
    $('#mt').textContent = p.name;
    $('#mp').textContent = p.desc || '';
    $('#mg').innerHTML = (p.tech || []).map(t => `<span>${t}</span>`).join('');
    const ml = $('#ml');
    const validLink = typeof p.link === 'string' && p.link.trim() && p.link !== '#';
    ml.hidden = !validLink;
    if (validLink) {
        ml.textContent = graphic ? 'View design' : 'View project';
        ml.href = p.link;
    }
    syncViewerNavigation();
    resetViewerZoom();
}
function navigateViewer(direction) {
    const indexes = visibleProjectIndexes();
    if (indexes.length < 2) return;
    const current = indexes.indexOf(activeProjectIndex);
    renderViewer(indexes[(current + direction + indexes.length) % indexes.length]);
}
function buildViewerThumbnails() {
    viewerThumbs.innerHTML = visibleProjectIndexes().map(index => {
        const p = CFG.projects[index];
        const image = p.image
            ? `<img src="${p.image}" alt="" loading="lazy" decoding="async">`
            : '';
        return `<button type="button" class="viewer-thumbnail" data-i="${index}" aria-label="${p.n}: ${p.name}" style="--thumb-bg:${p.bg || '#111111'}">${image}<span>${p.n}</span></button>`;
    }).join('');
    $$('.viewer-thumbnail img', viewerThumbs).forEach(image => image.addEventListener('error', () => {
        image.style.display = 'none';
        image.parentElement.classList.add('has-image-error');
    }, { once: true }));
    syncViewerNavigation();
}
function om(i) {
    if (!CFG.projects[i]) return;
    clearTimeout(closingTimer);
    lastF = document.activeElement;
    viewerScale = 1;
    viewerX = 0;
    viewerY = 0;
    renderViewer(i);
    buildViewerThumbnails();
    md.classList.remove('is-closing');
    md.classList.toggle('has-gsap', G && !RM);
    md.classList.add('is-open');
    md.inert = false;
    document.body.style.overflow = 'hidden';
    if (G && !RM) gsap.fromTo($('.modal-content', md), { opacity: 0, y: 16, scale: .99 }, { opacity: 1, y: 0, scale: 1, duration: .38, ease: 'power3.out' });
    $('#mvclose').focus();
}
function cm() {
    if (!md.classList.contains('is-open')) return;
    if (G) gsap.killTweensOf($('.modal-content', md));
    md.classList.remove('is-open');
    md.classList.remove('has-gsap');
    md.classList.add('is-closing');
    md.inert = true;
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    closingTimer = setTimeout(() => {
        md.classList.remove('is-closing');
        if (!mm.classList.contains('is-open')) document.body.style.overflow = '';
        if (lastF && lastF.isConnected) lastF.focus();
        lastF = null;
    }, RM ? 0 : 260);
}
$$('.project-card').forEach(b => b.onclick = () => om(+b.dataset.i));
$('#mvclose').onclick = cm;
$('#mvprev').onclick = () => navigateViewer(-1);
$('#mvnext').onclick = () => navigateViewer(1);
$('#mvzoomout').onclick = () => zoomViewer(viewerScale - .25);
$('#mvzoomin').onclick = () => zoomViewer(viewerScale + .25);
$('#mvreset').onclick = () => resetViewerZoom();
$('#mvtoggle-details').onclick = () => {
    const showDetails = md.classList.toggle('show-design-details');
    $('#mvtoggle-details').setAttribute('aria-expanded', showDetails);
    $('#mvtoggle-details').setAttribute('aria-label', showDetails ? 'Hide design details' : 'Show design details');
};
function syncFullscreenControl() {
    const fullscreen = document.fullscreenElement === md;
    $('#mvfullscreen').setAttribute('aria-pressed', fullscreen);
    $('#mvfullscreen').setAttribute('aria-label', fullscreen ? 'Exit fullscreen' : 'Enter fullscreen');
    if (md.classList.contains('is-open')) applyViewerTransform();
}
$('#mvfullscreen').onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (md.requestFullscreen) await md.requestFullscreen();
    syncFullscreenControl();
};
document.addEventListener('fullscreenchange', syncFullscreenControl);
addEventListener('resize', () => {
    if (md.classList.contains('is-open')) applyViewerTransform();
});
viewerThumbs.addEventListener('click', e => {
    const button = e.target.closest('button[data-i]');
    if (button) renderViewer(Number(button.dataset.i));
});
viewerStage.addEventListener('wheel', e => {
    if (!md.classList.contains('is-open')) return;
    e.preventDefault();
    zoomViewer(viewerScale + (e.deltaY < 0 ? .2 : -.2), e.clientX, e.clientY);
}, { passive: false });
viewerStage.addEventListener('dblclick', e => {
    if (Date.now() - lastTouchDoubleTapAt < 500) return;
    const nextScale = viewerScale > 1 ? 1 : 2;
    zoomViewer(nextScale, e.clientX, e.clientY);
});
viewerStage.addEventListener('pointerdown', e => {
    if (!md.classList.contains('is-open') || e.button !== 0) return;
    viewerStage.setPointerCapture(e.pointerId);
    viewerPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (viewerPointers.size === 1) swipeStart = { x: e.clientX, y: e.clientY, panX: viewerX, panY: viewerY };
    if (viewerPointers.size === 2) {
        const points = [...viewerPointers.values()];
        pinchStartDistance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
        pinchStartScale = viewerScale;
    }
});
viewerStage.addEventListener('pointermove', e => {
    if (!viewerPointers.has(e.pointerId)) return;
    const previous = viewerPointers.get(e.pointerId);
    viewerPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (viewerPointers.size > 1 && pinchStartDistance) {
        const points = [...viewerPointers.values()];
        const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
        zoomViewer(pinchStartScale * distance / pinchStartDistance,
            (points[0].x + points[1].x) / 2, (points[0].y + points[1].y) / 2);
    } else if (viewerScale > 1) {
        viewerX += e.clientX - previous.x;
        viewerY += e.clientY - previous.y;
        applyViewerTransform();
    }
});
function releaseViewerPointer(e) {
    if (!viewerPointers.has(e.pointerId)) return;
    viewerPointers.delete(e.pointerId);
    if (viewerPointers.size < 2) pinchStartDistance = 0;
    if (viewerPointers.size === 0 && swipeStart) {
        const deltaX = e.clientX - swipeStart.x;
        const deltaY = e.clientY - swipeStart.y;
        const now = Date.now();
        const isDoubleTap = e.pointerType === 'touch' && lastTouchTap
            && now - lastTouchTap.time < 320
            && Math.hypot(e.clientX - lastTouchTap.x, e.clientY - lastTouchTap.y) < 28
            && Math.hypot(deltaX, deltaY) < 18;
        if (isDoubleTap) {
            lastTouchDoubleTapAt = now;
            zoomViewer(viewerScale > 1 ? 1 : 2, e.clientX, e.clientY);
            lastTouchTap = null;
        } else if (e.pointerType === 'touch') {
            lastTouchTap = { time: now, x: e.clientX, y: e.clientY };
        }
        if (!isDoubleTap && viewerScale === 1 && Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
            navigateViewer(deltaX < 0 ? 1 : -1);
        }
        swipeStart = null;
    }
}
viewerStage.addEventListener('pointerup', releaseViewerPointer);
viewerStage.addEventListener('pointercancel', releaseViewerPointer);
md.onclick = e => { if (e.target === md) cm() };
addEventListener('keydown', e => {
    if (md.classList.contains('is-open')) {
        if (e.key === 'Escape') { e.preventDefault(); cm(); return }
        if (e.key === 'ArrowLeft') { e.preventDefault(); navigateViewer(-1); return }
        if (e.key === 'ArrowRight') { e.preventDefault(); navigateViewer(1); return }
        if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomViewer(viewerScale + .25); return }
        if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomViewer(viewerScale - .25); return }
        if (e.key === 'Tab') {
            const focusable = $$('button:not([disabled]),a[href]', md).filter(x => !x.hidden && x.getClientRects().length);
            if (!focusable.length) { e.preventDefault(); md.focus(); return }
            const first = focusable[0], last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
        }
        return;
    }
    if (e.key === 'Escape') mn(false);
    if (e.key === 'Tab' && mm.classList.contains('is-open')) {
        const focusable = $$('a[href]', mm);
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
});
// contact
$('#cl').innerHTML = `<a href="mailto:${CFG.email}">Email <span>${CFG.email}</span></a>` + Object.entries(CFG.social).map(([k, v]) => `<a href="${v}" target="_blank" rel="noopener">${k}<span>↗</span></a>`).join('');
$('#fn').innerHTML = links.map(l => `<a href="#${l.id}">${l.label}</a>`).join(''); $('#fs').innerHTML = Object.entries(CFG.social).map(([k, v]) => `<a href="${v}" target="_blank" rel="noopener"> ${k.toUpperCase()}</a>`).join('');
$('#f').onsubmit = e => {
    e.preventDefault();
    const f = e.currentTarget, status = $('#fm'), submit = $('.form-submit', f);
    let ok = true;
    [...f.querySelectorAll('[required]')].forEach(x => {
        const v = x.value.trim();
        let m = '';
        if (!v) m = 'Bagian ini wajib diisi.';
        else if (x.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) m = 'Format emailnya belum valid.';
        else if (x.name === 'message' && v.length < 10) m = 'Pesannya minimal 10 karakter, ya.';
        x.nextElementSibling.textContent = m;
        x.setAttribute('aria-invalid', !!m);
        if (m) ok = false;
    });
    if (!ok) return;

    submit.disabled = true;
    status.textContent = 'Lagi mengirim pesan...';
    fetch(f.action, { method: f.method, body: new FormData(f) })
        .then(async response => {
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Pesan gagal dikirim.');
            f.reset();
            status.textContent = 'Pesan berhasil dikirim. Makasih udah menghubungi gua!';
        })
        .catch(error => {
            console.error('Web3Forms submission failed:', error);
            status.textContent = 'Pesan belum berhasil dikirim. Coba lagi sebentar lagi, ya.';
        })
        .finally(() => { submit.disabled = false });
};
// menu / nav
const bg = $('#bg'), mm = $('#mm'); let menuFocus = null;
function mn(o) {
    bg.setAttribute('aria-expanded', o);
    bg.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    mm.classList.toggle('is-open', o);
    mm.setAttribute('aria-hidden', !o);
    mm.inert = !o;
    document.body.style.overflow = o || md.classList.contains('is-open') ? 'hidden' : '';
    if (o) {
        menuFocus = document.activeElement;
        requestAnimationFrame(() => { const first = $('a[href]', mm); first && first.focus() });
    } else if (menuFocus && menuFocus.isConnected) {
        menuFocus.focus();
        menuFocus = null;
    }
}
matchMedia('(min-width:901px)').addEventListener('change', e => e.matches && mn(false));
bg.onclick = () => mn(!mm.classList.contains('is-open'));
$$('#mm a').forEach(a => a.onclick = () => mn(false));
const nl = $$('nav a'), ind = $('#ind'), ids = ['home', 'about', 'skills', 'projects', 'contact'];
const prog = $('#prog'); let tops = [], navM = [], maxS = 1;
function measure() { tops = ids.map(s => $('#' + s).offsetTop); navM = nl.map(a => [a.offsetLeft, a.offsetWidth]); maxS = document.documentElement.scrollHeight - innerHeight }
function spy() { const y = scrollY + innerHeight * .4; let k = 0; tops.forEach((t, i) => { if (t <= y) k = i }); const a = nl[k], m = navM[k] || [0, 0]; ind.style.left = m[0] + 'px'; ind.style.width = m[1] + 'px'; nl.forEach(l => { const active = l === a; l.classList.toggle('is-active', active); if (active) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current') }); $$('#mm a').forEach((l, i) => { const active = i === k; l.classList.toggle('is-active', active); if (active) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current') }); $('#hd').classList.toggle('is-scrolled', scrollY > 40); $('#up').classList.toggle('is-visible', scrollY > 800); prog.style.transform = `scaleX(${maxS > 0 ? Math.min(1, scrollY / maxS) : 0})` }
let tick = false; addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; spy() }) } }, { passive: true });
const wm = $('.hero-wordmark');
function fitWm() { wm.style.fontSize = ''; const r = document.createRange(); r.selectNodeContents(wm); const tw = r.getBoundingClientRect().width, max = innerWidth * .98; if (tw > max) wm.style.fontSize = parseFloat(getComputedStyle(wm).fontSize) * max / tw + 'px' }
document.fonts && document.fonts.ready.then(fitWm);
new ResizeObserver(() => { fitWm(); measure(); spy() }).observe(document.body); measure(); $('#up').onclick = () => scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
// reveal
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-revealed'); io.unobserve(e.target) } }), { threshold: .12, rootMargin: '0px 0px -4% 0px' }) : null;
$$('.reveal-on-scroll').forEach(el => { el.style.setProperty('--d', Math.min([...el.parentElement.children].indexOf(el), 5)); el.addEventListener('transitionend', ev => { if (ev.target === el && ev.propertyName === 'opacity') el.classList.add('is-done') }); io ? io.observe(el) : el.classList.add('is-revealed') });
// cursor + magnetic
const cu = $('#cu'); addEventListener('mousemove', e => { cu.style.transform = `translate(${e.clientX}px,${e.clientY}px)` }, { passive: true });
$$('a,button,.image-frame,[role=button]').forEach(el => { el.onmouseenter = () => cu.classList.add('is-hovered'); el.onmouseleave = () => cu.classList.remove('is-hovered') });
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
// playground
let mk = 0, at = 0; const bl = $('#ball'); function shoot() { at++; const hit = Math.random() < .5; if (hit) mk++; $('#sc').textContent = mk + ' / ' + at; $('#sm').textContent = hit ? 'Masuk! 🏀' : 'Meleset, coba lagi!'; G && gsap.fromTo(bl, { y: 0 }, { y: -40, duration: .25, yoyo: true, repeat: 1, ease: 'power2.out' }) }
bl.onclick = shoot; bl.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shoot() } };
$('#sp').innerHTML = [...'KEEP RISING'].map(c => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('');
const lt = $('#lt'); function mv(x, y) { const r = lt.getBoundingClientRect(); lt.style.setProperty('--x', (x - r.left) + 'px'); lt.style.setProperty('--y', (y - r.top) + 'px') }
lt.addEventListener('pointermove', e => { lt.dataset.u = 1; mv(e.clientX, e.clientY) }, { passive: true }); lt.addEventListener('pointerdown', e => { lt.dataset.u = 1; mv(e.clientX, e.clientY) }, { passive: true });
lt.addEventListener('keydown', e => { const d = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] }[e.key]; if (!d) return; e.preventDefault(); lt.dataset.u = 1; const r = lt.getBoundingClientRect(), cx = parseFloat(lt.style.getPropertyValue('--x')) || r.width / 2, cy = parseFloat(lt.style.getPropertyValue('--y')) || r.height / 2; lt.style.setProperty('--x', Math.max(0, Math.min(r.width, cx + d[0])) + 'px'); lt.style.setProperty('--y', Math.max(0, Math.min(r.height, cy + d[1])) + 'px') });
// touch devices: gentle auto-sweep while visible, until the user interacts
if (!fine && !RM) { let raf; const sweep = ts => { if (lt.dataset.u) return; const r = lt.getBoundingClientRect(), t = ts / 1400; lt.style.setProperty('--x', r.width * (.5 + .32 * Math.cos(t)) + 'px'); lt.style.setProperty('--y', r.height * (.5 + .25 * Math.sin(t * 1.3)) + 'px'); raf = requestAnimationFrame(sweep) }; new IntersectionObserver(es => es.forEach(e => { cancelAnimationFrame(raf); if (e.isIntersecting && !lt.dataset.u) raf = requestAnimationFrame(sweep) })).observe(lt) }
// hover typography: touch alternative
const spE = $('#sp'), lift = e => { if (e.pointerType === 'mouse') return; const s = document.elementFromPoint(e.clientX, e.clientY); if (s && s.parentNode === spE) { s.classList.add('is-on'); setTimeout(() => s.classList.remove('is-on'), 700) } };
spE.addEventListener('pointermove', lift, { passive: true }); spE.addEventListener('pointerdown', lift, { passive: true });
// cycling statements
let ci = 0; setInterval(() => { if (!G || document.hidden) return; ci = (ci + 1) % 4; gsap.to('#cy span:first-child', { marginTop: `-${ci}em`, duration: RM ? 0 : .6, ease: 'power3.inOut' }) }, 2200);
// GSAP
function go() {
    gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh()); const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    $$('.skill-progress i').forEach(b => ScrollTrigger.create({ trigger: b, start: 'top 92%', once: true, onEnter: () => { const pc = b.closest('.skill-item').querySelector('.skill-percentage'), o = { v: 0 }, d = rm ? 0 : 1.4; if (!rm) pc.textContent = '0%'; gsap.to(b, { width: b.dataset.w + '%', duration: d, ease: 'power3.out' }); gsap.to(o, { v: +b.dataset.w, duration: d, ease: 'power3.out', onUpdate: () => { pc.textContent = Math.round(o.v) + '%' } }) } }));
    gsap.to('.learning-timeline .timeline-progress', { height: '100%', ease: 'none', scrollTrigger: { trigger: '#tl', start: 'top 70%', end: 'bottom 70%', scrub: true } });
    $$('.timeline-item').forEach((item, i) => gsap.fromTo(item, { y: rm ? 0 : 34, opacity: rm ? 1 : 0 }, { y: 0, opacity: 1, duration: rm ? 0 : .85, delay: rm ? 0 : i * .06, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 88%', once: true } }));
    gsap.to('.education-progress', { height: '100%', ease: 'none', scrollTrigger: { trigger: '#edu', start: 'top 72%', end: 'bottom 72%', scrub: true } });
    $$('.education-card').forEach((card, i) => gsap.fromTo(card, { y: rm ? 0 : 38, opacity: rm ? 1 : 0 }, { y: 0, opacity: 1, duration: rm ? 0 : .9, delay: rm ? 0 : i * .08, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 88%', once: true } }));
    $$('.project-card').forEach((card, i) => gsap.fromTo(card, { y: rm ? 0 : 24, opacity: rm ? 1 : 0 }, { y: 0, opacity: 1, duration: rm ? 0 : .7, delay: rm ? 0 : (i % 3) * .09, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 90%', once: true } }));
    if (!rm) {
        gsap.from('.hero-content>div:first-child>*', { y: 50, opacity: 0, stagger: .1, duration: 1, delay: .1, ease: 'power3.out' }); gsap.from('.hero-wordmark', { yPercent: 12, opacity: 0, duration: 1.4 }); gsap.from('.hero-portrait', { opacity: 0, scale: 1.05, duration: 1.4 }); gsap.from('.hero-statistics div', { x: 40, opacity: 0, stagger: .12, delay: .5, duration: .9 });
        if (innerWidth > 720) { gsap.to('.hero-wordmark', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true } }); gsap.to('.hero-portrait', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true } }) }
        if (fine) $$('.button-magnetic').forEach(b => { b.onmousemove = e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .3 }) }; b.onmouseleave = () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }) })
    }
    spy()
}
addEventListener('load', () => { const l = $('#ld'); if (!G) { l && l.remove(); return } go(); gsap.to('#ld i', { width: 170, duration: .9, ease: 'power2.inOut', onComplete: () => gsap.to(l, { yPercent: -100, duration: .8, ease: 'power3.inOut', onComplete: () => l.remove() }) }) });
setTimeout(() => { const l = $('#ld'); l && l.remove() }, 4500);
// mobile keyboard + form UX
if (window.visualViewport) visualViewport.addEventListener('resize', () => document.body.classList.toggle('kb', innerHeight - visualViewport.height > 150));
if (!fine) $$('#f input,#f textarea').forEach(el => el.addEventListener('focus', () => setTimeout(() => el.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }), 300)));
$('#sm').setAttribute('aria-live', 'polite');

