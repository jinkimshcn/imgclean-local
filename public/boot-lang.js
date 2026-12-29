(function () {
  var EN = {
    htmlLang: 'en',
    title: 'ImgClean Local · Convert, compress, resize, and strip EXIF locally',
    skip: 'Skip to tools',
    brand: 'ImgClean Local',
    heroTitle: 'Compress and clean photos on this device',
    tagline: 'Drop a file or try an example. Convert, compress, resize, and strip EXIF/GPS in the browser',
    privacyBadge: '100% Local — Images Never Leave Your Device',
    noSignup: 'No signup',
    langSwitch: 'KO',
    langSwitchAria: 'Switch to Korean',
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
    dropTitle: 'Drop images here or choose files',
    dropHint: 'Paste also works',
    dropMulti: 'Drop more than one file at a time',
    pickFile: 'Choose files',
    loadSample: 'Try an example',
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
    zoomOriginal: 'Original 200%',
    zoomResult: 'Result 200%',
    emptyPreview: 'Drop an image or try an example to see the preview here',
    footerGumroad: '$0+ free starter',
    resultCtaTitle: 'Next local step',
    resultCtaLead:
      'After you download the result, continue in a related local tool or get the $0+ free starter for freelancers and creators who process images locally',
    resultCtaStore: '$0+ free starter for freelancers and creators who process images locally'
  };

  var EN_RESULT_HREF =
    'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=result_cta&utm_campaign=freelance_starter_free&utm_content=en';
  var EN_FOOTER_HREF =
    'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=en';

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

  function reveal() {
    document.documentElement.classList.remove('i18n-pending');
  }

  if (!document.body) {
    if (detectLang() === 'en') document.documentElement.classList.add('i18n-pending');
    return;
  }

  if (detectLang() !== 'en') {
    reveal();
    return;
  }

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
  var resultCta = document.getElementById('result-cta-store');
  if (resultCta) resultCta.href = EN_RESULT_HREF;
  var footerCta = document.getElementById('footer-gumroad');
  if (footerCta) footerCta.href = EN_FOOTER_HREF;
  reveal();
})();
