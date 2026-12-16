/* EHAB ELBOB shared neon header - presentation only */
(function () {
  const script = document.currentScript;
  const siteRoot = new URL('.', script.src);
  function mountHeader() {
    if (document.querySelector('.ehab-global-header')) return;
    const header = document.createElement('header');
    header.className = 'ehab-global-header';
    const brand = document.createElement('div');
    brand.className = 'ehab-global-brand';
    const avatarFrame = document.createElement('div');
    avatarFrame.className = 'ehab-avatar-frame';
    const avatar = document.createElement('img');
    avatar.src = new URL('profile-avatar.png', siteRoot).href;
    avatar.alt = 'EHAB ELBOB';
    avatar.className = 'ehab-avatar';
    avatarFrame.appendChild(avatar);
    const copy = document.createElement('div');
    copy.className = 'ehab-brand-copy';
    const title = document.createElement('div');
    title.className = 'ehab-brand-title';
    title.textContent = 'EHAB ELBOB';
    const subtitle = document.createElement('div');
    subtitle.className = 'ehab-brand-subtitle';
    subtitle.textContent = 'PLAYSTATION EXPLOIT HOST';
    const symbols = document.createElement('div');
    symbols.className = 'ehab-brand-symbols';
    symbols.textContent = '△  ○  ×  □';
    copy.append(title, subtitle, symbols);
    brand.append(avatarFrame, copy);
    header.appendChild(brand);
    const current = new URL(location.href);
    const rootIndex = new URL('index.html', siteRoot);
    const currentIsHome = current.pathname === siteRoot.pathname || current.pathname === rootIndex.pathname;
    if (!currentIsHome) {
      const home = document.createElement('a');
      home.className = 'ehab-home-link';
      home.href = rootIndex.href;
      home.textContent = '⌂ HOME';
      header.appendChild(home);
    }
    document.body.insertBefore(header, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountHeader, { once: true });
  else mountHeader();
})();
