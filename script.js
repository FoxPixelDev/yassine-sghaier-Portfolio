document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Top-level tab switching (Projects / Experience / Skills / Education) ---------- */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabButtons.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      tabPanes.forEach(pane => {
        const match = pane.id === `tab-${target}`;
        pane.classList.toggle('is-active', match);
        pane.hidden = !match;
      });
    });
  });

  /* ---------- Project icon switching within the Projects tab ---------- */
  const iconButtons = document.querySelectorAll('.icon-btn');
  const detailPanels = document.querySelectorAll('.detail-panel');

  iconButtons.forEach(icon => {
    icon.addEventListener('click', () => {
      const target = icon.dataset.project;

      iconButtons.forEach(i => {
        const active = i === icon;
        i.classList.toggle('is-active', active);
        i.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      detailPanels.forEach(panel => {
        const match = panel.id === `panel-${target}`;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
    });
  });

});