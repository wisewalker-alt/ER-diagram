const RENDERER_URL = 'https://render.githubusercontent.com/plantuml/frame.html';

function initPlantUMLBlocks() {
  const blocks = document.querySelectorAll('pre[lang="plantuml"]');

  blocks.forEach((block, i) => {
    const source = block.textContent;
    const requestId = `puml-${i}-${Date.now()}`;
    const dark = document.documentElement.dataset.colorMode === 'dark';

    const iframe = document.createElement('iframe');
    iframe.src = RENDERER_URL;
    iframe.sandbox = 'allow-scripts';
    iframe.style.cssText = 'border:none; width:100%; overflow:hidden;';

    iframe.addEventListener('load', () => {
      iframe.contentWindow.postMessage({
        type: 'PLANTUML_RENDER',
        source, requestId,
        options: { dark }
      }, new URL(RENDERER_URL).origin);
    });

    window.addEventListener('message', (e) => {
      if (e.data.requestId !== requestId) return;
      if (e.data.type === 'PLANTUML_RESULT') {
        iframe.style.height = e.data.height + 'px';
      }
    });

    block.parentElement.replaceWith(iframe);
  });
}

document.addEventListener('DOMContentLoaded', initPlantUMLBlocks);
