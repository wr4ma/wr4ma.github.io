(() => {
  const I18N = {
    id: {
      subtitle: 'Unduh video & slide foto TikTok kualitas HD tanpa watermark langsung dari browser.',
      placeholder: 'Tempel tautan TikTok di sini...',
      paste: 'Tempel',
      downloadBtn: 'Unduh Media',
      loading: 'Mengekstrak stream media HD...',
      emptyUrl: 'Masukkan tautan video atau foto TikTok terlebih dahulu.',
      invalidUrl: 'Tautan tidak valid. Pastikan menggunakan URL dari TikTok (tiktok.com / vm.tiktok.com / vt.tiktok.com).',
      fetchFailed: 'Gagal mengambil media. Pastikan postingan TikTok bersifat publik dan coba lagi.',
      badgeVideo: 'TIKTOK • VIDEO',
      badgePhoto: (n) => `TIKTOK • ${n} FOTO`,
      noWmHd: 'Tanpa Watermark (HD)',
      noWmSd: 'Tanpa Watermark (SD)',
      withWm: 'Dengan Watermark',
      audioOriginal: 'Audio Original',
      totalPhotos: (n) => `Total Media Foto: ${n}`,
      downloadZip: 'Unduh Semua (ZIP)',
      zipping: 'Mengemas ZIP...',
      savePhoto: 'Simpan',
      saving: 'Menyimpan...',
      clipboardBlocked: 'Izin clipboard ditolak browser. Tempel tautan secara manual.'
    },
    en: {
      subtitle: 'Download HD TikTok videos & photo slideshows without watermark directly in your browser.',
      placeholder: 'Paste TikTok link here...',
      paste: 'Paste',
      downloadBtn: 'Download Media',
      loading: 'Extracting HD media stream...',
      emptyUrl: 'Please enter a TikTok video or photo link first.',
      invalidUrl: 'Invalid URL. Please provide a valid TikTok link (tiktok.com / vm.tiktok.com / vt.tiktok.com).',
      fetchFailed: 'Failed to extract media. Ensure the TikTok post is public and try again.',
      badgeVideo: 'TIKTOK • VIDEO',
      badgePhoto: (n) => `TIKTOK • ${n} PHOTOS`,
      noWmHd: 'No Watermark (HD)',
      noWmSd: 'No Watermark (SD)',
      withWm: 'With Watermark',
      audioOriginal: 'Original Audio',
      totalPhotos: (n) => `Total Photos: ${n}`,
      downloadZip: 'Download All (ZIP)',
      zipping: 'Packing ZIP...',
      savePhoto: 'Save',
      saving: 'Saving...',
      clipboardBlocked: 'Clipboard permission denied. Please paste the link manually.'
    }
  };

  let currentLang = localStorage.getItem('toktoksave_lang') === 'en' ? 'en' : 'id';
  let currentData = null;

  const els = {
    langId: document.getElementById('langId'),
    langEn: document.getElementById('langEn'),
    statusBadge: document.getElementById('statusBadge'),
    subtitleText: document.getElementById('subtitleText'),
    downloadForm: document.getElementById('downloadForm'),
    urlInput: document.getElementById('urlInput'),
    clearBtn: document.getElementById('clearBtn'),
    pasteBtn: document.getElementById('pasteBtn'),
    downloadBtn: document.getElementById('downloadBtn'),
    downloadBtnText: document.getElementById('downloadBtnText'),
    loadingBox: document.getElementById('loadingBox'),
    loadingText: document.getElementById('loadingText'),
    errorBox: document.getElementById('errorBox'),
    errorText: document.getElementById('errorText'),
    resultBox: document.getElementById('resultBox'),
    authorAvatar: document.getElementById('authorAvatar'),
    mediaTypeBadge: document.getElementById('mediaTypeBadge'),
    authorName: document.getElementById('authorName'),
    statsRow: document.getElementById('statsRow'),
    videoTitle: document.getElementById('videoTitle'),
    videoMode: document.getElementById('videoMode'),
    videoPlayer: document.getElementById('videoPlayer'),
    btnNoWmHd: document.getElementById('btnNoWmHd'),
    btnNoWmSd: document.getElementById('btnNoWmSd'),
    btnWm: document.getElementById('btnWm'),
    btnAudio: document.getElementById('btnAudio'),
    labelNoWmHd: document.getElementById('labelNoWmHd'),
    labelNoWmSd: document.getElementById('labelNoWmSd'),
    labelWm: document.getElementById('labelWm'),
    labelAudio: document.getElementById('labelAudio'),
    photoMode: document.getElementById('photoMode'),
    photoCountLabel: document.getElementById('photoCountLabel'),
    btnSlideAudio: document.getElementById('btnSlideAudio'),
    btnDownloadZip: document.getElementById('btnDownloadZip'),
    photoGrid: document.getElementById('photoGrid')
  };

  function setStatus(state) {
    const map = {
      READY: ['READY', 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'],
      FETCHING: ['FETCHING', 'bg-[#00f2ea]/15 text-[#00f2ea] border-[#00f2ea]/40'],
      DONE: ['DONE', 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'],
      ERROR: ['ERROR', 'bg-[#ff0050]/15 text-[#ff0050] border-[#ff0050]/40']
    };
    const item = map[state] || map.READY;
    els.statusBadge.textContent = item[0];
    els.statusBadge.className = `text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${item[1]}`;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('toktoksave_lang', lang);
    document.documentElement.lang = lang;

    els.langId.classList.toggle('active', lang === 'id');
    els.langEn.classList.toggle('active', lang === 'en');

    const t = I18N[lang];
    els.subtitleText.textContent = t.subtitle;
    els.urlInput.placeholder = t.placeholder;
    els.pasteBtn.textContent = t.paste;
    els.downloadBtnText.textContent = t.downloadBtn;
    els.loadingText.textContent = t.loading;
    els.labelNoWmHd.textContent = t.noWmHd;
    els.labelNoWmSd.textContent = t.noWmSd;
    els.labelWm.textContent = t.withWm;
    els.labelAudio.textContent = t.audioOriginal;
    els.btnDownloadZip.textContent = t.downloadZip;

    if (currentData) {
      renderResult(currentData);
    }
  }

  function formatCompactNumber(num) {
    const n = Number(num) || 0;
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return String(n);
  }

  function isTikTokUrl(raw) {
    return /^https?:\/\/(www\.|m\.|vm\.|vt\.)?tiktok\.com\/.+/i.test(raw.trim());
  }

  function extractUrlFromText(text) {
    const m = String(text || '').match(/https?:\/\/[^\s"'<>]+/i);
    return m ? m[0] : String(text || '').trim();
  }

  function showError(msg) {
    els.loadingBox.classList.add('hidden');
    els.resultBox.classList.add('hidden');
    els.errorText.textContent = msg;
    els.errorBox.classList.remove('hidden');
    setStatus('ERROR');
  }

  async function triggerFileDownload(url, filename, buttonEl, labelEl) {
    if (!url) return;
    const t = I18N[currentLang];
    const targetLabel = labelEl || buttonEl;
    const originalText = targetLabel ? targetLabel.textContent : '';

    if (buttonEl) buttonEl.disabled = true;
    if (targetLabel) targetLabel.textContent = t.saving;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Network error');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
    } catch (_) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } finally {
      if (buttonEl) buttonEl.disabled = false;
      if (targetLabel) targetLabel.textContent = originalText;
    }
  }

  async function fetchTikTokData(cleanUrl) {
    const endpoints = [
      `https://www.tikwm.com/api/?url=${encodeURIComponent(cleanUrl)}&hd=1`,
      `https://tikwm.com/api/?url=${encodeURIComponent(cleanUrl)}&hd=1`
    ];

    for (const endpoint of endpoints) {
      try {
        const res = await fetch(endpoint);
        if (!res.ok) continue;
        const json = await res.json();
        if (json && json.code === 0 && json.data) {
          return json.data;
        }
      } catch (_) {}
    }
    throw new Error(I18N[currentLang].fetchFailed);
  }

  function renderResult(data) {
    currentData = data;
    const t = I18N[currentLang];
    const images = Array.isArray(data.images) ? data.images : [];
    const isPhotoSlide = images.length > 0;
    const authorHandle = data.author && data.author.unique_id ? `@${data.author.unique_id}` : '@tiktok';
    const postId = data.id || Date.now();

    els.authorAvatar.src = (data.author && data.author.avatar) || 'favicon.svg';
    els.authorName.textContent = authorHandle;
    els.videoTitle.textContent = data.title || 'TikTok Media';
    els.mediaTypeBadge.textContent = isPhotoSlide ? t.badgePhoto(images.length) : t.badgeVideo;

    els.statsRow.innerHTML = `
      <span>&#9654; ${formatCompactNumber(data.play_count)}</span>
      <span>&#9829; ${formatCompactNumber(data.digg_count)}</span>
      <span>&#128172; ${formatCompactNumber(data.comment_count)}</span>
    `;

    if (isPhotoSlide) {
      els.videoMode.classList.add('hidden');
      els.videoPlayer.pause();
      els.videoPlayer.removeAttribute('src');
      els.photoMode.classList.remove('hidden');
      els.photoCountLabel.textContent = t.totalPhotos(images.length);

      els.photoGrid.className = images.length === 1
        ? 'grid grid-cols-1 gap-3'
        : 'grid grid-cols-2 sm:grid-cols-3 gap-3';

      els.photoGrid.innerHTML = '';
      images.forEach((imgUrl, idx) => {
        const card = document.createElement('div');
        card.className = 'rounded-xl overflow-hidden bg-[#060911] border border-slate-800 flex flex-col';

        const frame = document.createElement('div');
        frame.className = images.length === 1
          ? 'relative w-full bg-black flex items-center justify-center'
          : 'relative aspect-[3/4] w-full bg-black overflow-hidden';

        const badge = document.createElement('span');
        badge.className = 'absolute top-2 left-2 z-10 px-2 py-0.5 rounded bg-black/75 border border-slate-700 text-[10px] font-mono font-bold text-[#00f2ea]';
        badge.textContent = `#${idx + 1}`;

        const img = document.createElement('img');
        img.src = imgUrl;
        img.alt = `Slide ${idx + 1}`;
        img.loading = 'lazy';
        img.className = images.length === 1
          ? 'w-full max-h-[440px] object-contain'
          : 'w-full h-full object-cover';

        frame.appendChild(badge);
        frame.appendChild(img);

        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'w-full py-2.5 px-3 bg-slate-900 hover:bg-slate-800 border-t border-slate-800 text-xs font-mono font-semibold text-slate-200 transition-colors';
        saveBtn.textContent = t.savePhoto;
        saveBtn.addEventListener('click', () => {
          triggerFileDownload(imgUrl, `TokTokSave_${postId}_${idx + 1}.jpg`, saveBtn, saveBtn);
        });

        card.appendChild(frame);
        card.appendChild(saveBtn);
        els.photoGrid.appendChild(card);
      });

      const musicUrl = data.music || (data.music_info && data.music_info.play) || '';
      els.btnSlideAudio.classList.toggle('hidden', !musicUrl);
      els.btnSlideAudio.onclick = () => {
        triggerFileDownload(musicUrl, `TokTokSave_${postId}.mp3`, els.btnSlideAudio, els.btnSlideAudio);
      };

      els.btnDownloadZip.onclick = async () => {
        if (typeof JSZip === 'undefined') return;
        const originalText = els.btnDownloadZip.textContent;
        els.btnDownloadZip.disabled = true;
        els.btnDownloadZip.textContent = t.zipping;
        try {
          const zip = new JSZip();
          await Promise.all(
            images.map(async (url, i) => {
              const res = await fetch(url);
              const blob = await res.blob();
              zip.file(`TokTokSave_${postId}_${i + 1}.jpg`, blob);
            })
          );
          const content = await zip.generateAsync({ type: 'blob' });
          const zipUrl = URL.createObjectURL(content);
          const a = document.createElement('a');
          a.href = zipUrl;
          a.download = `TokTokSave_${postId}_Photos.zip`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(zipUrl), 15000);
        } catch (_) {
          showError(t.fetchFailed);
        } finally {
          els.btnDownloadZip.disabled = false;
          els.btnDownloadZip.textContent = originalText;
        }
      };
    } else {
      els.photoMode.classList.add('hidden');
      els.videoMode.classList.remove('hidden');

      const hdUrl = data.hdplay || data.play || '';
      const sdUrl = data.play || data.hdplay || '';
      const wmUrl = data.wmplay || sdUrl;
      const musicUrl = data.music || (data.music_info && data.music_info.play) || '';

      els.videoPlayer.src = sdUrl || hdUrl;
      els.videoPlayer.poster = data.cover || data.origin_cover || '';

      els.btnNoWmHd.onclick = () => triggerFileDownload(hdUrl, `TokTokSave_${postId}_HD.mp4`, els.btnNoWmHd, els.labelNoWmHd);
      els.btnNoWmSd.onclick = () => triggerFileDownload(sdUrl, `TokTokSave_${postId}_SD.mp4`, els.btnNoWmSd, els.labelNoWmSd);
      els.btnWm.onclick = () => triggerFileDownload(wmUrl, `TokTokSave_${postId}_WM.mp4`, els.btnWm, els.labelWm);
      els.btnAudio.onclick = () => triggerFileDownload(musicUrl, `TokTokSave_${postId}.mp3`, els.btnAudio, els.labelAudio);
    }

    els.errorBox.classList.add('hidden');
    els.loadingBox.classList.add('hidden');
    els.resultBox.classList.remove('hidden');
    setStatus('DONE');
  }

  els.langId.addEventListener('click', () => applyLanguage('id'));
  els.langEn.addEventListener('click', () => applyLanguage('en'));

  els.urlInput.addEventListener('input', () => {
    els.clearBtn.classList.toggle('hidden', els.urlInput.value.trim().length === 0);
  });

  els.clearBtn.addEventListener('click', () => {
    els.urlInput.value = '';
    els.clearBtn.classList.add('hidden');
    els.errorBox.classList.add('hidden');
    els.urlInput.focus();
  });

  els.pasteBtn.addEventListener('click', async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        els.urlInput.value = extractUrlFromText(text);
        els.clearBtn.classList.remove('hidden');
        els.urlInput.focus();
      }
    } catch (_) {
      showError(I18N[currentLang].clipboardBlocked);
    }
  });

  els.downloadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const t = I18N[currentLang];
    const cleanUrl = extractUrlFromText(els.urlInput.value);
    els.urlInput.value = cleanUrl;
    els.clearBtn.classList.toggle('hidden', cleanUrl.length === 0);

    if (!cleanUrl) {
      showError(t.emptyUrl);
      return;
    }

    if (!isTikTokUrl(cleanUrl)) {
      showError(t.invalidUrl);
      return;
    }

    els.errorBox.classList.add('hidden');
    els.resultBox.classList.add('hidden');
    els.loadingBox.classList.remove('hidden');
    els.downloadBtn.disabled = true;
    setStatus('FETCHING');

    try {
      const data = await fetchTikTokData(cleanUrl);
      renderResult(data);
    } catch (err) {
      showError(err && err.message ? err.message : t.fetchFailed);
    } finally {
      els.downloadBtn.disabled = false;
    }
  });

  const canvas = document.getElementById('asciiCanvas');
  const ctx = canvas.getContext('2d');
  const glyphRamp = ' .:-=+*#%@';
  const matrixChars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
  const patterns = ['wave', 'matrix', 'plasma', 'vortex', 'starfield'];
  let patternIdx = 0;
  let prevPatternIdx = 0;
  let transitionStart = 0;
  const switchInterval = 10000;
  const fadeDuration = 1800;

  let cols = 0;
  let rows = 0;
  const cellW = 14;
  const cellH = 18;
  let drops = [];
  const pointer = { x: -9999, y: -9999 };

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / cellW);
    rows = Math.ceil(h / cellH);
    drops = Array.from({ length: cols }, () => Math.random() * rows);
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });
  window.addEventListener('pointerleave', () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  function samplePattern(type, c, r, t) {
    const nx = c / Math.max(cols, 1);
    const ny = r / Math.max(rows, 1);

    if (type === 'wave') {
      const v1 = Math.sin(c * 0.14 + t * 1.6);
      const v2 = Math.cos(r * 0.22 - t * 1.2);
      const v3 = Math.sin((c + r) * 0.09 + t);
      const norm = (v1 + v2 + v3 + 3) / 6;
      return {
        char: glyphRamp[Math.min(glyphRamp.length - 1, Math.floor(norm * glyphRamp.length))],
        accent: norm > 0.72 ? 1 : (norm < 0.25 ? 2 : 0),
        alpha: 0.14 + norm * 0.34
      };
    }

    if (type === 'matrix') {
      const head = drops[c] || 0;
      const dist = (head - r + rows) % rows;
      const tailLen = 14;
      if (dist < tailLen) {
        const intensity = 1 - dist / tailLen;
        const ch = matrixChars[(c * 7 + r * 13 + Math.floor(t * 8)) % matrixChars.length];
        return {
          char: ch,
          accent: dist < 1.2 ? 1 : 0,
          alpha: 0.1 + intensity * 0.45
        };
      }
      return { char: '.', accent: 0, alpha: 0.06 };
    }

    if (type === 'plasma') {
      const cx = nx - 0.5;
      const cy = ny - 0.5;
      const v = Math.sin(nx * 9 + t) + Math.sin(ny * 9 - t) + Math.sin((nx + ny) * 7 + t * 1.3) + Math.sin(Math.hypot(cx, cy) * 14 - t * 2);
      const norm = (v + 4) / 8;
      return {
        char: glyphRamp[Math.min(glyphRamp.length - 1, Math.floor(norm * glyphRamp.length))],
        accent: norm > 0.68 ? 2 : (norm > 0.52 ? 1 : 0),
        alpha: 0.12 + norm * 0.34
      };
    }

    if (type === 'vortex') {
      const dx = nx - 0.5;
      const dy = (ny - 0.5) * (rows / Math.max(cols, 1));
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const spiral = Math.sin(dist * 24 - t * 2.4 + angle * 3);
      const norm = (spiral + 1) * 0.5;
      return {
        char: glyphRamp[Math.min(glyphRamp.length - 1, Math.floor(norm * glyphRamp.length))],
        accent: norm > 0.75 ? 1 : (norm < 0.2 ? 2 : 0),
        alpha: 0.12 + norm * 0.34
      };
    }

    const seed = Math.sin(c * 127.1 + r * 311.7) * 43758.5453;
    const frac = seed - Math.floor(seed);
    const twinkle = (Math.sin(t * (1.5 + frac * 3) + frac * 20) + 1) * 0.5;
    if (frac > 0.86) {
      return {
        char: twinkle > 0.65 ? '+' : '.',
        accent: frac > 0.95 ? 1 : (frac > 0.91 ? 2 : 0),
        alpha: 0.14 + twinkle * 0.42
      };
    }
    return { char: ' ', accent: 0, alpha: 0 };
  }

  let lastFrameTime = 0;
  function renderAscii(now) {
    if (!transitionStart) transitionStart = now;
    if (now - transitionStart >= switchInterval) {
      prevPatternIdx = patternIdx;
      patternIdx = (patternIdx + 1) % patterns.length;
      transitionStart = now;
    }

    const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
    lastFrameTime = now;
    const t = now * 0.001;

    for (let c = 0; c < cols; c++) {
      drops[c] = (drops[c] + dt * (7 + (c % 5))) % Math.max(rows, 1);
    }

    const blend = Math.min(1, (now - transitionStart) / fadeDuration);
    const activeType = patterns[patternIdx];
    const previousType = patterns[prevPatternIdx];

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.textBaseline = 'top';

    for (let r = 0; r < rows; r++) {
      const py = r * cellH;
      for (let c = 0; c < cols; c++) {
        const px = c * cellW;
        const curr = samplePattern(activeType, c, r, t);
        let cell = curr;

        if (blend < 1 && prevPatternIdx !== patternIdx) {
          const prev = samplePattern(previousType, c, r, t);
          if (Math.random() > blend) {
            cell = prev;
          }
        }

        const dx = px - pointer.x;
        const dy = py - pointer.y;
        const pDist = Math.hypot(dx, dy);
        const nearPointer = pDist < 110;

        if (cell.char === ' ' && !nearPointer) continue;

        let alpha = cell.alpha;
        let fill = `rgba(100, 116, 139, ${alpha.toFixed(3)})`;

        if (nearPointer) {
          const boost = 1 - pDist / 110;
          fill = `rgba(0, 242, 234, ${(0.25 + boost * 0.55).toFixed(3)})`;
          ctx.fillText(cell.char === ' ' ? '+' : cell.char, px, py);
          continue;
        }

        if (cell.accent === 1) {
          fill = `rgba(0, 242, 234, ${Math.min(0.65, alpha * 1.25).toFixed(3)})`;
        } else if (cell.accent === 2) {
          fill = `rgba(255, 0, 80, ${Math.min(0.55, alpha * 1.15).toFixed(3)})`;
        }

        ctx.fillStyle = fill;
        ctx.fillText(cell.char, px, py);
      }
    }

    requestAnimationFrame(renderAscii);
  }

  resizeCanvas();
  applyLanguage(currentLang);
  requestAnimationFrame(renderAscii);
})();
