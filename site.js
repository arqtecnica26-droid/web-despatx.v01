(() => {
  const config = window.WEB_CONFIG || {};

  for (const [id, key] of [['m3', 'sketchfabM3'], ['m4', 'sketchfabM4']]) {
    const element = document.querySelector(`[data-model="${id}"]`);
    const modelId = (config[key] || '').trim();
    if (/^[0-9a-f-]{32,36}$/i.test(modelId)) {
      const frame = document.createElement('iframe');
      frame.src = `https://sketchfab.com/models/${encodeURIComponent(modelId)}/embed`;
      frame.title = `Model Sketchfab ${id.toUpperCase()}`;
      frame.allow = 'autoplay; fullscreen; xr-spatial-tracking';
      frame.allowFullscreen = true;
      frame.loading = 'lazy';
      element.replaceChildren(frame);
    }

    const link = document.querySelectorAll('.card')[id === 'm3' ? 0 : 1].querySelector('.secondary');
    const notebookUrl = (config[id === 'm3' ? 'colabM3' : 'colabM4'] || '').trim();
    if (/^https:\/\//.test(notebookUrl)) {
      link.href = notebookUrl;
      link.textContent = `Obrir notebook ${id.toUpperCase()} ↗`;
      link.classList.remove('disabled');
      link.removeAttribute('aria-disabled');
    }
  }

  for (const [id, key] of [['m3', 'graficM3'], ['m4', 'graficM4']]) {
    const url = (config[key] || '').trim();
    if (/^(?:assets\/)?[a-z0-9_./-]+\.html$/i.test(url) && !url.includes('..')) {
      const element = document.querySelector(`[data-chart="${id}"]`);
      const frame = document.createElement('iframe');
      frame.src = url;
      frame.title = `Gràfic interactiu ${id.toUpperCase()}`;
      frame.loading = 'lazy';
      element.replaceChildren(frame);
    }
  }
})();
