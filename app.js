(function(){
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  // Mobile menu
  const btn = document.querySelector('.hamburger');
  const mobile = document.querySelector('.mobile');
  if(btn && mobile){
    btn.addEventListener('click', ()=>{
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      mobile.style.display = open ? 'none' : 'block';
      mobile.setAttribute('aria-hidden', String(open));
    });
    mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
      btn.setAttribute('aria-expanded','false');
      mobile.style.display='none';
      mobile.setAttribute('aria-hidden','true');
    }));
  }

  // Reveal on scroll
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} 
    });
  }, {threshold: 0.12});
  reveals.forEach(r=>io.observe(r));

  // Active nav on scroll
  const navLinks = Array.from(document.querySelectorAll('.nav__links a'));
  const sections = navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const setActive = () => {
    const y = window.scrollY + 120;
    let activeId = 'home';
    for(const s of sections){
      if(s.offsetTop <= y) activeId = s.id;
    }
    navLinks.forEach(a=>{
      const id = a.getAttribute('href').slice(1);
      a.classList.toggle('active', id === activeId);
    });
  };
  window.addEventListener('scroll', setActive, {passive:true});
  setActive();

  // Architecture explainer
  const map = {
    sources: {t:'Data Sources', b:'Connect existing fab data: particle counts, pressure, chemistry, tool status, and operational telemetry from SCADA/MES/IoT.'},
    physics: {t:'Physics Simulation', b:'Leverage CFD-informed knowledge to understand airflow patterns and transport behavior in the cleanroom.'},
    ai: {t:'Physics-Informed AI', b:'Reduced-order models retain physics meaning while running fast enough for operational use.'},
    state: {t:'Live Twin State', b:'Fuse measurements with the virtual model to estimate full 3D conditions, including “virtual sensors” where you lack instrumentation.'},
    predict: {t:'Predictions & Alerts', b:'Forecast contamination risk, filter saturation, and stability; trigger early alerts with prescriptive recommendations.'},
    sandbox: {t:'What-If Sandbox', b:'Run scenarios safely - HVAC changes, tool moves, filter swaps - to quantify impact before touching the real fab.'},
    dash: {t:'Dashboards & APIs', b:'Deliver insights to operators and leaders through dashboards and integrations into your workflows.'}
  };
  const nodes = Array.from(document.querySelectorAll('.arch__node'));
  const archTitle = document.getElementById('archTitle');
  const archText = document.getElementById('archText');
  nodes.forEach(n=>n.addEventListener('click', ()=>{
    nodes.forEach(x=>x.classList.remove('active'));
    n.classList.add('active');
    const k = n.dataset.arch;
    const v = map[k];
    if(v && archTitle && archText){
      archTitle.textContent = v.t;
      archText.textContent = v.b;
    }
  }));

  // Contact form -> mailto (no backend required)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(form);
      const name = (fd.get('name')||'').toString();
      const email = (fd.get('email')||'').toString();
      const company = (fd.get('company')||'').toString();
      const role = (fd.get('role')||'').toString();
      const interest = (fd.get('interest')||'Demo').toString();
      const msg = (fd.get('message')||'').toString();
      const subject = encodeURIComponent(`[${interest}] TwinFab inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi TwinFab team,

`+
        `I’m reaching out about: ${interest}.

`+
        `Details:
`+
        `- Name: ${name}
`+
        `- Email: ${email}
`+
        `- Company: ${company}
`+
        `- Role: ${role}

`+
        `Message:
${msg}

`+
        `Thanks,
${name}`
      );
      window.location.href = `mailto:contact@twinfab.ai?subject=${subject}&body=${body}`;
    });
  }
})();
