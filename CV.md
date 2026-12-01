---
layout: page
title: CV
description: Curriculum vitae of Sam Wilcock, research fellow in robotic construction at the Politecnico di Milano.
pdf_viewer: true
redirect_from:
  - /cv/
---

I'm a research fellow in [AS_Lab](https://archstructlab.com) at the Politecnico di Milano, working on robotic construction, digital fabrication and computational design for architecture. I did my PhD, *Efficient Robotic Assembly of Shell Structures*, at the School of Civil Engineering, University of Leeds, and I'm a Fellow of the Higher Education Academy. My papers are listed on the [publications](/publications/) page.

[Download the CV (PDF)](/Files/CV.pdf)

<div class="cv-frame">
  <p id="cv-viewer-status" class="cv-status">Loading CV…</p>
  <div id="cv-viewer-container" class="cv-container" role="region" aria-label="CV (PDF)">
    <div id="cv-viewer" class="pdfViewer"></div>
  </div>
</div>

<noscript>
  <p>Enable JavaScript to view the CV inline, or use the download link above.</p>
</noscript>

<script type="module">
  const BASE = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.7.76';
  const PDF_URL = '/Files/CV.pdf';
  const container = document.getElementById('cv-viewer-container');
  const viewer = document.getElementById('cv-viewer');
  const statusEl = document.getElementById('cv-viewer-status');

  try {
    // pdf_viewer.mjs reads globalThis.pdfjsLib when evaluated, so load pdf.min.mjs first.
    const pdfjsLib = await import(`${BASE}/build/pdf.min.mjs`);
    globalThis.pdfjsLib ??= pdfjsLib;
    const { EventBus, PDFLinkService, PDFViewer } = await import(`${BASE}/web/pdf_viewer.mjs`);

    pdfjsLib.GlobalWorkerOptions.workerSrc = `${BASE}/build/pdf.worker.min.mjs`;

    const eventBus = new EventBus();
    const linkService = new PDFLinkService({
      eventBus,
      externalLinkTarget: 2,
      externalLinkRel: 'noopener noreferrer',
    });
    const pdfViewer = new PDFViewer({
      container,
      viewer,
      eventBus,
      linkService,
    });
    linkService.setViewer(pdfViewer);

    let lastWidth = container.clientWidth;
    eventBus.on('pagesinit', () => {
      pdfViewer.currentScaleValue = 'page-width';
      statusEl.hidden = true;
    });

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => {
        if (pdfViewer.pagesCount && Math.abs(container.clientWidth - lastWidth) > 4) {
          lastWidth = container.clientWidth;
          pdfViewer.currentScaleValue = 'page-width';
        }
      }).observe(container);
    }

    const doc = await pdfjsLib.getDocument({
      url: PDF_URL,
      cMapUrl: `${BASE}/cmaps/`,
      cMapPacked: true,
    }).promise;

    pdfViewer.setDocument(doc);
    linkService.setDocument(doc, null);
  } catch (err) {
    console.error('Failed to render CV PDF:', err);
    statusEl.textContent = 'Unable to render the PDF inline in this browser. Please use the download link above.';
  }
</script>
