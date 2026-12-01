import PhotoSwipeLightbox from '/photoswipe/dist/photoswipe-lightbox.esm.js';

if (document.querySelector('[data-lightbox]')) {
  const lightbox = new PhotoSwipeLightbox({
    gallery: '[data-lightbox]',
    children: 'a[data-pswp-width]',
    pswpModule: () => import('/photoswipe/dist/photoswipe.esm.js')
  });
  const labels = {
    en: { closeTitle: 'Close', zoomTitle: 'Zoom', arrowPrevTitle: 'Previous photo', arrowNextTitle: 'Next photo' },
    de: { closeTitle: 'Schließen', zoomTitle: 'Zoom', arrowPrevTitle: 'Vorheriges Foto', arrowNextTitle: 'Nächstes Foto' }
  };
  lightbox.on('beforeOpen', () => {
    Object.assign(lightbox.pswp.options, labels[document.documentElement.lang]);
  });
  lightbox.init();
}
