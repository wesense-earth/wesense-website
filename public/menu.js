// The menu every WeSense site shows. Edit the two lists and all of them change.
// Use: <script src="https://wesense.earth/menu.js"></script> and <wesense-menu></wesense-menu>.
//   show="app" or show="site"  one half only (otherwise both, with a divider)
//   skip="Docs"                leave a link out
//   flasher="/flasher"         a station's own flasher address
(() => {
  if (customElements.get('wesense-menu')) return;
  const APP = [
    ['Dashboard', 'https://map.wesense.earth/#dashboard'],
    ['Map', 'https://map.wesense.earth/#map'],
    ['Stats', 'https://map.wesense.earth/#stats'],
    ['Visualisations', 'https://map.wesense.earth/#visualisations'],
  ];
  const SITE = [
    ['Home', 'https://wesense.earth/'],
    ['Mission', 'https://wesense.earth/#mission'],
    ['The Why', 'https://wesense.earth/#why'],
    ['How It Works', 'https://wesense.earth/#how'],
    ['Vision', 'https://wesense.earth/#vision'],
    ['Roadmap', 'https://wesense.earth/#roadmap'],
    ['Contribute', 'https://wesense.earth/#contribute'],
    ['Flasher', 'https://wesense.earth/flasher/'],
    ['Docs', 'https://docs.wesense.earth/'],
  ];
  const element = (tag, properties) => Object.assign(document.createElement(tag), properties);
  // The links take each site's own styling, as if they were written in its menu.
  document.head.append(element('style', { textContent: 'wesense-menu { display: contents }' }));
  customElements.define('wesense-menu', class extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const show = this.getAttribute('show');
      if (show !== 'site') {
        for (const [text, href] of APP) this.append(element('a', { textContent: text, href, className: 'nav-link nav-app-link app' }));
      }
      if (!show) this.append(element('span', { textContent: '|', ariaHidden: 'true', className: 'sep nav-site-separator' }));
      if (show === 'app') return;
      for (const [text, address] of SITE) {
        if (text === this.getAttribute('skip')) continue;
        const href = (text === 'Flasher' && this.getAttribute('flasher')) || address;
        this.append(element('a', { textContent: text, href, className: 'nav-link' }));
      }
    }
  });
})();
