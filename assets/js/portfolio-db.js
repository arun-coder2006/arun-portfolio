/* Supabase integration for the public portfolio. */
(() => {
  const url = window.PORTFOLIO_SUPABASE_URL;
  const key = window.PORTFOLIO_SUPABASE_KEY;
  if (!url || !key || !window.supabase) return;
  const db = window.supabase.createClient(url, key);
  window.portfolioDb = db;
  const esc = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = value => { try { const u = new URL(value); return ['https:','http:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } };

  async function loadPublicContent() {
    try {
      const [{data: profile}, {data: projects}, {data: skills}] = await Promise.all([
        db.from('portfolio_profile').select('*').eq('id', 1).maybeSingle(),
        db.from('portfolio_projects').select('*').eq('is_published', true).order('sort_order'),
        db.from('portfolio_skills').select('*').eq('is_published', true).order('sort_order')
      ]);
      if (profile && Array.isArray(window.PORTFOLIO_STATIONS)) {
        const about = window.PORTFOLIO_STATIONS.find(x => x.name === 'About me');
        const contact = window.PORTFOLIO_STATIONS.find(x => x.name === 'Contact');
        if (about && profile.bio) {
          const bio = esc(profile.bio);
          about.html = about.html.replace(/Computer Science graduate with knowledge in Python, Django, Data Science, and Web Development\.[\s\S]*?software development\./, bio);
        }
        if (about && profile.display_name) about.html = about.html.replaceAll('Arun R', esc(profile.display_name));
        if (about && profile.headline) about.html = about.html.replace('Computer Science graduate', esc(profile.headline));
        if (contact) {
          if (profile.email) contact.html = contact.html.replaceAll('arun.coder2006@gmail.com', esc(profile.email));
          if (profile.phone) contact.html = contact.html.replaceAll('6381948105', esc(profile.phone));
          if (profile.linkedin_url) contact.html = contact.html.replace('https://www.linkedin.com/in/arun-r-9706303a4', safeUrl(profile.linkedin_url));
          if (profile.github_url) contact.html = contact.html.replace('https://github.com/arun-coder2006', safeUrl(profile.github_url));
        }
      }
      if (projects?.length && Array.isArray(window.PORTFOLIO_STATIONS)) {
        const work = window.PORTFOLIO_STATIONS.find(x => x.name === 'Work');
        if (work) work.html += `<div class="sec"><h3>More Projects</h3><div class="grid">${projects.map(p => `<article class="cx"><h4>${esc(p.title)}</h4><p>${esc(p.description)}</p><div class="tags">${(p.technologies||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div>${safeUrl(p.project_url) ? `<p><a href="${safeUrl(p.project_url)}" target="_blank" rel="noopener noreferrer">View project ↗</a></p>` : ''}</article>`).join('')}</div></div>`;
      }
      if (skills?.length && Array.isArray(window.PORTFOLIO_STATIONS)) {
        const section = window.PORTFOLIO_STATIONS.find(x => x.name === 'Skills');
        if (section) {
          const groups = [...new Set(skills.map(s=>s.category))];
          section.html += `<div class="sec"><h3>Additional Skills</h3><div class="grid">${groups.map(g=>`<div class="cx"><h4>${esc(g)}</h4><div class="tags">${skills.filter(s=>s.category===g).map(s=>`<span>${esc(s.skill_name)}</span>`).join('')}</div></div>`).join('')}</div></div>`;
        }
      }
    } catch (err) { console.warn('Portfolio content could not be loaded from Supabase.', err); }
  }
  loadPublicContent();

  document.addEventListener('submit', async event => {
    const form = event.target.closest('#portfolio-contact-form');
    if (!form) return;
    event.preventDefault();
    const status = form.querySelector('[role="status"]');
    const submit = form.querySelector('button[type="submit"]');
    const values = Object.fromEntries(new FormData(form).entries());
    submit.disabled = true; status.textContent = 'Sending…';
    try {
      const {error} = await db.from('portfolio_messages').insert({name:values.name.trim(), email:values.email.trim(), subject:values.subject.trim(), message:values.message.trim()});
      if (error) throw error;
      form.reset(); status.textContent = 'Thanks! Your message has been sent.';
    } catch (error) { console.error(error); status.textContent = 'Could not send your message. Please try again later or email me directly.'; }
    finally { submit.disabled = false; }
  });
})();
