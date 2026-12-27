(function () {
  var EN = {
    htmlLang: 'en',
    title: 'ImgClean Local · Convert, compress, resize, and strip EXIF locally',
    skip: 'Skip to tools',
    brand: 'ImgClean Local',
    tagline: 'Convert, compress, resize, strip metadata, watermark, and build PDFs entirely in the browser',
    privacyBadge: '100% Local — Images Never Leave Your Device',
    langSwitch: '한국어',
    langSwitchAria: '한국어로 전환',
    noNetwork: 'No network requests',
    toolNav: 'Image tools',
    sisterNav: 'Sister tools',
    tabConvert: 'Convert & Compress',
    tabResize: 'Resize & Social Presets',
    tabExif: 'EXIF & Metadata Stripper',
    tabCrop: 'Aspect Ratio & Pad/Crop',
    tabExport: 'Base64 / Data URI & Favicon Pack',
    tabWatermark: 'Batch Watermark Studio',
    tabPdf: 'Images to PDF / Print Sheet',
    convertLead: 'Convert to WebP, PNG, or JPEG, move the quality slider, and read before/after size plus savings',
    dropTitle: 'Drop image files or choose them',
    dropHint: 'Files are read only on this device',
    dropMulti: 'Drop more than one file at a time',
    pickFile: 'Choose files',
    loadSample: 'Create sample image',
    outputFormat: 'Output format',
    quality: 'Quality',
    beforeSize: 'Before',
    afterSize: 'After',
    savings: 'Savings',
    filesQueued: 'Queued files',
    processBatch: 'Process batch',
    downloadZip: 'Download ZIP',
    clearFiles: 'Clear list',
    previewBefore: 'Before preview',
    previewAfter: 'After preview',
    emptyPreview: 'Load an image to see the preview here'
  };

  function detectLang() {
    var params = new URLSearchParams(window.location.search);
    var query = params.get('lang');
    if (query === 'en' || query === 'ko') return query;
    try {
      var stored = window.localStorage.getItem('imgclean-lang');
      if (stored === 'en' || stored === 'ko') return stored;
    } catch (error) {}
    return navigator.language && navigator.language.toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en';
  }

  if (detectLang() !== 'en') return;
  document.documentElement.lang = EN.htmlLang;
  document.title = EN.title;
  document.querySelectorAll('[data-i18n]').forEach(function (node) {
    var key = node.getAttribute('data-i18n');
    if (EN[key]) node.textContent = EN[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
    var key = node.getAttribute('data-i18n-aria');
    if (EN[key]) node.setAttribute('aria-label', EN[key]);
  });
})();
