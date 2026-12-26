import { SITE } from './lib/site.js';

export { SITE };

function guide(partial) {
  return partial;
}

export const GUIDES = [
  guide({
    slug: 'png-jpg-to-webp-local',
    lang: 'en',
    pair: 'png-jpg-to-webp-local-kr',
    tab: 'convert',
    title: 'Convert PNG and JPG to WebP Locally',
    h1: 'Convert PNG and JPG to WebP Locally',
    description:
      'Convert PNG and JPG to WebP in the browser with a live quality slider, before/after size, and no upload',
    lead: 'WebP usually shrinks photo and UI assets versus PNG or JPEG. ImgClean Local converts those files on Canvas so the bytes never leave the device',
    causesTitle: 'Why teams convert to WebP',
    causes: [
      { title: 'PNG photos stay heavy', body: 'A PNG screenshot or photo keeps lossless pixels, so a simple blog image can weigh several megabytes' },
      { title: 'JPEG artifacts stack', body: 'Re-saving a JPEG in a chat app or CMS can add a second round of compression before you even publish' },
      { title: 'Online converters upload the file', body: 'Unknown convert sites receive the original photo, including faces, receipts, and unreleased product shots' }
    ],
    tableTitle: 'Format choice and the local path',
    tableHeaders: ['Need', 'Keep', 'Local action'],
    tableRows: [
      ['Smaller photo for a site', 'JPEG or WebP', 'Convert to WebP and lower quality until the preview still looks clean'],
      ['UI with transparency', 'PNG or WebP', 'Keep PNG when every pixel must stay exact, or WebP when size matters more'],
      ['Archive master', 'PNG', 'Convert a copy, keep the original PNG off the public folder']
    ],
    howtoTitle: 'How to convert PNG or JPG to WebP locally',
    howto: [
      'Open Convert & Compress and drop one or more PNG or JPG files',
      'Set the output format to WebP and move the quality slider between 10 and 100',
      'Compare before and after size, then download one file or the whole batch'
    ],
    toolLabel: 'Open Convert & Compress',
    faq: [
      { q: 'Does converting to WebP upload my PNG or JPG', a: 'No. ImgClean Local reads the file with browser APIs and encodes WebP on Canvas. There is no upload, account, or external API' },
      { q: 'What quality should I start with', a: 'Start near 80 for photos. Drop toward 60 if the file is still heavy, and raise toward 90 if edges look muddy' },
      { q: 'Can I convert a whole folder at once', a: 'Drop multiple files, run Process batch, then download each result or the ZIP' }
    ],
    related: ['compress-images-offline-privacy', 'resize-images-youtube-blog-presets', 'png-jpg-to-webp-local-kr']
  }),
  guide({
    slug: 'png-jpg-to-webp-local-kr',
    lang: 'ko',
    pair: 'png-jpg-to-webp-local',
    tab: 'convert',
    title: 'PNG JPG를 WebP로 로컬 변환',
    h1: 'PNG JPG를 WebP로 로컬 변환',
    description: '브라우저에서 PNG와 JPG를 WebP로 바꾸고 품질 슬라이더와 변환 전후 용량을 확인합니다. 업로드가 없습니다',
    lead: 'WebP는 PNG나 JPEG보다 사진과 UI 용량을 줄이는 경우가 많습니다. ImgClean Local은 Canvas에서 변환하므로 바이트가 기기 밖으로 나가지 않습니다',
    causesTitle: 'WebP로 바꾸는 이유',
    causes: [
      { title: 'PNG 사진이 무겁습니다', body: 'PNG는 픽셀을 그대로 담아 블로그 이미지 하나가 수 MB가 되기 쉽습니다' },
      { title: 'JPEG를 다시 저장하면 손상이 쌓입니다', body: '메신저나 CMS에서 JPEG를 다시 저장하면 게시 전에 한 번 더 압축됩니다' },
      { title: '온라인 변환기는 파일을 올립니다', body: '출처를 모르는 변환 사이트는 얼굴, 영수증, 미공개 제품 사진이 담긴 원본을 받습니다' }
    ],
    tableTitle: '형식 선택과 로컬 처리',
    tableHeaders: ['필요한 작업', '유지할 형식', '로컬 조치'],
    tableRows: [
      ['사이트용 사진을 줄이기', 'JPEG 또는 WebP', 'WebP로 바꾸고 미리보기가 깨끗할 때까지 품질을 낮춥니다'],
      ['투명 UI', 'PNG 또는 WebP', '픽셀이 정확해야 하면 PNG, 용량이 더 중요하면 WebP를 씁니다'],
      ['원본 보관', 'PNG', '복사본만 변환하고 원본 PNG는 공개 폴더 밖에 둡니다']
    ],
    howtoTitle: 'PNG 또는 JPG를 WebP로 로컬 변환하는 순서',
    howto: [
      '변환·압축 탭에서 PNG 또는 JPG 파일을 하나 이상 놓습니다',
      '출력 형식을 WebP로 두고 품질 슬라이더를 10에서 100 사이로 움직입니다',
      '변환 전후 용량을 비교한 뒤 한 파일 또는 일괄 결과를 받습니다'
    ],
    toolLabel: '변환·압축 열기',
    faq: [
      { q: 'WebP 변환 때 PNG나 JPG가 업로드되나요', a: '아닙니다. ImgClean Local은 브라우저 API로 파일을 읽고 Canvas에서 WebP를 만듭니다. 업로드, 계정, 외부 API가 없습니다' },
      { q: '품질은 어디서 시작하면 되나요', a: '사진은 80 근처에서 시작합니다. 용량이 크면 60 쪽으로 내리고, 경계가 뭉개지면 90 쪽으로 올립니다' },
      { q: '여러 파일을 한 번에 바꿀 수 있나요', a: '여러 파일을 놓고 일괄 처리를 누른 뒤 개별 결과 또는 ZIP을 받으면 됩니다' }
    ],
    related: ['compress-images-offline-privacy-kr', 'resize-images-youtube-blog-presets-kr', 'png-jpg-to-webp-local']
  }),
  guide({
    slug: 'compress-images-offline-privacy',
    lang: 'en',
    pair: 'compress-images-offline-privacy-kr',
    tab: 'convert',
    title: 'Compress Images Offline Without Uploading',
    h1: 'Compress Images Offline Without Uploading',
    description:
      'Compress JPEG and WebP images offline in the browser with a quality slider, size readout, and zero upload',
    lead: 'Compression is a local encode, not a cloud job. ImgClean Local redraws the pixels on Canvas and writes a smaller JPEG or WebP on this device',
    causesTitle: 'Why offline compression matters',
    causes: [
      { title: 'Client photos contain private detail', body: 'A product shot, ID scan, or family photo should not sit on an unknown compressor disk' },
      { title: 'Quality 100 is rarely needed on the web', body: 'Most screens cannot show the extra JPEG detail that doubles file size' },
      { title: 'Batch uploads stall on weak networks', body: 'A local batch keeps working on a plane, in a locked office, or behind a strict firewall' }
    ],
    tableTitle: 'Compression targets',
    tableHeaders: ['Asset', 'Start quality', 'Check'],
    tableRows: [
      ['Blog photo', '75 to 85', 'Look at faces and text edges in the after preview'],
      ['UI screenshot', 'PNG or WebP 90', 'Keep PNG if 1px lines blur'],
      ['Thumbnail', '60 to 75', 'Confirm the smaller file still reads at card size']
    ],
    howtoTitle: 'How to compress images offline',
    howto: [
      'Open Convert & Compress and drop the images',
      'Keep JPEG or WebP, then move the quality slider and watch the savings readout',
      'Download the smaller files. The originals never leave the browser tab'
    ],
    toolLabel: 'Open Convert & Compress',
    faq: [
      { q: 'Can I compress images with the network off', a: 'Yes. After the page loads, encode runs on Canvas. No compressor API is called' },
      { q: 'Why did PNG stay the same size', a: 'PNG encode is lossless. Switch to JPEG or WebP when you need a smaller photo' },
      { q: 'Does a negative savings number mean failure', a: 'A larger result can happen if you convert a small JPEG to PNG. Pick a lossy format for photos' }
    ],
    related: ['png-jpg-to-webp-local', 'remove-exif-gps-metadata-local', 'compress-images-offline-privacy-kr']
  }),
  guide({
    slug: 'compress-images-offline-privacy-kr',
    lang: 'ko',
    pair: 'compress-images-offline-privacy',
    tab: 'convert',
    title: '업로드 없이 오프라인으로 이미지 압축',
    h1: '업로드 없이 오프라인으로 이미지 압축',
    description: '브라우저에서 JPEG와 WebP를 오프라인으로 압축하고 품질 슬라이더와 용량을 확인합니다. 업로드가 없습니다',
    lead: '압축은 클라우드 작업이 아니라 로컬 인코딩입니다. ImgClean Local은 Canvas에서 픽셀을 다시 그리고 이 기기에서 더 작은 JPEG 또는 WebP를 씁니다',
    causesTitle: '오프라인 압축이 필요한 이유',
    causes: [
      { title: '고객 사진에 비공개 정보가 있습니다', body: '제품 사진, 신분증 스캔, 가족 사진은 모르는 압축기 디스크에 남으면 안 됩니다' },
      { title: '웹에서는 품질 100이 거의 필요 없습니다', body: '대부분의 화면은 용량을 두 배로 만드는 JPEG 세부 묘사를 보여 주지 못합니다' },
      { title: '약한 네트워크에서 일괄 업로드가 멈춥니다', body: '로컬 일괄 처리는 비행기, 잠긴 사무실, 엄격한 방화벽 안에서도 동작합니다' }
    ],
    tableTitle: '압축 목표',
    tableHeaders: ['자산', '시작 품질', '확인'],
    tableRows: [
      ['블로그 사진', '75에서 85', '결과 미리보기에서 얼굴과 글자 경계를 봅니다'],
      ['UI 스크린샷', 'PNG 또는 WebP 90', '1px 선이 흐려지면 PNG를 유지합니다'],
      ['썸네일', '60에서 75', '카드 크기에서도 읽히는지 확인합니다']
    ],
    howtoTitle: '오프라인으로 이미지를 압축하는 순서',
    howto: [
      '변환·압축 탭에서 이미지를 놓습니다',
      'JPEG 또는 WebP를 유지한 뒤 품질 슬라이더를 움직이고 절감률을 봅니다',
      '더 작아진 파일을 받습니다. 원본은 브라우저 탭 밖으로 나가지 않습니다'
    ],
    toolLabel: '변환·압축 열기',
    faq: [
      { q: '네트워크를 끈 상태에서도 압축되나요', a: '됩니다. 페이지가 열린 뒤에는 Canvas에서 인코딩합니다. 압축 API를 호출하지 않습니다' },
      { q: 'PNG 용량이 그대로인 이유는 무엇인가요', a: 'PNG 인코딩은 무손실입니다. 사진을 줄이려면 JPEG 또는 WebP로 바꾸세요' },
      { q: '절감률이 음수이면 실패한 건가요', a: '작은 JPEG를 PNG로 바꾸면 결과가 더 커질 수 있습니다. 사진은 손실 형식을 고르세요' }
    ],
    related: ['png-jpg-to-webp-local-kr', 'remove-exif-gps-metadata-local-kr', 'compress-images-offline-privacy']
  }),
  guide({
    slug: 'remove-exif-gps-metadata-local',
    lang: 'en',
    pair: 'remove-exif-gps-metadata-local-kr',
    tab: 'exif',
    title: 'Remove EXIF and GPS Metadata from Photos Locally',
    h1: 'Remove EXIF and GPS Metadata from Photos Locally',
    description:
      'Inspect photo dimensions, MIME, size, and EXIF presence, then strip EXIF and GPS by re-encoding on Canvas with no upload',
    lead: 'Phone photos often carry camera model, timestamps, and GPS. ImgClean Local inspects markers locally and writes a clean file by drawing pixels to Canvas',
    causesTitle: 'What metadata leaks',
    causes: [
      { title: 'GPS can pin a home or shoot location', body: 'A JPEG APP1 EXIF block can store latitude and longitude from the phone' },
      { title: 'Camera and time tags identify a device', body: 'Make, model, and DateTimeOriginal stay in the file after a simple rename' },
      { title: 'Social re-uploads are not a reliable strip', body: 'Some platforms keep a copy of the original, and a direct file share skips that rewrite' }
    ],
    tableTitle: 'Inspect then strip',
    tableHeaders: ['Signal', 'Meaning', 'Local action'],
    tableRows: [
      ['EXIF present', 'APP1 or PNG text/eXIf chunks exist', 'Re-encode on Canvas and download the clean file'],
      ['GPS present', 'TIFF IFD contains a GPS pointer', 'Strip before you send the photo outside the device'],
      ['EXIF absent', 'No metadata markers found', 'A re-encode is optional unless you also need a format change']
    ],
    howtoTitle: 'How to strip EXIF and GPS locally',
    howto: [
      'Open EXIF & Metadata Stripper and choose the photo',
      'Read dimensions, MIME, file size, and the EXIF or GPS indicator',
      'Click Strip metadata and download. The clean file is encoded in this tab'
    ],
    toolLabel: 'Open EXIF Stripper',
    faq: [
      { q: 'Does stripping upload the photo', a: 'No. Inspection reads bytes in memory. The clean file is a Canvas encode' },
      { q: 'Will pixels change', a: 'JPEG and WebP re-encode at high quality. PNG stays lossless. Metadata markers are dropped because Canvas writes pixels only' },
      { q: 'Can I check GPS before I strip', a: 'Yes. The inspector reports EXIF presence and GPS presence from local marker parsing' }
    ],
    related: ['compress-images-offline-privacy', 'png-jpg-to-webp-local', 'remove-exif-gps-metadata-local-kr']
  }),
  guide({
    slug: 'remove-exif-gps-metadata-local-kr',
    lang: 'ko',
    pair: 'remove-exif-gps-metadata-local',
    tab: 'exif',
    title: '사진 EXIF GPS 메타데이터 로컬 제거',
    h1: '사진 EXIF GPS 메타데이터 로컬 제거',
    description: '사진 크기, MIME, 용량, EXIF 여부를 확인하고 Canvas 재인코딩으로 EXIF와 GPS를 지웁니다. 업로드가 없습니다',
    lead: '휴대폰 사진에는 카메라 모델, 시각, GPS가 남는 경우가 많습니다. ImgClean Local은 마커를 로컬에서 확인하고 픽셀을 Canvas에 그려 깨끗한 파일을 씁니다',
    causesTitle: '메타데이터가 새는 지점',
    causes: [
      { title: 'GPS는 집이나 촬영 위치를 찍을 수 있습니다', body: 'JPEG APP1 EXIF 블록에 휴대폰 위도와 경도가 들어갈 수 있습니다' },
      { title: '카메라와 시각 태그는 기기를 가리킵니다', body: '제조사, 모델, DateTimeOriginal은 파일 이름만 바꿔도 남습니다' },
      { title: 'SNS 재업로드는 확실한 제거가 아닙니다', body: '일부 플랫폼은 원본 사본을 남기고, 파일 직접 공유는 그 재작성도 건너뜁니다' }
    ],
    tableTitle: '확인 후 제거',
    tableHeaders: ['신호', '의미', '로컬 조치'],
    tableRows: [
      ['EXIF 있음', 'APP1 또는 PNG text/eXIf 청크가 있습니다', 'Canvas에서 재인코딩하고 깨끗한 파일을 받습니다'],
      ['GPS 있음', 'TIFF IFD에 GPS 포인터가 있습니다', '사진을 기기 밖으로 보내기 전에 제거합니다'],
      ['EXIF 없음', '메타데이터 마커가 없습니다', '형식 변경이 필요 없으면 재인코딩은 선택입니다']
    ],
    howtoTitle: 'EXIF와 GPS를 로컬에서 지우는 순서',
    howto: [
      'EXIF·메타데이터 제거 탭에서 사진을 고릅니다',
      '크기, MIME, 파일 용량, EXIF 또는 GPS 표시를 읽습니다',
      '메타데이터 제거 후 받기를 누릅니다. 깨끗한 파일은 이 탭에서 인코딩됩니다'
    ],
    toolLabel: 'EXIF 제거 열기',
    faq: [
      { q: '제거할 때 사진이 업로드되나요', a: '아닙니다. 검사는 메모리의 바이트를 읽고, 깨끗한 파일은 Canvas 인코딩입니다' },
      { q: '픽셀이 바뀌나요', a: 'JPEG와 WebP는 높은 품질로 다시 인코딩합니다. PNG는 무손실입니다. Canvas는 픽셀만 쓰므로 메타데이터 마커가 빠집니다' },
      { q: '제거 전에 GPS를 확인할 수 있나요', a: '됩니다. 검사기는 로컬 마커 파싱으로 EXIF 여부와 GPS 여부를 보여 줍니다' }
    ],
    related: ['compress-images-offline-privacy-kr', 'png-jpg-to-webp-local-kr', 'remove-exif-gps-metadata-local']
  }),
  guide({
    slug: 'resize-images-youtube-blog-presets',
    lang: 'en',
    pair: 'resize-images-youtube-blog-presets-kr',
    tab: 'resize',
    title: 'Resize Images for YouTube, Blog, and Social Presets',
    h1: 'Resize Images for YouTube, Blog, and Social Presets',
    description:
      'Resize images to exact pixels with aspect lock plus YouTube 1280×720, Shorts 1080×1920, OG 1200×630, Instagram 1080×1080, Gumroad, and Adobe Stock presets',
    lead: 'Each channel wants a fixed frame. ImgClean Local resizes on Canvas with an aspect lock and one-click presets so you do not guess pixels',
    causesTitle: 'Why exact pixels matter',
    causes: [
      { title: 'YouTube crops a loose thumbnail', body: 'A 1280×720 frame fills the player card. Other sizes get letterboxed or cropped by the platform' },
      { title: 'Open Graph cards expect 1200×630', body: 'Blog and Slack previews look uneven when the source is a tall phone photo' },
      { title: 'Stock and shop covers reject odd sizes', body: 'Adobe Stock 4.6MP 2880×1620 and Gumroad 1280×720 are practical publish gates' }
    ],
    tableTitle: 'Preset map',
    tableHeaders: ['Preset', 'Pixels', 'Use'],
    tableRows: [
      ['YouTube Thumbnail', '1280×720', 'Long-form video cover'],
      ['Shorts / Reels', '1080×1920', 'Vertical short video cover'],
      ['Blog OG', '1200×630', 'Link preview card'],
      ['Instagram Square', '1080×1080', 'Feed post'],
      ['Gumroad Cover', '1280×720', 'Product cover'],
      ['Adobe Stock 4.6MP', '2880×1620', 'Stock still frame']
    ],
    howtoTitle: 'How to resize with presets',
    howto: [
      'Open Resize & Social Presets and load the image',
      'Keep aspect lock on, or type exact width and height',
      'Click a preset, apply resize, and download the result'
    ],
    toolLabel: 'Open Resize',
    faq: [
      { q: 'Does aspect lock stop stretching', a: 'Yes. Changing width recomputes height from the source ratio, and the reverse also holds' },
      { q: 'Should I crop or resize first', a: 'If the source ratio is wrong, crop or pad first, then resize to the preset pixels' },
      { q: 'Are presets processed on a server', a: 'No. Width, height, and Canvas draw stay in the browser' }
    ],
    related: ['aspect-ratio-crop-pad-guide', 'png-jpg-to-webp-local', 'resize-images-youtube-blog-presets-kr']
  }),
  guide({
    slug: 'resize-images-youtube-blog-presets-kr',
    lang: 'ko',
    pair: 'resize-images-youtube-blog-presets',
    tab: 'resize',
    title: 'YouTube 블로그 소셜용 이미지 리사이즈',
    h1: 'YouTube 블로그 소셜용 이미지 리사이즈',
    description:
      '비율 고정과 YouTube 1280×720, Shorts 1080×1920, OG 1200×630, Instagram 1080×1080, Gumroad, Adobe Stock 프리셋으로 정확한 픽셀 리사이즈를 합니다',
    lead: '채널마다 고정 프레임이 있습니다. ImgClean Local은 Canvas에서 비율을 고정한 채 리사이즈하고 프리셋으로 픽셀을 바로 맞춥니다',
    causesTitle: '정확한 픽셀이 필요한 이유',
    causes: [
      { title: 'YouTube는 느슨한 썸네일을 자릅니다', body: '1280×720 프레임이 플레이어 카드를 채웁니다. 다른 크기는 플랫폼이 레터박스하거나 자릅니다' },
      { title: 'Open Graph 카드는 1200×630을 기대합니다', body: '세로 휴대폰 사진을 그대로 쓰면 블로그와 Slack 미리보기가 들쭉날쭉해집니다' },
      { title: '스톡과 상점 커버는 이상한 크기를 거절합니다', body: 'Adobe Stock 4.6MP 2880×1620과 Gumroad 1280×720은 실제 게시 기준입니다' }
    ],
    tableTitle: '프리셋 표',
    tableHeaders: ['프리셋', '픽셀', '용도'],
    tableRows: [
      ['YouTube 썸네일', '1280×720', '긴 영상 커버'],
      ['Shorts / Reels', '1080×1920', '세로 숏폼 커버'],
      ['블로그 OG', '1200×630', '링크 미리보기 카드'],
      ['Instagram 정사각', '1080×1080', '피드 게시'],
      ['Gumroad 커버', '1280×720', '상품 커버'],
      ['Adobe Stock 4.6MP', '2880×1620', '스톡 스틸 프레임']
    ],
    howtoTitle: '프리셋으로 리사이즈하는 순서',
    howto: [
      '리사이즈·소셜 프리셋 탭에서 이미지를 엽니다',
      '비율 고정을 유지하거나 가로세로를 직접 입력합니다',
      '프리셋을 누르고 리사이즈를 적용한 뒤 결과를 받습니다'
    ],
    toolLabel: '리사이즈 열기',
    faq: [
      { q: '비율 고정이 늘어남을 막나요', a: '됩니다. 가로를 바꾸면 원본 비율로 세로를 다시 계산하고, 반대도 같습니다' },
      { q: '자르기와 리사이즈 중 무엇을 먼저 하나요', a: '원본 비율이 다르면 먼저 자르거나 패딩한 뒤 프리셋 픽셀로 리사이즈합니다' },
      { q: '프리셋이 서버에서 처리되나요', a: '아닙니다. 가로, 세로, Canvas 그리기는 브라우저 안에 남습니다' }
    ],
    related: ['aspect-ratio-crop-pad-guide-kr', 'png-jpg-to-webp-local-kr', 'resize-images-youtube-blog-presets']
  }),
  guide({
    slug: 'aspect-ratio-crop-pad-guide',
    lang: 'en',
    pair: 'aspect-ratio-crop-pad-guide-kr',
    tab: 'crop',
    title: 'Crop and Pad Images to 16:9, 9:16, and 1:1',
    h1: 'Crop and Pad Images to 16:9, 9:16, and 1:1',
    description:
      'Center-crop or letterbox-pad images to 16:9, 9:16, 1:1, 4:3, 4:5, and 1200:630 with a solid dark or light fill, locally',
    lead: 'A resize that ignores ratio stretches faces. Crop when extra edges can go. Pad when the whole subject must stay',
    causesTitle: 'Crop versus pad',
    causes: [
      { title: 'A phone photo is taller than 16:9', body: 'Center crop keeps the middle band. Pad adds bars so the full frame remains' },
      { title: 'Shorts need 9:16', body: 'A landscape still must lose sides or gain top and bottom fill' },
      { title: 'OG 1200:630 is wider than 16:9', body: 'Treat 1200:630 as its own ratio instead of forcing 16:9 and hoping the card crops kindly' }
    ],
    tableTitle: 'Ratio jobs',
    tableHeaders: ['Ratio', 'Typical use', 'Safer mode'],
    tableRows: [
      ['16:9', 'YouTube and slides', 'Crop for photos, pad for diagrams'],
      ['9:16', 'Shorts and Reels', 'Pad if text sits near the edge'],
      ['1:1', 'Instagram square', 'Crop portraits from the center'],
      ['4:5', 'Portrait feed', 'Pad product shots'],
      ['4:3', 'Classic stills', 'Crop lightly'],
      ['1200:630', 'Blog OG', 'Pad logos, crop photos']
    ],
    howtoTitle: 'How to crop or pad locally',
    howto: [
      'Open Aspect Ratio & Pad/Crop and load the image',
      'Pick the target ratio, then choose center crop or letterbox pad',
      'Set dark or light fill for pad, apply, and download'
    ],
    toolLabel: 'Open Crop & Pad',
    faq: [
      { q: 'Does center crop keep the middle of the photo', a: 'Yes. The tool computes a centered rectangle for the target ratio and draws that region' },
      { q: 'What does pad do to a wide image on 9:16', a: 'The full width stays. Dark or light bars fill the missing height' },
      { q: 'Can I change the fill color', a: 'Use the dark or light solid fill. Both stay local Canvas paints' }
    ],
    related: ['resize-images-youtube-blog-presets', 'image-to-base64-favicon-guide', 'aspect-ratio-crop-pad-guide-kr']
  }),
  guide({
    slug: 'aspect-ratio-crop-pad-guide-kr',
    lang: 'ko',
    pair: 'aspect-ratio-crop-pad-guide',
    tab: 'crop',
    title: '16:9 9:16 1:1로 이미지 자르기와 패딩',
    h1: '16:9 9:16 1:1로 이미지 자르기와 패딩',
    description: '16:9, 9:16, 1:1, 4:3, 4:5, 1200:630으로 가운데 자르기 또는 레터박스 패딩을 하고 어두운/밝은 배경을 로컬에서 채웁니다',
    lead: '비율을 무시한 리사이즈는 얼굴을 늘립니다. 가장자리를 버려도 되면 자르고, 피사체 전체가 남아야 하면 패딩합니다',
    causesTitle: '자르기와 패딩',
    causes: [
      { title: '휴대폰 사진은 16:9보다 깁니다', body: '가운데 자르기는 중앙 띠를 남깁니다. 패딩은 전체 프레임이 남도록 바를 더합니다' },
      { title: 'Shorts는 9:16이 필요합니다', body: '가로 스틸은 옆을 버리거나 위아래를 채워야 합니다' },
      { title: 'OG 1200:630은 16:9보다 넓습니다', body: '16:9로 맞춘 뒤 카드가 알아서 자르길 바라지 말고 1200:630을 별도 비율로 다룹니다' }
    ],
    tableTitle: '비율 작업',
    tableHeaders: ['비율', '대표 용도', '안전한 방식'],
    tableRows: [
      ['16:9', 'YouTube와 슬라이드', '사진은 자르기, 도식은 패딩'],
      ['9:16', 'Shorts와 Reels', '가장자리 글자가 있으면 패딩'],
      ['1:1', 'Instagram 정사각', '인물은 가운데 자르기'],
      ['4:5', '세로 피드', '제품 사진은 패딩'],
      ['4:3', '일반 스틸', '가볍게 자르기'],
      ['1200:630', '블로그 OG', '로고는 패딩, 사진은 자르기']
    ],
    howtoTitle: '로컬에서 자르거나 패딩하는 순서',
    howto: [
      '비율·패딩/자르기 탭에서 이미지를 엽니다',
      '목표 비율을 고른 뒤 가운데 자르기 또는 레터박스 패딩을 선택합니다',
      '패딩이면 어두운 또는 밝은 배경을 정하고 적용한 뒤 받습니다'
    ],
    toolLabel: '자르기·패딩 열기',
    faq: [
      { q: '가운데 자르기는 사진 중앙을 남기나요', a: '됩니다. 목표 비율의 중앙 사각형을 계산하고 그 영역을 그립니다' },
      { q: '넓은 이미지를 9:16으로 패딩하면 어떻게 되나요', a: '가로는 그대로 두고 부족한 높이를 어두운 또는 밝은 바로 채웁니다' },
      { q: '배경색을 바꿀 수 있나요', a: '어두운 채움 또는 밝은 채움을 씁니다. 둘 다 로컬 Canvas 페인트입니다' }
    ],
    related: ['resize-images-youtube-blog-presets-kr', 'image-to-base64-favicon-guide-kr', 'aspect-ratio-crop-pad-guide']
  }),
  guide({
    slug: 'image-to-base64-favicon-guide',
    lang: 'en',
    pair: 'image-to-base64-favicon-guide-kr',
    tab: 'export',
    title: 'Image to Base64 Data URI and Favicon Generator',
    h1: 'Image to Base64 Data URI and Favicon Generator',
    description:
      'Generate Base64 and CSS Data URI strings with a byte-size warning, or export a 16, 32, 180, 512 PNG favicon pack locally',
    lead: 'A Data URI embeds the file in CSS or HTML. That is useful for tiny icons and costly for photos. The same tab also writes a multi-size PNG favicon pack',
    causesTitle: 'When Base64 helps or hurts',
    causes: [
      { title: 'Tiny icons can skip an extra request', body: 'A 16px mark in CSS can live as a Data URI if the payload stays small' },
      { title: 'Photos inflate HTML', body: 'Base64 grows bytes by about one third and blocks caching of the image as its own file' },
      { title: 'Favicons need several edges', body: 'Browsers, Apple touch icons, and Android install prompts ask for 16, 32, 180, and 512' }
    ],
    tableTitle: 'Export choices',
    tableHeaders: ['Output', 'Use', 'Watch'],
    tableRows: [
      ['Raw Base64', 'Debug or embed in JSON', 'Keep the MIME next to the string'],
      ['CSS Data URI', 'background-image: url(...)', 'Warns at 32KB and 100KB'],
      ['Favicon pack', 'Site icons', 'PNG only, square cover crop']
    ],
    howtoTitle: 'How to export Base64 or a favicon pack',
    howto: [
      'Open Base64 / Data URI & Favicon Pack and load the image',
      'Generate Base64, copy the Data URI or CSS string, and read the size warning',
      'Or download the favicon ZIP with 16, 32, 180, and 512 PNG files'
    ],
    toolLabel: 'Open Export',
    faq: [
      { q: 'Does Base64 generation upload the image', a: 'No. Bytes are encoded in the tab with a local Base64 writer' },
      { q: 'Why is there a size warning', a: 'A Data URI over 32KB is heavy for CSS. Over 100KB a normal file is the safer path' },
      { q: 'Which favicon files are in the pack', a: 'favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png at 180, and android-chrome-512x512.png' }
    ],
    related: ['png-jpg-to-webp-local', 'resize-images-youtube-blog-presets', 'image-to-base64-favicon-guide-kr']
  }),
  guide({
    slug: 'image-to-base64-favicon-guide-kr',
    lang: 'ko',
    pair: 'image-to-base64-favicon-guide',
    tab: 'export',
    title: '이미지 Base64 Data URI와 파비콘 생성',
    h1: '이미지 Base64 Data URI와 파비콘 생성',
      description: '용량 경고와 함께 Base64와 CSS Data URI를 만들거나 16, 32, 180, 512 PNG 파비콘 팩을 로컬에서 보냅니다',
    lead: 'Data URI는 파일을 CSS나 HTML에 넣습니다. 작은 아이콘에는 쓸모 있고 사진에는 비용이 큽니다. 같은 탭에서 여러 크기 PNG 파비콘 팩도 씁니다',
    causesTitle: 'Base64가 도움이 되거나 해가 되는 때',
    causes: [
      { title: '작은 아이콘은 추가 요청을 건너뛸 수 있습니다', body: 'CSS의 16px 마크는 페이로드가 작으면 Data URI로 둘 수 있습니다' },
      { title: '사진은 HTML을 부풀립니다', body: 'Base64는 용량을 약 3분의 1 늘리고 이미지를 별도 파일로 캐시하지 못하게 합니다' },
      { title: '파비콘은 여러 크기가 필요합니다', body: '브라우저, Apple 터치 아이콘, Android 설치 안내는 16, 32, 180, 512를 요청합니다' }
    ],
    tableTitle: '보내기 선택',
    tableHeaders: ['출력', '용도', '확인'],
    tableRows: [
      ['원문 Base64', '디버그 또는 JSON 삽입', '문자열 옆에 MIME을 둡니다'],
      ['CSS Data URI', 'background-image: url(...)', '32KB와 100KB에서 경고합니다'],
      ['파비콘 팩', '사이트 아이콘', 'PNG만, 정사각 커버 자르기']
    ],
    howtoTitle: 'Base64 또는 파비콘 팩을 보내는 순서',
    howto: [
      'Base64·파비콘 팩 탭에서 이미지를 엽니다',
      'Base64를 만들고 Data URI 또는 CSS 문자열을 복사한 뒤 용량 경고를 읽습니다',
      '또는 16, 32, 180, 512 PNG가 든 파비콘 ZIP을 받습니다'
    ],
    toolLabel: '보내기 열기',
    faq: [
      { q: 'Base64를 만들 때 이미지가 업로드되나요', a: '아닙니다. 바이트는 탭 안의 로컬 Base64 작성기로 인코딩됩니다' },
      { q: '용량 경고가 있는 이유는 무엇인가요', a: '32KB를 넘는 Data URI는 CSS에 무겁습니다. 100KB를 넘으면 일반 파일이 더 안전합니다' },
      { q: '파비콘 팩에는 어떤 파일이 있나요', a: 'favicon-16x16.png, favicon-32x32.png, 180 크기 apple-touch-icon.png, android-chrome-512x512.png입니다' }
    ],
    related: ['png-jpg-to-webp-local-kr', 'resize-images-youtube-blog-presets-kr', 'image-to-base64-favicon-guide']
  }),
  guide({
    slug: 'batch-watermark-images-locally',
    lang: 'en',
    pair: 'batch-watermark-images-locally-kr',
    tab: 'watermark',
    title: 'Batch Watermark Images Locally',
    h1: 'Batch Watermark Images Locally',
    description:
      'Stamp custom text watermarks on one image or a batch in the browser with opacity, font size, rotation, color, tiled or corner placement, and ZIP download',
    lead: 'A watermark is a Canvas paint, not a cloud stamp. ImgClean Local draws your text on each image in this tab and writes PNG, WebP, or JPEG without an upload',
    causesTitle: 'Why stamp watermarks on this device',
    causes: [
      { title: 'Client proofs should stay private', body: 'A draft photo or unreleased product shot should not sit on an unknown watermark site' },
      { title: 'One setting must cover a folder', body: 'A batch needs the same text, opacity, and placement so the set looks consistent' },
      { title: 'Tiled marks resist a simple crop', body: 'A corner stamp is easy to cut. A rotated tile covers more of the frame' }
    ],
    tableTitle: 'Watermark controls',
    tableHeaders: ['Control', 'Range', 'Use'],
    tableRows: [
      ['Opacity', '5 to 100', 'Keep the subject readable while the mark stays visible'],
      ['Font size', '8 to 120', 'Scale the text to the image width'],
      ['Rotation', '-180 to 180', 'Tilt a tiled grid or a corner stamp'],
      ['Placement', 'Tile or four corners', 'Tile for proofs, corner for a quiet credit']
    ],
    howtoTitle: 'How to batch watermark images locally',
    howto: [
      'Open Batch Watermark Studio and drop one or more images',
      'Set text, opacity, font size, rotation, color, and tiled or corner placement, then watch the live preview',
      'Download the selected PNG, WebP, or JPEG, or the ZIP of the whole batch'
    ],
    toolLabel: 'Open Watermark Studio',
    faq: [
      { q: 'Does watermarking upload my images', a: 'No. Each file is decoded in the tab and redrawn on Canvas. There is no upload, account, or external API' },
      { q: 'Can I watermark a whole folder at once', a: 'Drop multiple files, apply the watermark, then download one result or the ZIP' },
      { q: 'Which output formats are available', a: 'PNG, WebP, and JPEG. JPEG fills transparency with white before the stamp is drawn' }
    ],
    related: ['convert-images-to-pdf-offline', 'compress-webp-for-blog-seo-local', 'batch-watermark-images-locally-kr']
  }),
  guide({
    slug: 'batch-watermark-images-locally-kr',
    lang: 'ko',
    pair: 'batch-watermark-images-locally',
    tab: 'watermark',
    title: '이미지를 로컬에서 일괄 워터마크',
    h1: '이미지를 로컬에서 일괄 워터마크',
    description:
      '브라우저에서 문구, 불투명도, 글자 크기, 회전, 색, 타일 또는 모서리 배치로 한 장 또는 여러 장에 워터마크를 찍고 ZIP으로 받습니다',
    lead: '워터마크는 클라우드 도장이 아니라 Canvas 페인트입니다. ImgClean Local은 이 탭에서 각 이미지에 문구를 그리고 업로드 없이 PNG, WebP, JPEG를 씁니다',
    causesTitle: '이 기기에서 워터마크를 찍는 이유',
    causes: [
      { title: '고객 시안은 비공개로 남아야 합니다', body: '초안 사진이나 미공개 제품 사진은 모르는 워터마크 사이트에 남으면 안 됩니다' },
      { title: '한 설정이 폴더 전체를 덮어야 합니다', body: '일괄 작업은 같은 문구, 불투명도, 배치가 있어야 세트가 일정해 보입니다' },
      { title: '타일 마크는 단순 자르기에 강합니다', body: '모서리 도장은 잘라내기 쉽습니다. 회전한 타일은 프레임을 더 넓게 덮습니다' }
    ],
    tableTitle: '워터마크 조절',
    tableHeaders: ['조절', '범위', '용도'],
    tableRows: [
      ['불투명도', '5에서 100', '피사체는 읽히고 마크는 보이게 둡니다'],
      ['글자 크기', '8에서 120', '이미지 가로에 맞춰 글자를 키웁니다'],
      ['회전', '-180에서 180', '타일 격자 또는 모서리 도장을 기울입니다'],
      ['배치', '타일 또는 네 모서리', '시안은 타일, 조용한 크레딧은 모서리']
    ],
    howtoTitle: '이미지를 로컬에서 일괄 워터마크하는 순서',
    howto: [
      '일괄 워터마크 스튜디오에서 이미지를 하나 이상 놓습니다',
      '문구, 불투명도, 글자 크기, 회전, 색, 타일 또는 모서리 배치를 정하고 실시간 미리보기를 봅니다',
      '선택한 PNG, WebP, JPEG 또는 전체 ZIP을 받습니다'
    ],
    toolLabel: '워터마크 스튜디오 열기',
    faq: [
      { q: '워터마크를 찍을 때 이미지가 업로드되나요', a: '아닙니다. 각 파일은 탭에서 디코드되고 Canvas에 다시 그려집니다. 업로드, 계정, 외부 API가 없습니다' },
      { q: '폴더 전체를 한 번에 찍을 수 있나요', a: '여러 파일을 놓고 워터마크를 적용한 뒤 한 결과 또는 ZIP을 받으면 됩니다' },
      { q: '어떤 출력 형식을 쓸 수 있나요', a: 'PNG, WebP, JPEG입니다. JPEG는 도장을 그리기 전에 투명을 흰색으로 채웁니다' }
    ],
    related: ['convert-images-to-pdf-offline-kr', 'compress-webp-for-blog-seo-local-kr', 'batch-watermark-images-locally']
  }),
  guide({
    slug: 'convert-images-to-pdf-offline',
    lang: 'en',
    pair: 'convert-images-to-pdf-offline-kr',
    tab: 'to-pdf',
    title: 'Convert Images to PDF Offline',
    h1: 'Convert Images to PDF Offline',
    description:
      'Combine local images into one PDF on A4, US Letter, or fit-to-image pages with margins and drag reorder, entirely in the browser',
    lead: 'A print sheet is a local page layout. ImgClean Local places each image on a PDF page in this tab so the files never leave the device',
    causesTitle: 'Why build the PDF offline',
    causes: [
      { title: 'Scans and receipts should not upload', body: 'A contract photo or ID scan is a poor fit for an unknown images-to-PDF site' },
      { title: 'Print shops expect a page size', body: 'A4 and US Letter keep margins predictable. Fit to image keeps the original pixel frame' },
      { title: 'Page order is part of the document', body: 'Drag reorder lets you set the sequence before the PDF is written' }
    ],
    tableTitle: 'Page choices',
    tableHeaders: ['Page', 'Size', 'Use'],
    tableRows: [
      ['A4', '595.28 × 841.89 pt', 'Most print and office packets'],
      ['US Letter', '612 × 792 pt', 'US office printers'],
      ['Fit to image', 'Image pixels plus margin', 'Keep the source frame without letterboxing']
    ],
    howtoTitle: 'How to convert images to a PDF offline',
    howto: [
      'Open Images to PDF / Print Sheet and drop the images',
      'Pick A4, US Letter, or fit to image, set the margin, and drag rows to reorder',
      'Build the PDF and download the single file. Pages are written in this browser tab'
    ],
    toolLabel: 'Open Images to PDF',
    faq: [
      { q: 'Does the PDF builder upload my images', a: 'No. Each image is decoded locally, embedded in the PDF, and saved as one file in the tab' },
      { q: 'Can I change page order after I drop files', a: 'Yes. Drag a row or use Move up and Move down before you build the PDF' },
      { q: 'What happens to WebP or PNG files', a: 'Each image is drawn to Canvas and embedded as PNG so mixed formats still land on one PDF' }
    ],
    related: ['batch-watermark-images-locally', 'resize-images-youtube-blog-presets', 'convert-images-to-pdf-offline-kr']
  }),
  guide({
    slug: 'convert-images-to-pdf-offline-kr',
    lang: 'ko',
    pair: 'convert-images-to-pdf-offline',
    tab: 'to-pdf',
    title: '이미지를 오프라인 PDF로 변환',
    h1: '이미지를 오프라인 PDF로 변환',
    description:
      '브라우저에서 A4, US Letter, 이미지 맞춤 용지와 여백, 끌어 순서 바꾸기로 로컬 이미지를 한 PDF로 묶습니다',
    lead: '인쇄 시트는 로컬 페이지 배치입니다. ImgClean Local은 이 탭에서 각 이미지를 PDF 페이지에 올려 파일이 기기 밖으로 나가지 않게 합니다',
    causesTitle: 'PDF를 오프라인으로 만드는 이유',
    causes: [
      { title: '스캔과 영수증은 올리면 안 됩니다', body: '계약 사진이나 신분증 스캔은 모르는 이미지 PDF 사이트에 맞지 않습니다' },
      { title: '인쇄소는 용지 크기를 기대합니다', body: 'A4와 US Letter는 여백을 예측 가능하게 합니다. 이미지 맞춤은 원본 픽셀 프레임을 유지합니다' },
      { title: '페이지 순서가 문서의 일부입니다', body: '끌어 순서 바꾸기로 PDF를 쓰기 전에 순서를 정합니다' }
    ],
    tableTitle: '용지 선택',
    tableHeaders: ['용지', '크기', '용도'],
    tableRows: [
      ['A4', '595.28 × 841.89 pt', '대부분의 인쇄와 사무 묶음'],
      ['US Letter', '612 × 792 pt', '미국 사무용 프린터'],
      ['이미지에 맞춤', '이미지 픽셀과 여백', '레터박스 없이 원본 프레임 유지']
    ],
    howtoTitle: '이미지를 오프라인 PDF로 바꾸는 순서',
    howto: [
      '이미지 PDF·인쇄 시트에서 이미지를 놓습니다',
      'A4, US Letter, 이미지 맞춤을 고르고 여백을 정한 뒤 행을 끌어 순서를 바꿉니다',
      'PDF를 만들고 한 파일을 받습니다. 페이지는 이 브라우저 탭에서 쓰입니다'
    ],
    toolLabel: '이미지 PDF 열기',
    faq: [
      { q: 'PDF를 만들 때 이미지가 업로드되나요', a: '아닙니다. 각 이미지는 로컬에서 디코드되고 PDF에 들어간 뒤 탭에서 한 파일로 저장됩니다' },
      { q: '파일을 놓은 뒤 페이지 순서를 바꿀 수 있나요', a: '됩니다. PDF를 만들기 전에 행을 끌거나 위로, 아래로 버튼을 씁니다' },
      { q: 'WebP나 PNG는 어떻게 되나요', a: '각 이미지는 Canvas에 그려진 뒤 PNG로 들어가 형식이 섞여도 한 PDF에 모입니다' }
    ],
    related: ['batch-watermark-images-locally-kr', 'resize-images-youtube-blog-presets-kr', 'convert-images-to-pdf-offline']
  }),
  guide({
    slug: 'upscale-resize-images-adobe-stock-4mp',
    lang: 'en',
    pair: 'upscale-resize-images-adobe-stock-4mp-kr',
    tab: 'resize',
    title: 'Upscale and Resize Images for Adobe Stock 4MP',
    h1: 'Upscale and Resize Images for Adobe Stock 4MP',
    description:
      'Resize images toward Adobe Stock 4 megapixel needs with aspect lock and the 2880×1620 Adobe Stock preset, locally in the browser',
    lead: 'Adobe Stock rejects stills under 4 megapixels. ImgClean Local resizes on Canvas with aspect lock and an Adobe Stock 2880×1620 preset so the pixel count clears that gate',
    causesTitle: 'Why 4MP is a hard gate',
    causes: [
      { title: 'Stock review counts pixels, not file size', body: 'A heavy JPEG can still fail if width times height stays under 4,000,000' },
      { title: 'A phone crop can drop below 4MP', body: 'Tight crops of a 12MP photo often land under the minimum after you remove edges' },
      { title: 'Stretching without a lock ruins the still', body: 'Type one edge with aspect lock on, or apply the Adobe Stock preset' }
    ],
    tableTitle: '4MP resize map',
    tableHeaders: ['Target', 'Pixels', 'Megapixels'],
    tableRows: [
      ['Adobe Stock minimum', 'about 2000×2000 or wider', '4.0'],
      ['Adobe Stock preset in this tool', '2880×1620', '4.67'],
      ['Keep original if already above 4MP', 'source width × height', 'source count']
    ],
    howtoTitle: 'How to resize for Adobe Stock 4MP',
    howto: [
      'Open Resize & Social Presets and load the still',
      'Keep aspect lock on, or click the Adobe Stock 4.6MP 2880×1620 preset',
      'Apply resize, check that width times height is at least 4,000,000, and download'
    ],
    toolLabel: 'Open Resize',
    faq: [
      { q: 'Does this upscale invent new detail', a: 'No. Canvas scales the existing pixels. A small source stays soft even after the pixel count rises' },
      { q: 'Is 2880×1620 enough for 4MP', a: 'Yes. 2880 times 1620 is 4,665,600 pixels, which is above the 4 megapixel floor' },
      { q: 'Does the resize upload the still', a: 'No. Width, height, and Canvas draw stay in the browser' }
    ],
    related: ['resize-images-youtube-blog-presets', 'aspect-ratio-crop-pad-guide', 'upscale-resize-images-adobe-stock-4mp-kr']
  }),
  guide({
    slug: 'upscale-resize-images-adobe-stock-4mp-kr',
    lang: 'ko',
    pair: 'upscale-resize-images-adobe-stock-4mp',
    tab: 'resize',
    title: 'Adobe Stock 4MP용 이미지 업스케일 리사이즈',
    h1: 'Adobe Stock 4MP용 이미지 업스케일 리사이즈',
    description:
      '비율 고정과 2880×1620 Adobe Stock 프리셋으로 Adobe Stock 4메가픽셀 기준에 맞춰 이미지를 브라우저에서 리사이즈합니다',
    lead: 'Adobe Stock은 4메가픽셀 미만 스틸을 거절합니다. ImgClean Local은 Canvas에서 비율을 고정한 채 리사이즈하고 Adobe Stock 2880×1620 프리셋으로 픽셀 수를 그 기준 위로 올립니다',
    causesTitle: '4MP가 통과 기준인 이유',
    causes: [
      { title: '스톡 심사는 파일 용량이 아니라 픽셀을 셉니다', body: '무거운 JPEG라도 가로 곱하기 세로가 4,000,000 아래면 실패할 수 있습니다' },
      { title: '휴대폰 자르기는 4MP 아래로 떨어질 수 있습니다', body: '12MP 사진도 가장자리를 빼면 최소 기준 아래로 내려가는 경우가 많습니다' },
      { title: '고정 없이 늘리면 스틸이 망가집니다', body: '비율 고정을 켠 채 한 변을 입력하거나 Adobe Stock 프리셋을 적용합니다' }
    ],
    tableTitle: '4MP 리사이즈 표',
    tableHeaders: ['목표', '픽셀', '메가픽셀'],
    tableRows: [
      ['Adobe Stock 최소', '약 2000×2000 또는 더 넓게', '4.0'],
      ['이 도구의 Adobe Stock 프리셋', '2880×1620', '4.67'],
      ['이미 4MP를 넘으면 원본 유지', '원본 가로 × 세로', '원본 픽셀 수']
    ],
    howtoTitle: 'Adobe Stock 4MP용으로 리사이즈하는 순서',
    howto: [
      '리사이즈·소셜 프리셋 탭에서 스틸을 엽니다',
      '비율 고정을 유지하거나 Adobe Stock 4.6MP 2880×1620 프리셋을 누릅니다',
      '리사이즈를 적용하고 가로 곱하기 세로가 최소 4,000,000인지 확인한 뒤 받습니다'
    ],
    toolLabel: '리사이즈 열기',
    faq: [
      { q: '업스케일이 새 디테일을 만드나요', a: '아닙니다. Canvas는 있는 픽셀을 늘립니다. 작은 원본은 픽셀 수가 늘어도 부드럽게 남습니다' },
      { q: '2880×1620이면 4MP에 충분한가요', a: '됩니다. 2880 곱하기 1620은 4,665,600 픽셀로 4메가픽셀 기준을 넘습니다' },
      { q: '리사이즈 때 스틸이 업로드되나요', a: '아닙니다. 가로, 세로, Canvas 그리기는 브라우저 안에 남습니다' }
    ],
    related: ['resize-images-youtube-blog-presets-kr', 'aspect-ratio-crop-pad-guide-kr', 'upscale-resize-images-adobe-stock-4mp']
  }),
  guide({
    slug: 'compress-webp-for-blog-seo-local',
    lang: 'en',
    pair: 'compress-webp-for-blog-seo-local-kr',
    tab: 'convert',
    title: 'Compress WebP for Blog SEO Locally',
    h1: 'Compress WebP for Blog SEO Locally',
    description:
      'Convert and compress blog images to WebP in the browser with a quality slider, before/after size, and no upload so pages stay light for search',
    lead: 'Search pages slow down when hero images stay heavy. ImgClean Local writes WebP on Canvas so you can drop quality until the preview still looks clean',
    causesTitle: 'Why blog WebP size matters',
    causes: [
      { title: 'Largest Contentful Paint tracks the hero image', body: 'A 3MB PNG hero delays the first useful paint on mobile' },
      { title: 'CMS uploads often keep the original', body: 'Convert a copy locally before you drop the file into the editor' },
      { title: 'Online compressors receive the unpublished post art', body: 'A local encode keeps draft screenshots and product photos on this device' }
    ],
    tableTitle: 'Blog WebP targets',
    tableHeaders: ['Asset', 'Start quality', 'Check'],
    tableRows: [
      ['Hero photo', '75 to 85', 'Faces and text stay readable at full width'],
      ['In-article screenshot', 'WebP 85 or PNG', '1px UI lines should not blur'],
      ['Card thumbnail', '60 to 75', 'The smaller file still reads at card size']
    ],
    howtoTitle: 'How to compress WebP for a blog locally',
    howto: [
      'Open Convert & Compress and drop the blog images',
      'Set the output format to WebP and move the quality slider while you watch savings',
      'Download the lighter files and keep the originals off the public folder'
    ],
    toolLabel: 'Open Convert & Compress',
    faq: [
      { q: 'Does WebP compression upload the blog image', a: 'No. The file is encoded on Canvas in this tab. There is no compressor API' },
      { q: 'Should every blog image become WebP', a: 'Photos usually shrink. Keep PNG when a screenshot needs exact 1px lines' },
      { q: 'What quality should a hero start at', a: 'Start near 80. Drop toward 70 if the file is still heavy, and raise it if edges look muddy' }
    ],
    related: ['png-jpg-to-webp-local', 'compress-images-offline-privacy', 'compress-webp-for-blog-seo-local-kr']
  }),
  guide({
    slug: 'compress-webp-for-blog-seo-local-kr',
    lang: 'ko',
    pair: 'compress-webp-for-blog-seo-local',
    tab: 'convert',
    title: '블로그 SEO용 WebP 로컬 압축',
    h1: '블로그 SEO용 WebP 로컬 압축',
    description:
      '브라우저에서 블로그 이미지를 WebP로 바꾸고 품질 슬라이더와 변환 전후 용량을 확인합니다. 업로드 없이 페이지를 가볍게 유지합니다',
    lead: '히어로 이미지가 무거우면 검색 페이지가 느려집니다. ImgClean Local은 Canvas에서 WebP를 쓰므로 미리보기가 깨끗할 때까지 품질을 낮출 수 있습니다',
    causesTitle: '블로그 WebP 용량이 중요한 이유',
    causes: [
      { title: 'Largest Contentful Paint는 히어로 이미지를 따라갑니다', body: '3MB PNG 히어로는 모바일에서 첫 유효 페인트를 늦춥니다' },
      { title: 'CMS 업로드는 원본을 그대로 두는 경우가 많습니다', body: '편집기에 넣기 전에 복사본을 로컬에서 변환합니다' },
      { title: '온라인 압축기는 미공개 글 이미지를 받습니다', body: '로컬 인코딩은 초안 스크린샷과 제품 사진을 이 기기에 둡니다' }
    ],
    tableTitle: '블로그 WebP 목표',
    tableHeaders: ['자산', '시작 품질', '확인'],
    tableRows: [
      ['히어로 사진', '75에서 85', '전체 너비에서 얼굴과 글자가 읽힙니다'],
      ['본문 스크린샷', 'WebP 85 또는 PNG', '1px UI 선이 흐려지면 안 됩니다'],
      ['카드 썸네일', '60에서 75', '작은 파일도 카드 크기에서 읽힙니다']
    ],
    howtoTitle: '블로그용 WebP를 로컬에서 압축하는 순서',
    howto: [
      '변환·압축 탭에서 블로그 이미지를 놓습니다',
      '출력 형식을 WebP로 두고 절감률을 보면서 품질 슬라이더를 움직입니다',
      '가벼워진 파일을 받고 원본은 공개 폴더 밖에 둡니다'
    ],
    toolLabel: '변환·압축 열기',
    faq: [
      { q: 'WebP 압축 때 블로그 이미지가 업로드되나요', a: '아닙니다. 파일은 이 탭의 Canvas에서 인코딩됩니다. 압축 API가 없습니다' },
      { q: '모든 블로그 이미지를 WebP로 바꿔야 하나요', a: '사진은 보통 줄어듭니다. 스크린샷에 정확한 1px 선이 필요하면 PNG를 유지합니다' },
      { q: '히어로 품질은 어디서 시작하나요', a: '80 근처에서 시작합니다. 용량이 크면 70 쪽으로 내리고, 경계가 뭉개지면 올립니다' }
    ],
    related: ['png-jpg-to-webp-local-kr', 'compress-images-offline-privacy-kr', 'compress-webp-for-blog-seo-local']
  }),
  guide({
    slug: 'strip-gps-location-from-iphone-android-photos',
    lang: 'en',
    pair: 'strip-gps-location-from-iphone-android-photos-kr',
    tab: 'exif',
    title: 'Strip GPS Location from iPhone and Android Photos',
    h1: 'Strip GPS Location from iPhone and Android Photos',
    description:
      'Inspect iPhone and Android photos for EXIF and GPS, then strip location by re-encoding on Canvas with no upload',
    lead: 'Phone cameras write latitude and longitude into JPEG EXIF. ImgClean Local reads those markers locally and writes a clean file by drawing pixels to Canvas',
    causesTitle: 'How phone GPS leaks',
    causes: [
      { title: 'Location services stamp the shot', body: 'If the camera app can use location, the JPEG can store the home or shoot coordinates' },
      { title: 'A rename does not remove GPS', body: 'Changing IMG_1234.jpg to holiday.jpg leaves the EXIF block in place' },
      { title: 'A direct file share skips a platform rewrite', body: 'Sending the original attachment can keep GPS even when a social upload would drop it' }
    ],
    tableTitle: 'Inspect then strip',
    tableHeaders: ['Signal', 'Meaning', 'Local action'],
    tableRows: [
      ['GPS present', 'TIFF IFD contains a GPS pointer', 'Strip before the photo leaves the device'],
      ['EXIF present, GPS absent', 'Camera tags exist without coordinates', 'Strip if you also want make, model, and time gone'],
      ['EXIF absent', 'No metadata markers found', 'A re-encode is optional unless you also need a format change']
    ],
    howtoTitle: 'How to strip GPS from iPhone and Android photos',
    howto: [
      'Open EXIF & Metadata Stripper and choose the phone photo',
      'Read the EXIF and GPS indicators from the local marker parse',
      'Click Strip metadata and download. The clean file is encoded in this tab'
    ],
    toolLabel: 'Open EXIF Stripper',
    faq: [
      { q: 'Does stripping GPS upload the phone photo', a: 'No. Inspection reads bytes in memory. The clean file is a Canvas encode' },
      { q: 'Does this work for HEIC', a: 'The browser must decode the file first. If the tab can open the photo, Canvas re-encode can drop metadata' },
      { q: 'Will the pixels stay the same', a: 'JPEG re-encodes at high quality. Metadata markers drop because Canvas writes pixels only' }
    ],
    related: ['remove-exif-gps-metadata-local', 'compress-images-offline-privacy', 'strip-gps-location-from-iphone-android-photos-kr']
  }),
  guide({
    slug: 'strip-gps-location-from-iphone-android-photos-kr',
    lang: 'ko',
    pair: 'strip-gps-location-from-iphone-android-photos',
    tab: 'exif',
    title: '아이폰 안드로이드 사진 GPS 위치 제거',
    h1: '아이폰 안드로이드 사진 GPS 위치 제거',
    description:
      '아이폰과 안드로이드 사진의 EXIF와 GPS를 확인하고 Canvas 재인코딩으로 위치를 지웁니다. 업로드가 없습니다',
    lead: '휴대폰 카메라는 JPEG EXIF에 위도와 경도를 씁니다. ImgClean Local은 그 마커를 로컬에서 읽고 픽셀을 Canvas에 그려 깨끗한 파일을 씁니다',
    causesTitle: '휴대폰 GPS가 새는 방식',
    causes: [
      { title: '위치 서비스가 촬영에 도장을 찍습니다', body: '카메라 앱이 위치를 쓸 수 있으면 JPEG에 집이나 촬영 좌표가 들어갈 수 있습니다' },
      { title: '이름만 바꿔서는 GPS가 빠지지 않습니다', body: 'IMG_1234.jpg를 holiday.jpg로 바꿔도 EXIF 블록은 그대로입니다' },
      { title: '파일 직접 공유는 플랫폼 재작성을 건너뜁니다', body: '원본 첨부를 보내면 SNS 업로드가 지웠을 GPS가 남을 수 있습니다' }
    ],
    tableTitle: '확인 후 제거',
    tableHeaders: ['신호', '의미', '로컬 조치'],
    tableRows: [
      ['GPS 있음', 'TIFF IFD에 GPS 포인터가 있습니다', '사진이 기기를 떠나기 전에 제거합니다'],
      ['EXIF 있음, GPS 없음', '좌표 없이 카메라 태그가 있습니다', '제조사, 모델, 시각도 빼려면 제거합니다'],
      ['EXIF 없음', '메타데이터 마커가 없습니다', '형식 변경이 필요 없으면 재인코딩은 선택입니다']
    ],
    howtoTitle: '아이폰과 안드로이드 사진에서 GPS를 지우는 순서',
    howto: [
      'EXIF·메타데이터 제거 탭에서 휴대폰 사진을 고릅니다',
      '로컬 마커 파싱으로 EXIF와 GPS 표시를 읽습니다',
      '메타데이터 제거 후 받기를 누릅니다. 깨끗한 파일은 이 탭에서 인코딩됩니다'
    ],
    toolLabel: 'EXIF 제거 열기',
    faq: [
      { q: 'GPS를 지울 때 휴대폰 사진이 업로드되나요', a: '아닙니다. 검사는 메모리의 바이트를 읽고, 깨끗한 파일은 Canvas 인코딩입니다' },
      { q: 'HEIC에도 동작하나요', a: '브라우저가 먼저 파일을 디코드해야 합니다. 탭이 사진을 열 수 있으면 Canvas 재인코딩으로 메타데이터를 뺄 수 있습니다' },
      { q: '픽셀이 그대로인가요', a: 'JPEG는 높은 품질로 다시 인코딩합니다. Canvas는 픽셀만 쓰므로 메타데이터 마커가 빠집니다' }
    ],
    related: ['remove-exif-gps-metadata-local-kr', 'compress-images-offline-privacy-kr', 'strip-gps-location-from-iphone-android-photos']
  }),
  guide({
    slug: 'create-favicon-pack-from-png-offline',
    lang: 'en',
    pair: 'create-favicon-pack-from-png-offline-kr',
    tab: 'export',
    title: 'Create a Favicon Pack from PNG Offline',
    h1: 'Create a Favicon Pack from PNG Offline',
    description:
      'Turn a PNG into a 16, 32, 180, and 512 favicon pack in the browser with a square cover crop and ZIP download, no upload',
    lead: 'Browsers and install prompts ask for several icon edges. ImgClean Local cover-crops a PNG on Canvas and writes the pack locally',
    causesTitle: 'Why a favicon pack needs more than one file',
    causes: [
      { title: 'Tab icons use 16 and 32', body: 'A single 512 PNG scaled by the browser can look muddy in the tab strip' },
      { title: 'Apple touch icons expect 180', body: 'Home screen bookmarks look soft when the source is a tiny favicon' },
      { title: 'Android install prompts ask for 512', body: 'The pack writes android-chrome-512x512.png next to the smaller icons' }
    ],
    tableTitle: 'Pack contents',
    tableHeaders: ['File', 'Pixels', 'Use'],
    tableRows: [
      ['favicon-16x16.png', '16×16', 'Browser tab'],
      ['favicon-32x32.png', '32×32', 'Taskbar and bookmarks'],
      ['apple-touch-icon.png', '180×180', 'iOS home screen'],
      ['android-chrome-512x512.png', '512×512', 'Android install icon']
    ],
    howtoTitle: 'How to create a favicon pack from PNG offline',
    howto: [
      'Open Base64 / Data URI & Favicon Pack and load the PNG',
      'Click Download favicon pack',
      'Unzip the four PNG files and place them at the site root or the path your HTML expects'
    ],
    toolLabel: 'Open Export',
    faq: [
      { q: 'Does favicon export upload the PNG', a: 'No. Each size is a Canvas cover crop in this tab, then a local ZIP' },
      { q: 'What if the PNG is not square', a: 'The tool cover-crops from the center so each icon stays square' },
      { q: 'Can I start from JPG or WebP', a: 'Yes if the browser can decode the file. The pack itself is always PNG' }
    ],
    related: ['image-to-base64-favicon-guide', 'png-jpg-to-webp-local', 'create-favicon-pack-from-png-offline-kr']
  }),
  guide({
    slug: 'create-favicon-pack-from-png-offline-kr',
    lang: 'ko',
    pair: 'create-favicon-pack-from-png-offline',
    tab: 'export',
    title: 'PNG로 오프라인 파비콘 팩 만들기',
    h1: 'PNG로 오프라인 파비콘 팩 만들기',
    description:
      '브라우저에서 PNG를 16, 32, 180, 512 파비콘 팩으로 만들고 정사각 커버 자르기와 ZIP 받기를 합니다. 업로드가 없습니다',
    lead: '브라우저와 설치 안내는 여러 아이콘 크기를 요청합니다. ImgClean Local은 PNG를 Canvas에서 커버 자르고 팩을 로컬에서 씁니다',
    causesTitle: '파비콘 팩에 파일이 여러 개인 이유',
    causes: [
      { title: '탭 아이콘은 16과 32를 씁니다', body: '브라우저가 512 PNG를 줄이면 탭 줄에서 흐려 보일 수 있습니다' },
      { title: 'Apple 터치 아이콘은 180을 기대합니다', body: '홈 화면 북마크는 작은 파비콘을 쓰면 부드럽게 보입니다' },
      { title: 'Android 설치 안내는 512를 요청합니다', body: '팩은 작은 아이콘 옆에 android-chrome-512x512.png를 씁니다' }
    ],
    tableTitle: '팩 구성',
    tableHeaders: ['파일', '픽셀', '용도'],
    tableRows: [
      ['favicon-16x16.png', '16×16', '브라우저 탭'],
      ['favicon-32x32.png', '32×32', '작업 표시줄과 북마크'],
      ['apple-touch-icon.png', '180×180', 'iOS 홈 화면'],
      ['android-chrome-512x512.png', '512×512', 'Android 설치 아이콘']
    ],
    howtoTitle: 'PNG로 오프라인 파비콘 팩을 만드는 순서',
    howto: [
      'Base64·파비콘 팩 탭에서 PNG를 엽니다',
      '파비콘 팩 받기를 누릅니다',
      '네 PNG 파일의 압축을 풀고 사이트 루트 또는 HTML이 기대하는 경로에 둡니다'
    ],
    toolLabel: '보내기 열기',
    faq: [
      { q: '파비콘을 보낼 때 PNG가 업로드되나요', a: '아닙니다. 각 크기는 이 탭의 Canvas 커버 자르기이고, 그다음 로컬 ZIP입니다' },
      { q: 'PNG가 정사각형이 아니면 어떻게 되나요', a: '도구가 가운데에서 커버 자르기를 해 각 아이콘이 정사각으로 남습니다' },
      { q: 'JPG나 WebP로 시작해도 되나요', a: '브라우저가 파일을 디코드할 수 있으면 됩니다. 팩 자체는 항상 PNG입니다' }
    ],
    related: ['image-to-base64-favicon-guide-kr', 'png-jpg-to-webp-local-kr', 'create-favicon-pack-from-png-offline']
  })
];

export function getGuide(slug) {
  return GUIDES.find((item) => item.slug === slug) || null;
}

export function guidesForLang(lang) {
  return GUIDES.filter((item) => item.lang === lang);
}
