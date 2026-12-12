if (typeof window.L === 'undefined') {
      document.write('<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" />');
      document.write('<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"><\/script>');
    }

(() => {
      // =========================================================================
      // 1. TRANSLATIONS (ID / EN), CAMERA PROFILES & PRESETS
      // =========================================================================
      const I18N = {
        id: {
          headerSubtitle: 'Inspeksi biner, pembersih metadata EXIF/XMP/C2PA & sanitasi piksel DSP langsung di browser.',
          techInfoBtn: 'Info Teknis',
          zeroUpload: '100% Client-Side • Zero Upload',
          techInfoHtml: '<strong>Cakupan Teknis:</strong> Memindai &amp; menghapus seluruh blok provenans biner (<code>EXIF, XMP, IPTC, C2PA/JUMBF, PNG tEXt/iTXt/zTXt, WebP chunks</code>) serta menyediakan modul <strong>Anti-Detection Pixel DSP</strong> untuk memutus pola frekuensi watermark dan statistik difusi langsung di RAM perangkat Anda.',
          dropzoneTitle: 'Seret & Lepas Gambar di Sini',
          dropzoneDesc: 'Atau klik untuk memilih file dari perangkat Anda. Mendukung pemrosesan batch multi-file sekaligus.',
          ramChip: 'Offline RAM Processing',
          queueHeading: 'Antrean',
          statTotal: 'Total',
          statFlagged: 'Metadata',
          statCleaned: 'Bersih',
          clearQueue: 'Kosongkan',
          emptyTitle: '[ BELUM ADA FILE DALAM ANTREAN ]',
          emptyDesc: 'Pilih atau seret file gambar (JPG, PNG, WebP) untuk memulai inspeksi metadata & pembersihan.',
          configTitle: '// Konfigurasi Pembersihan',
          secModeTitle: '1. Mode Penghapusan',
          modeReencodeTitle: 'Pixel Re-Encode + Full Strip',
          modeRecBadge: 'Rekomendasi',
          modeReencodeDesc: 'Merender ulang aliran piksel murni via Canvas sehingga seluruh blok C2PA, JUMBF, XMP, dan trailing bytes musnah total.',
          modeBinaryTitle: 'Lossless Binary Chunk Strip',
          modeBinaryDesc: 'Memotong segmen metadata langsung pada level byte (PNG/JPEG/WebP) tanpa mengompresi ulang piksel asli.',
          outputFormatLabel: 'Format Output',
          optFmtOriginal: 'Sesuai Asli (Original)',
          qualityLabel: 'Kualitas',
          secDspTitle: '2. Anti-Detection Pixel DSP',
          dspPresetLabel: 'Intensitas Pemrosesan Sinyal',
          dspModWarpName: 'Anti-Watermark Micro-Warp & Crop',
          dspModWarpDesc: 'Crop asimetris 0.5%–1.5% + rotasi mikro 0.12°–0.32° pemutus kisi FFT/SynthID.',
          dspModNoiseName: 'CMOS Sensor Grain & Shot Noise',
          dspModNoiseDesc: 'Noise Gaussian luminansi/krominansi yang menyesuaikan nilai ISO kamera.',
          dspModRatioName: 'Camera Ratio & Sensor Normalizer',
          dspModRatioDesc: 'Normalisasi rasio 4:3 / 16:9 & dimensi kamera nyata (4032×3024 / 3840×2160).',
          dspModIspName: 'ISP 4:2:0 Chroma & DCT Pass',
          dspModIspDesc: 'Siklus kuantisasi JPEG bertingkat meniru kompresi ISP ponsel asli.',
          dspModToneName: 'Micro Tone-Curve & Chromatic Edge',
          dspModToneDesc: 'Pergeseran kurva gamma non-linear mikro & aberasi kromatik optik tepi.',
          secExifTitle: '3. Camera EXIF Injection',
          optCamNone: 'None (Clean Strip Only — No EXIF)',
          randTimeLabel: 'Acak timestamp realistis (1–7 hari terakhir)',
          camPreviewNote: 'Output otomatis diekspor sebagai .jpg agar blok biner TIFF/EXIF APP1 terbaca valid di seluruh galeri dengan 0 jejak XMP/C2PA.',
          secGpsTitle: '4. GPS Geotag Pinpoint',
          gpsMyLoc: 'Lokasi Saya',
          gpsSearchPlaceholder: 'Cari nama tempat / kota (mis. Braga Bandung)...',
          gpsSearchBtn: 'Cari',
          gpsCenterPin: 'Pusatkan Pin',
          mapFallbackMsg: 'Peta interaktif offline. Gunakan input koordinat manual di bawah.',
          gpsNote: 'Klik atau geser pin biru di peta untuk menentukan titik lokasi. Menyuntikkan blok biner GPS SubIFD (0x8825) agar terbaca di Apple Photos & Android Gallery.',
          cleanAllBtn: 'Clean & Verify Semua',
          downloadAllBtn: 'Unduh Semua',
          footerRight: '100% Local RAM Execution • Zero Server Telemetry',
          // Card & Dynamic Labels
          cardCleanBtn: 'Bersihkan',
          cardProcessing: 'Proses...',
          cardDownloadBtn: 'Unduh',
          cardReprocess: 'Proses Ulang',
          cardRemove: 'Hapus',
          badgeAi: (n) => `AI / C2PA (${n} tag)`,
          badgeMeta: (n) => `Metadata (${n} tag)`,
          badgeZero: '0 Tag Metadata',
          badgeVerified: 'Terverifikasi Bersih',
          drawerSize: 'Ukuran',
          drawerOrigScan: 'Hasil Pemindaian Biner Asli',
          drawerNoTags: 'Tidak ditemukan segmen EXIF, XMP, IPTC, atau C2PA/JUMBF pada header file ini.',
          drawerOutputVerified: 'Verifikasi Output: 0 AI Tags',
          // Toasts
          toastUnsupported: (name) => `Format tidak didukung: ${name} (Gunakan JPG, PNG, atau WebP)`,
          toastReadErr: (name) => `Gagal membaca file ${name}`,
          toastIngested: (n) => `${n} gambar berhasil dipindai secara lokal.`,
          toastCleanAllDone: 'Seluruh gambar telah dibersihkan & diverifikasi.',
          toastZipDone: (n) => `Mengunduh arsip ZIP (${n} file bersih).`,
          toastQueueCleared: 'Daftar antrean telah dikosongkan.',
          toastGpsPreset: (lbl) => `Pin dipindahkan ke ${lbl}.`,
          toastGeoUnsupported: 'Browser tidak mendukung Geolocation API.',
          toastGeoSuccess: 'Koordinat GPS perangkat berhasil diambil.',
          toastGeoErr: (msg) => `Gagal mengambil lokasi: ${msg}`,
          toastSearchFound: (lbl) => `Lokasi ditemukan: ${lbl}`,
          toastSearchNotFound: 'Lokasi tidak ditemukan. Coba kata kunci lain.',
          toastSearchErr: 'Pencarian alamat gagal (periksa koneksi internet).',
          toastMapFallback: 'Server tile beralih ke OpenStreetMap standar.',
        },
        en: {
          headerSubtitle: 'Binary inspection, EXIF/XMP/C2PA provenance stripper & pixel DSP sanitizer in your browser.',
          techInfoBtn: 'Tech Info',
          zeroUpload: '100% Client-Side • Zero Upload',
          techInfoHtml: '<strong>Technical Scope:</strong> Scans &amp; strips all binary provenance blocks (<code>EXIF, XMP, IPTC, C2PA/JUMBF, PNG tEXt/iTXt/zTXt, WebP chunks</code>) and includes an <strong>Anti-Detection Pixel DSP</strong> pipeline to disrupt watermark frequency grids and diffusion statistics locally in RAM.',
          dropzoneTitle: 'Drag & Drop Images Here',
          dropzoneDesc: 'Or click to select files from your device. Supports multi-file batch processing.',
          ramChip: 'Offline RAM Processing',
          queueHeading: 'Queue',
          statTotal: 'Total',
          statFlagged: 'Metadata',
          statCleaned: 'Clean',
          clearQueue: 'Clear All',
          emptyTitle: '[ NO FILES IN QUEUE ]',
          emptyDesc: 'Select or drop image files (JPG, PNG, WebP) to inspect metadata and sanitize pixels.',
          configTitle: '// Cleaning Configuration',
          secModeTitle: '1. Removal Mode',
          modeReencodeTitle: 'Pixel Re-Encode + Full Strip',
          modeRecBadge: 'Recommended',
          modeReencodeDesc: 'Re-renders pure pixel streams via Canvas so all C2PA, JUMBF, XMP, and trailing bytes are completely destroyed.',
          modeBinaryTitle: 'Lossless Binary Chunk Strip',
          modeBinaryDesc: 'Strips metadata segments at the byte level (PNG/JPEG/WebP) without re-encoding original pixels.',
          outputFormatLabel: 'Output Format',
          optFmtOriginal: 'Match Original',
          qualityLabel: 'Quality',
          secDspTitle: '2. Anti-Detection Pixel DSP',
          dspPresetLabel: 'Signal Processing Intensity',
          dspModWarpName: 'Anti-Watermark Micro-Warp & Crop',
          dspModWarpDesc: 'Asymmetric 0.5%–1.5% edge crop + 0.12°–0.32° micro-rotation to break FFT/SynthID grids.',
          dspModNoiseName: 'CMOS Sensor Grain & Shot Noise',
          dspModNoiseDesc: 'Gaussian luminance/chrominance sensor grain matched to camera ISO profile.',
          dspModRatioName: 'Camera Ratio & Sensor Normalizer',
          dspModRatioDesc: 'Normalizes aspect ratio to 4:3 / 16:9 & real sensor dimensions (4032×3024 / 3840×2160).',
          dspModIspName: 'ISP 4:2:0 Chroma & DCT Pass',
          dspModIspDesc: 'Controlled JPEG quantization pass emulating smartphone ISP compression.',
          dspModToneName: 'Micro Tone-Curve & Chromatic Edge',
          dspModToneDesc: 'Subtle non-linear gamma curve shift & optical edge chromatic aberration.',
          secExifTitle: '3. Camera EXIF Injection',
          optCamNone: 'None (Clean Strip Only — No EXIF)',
          randTimeLabel: 'Randomize realistic timestamp (last 1–7 days)',
          camPreviewNote: 'Output is automatically exported as .jpg so binary TIFF/EXIF APP1 tags validate cleanly across galleries with 0 XMP/C2PA traces.',
          secGpsTitle: '4. GPS Geotag Pinpoint',
          gpsMyLoc: 'My Location',
          gpsSearchPlaceholder: 'Search place or city (e.g. Shibuya Tokyo)...',
          gpsSearchBtn: 'Search',
          gpsCenterPin: 'Center Pin',
          mapFallbackMsg: 'Interactive map offline. Use manual coordinate inputs below.',
          gpsNote: 'Click anywhere on the map or drag the blue radar pin to set coordinates. Injects binary GPS SubIFD (0x8825) recognized by Apple Photos & Android Gallery.',
          cleanAllBtn: 'Clean & Verify All',
          downloadAllBtn: 'Download All',
          footerRight: '100% Local RAM Execution • Zero Server Telemetry',
          // Card & Dynamic Labels
          cardCleanBtn: 'Clean',
          cardProcessing: 'Working...',
          cardDownloadBtn: 'Download',
          cardReprocess: 'Re-process',
          cardRemove: 'Remove',
          badgeAi: (n) => `AI / C2PA (${n} tags)`,
          badgeMeta: (n) => `Metadata (${n} tags)`,
          badgeZero: '0 Metadata Tags',
          badgeVerified: 'Verified Clean',
          drawerSize: 'Size',
          drawerOrigScan: 'Original Binary Scan Findings',
          drawerNoTags: 'No EXIF, XMP, IPTC, or C2PA/JUMBF segments found in this file header.',
          drawerOutputVerified: 'Output Verified: 0 AI Tags',
          // Toasts
          toastUnsupported: (name) => `Unsupported format: ${name} (Use JPG, PNG, or WebP)`,
          toastReadErr: (name) => `Failed to read file ${name}`,
          toastIngested: (n) => `${n} image(s) scanned locally in RAM.`,
          toastCleanAllDone: 'All images cleaned & verified.',
          toastZipDone: (n) => `Downloading ZIP archive (${n} clean files).`,
          toastQueueCleared: 'Queue cleared.',
          toastGpsPreset: (lbl) => `Pin moved to ${lbl}.`,
          toastGeoUnsupported: 'Browser does not support Geolocation API.',
          toastGeoSuccess: 'Device GPS coordinates acquired.',
          toastGeoErr: (msg) => `Location error: ${msg}`,
          toastSearchFound: (lbl) => `Location found: ${lbl}`,
          toastSearchNotFound: 'Location not found. Try another query.',
          toastSearchErr: 'Place search failed (check internet connection).',
          toastMapFallback: 'Map tiles switched to standard OpenStreetMap.',
        },
      };

      const CAMERA_PROFILES = {
        iphone13: {
          label: 'Apple iPhone 13',
          make: 'Apple',
          model: 'iPhone 13',
          software: '17.5.1',
          lensMake: 'Apple',
          lensModel: 'iPhone 13 back dual wide camera 5.1mm f/1.6',
          focalLength: [510, 100],
          focalLengthDisplay: '5.1 mm (26mm eq)',
          focalLength35mm: 26,
          fNumber: [16, 10],
          fNumberDisplay: 'f/1.6',
          iso: 64,
          exposureTime: [1, 120],
          exposureDisplay: '1/120s',
          colorSpace: 1,
        },
        iphone14: {
          label: 'Apple iPhone 14',
          make: 'Apple',
          model: 'iPhone 14',
          software: '17.6.1',
          lensMake: 'Apple',
          lensModel: 'iPhone 14 back dual wide camera 5.7mm f/1.5',
          focalLength: [570, 100],
          focalLengthDisplay: '5.7 mm (26mm eq)',
          focalLength35mm: 26,
          fNumber: [15, 10],
          fNumberDisplay: 'f/1.5',
          iso: 50,
          exposureTime: [1, 160],
          exposureDisplay: '1/160s',
          colorSpace: 1,
        },
        iphone15: {
          label: 'Apple iPhone 15',
          make: 'Apple',
          model: 'iPhone 15',
          software: '18.2',
          lensMake: 'Apple',
          lensModel: 'iPhone 15 back dual wide camera 5.96mm f/1.6',
          focalLength: [596, 100],
          focalLengthDisplay: '5.96 mm (26mm eq)',
          focalLength35mm: 26,
          fNumber: [16, 10],
          fNumberDisplay: 'f/1.6',
          iso: 50,
          exposureTime: [1, 200],
          exposureDisplay: '1/200s',
          colorSpace: 1,
        },
        iphone18pro: {
          label: 'Apple iPhone 18 Pro',
          make: 'Apple',
          model: 'iPhone 18 Pro',
          software: '20.1',
          lensMake: 'Apple',
          lensModel: 'iPhone 18 Pro back triple camera 6.765mm f/1.78',
          focalLength: [6765, 1000],
          focalLengthDisplay: '6.77 mm (24mm eq)',
          focalLength35mm: 24,
          fNumber: [178, 100],
          fNumberDisplay: 'f/1.78',
          iso: 40,
          exposureTime: [1, 250],
          exposureDisplay: '1/250s',
          colorSpace: 1,
        },
        s26ultra: {
          label: 'Samsung Galaxy S26 Ultra',
          make: 'samsung',
          model: 'SM-S948B',
          software: 'S948BXXU1AZB2',
          lensMake: 'samsung',
          lensModel: 'Samsung Galaxy S26 Ultra Rear Wide Camera 6.3mm f/1.4',
          focalLength: [630, 100],
          focalLengthDisplay: '6.3 mm (23mm eq)',
          focalLength35mm: 23,
          fNumber: [14, 10],
          fNumberDisplay: 'f/1.4',
          iso: 50,
          exposureTime: [1, 180],
          exposureDisplay: '1/180s',
          colorSpace: 1,
        },
        // Reference-only profile. Generic exposure values are placeholders, not verified Ray-Ban Meta camera specifications.
        raybanMetaRef: {
          label: 'Ray-Ban Meta (EXIF reference only)',
          make: 'Meta Platforms, Inc.',
          model: 'Ray-Ban Meta (reference profile)',
          software: 'User-supplied / unspecified',
          lensMake: 'Unspecified',
          lensModel: 'Integrated camera (technical specification not asserted)',
          focalLength: [1, 1],
          focalLengthDisplay: 'Unspecified',
          focalLength35mm: 1,
          fNumber: [1, 1],
          fNumberDisplay: 'Unspecified',
          iso: 100,
          exposureTime: [1, 100],
          exposureDisplay: 'Placeholder (1/100s)',
          colorSpace: 1,
        },
      };

      const DSP_PRESETS = {
        subtle: {
          label: 'Subtle',
          cropPct: 0.006,
          rotDeg: 0.14,
          noiseSigma: 1.35,
          gammaShift: 0.012,
          chromaShiftPx: 0.4,
          ispQuality: 0.94,
        },
        balanced: {
          label: 'Balanced',
          cropPct: 0.011,
          rotDeg: 0.22,
          noiseSigma: 2.15,
          gammaShift: 0.022,
          chromaShiftPx: 0.75,
          ispQuality: 0.90,
        },
        aggressive: {
          label: 'Aggressive',
          cropPct: 0.016,
          rotDeg: 0.34,
          noiseSigma: 3.1,
          gammaShift: 0.034,
          chromaShiftPx: 1.15,
          ispQuality: 0.85,
        },
      };

      const GPS_PRESETS = {
        bandung: { label: 'Bandung, Jawa Barat', lat: -6.917464, lng: 107.619123, alt: 768 },
        jakarta: { label: 'Jakarta Pusat', lat: -6.175392, lng: 106.827153, alt: 8 },
        bali: { label: 'Ubud, Bali', lat: -8.506854, lng: 115.262478, alt: 215 },
        singapore: { label: 'Marina Bay, Singapore', lat: 1.283862, lng: 103.859108, alt: 12 },
        tokyo: { label: 'Shibuya, Tokyo', lat: 35.659482, lng: 139.700561, alt: 35 },
      };

      const MAP_LAYERS = {
        normal: {
          url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
          attribution: '&copy; Google Maps &copy; OpenStreetMap',
          className: '',
          maxZoom: 20,
        },
        osm: {
          url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
          attribution: '&copy; OpenStreetMap contributors',
          className: '',
          maxZoom: 19,
        },
        satellite: {
          url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
          attribution: '&copy; Google Satellite',
          className: '',
          maxZoom: 20,
        },
        dark: {
          url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
          attribution: '&copy; OpenStreetMap contributors',
          className: 'osm-dark-filter',
          maxZoom: 19,
        },
      };

      const state = {
        lang: localStorage.getItem('metastrip_lang') === 'en' ? 'en' : 'id',
        items: [],
        dsp: {
          enabled: false,
          preset: 'balanced',
        },
        gps: {
          enabled: false,
          lat: -6.917464,
          lng: 107.619123,
          alt: 768,
          locationLabel: 'Bandung, Jawa Barat',
          map: null,
          marker: null,
          tileLayer: null,
          activeLayerKey: 'normal',
          resizeObserver: null,
        },
      };

      function t(key) {
        const dict = I18N[state.lang] || I18N.id;
        return dict[key] !== undefined ? dict[key] : I18N.id[key];
      }

      const el = {
        appHeader: document.getElementById('appHeader'),
        headerSubtitle: document.getElementById('headerSubtitle'),
        langIdBtn: document.getElementById('langIdBtn'),
        langEnBtn: document.getElementById('langEnBtn'),
        techInfoToggleBtn: document.getElementById('techInfoToggleBtn'),
        techInfoBtnLabel: document.getElementById('techInfoBtnLabel'),
        zeroUploadLabel: document.getElementById('zeroUploadLabel'),
        techInfoDrawer: document.getElementById('techInfoDrawer'),
        techInfoText: document.getElementById('techInfoText'),
        techInfoCloseBtn: document.getElementById('techInfoCloseBtn'),
        dropZone: document.getElementById('dropZone'),
        fileInput: document.getElementById('fileInput'),
        dropzoneTitle: document.getElementById('dropzoneTitle'),
        dropzoneDesc: document.getElementById('dropzoneDesc'),
        ramProcessingChip: document.getElementById('ramProcessingChip'),
        statsBar: document.getElementById('statsBar'),
        queueHeadingLabel: document.getElementById('queueHeadingLabel'),
        statTotalLabel: document.getElementById('statTotalLabel'),
        statFlaggedLabel: document.getElementById('statFlaggedLabel'),
        statCleanedLabel: document.getElementById('statCleanedLabel'),
        statTotal: document.getElementById('statTotal'),
        statFlagged: document.getElementById('statFlagged'),
        statCleaned: document.getElementById('statCleaned'),
        clearQueueBtn: document.getElementById('clearQueueBtn'),
        emptyState: document.getElementById('emptyState'),
        emptyStateTitle: document.getElementById('emptyStateTitle'),
        emptyStateDesc: document.getElementById('emptyStateDesc'),
        fileList: document.getElementById('fileList'),
        configPanelTitle: document.getElementById('configPanelTitle'),
        secModeTitle: document.getElementById('secModeTitle'),
        modeReencodeCard: document.getElementById('modeReencodeCard'),
        modeBinaryCard: document.getElementById('modeBinaryCard'),
        modeReencodeTitle: document.getElementById('modeReencodeTitle'),
        modeRecBadge: document.getElementById('modeRecBadge'),
        modeReencodeDesc: document.getElementById('modeReencodeDesc'),
        modeBinaryTitle: document.getElementById('modeBinaryTitle'),
        modeBinaryDesc: document.getElementById('modeBinaryDesc'),
        reencodeOptions: document.getElementById('reencodeOptions'),
        outputFormatLabel: document.getElementById('outputFormatLabel'),
        outputFormat: document.getElementById('outputFormat'),
        optFmtOriginal: document.getElementById('optFmtOriginal'),
        qualityLabel: document.getElementById('qualityLabel'),
        qualitySlider: document.getElementById('qualitySlider'),
        qualityValue: document.getElementById('qualityValue'),
        secDspTitle: document.getElementById('secDspTitle'),
        dspToggle: document.getElementById('dspToggle'),
        dspModeBadge: document.getElementById('dspModeBadge'),
        dspPanel: document.getElementById('dspPanel'),
        dspPresetLabel: document.getElementById('dspPresetLabel'),
        dspModWarp: document.getElementById('dspModWarp'),
        dspModWarpName: document.getElementById('dspModWarpName'),
        dspModWarpDesc: document.getElementById('dspModWarpDesc'),
        dspModNoise: document.getElementById('dspModNoise'),
        dspModNoiseName: document.getElementById('dspModNoiseName'),
        dspModNoiseDesc: document.getElementById('dspModNoiseDesc'),
        dspModRatio: document.getElementById('dspModRatio'),
        dspModRatioName: document.getElementById('dspModRatioName'),
        dspModRatioDesc: document.getElementById('dspModRatioDesc'),
        dspModIsp: document.getElementById('dspModIsp'),
        dspModIspName: document.getElementById('dspModIspName'),
        dspModIspDesc: document.getElementById('dspModIspDesc'),
        dspModTone: document.getElementById('dspModTone'),
        dspModToneName: document.getElementById('dspModToneName'),
        dspModToneDesc: document.getElementById('dspModToneDesc'),
        secExifTitle: document.getElementById('secExifTitle'),
        cameraProfile: document.getElementById('cameraProfile'),
        optCamNone: document.getElementById('optCamNone'),
        exifModeBadge: document.getElementById('exifModeBadge'),
        cameraPreviewCard: document.getElementById('cameraPreviewCard'),
        camPreviewTitle: document.getElementById('camPreviewTitle'),
        camPreviewGrid: document.getElementById('camPreviewGrid'),
        randomizeTimestamp: document.getElementById('randomizeTimestamp'),
        randTimeLabel: document.getElementById('randTimeLabel'),
        camPreviewNote: document.getElementById('camPreviewNote'),
        secGpsTitle: document.getElementById('secGpsTitle'),
        gpsToggle: document.getElementById('gpsToggle'),
        gpsModeBadge: document.getElementById('gpsModeBadge'),
        gpsPanel: document.getElementById('gpsPanel'),
        gpsCurrentLocBtn: document.getElementById('gpsCurrentLocBtn'),
        gpsMyLocLabel: document.getElementById('gpsMyLocLabel'),
        gpsSearchInput: document.getElementById('gpsSearchInput'),
        gpsSearchBtn: document.getElementById('gpsSearchBtn'),
        gpsCenterPinBtn: document.getElementById('gpsCenterPinBtn'),
        gpsCenterPinLabel: document.getElementById('gpsCenterPinLabel'),
        gpsMap: document.getElementById('gpsMap'),
        gpsMapOfflineNotice: document.getElementById('gpsMapOfflineNotice'),
        mapFallbackMsg: document.getElementById('mapFallbackMsg'),
        retryMapBtn: document.getElementById('retryMapBtn'),
        gpsLatInput: document.getElementById('gpsLatInput'),
        gpsLngInput: document.getElementById('gpsLngInput'),
        gpsAltInput: document.getElementById('gpsAltInput'),
        gpsDmsPreview: document.getElementById('gpsDmsPreview'),
        gpsNote: document.getElementById('gpsNote'),
        cleanAllBtn: document.getElementById('cleanAllBtn'),
        cleanAllBtnLabel: document.getElementById('cleanAllBtnLabel'),
        downloadAllBtn: document.getElementById('downloadAllBtn'),
        downloadAllBtnLabel: document.getElementById('downloadAllBtnLabel'),
        footerRight: document.getElementById('footerRight'),
        toastContainer: document.getElementById('toastContainer'),
      };

      // =========================================================================
      // 2. UTILITIES & BILINGUAL UI SYNCHRONIZATION
      // =========================================================================
      function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast-item ${type}`;
        toast.textContent = message;
        el.toastContainer.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
          toast.classList.remove('show');
          setTimeout(() => toast.remove(), 260);
        }, 3200);
      }

      function formatBytes(bytes) {
        if (!bytes || bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
      }

      function escapeHtml(str) {
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function applyLanguageUI(lang) {
        state.lang = lang === 'en' ? 'en' : 'id';
        localStorage.setItem('metastrip_lang', state.lang);
        document.documentElement.lang = state.lang;

        el.langIdBtn.classList.toggle('active', state.lang === 'id');
        el.langEnBtn.classList.toggle('active', state.lang === 'en');

        el.headerSubtitle.textContent = t('headerSubtitle');
        el.techInfoBtnLabel.textContent = t('techInfoBtn');
        el.zeroUploadLabel.textContent = t('zeroUpload');
        el.techInfoText.innerHTML = t('techInfoHtml');

        el.dropzoneTitle.textContent = t('dropzoneTitle');
        el.dropzoneDesc.textContent = t('dropzoneDesc');
        el.ramProcessingChip.textContent = t('ramChip');

        el.queueHeadingLabel.textContent = t('queueHeading');
        el.statTotalLabel.textContent = t('statTotal');
        el.statFlaggedLabel.textContent = t('statFlagged');
        el.statCleanedLabel.textContent = t('statCleaned');
        el.clearQueueBtn.textContent = t('clearQueue');

        el.emptyStateTitle.textContent = t('emptyTitle');
        el.emptyStateDesc.textContent = t('emptyDesc');

        el.configPanelTitle.textContent = t('configTitle');
        el.secModeTitle.textContent = t('secModeTitle');
        el.modeReencodeTitle.textContent = t('modeReencodeTitle');
        el.modeRecBadge.textContent = t('modeRecBadge');
        el.modeReencodeDesc.textContent = t('modeReencodeDesc');
        el.modeBinaryTitle.textContent = t('modeBinaryTitle');
        el.modeBinaryDesc.textContent = t('modeBinaryDesc');
        el.outputFormatLabel.textContent = t('outputFormatLabel');
        el.optFmtOriginal.textContent = t('optFmtOriginal');
        el.qualityLabel.textContent = t('qualityLabel');

        el.secDspTitle.textContent = t('secDspTitle');
        el.dspPresetLabel.textContent = t('dspPresetLabel');
        el.dspModWarpName.textContent = t('dspModWarpName');
        el.dspModWarpDesc.textContent = t('dspModWarpDesc');
        el.dspModNoiseName.textContent = t('dspModNoiseName');
        el.dspModNoiseDesc.textContent = t('dspModNoiseDesc');
        el.dspModRatioName.textContent = t('dspModRatioName');
        el.dspModRatioDesc.textContent = t('dspModRatioDesc');
        el.dspModIspName.textContent = t('dspModIspName');
        el.dspModIspDesc.textContent = t('dspModIspDesc');
        el.dspModToneName.textContent = t('dspModToneName');
        el.dspModToneDesc.textContent = t('dspModToneDesc');

        el.secExifTitle.textContent = t('secExifTitle');
        el.optCamNone.textContent = t('optCamNone');
        el.randTimeLabel.textContent = t('randTimeLabel');
        el.camPreviewNote.textContent = t('camPreviewNote');

        el.secGpsTitle.textContent = t('secGpsTitle');
        el.gpsMyLocLabel.textContent = t('gpsMyLoc');
        el.gpsSearchInput.placeholder = t('gpsSearchPlaceholder');
        el.gpsSearchBtn.textContent = t('gpsSearchBtn');
        el.gpsCenterPinLabel.textContent = t('gpsCenterPin');
        el.mapFallbackMsg.textContent = t('mapFallbackMsg');
        el.gpsNote.textContent = t('gpsNote');

        el.cleanAllBtnLabel.textContent = t('cleanAllBtn');
        el.downloadAllBtnLabel.textContent = t('downloadAllBtn');
        el.footerRight.textContent = t('footerRight');

        renderQueue();
      }

      // =========================================================================
      // 3. DEEP BINARY METADATA INSPECTOR (JPEG, PNG, WEBP)
      // =========================================================================
      function decodeAscii(bytes, maxLen = 280) {
        const slice = bytes.slice(0, maxLen);
        let out = '';
        for (let i = 0; i < slice.length; i++) {
          const b = slice[i];
          if (b >= 32 && b <= 126) out += String.fromCharCode(b);
          else if (b === 10 || b === 13 || b === 9) out += ' ';
          else out += '.';
        }
        return out.replace(/\s+/g, ' ').trim();
      }

      const AI_KEYWORDS = [
        'c2pa', 'jumbf', 'jumb', 'trainedalgorithmicmedia', 'digitalsourcetype',
        'adobe:ns:meta', 'xmp', 'midjourney', 'dall-e', 'dall·e',
        'stable diffusion', 'comfyui', 'automatic1111', 'parameters',
        'negative prompt', 'firefly', 'imagen', 'synthid', 'ai generated',
        'artificial intelligence', 'generative',
      ];

      function detectAiSignals(text) {
        const lower = text.toLowerCase();
        return AI_KEYWORDS.filter((kw) => lower.includes(kw));
      }

      function parseExifApp1Summary(payload) {
        try {
          if (payload.length < 14) return null;
          if (
            payload[0] !== 0x45 || payload[1] !== 0x78 ||
            payload[2] !== 0x69 || payload[3] !== 0x66 ||
            payload[4] !== 0x00 || payload[5] !== 0x00
          ) return null;

          const tiffStart = 6;
          const endian = String.fromCharCode(payload[tiffStart], payload[tiffStart + 1]);
          const littleEndian = endian === 'II';
          if (!littleEndian && endian !== 'MM') return null;

          const dv = new DataView(payload.buffer, payload.byteOffset + tiffStart, payload.byteLength - tiffStart);
          if (dv.getUint16(2, littleEndian) !== 42) return null;

          const ifd0Offset = dv.getUint32(4, littleEndian);
          const tags = {};

          const readAscii = (offset, count) => {
            let s = '';
            for (let i = 0; i < count - 1 && offset + i < dv.byteLength; i++) {
              const ch = dv.getUint8(offset + i);
              if (ch === 0) break;
              s += String.fromCharCode(ch);
            }
            return s.trim();
          };

          const parseGpsIfd = (offset) => {
            if (!offset || offset + 2 > dv.byteLength) return;
            const count = dv.getUint16(offset, littleEndian);
            let latRef = 'N', lngRef = 'E', latDeg = null, lngDeg = null;
            const readRat = (off) => (off + 8 <= dv.byteLength ? dv.getUint32(off, littleEndian) / (dv.getUint32(off + 4, littleEndian) || 1) : 0);

            for (let i = 0; i < count; i++) {
              const eOff = offset + 2 + i * 12;
              if (eOff + 12 > dv.byteLength) break;
              const tag = dv.getUint16(eOff, littleEndian);
              const type = dv.getUint16(eOff + 2, littleEndian);
              const numVals = dv.getUint32(eOff + 4, littleEndian);
              const valOff = eOff + 8;

              if (tag === 0x0001 && type === 2) latRef = String.fromCharCode(dv.getUint8(valOff)) || 'N';
              else if (tag === 0x0003 && type === 2) lngRef = String.fromCharCode(dv.getUint8(valOff)) || 'E';
              else if ((tag === 0x0002 || tag === 0x0004) && type === 5 && numVals === 3) {
                const dOff = dv.getUint32(valOff, littleEndian);
                const dec = readRat(dOff) + readRat(dOff + 8) / 60 + readRat(dOff + 16) / 3600;
                if (tag === 0x0002) latDeg = dec;
                if (tag === 0x0004) lngDeg = dec;
              }
            }
            if (latDeg !== null && lngDeg !== null) {
              tags.GPS = `${((latRef === 'S' ? -1 : 1) * latDeg).toFixed(5)}, ${((lngRef === 'W' ? -1 : 1) * lngDeg).toFixed(5)}`;
            }
          };

          const parseIfd = (offset) => {
            if (!offset || offset + 2 > dv.byteLength) return;
            const count = dv.getUint16(offset, littleEndian);
            for (let i = 0; i < count; i++) {
              const eOff = offset + 2 + i * 12;
              if (eOff + 12 > dv.byteLength) break;
              const tag = dv.getUint16(eOff, littleEndian);
              const type = dv.getUint16(eOff + 2, littleEndian);
              const numVals = dv.getUint32(eOff + 4, littleEndian);
              const valOff = eOff + 8;

              if (tag === 0x8769) { parseIfd(dv.getUint32(valOff, littleEndian)); continue; }
              if (tag === 0x8825) { parseGpsIfd(dv.getUint32(valOff, littleEndian)); continue; }

              if (type === 2) {
                const dOff = numVals <= 4 ? valOff : dv.getUint32(valOff, littleEndian);
                const strVal = readAscii(dOff, numVals);
                if (tag === 0x010f) tags.Make = strVal;
                if (tag === 0x0110) tags.Model = strVal;
                if (tag === 0x0131) tags.Software = strVal;
                if (tag === 0x9003) tags.DateTimeOriginal = strVal;
              } else if (type === 3) {
                if (tag === 0x8827) tags.ISO = dv.getUint16(valOff, littleEndian);
              }
            }
          };

          parseIfd(ifd0Offset);
          return Object.keys(tags).length > 0 ? tags : null;
        } catch {
          return null;
        }
      }

      function inspectImageBuffer(buffer) {
        const bytes = new Uint8Array(buffer);
        const view = new DataView(buffer);
        const findings = [];
        let hasAiProvenance = false;

        const addFinding = (marker, category, size, rawBytes, isExplicitAi = false, customSnippet = null) => {
          const snippet = customSnippet || decodeAscii(rawBytes, 300);
          const matchedKeywords = detectAiSignals(snippet);
          const aiFlag = isExplicitAi || matchedKeywords.length > 0;
          if (aiFlag) hasAiProvenance = true;
          findings.push({ marker, category, size, snippet: snippet || '(Binary payload)', aiFlag });
        };

        // PNG
        if (bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
          let offset = 8;
          while (offset + 12 <= bytes.length) {
            const length = view.getUint32(offset, false);
            const type = String.fromCharCode(bytes[offset + 4], bytes[offset + 5], bytes[offset + 6], bytes[offset + 7]);
            const dataStart = offset + 8;
            const dataEnd = Math.min(dataStart + length, bytes.length);
            const chunkData = bytes.slice(dataStart, dataEnd);

            if (['tEXt', 'iTXt', 'zTXt', 'eXIf', 'caBX', 'jumb', 'JUMB', 'tIME'].includes(type)) {
              const isAiChunk = type === 'caBX' || type.toLowerCase() === 'jumb';
              let category = 'PNG Metadata Chunk';
              if (type === 'eXIf') category = 'EXIF Profile';
              if (isAiChunk) category = 'C2PA / JUMBF Provenance';
              if (type === 'tEXt' || type === 'iTXt' || type === 'zTXt') category = 'Text / XMP / Prompt';
              addFinding(`PNG:${type}`, category, length, chunkData, isAiChunk);
            }
            if (type === 'IEND') {
              const afterIend = offset + 12 + length;
              if (afterIend < bytes.length) {
                const trailing = bytes.slice(afterIend);
                addFinding('PNG:TRAILING', 'Trailing Bytes After IEND', trailing.length, trailing, true);
              }
              break;
            }
            offset += 12 + length;
          }
        }
        // JPEG
        else if (bytes.length > 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
          let offset = 2;
          while (offset + 4 <= bytes.length) {
            if (bytes[offset] !== 0xff) { offset++; continue; }
            const marker = bytes[offset + 1];
            if (marker === 0xda || marker === 0xd9) break;
            if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { offset += 2; continue; }

            const segLength = view.getUint16(offset + 2, false);
            const segEnd = Math.min(offset + 2 + segLength, bytes.length);
            const payload = bytes.slice(offset + 4, segEnd);

            if (marker === 0xe1) {
              const header = decodeAscii(payload, 35);
              if (header.startsWith('Exif')) {
                const parsed = parseExifApp1Summary(payload);
                const readable = parsed ? Object.entries(parsed).map(([k, v]) => `${k}: ${v}`).join(' | ') : null;
                addFinding('JPEG:APP1 (Exif)', 'EXIF Metadata', segLength, payload, false, readable);
              } else if (header.includes('ns.adobe.com/xap')) {
                addFinding('JPEG:APP1 (XMP)', 'Adobe XMP / AI Provenance', segLength, payload, false);
              } else {
                addFinding('JPEG:APP1', 'Application Segment 1', segLength, payload, false);
              }
            } else if (marker === 0xeb || marker === 0xe2) {
              const header = decodeAscii(payload, 40).toLowerCase();
              if (header.includes('jumb') || header.includes('c2pa') || marker === 0xeb) {
                addFinding(`JPEG:APP${marker - 0xe0} (JUMBF/C2PA)`, 'C2PA Content Credentials', segLength, payload, true);
              }
            } else if (marker === 0xed) {
              addFinding('JPEG:APP13 (IPTC)', 'IPTC / Photoshop Metadata', segLength, payload, false);
            } else if (marker === 0xfe) {
              addFinding('JPEG:COM', 'JPEG Comment Block', segLength, payload, false);
            }
            offset += 2 + segLength;
          }
        }
        // WebP
        else if (
          bytes.length > 12 &&
          decodeAscii(bytes.slice(0, 4)) === 'RIFF' &&
          decodeAscii(bytes.slice(8, 12)) === 'WEBP'
        ) {
          let offset = 12;
          while (offset + 8 <= bytes.length) {
            const fourCC = decodeAscii(bytes.slice(offset, offset + 4));
            const chunkSize = view.getUint32(offset + 4, true);
            const paddedSize = chunkSize + (chunkSize % 2);
            const chunkData = bytes.slice(offset + 8, Math.min(offset + 8 + chunkSize, bytes.length));
            if (['EXIF', 'XMP ', 'C2PA', 'JUMB'].includes(fourCC)) {
              const isAi = fourCC === 'C2PA' || fourCC === 'JUMB';
              addFinding(`WEBP:${fourCC.trim()}`, isAi ? 'C2PA / JUMBF Provenance' : `WebP ${fourCC.trim()}`, chunkSize, chunkData, isAi);
            }
            offset += 8 + paddedSize;
          }
        }

        return { totalTags: findings.length, hasAiProvenance, findings };
      }

      // =========================================================================
      // 4. ANTI-DETECTION PIXEL DSP PIPELINE (5 MODULES)
      // =========================================================================
      function gaussianRandom() {
        let u = 0, v = 0;
        while (u === 0) u = Math.random();
        while (v === 0) v = Math.random();
        return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
      }

      function computeNormalizedSensorDimensions(srcW, srcH, normalizeRatio) {
        const isLandscape = srcW >= srcH;
        if (!normalizeRatio) {
          return { outW: srcW, outH: srcH, cropX: 0, cropY: 0, cropW: srcW, cropH: srcH, ratioLabel: 'Original' };
        }

        const currentRatio = isLandscape ? srcW / srcH : srcH / srcW;
        // Choose closest natural camera sensor ratio: 4:3 (1.333) or 16:9 (1.778)
        const targetRatio = Math.abs(currentRatio - 16 / 9) < Math.abs(currentRatio - 4 / 3) ? 16 / 9 : 4 / 3;
        const ratioLabel = targetRatio > 1.5 ? '16:9' : '4:3';

        let cropW = srcW;
        let cropH = srcH;
        if (isLandscape) {
          if (srcW / srcH > targetRatio) {
            cropW = Math.round(srcH * targetRatio);
          } else {
            cropH = Math.round(srcW / targetRatio);
          }
        } else {
          if (srcH / srcW > targetRatio) {
            cropH = Math.round(srcW * targetRatio);
          } else {
            cropW = Math.round(srcH / targetRatio);
          }
        }

        const cropX = Math.floor((srcW - cropW) / 2);
        const cropY = Math.floor((srcH - cropH) / 2);

        // Normalize atypical AI dimensions (like 1024x1024) to realistic sensor resolution
        let outW = cropW;
        let outH = cropH;
        const maxDim = Math.max(cropW, cropH);
        if (maxDim < 2048 || maxDim === 1024 || maxDim === 1536 || maxDim === 2048) {
          const targetLong = targetRatio > 1.5 ? 3840 : 4032;
          const targetShort = targetRatio > 1.5 ? 2160 : 3024;
          outW = isLandscape ? targetLong : targetShort;
          outH = isLandscape ? targetShort : targetLong;
        }

        return { outW, outH, cropX, cropY, cropW, cropH, ratioLabel };
      }

      async function processImageWithPipeline(file, options) {
        const { targetMime, quality, dspConfig, cameraProfile } = options;
        const url = URL.createObjectURL(file);

        try {
          const img = await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('Gagal mendekode gambar ke Canvas.'));
            image.src = url;
          });

          const srcW = img.naturalWidth;
          const srcH = img.naturalHeight;
          const appliedSteps = [];

          // Step A: Ratio & Sensor Resolution Normalization
          const useRatioNorm = dspConfig.enabled && dspConfig.modRatio;
          const dimInfo = computeNormalizedSensorDimensions(srcW, srcH, useRatioNorm);
          if (useRatioNorm) {
            appliedSteps.push(`Ratio ${dimInfo.ratioLabel} (${dimInfo.outW}×${dimInfo.outH})`);
          }

          const canvas = document.createElement('canvas');
          canvas.width = dimInfo.outW;
          canvas.height = dimInfo.outH;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });

          if (targetMime === 'image/jpeg') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }

          // Step B: Anti-Watermark Micro-Warp & Asymmetric Edge Crop
          if (dspConfig.enabled && dspConfig.modWarp) {
            const preset = DSP_PRESETS[dspConfig.preset] || DSP_PRESETS.balanced;
            const sign = Math.random() < 0.5 ? -1 : 1;
            const angleRad = (sign * preset.rotDeg * Math.PI) / 180;
            const scaleBoost = 1 + preset.cropPct * 2.2;
            const asymOffsetX = (Math.random() - 0.5) * preset.cropPct * dimInfo.outW;
            const asymOffsetY = (Math.random() - 0.5) * preset.cropPct * dimInfo.outH;

            ctx.save();
            ctx.translate(dimInfo.outW / 2 + asymOffsetX, dimInfo.outH / 2 + asymOffsetY);
            ctx.rotate(angleRad);
            ctx.scale(scaleBoost, scaleBoost);
            ctx.drawImage(
              img,
              dimInfo.cropX,
              dimInfo.cropY,
              dimInfo.cropW,
              dimInfo.cropH,
              -dimInfo.outW / 2,
              -dimInfo.outH / 2,
              dimInfo.outW,
              dimInfo.outH
            );
            ctx.restore();
            appliedSteps.push(`Micro-Warp (${(preset.cropPct * 100).toFixed(1)}% crop)`);
          } else {
            ctx.drawImage(
              img,
              dimInfo.cropX,
              dimInfo.cropY,
              dimInfo.cropW,
              dimInfo.cropH,
              0,
              0,
              dimInfo.outW,
              dimInfo.outH
            );
          }

          // Step C & D: Pixel-Level CMOS Sensor Grain & Micro Tone-Curve / Chromatic Edge
          if (dspConfig.enabled && (dspConfig.modNoise || dspConfig.modTone)) {
            const preset = DSP_PRESETS[dspConfig.preset] || DSP_PRESETS.balanced;
            const imgData = ctx.getImageData(0, 0, dimInfo.outW, dimInfo.outH);
            const data = imgData.data;
            const w = dimInfo.outW;
            const h = dimInfo.outH;

            // Match sensor grain sigma to camera ISO if selected
            const isoFactor = cameraProfile ? Math.max(0.75, Math.min(1.6, cameraProfile.iso / 64)) : 1.0;
            const sigma = preset.noiseSigma * isoFactor;

            // Precompute 256-entry non-linear micro tone-curve LUT
            const gamma = 1 + (Math.random() < 0.5 ? -1 : 1) * preset.gammaShift;
            const rGain = 1 + (Math.random() - 0.5) * 0.016;
            const bGain = 1 + (Math.random() - 0.5) * 0.016;
            const lutR = new Uint8ClampedArray(256);
            const lutG = new Uint8ClampedArray(256);
            const lutB = new Uint8ClampedArray(256);

            for (let i = 0; i < 256; i++) {
              const norm = i / 255;
              const curved = Math.pow(norm, gamma) * 255;
              lutR[i] = dspConfig.modTone ? curved * rGain : i;
              lutG[i] = dspConfig.modTone ? curved : i;
              lutB[i] = dspConfig.modTone ? curved * bGain : i;
            }

            // Optional subtle radial chromatic aberration near edges
            const origCopy = dspConfig.modTone ? new Uint8ClampedArray(data) : null;
            const cx = w * 0.5;
            const cy = h * 0.5;
            const maxDist = Math.hypot(cx, cy) || 1;

            for (let y = 0; y < h; y++) {
              for (let x = 0; x < w; x++) {
                const idx = (y * w + x) * 4;
                let r = data[idx];
                let g = data[idx + 1];
                let b = data[idx + 2];

                if (dspConfig.modTone && origCopy) {
                  const dx = x - cx;
                  const dy = y - cy;
                  const distRatio = Math.hypot(dx, dy) / maxDist;
                  if (distRatio > 0.45) {
                    const shift = (distRatio - 0.45) * preset.chromaShiftPx;
                    const rx = Math.min(w - 1, Math.max(0, Math.round(x + (dx / (maxDist * 0.5)) * shift)));
                    const bx = Math.min(w - 1, Math.max(0, Math.round(x - (dx / (maxDist * 0.5)) * shift)));
                    r = origCopy[(y * w + rx) * 4];
                    b = origCopy[(y * w + bx) * 4 + 2];
                  }
                  r = lutR[r];
                  g = lutG[g];
                  b = lutB[b];
                }

                if (dspConfig.modNoise) {
                  const lumaNoise = gaussianRandom() * sigma;
                  const chromaR = gaussianRandom() * (sigma * 0.45);
                  const chromaB = gaussianRandom() * (sigma * 0.45);
                  r += lumaNoise + chromaR;
                  g += lumaNoise;
                  b += lumaNoise + chromaB;
                }

                data[idx] = r;
                data[idx + 1] = g;
                data[idx + 2] = b;
              }
            }

            ctx.putImageData(imgData, 0, 0);
            if (dspConfig.modTone) appliedSteps.push('Micro Tone-Curve & Edge');
            if (dspConfig.modNoise) appliedSteps.push(`CMOS Shot Noise (σ=${sigma.toFixed(1)})`);
          }

          // Step E: ISP 4:2:0 Chroma Subsampling & DCT Quantization Pass
          if (dspConfig.enabled && dspConfig.modIsp) {
            const preset = DSP_PRESETS[dspConfig.preset] || DSP_PRESETS.balanced;
            const ispPassBlob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', preset.ispQuality));
            if (ispPassBlob) {
              const passUrl = URL.createObjectURL(ispPassBlob);
              try {
                const passImg = await new Promise((res, rej) => {
                  const im = new Image();
                  im.onload = () => res(im);
                  im.onerror = rej;
                  im.src = passUrl;
                });
                ctx.drawImage(passImg, 0, 0, dimInfo.outW, dimInfo.outH);
                appliedSteps.push(`ISP 4:2:0 DCT Pass (${Math.round(preset.ispQuality * 100)}%)`);
              } finally {
                URL.revokeObjectURL(passUrl);
              }
            }
          }

          const finalBlob = await new Promise((resolve, reject) => {
            canvas.toBlob(
              (blob) => (blob ? resolve(blob) : reject(new Error('Canvas gagal mengekspor gambar.'))),
              targetMime,
              quality
            );
          });

          return {
            blob: finalBlob,
            width: dimInfo.outW,
            height: dimInfo.outH,
            dspSteps: appliedSteps,
          };
        } finally {
          URL.revokeObjectURL(url);
        }
      }

      // =========================================================================
      // 5. REAL BINARY TIFF/EXIF APP1 BUILDER (CAMERA + GPS IFD)
      // =========================================================================
      function decimalToDmsRationals(decimalDeg) {
        const abs = Math.abs(decimalDeg);
        const deg = Math.floor(abs);
        const minFloat = (abs - deg) * 60;
        const min = Math.floor(minFloat);
        const secScaled = Math.round((minFloat - min) * 60 * 10000);
        return [[deg, 1], [min, 1], [secScaled, 10000]];
      }

      function formatDecimalToDmsString(lat, lng) {
        const fmt = (val, posH, negH) => {
          const hemi = val >= 0 ? posH : negH;
          const abs = Math.abs(val);
          const d = Math.floor(abs);
          const mFloat = (abs - d) * 60;
          const m = Math.floor(mFloat);
          const s = ((mFloat - m) * 60).toFixed(2);
          return `${d}°${m}'${s}"${hemi}`;
        };
        return `${fmt(lat, 'N', 'S')}, ${fmt(lng, 'E', 'W')}`;
      }

      function formatExifTimestamp(randomizeRecent = true) {
        const now = new Date();
        if (randomizeRecent) {
          now.setDate(now.getDate() - Math.floor(Math.random() * 7));
          now.setHours(Math.max(7, Math.min(21, now.getHours() - Math.floor(Math.random() * 14))));
          now.setMinutes(Math.floor(Math.random() * 60));
        }
        const pad = (n) => String(n).padStart(2, '0');
        return `${now.getFullYear()}:${pad(now.getMonth() + 1)}:${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      }

      function buildExifApp1Segment(profile, timestampStr, width = 4032, height = 3024, gpsConfig = null) {
        const enc = new TextEncoder();
        const asciiBytes = (str) => enc.encode(str + '\0');

        const cam = profile || {
          make: 'Apple',
          model: 'iPhone',
          software: '18.2',
          lensMake: 'Apple',
          lensModel: 'iPhone back camera 5.96mm f/1.6',
          focalLength: [596, 100],
          focalLength35mm: 26,
          fNumber: [16, 10],
          iso: 50,
          exposureTime: [1, 160],
          colorSpace: 1,
        };

        const ifd0Spec = [
          { tag: 0x010f, type: 2, data: asciiBytes(cam.make) },
          { tag: 0x0110, type: 2, data: asciiBytes(cam.model) },
          { tag: 0x0112, type: 3, value: 1 },
          { tag: 0x011a, type: 5, rationals: [[72, 1]] },
          { tag: 0x011b, type: 5, rationals: [[72, 1]] },
          { tag: 0x0128, type: 3, value: 2 },
          { tag: 0x0131, type: 2, data: asciiBytes(cam.software) },
          { tag: 0x0132, type: 2, data: asciiBytes(timestampStr) },
          { tag: 0x0213, type: 3, value: 1 },
          { tag: 0x8769, type: 4, isSubIfdPointer: true },
        ];

        if (gpsConfig && gpsConfig.enabled) {
          ifd0Spec.push({ tag: 0x8825, type: 4, isGpsIfdPointer: true });
        }

        const exifSubSpec = [
          { tag: 0x829a, type: 5, rationals: [cam.exposureTime] },
          { tag: 0x829d, type: 5, rationals: [cam.fNumber] },
          { tag: 0x8822, type: 3, value: 2 },
          { tag: 0x8827, type: 3, value: cam.iso },
          { tag: 0x9000, type: 7, raw4: [0x30, 0x32, 0x33, 0x32] },
          { tag: 0x9003, type: 2, data: asciiBytes(timestampStr) },
          { tag: 0x9004, type: 2, data: asciiBytes(timestampStr) },
          { tag: 0x920a, type: 5, rationals: [cam.focalLength] },
          { tag: 0xa001, type: 3, value: cam.colorSpace },
          { tag: 0xa002, type: 4, value: width || 4032 },
          { tag: 0xa003, type: 4, value: height || 3024 },
          { tag: 0xa405, type: 3, value: cam.focalLength35mm },
          { tag: 0xa433, type: 2, data: asciiBytes(cam.lensMake) },
          { tag: 0xa434, type: 2, data: asciiBytes(cam.lensModel) },
        ];

        let gpsSubSpec = [];
        if (gpsConfig && gpsConfig.enabled) {
          const latRef = gpsConfig.lat >= 0 ? 'N' : 'S';
          const lngRef = gpsConfig.lng >= 0 ? 'E' : 'W';
          const altRef = gpsConfig.alt < 0 ? 1 : 0;
          const absAlt = Math.round(Math.abs(gpsConfig.alt || 0) * 100);
          const [datePart, timePart] = timestampStr.split(' ');
          const [hh, mm, ss] = (timePart || '12:00:00').split(':').map((v) => parseInt(v, 10) || 0);
          const procMethod = new Uint8Array([0x41, 0x53, 0x43, 0x49, 0x49, 0x00, 0x00, 0x00, 0x47, 0x50, 0x53]);

          gpsSubSpec = [
            { tag: 0x0000, type: 1, raw4: [2, 3, 0, 0] },
            { tag: 0x0001, type: 2, data: asciiBytes(latRef) },
            { tag: 0x0002, type: 5, rationals: decimalToDmsRationals(gpsConfig.lat) },
            { tag: 0x0003, type: 2, data: asciiBytes(lngRef) },
            { tag: 0x0004, type: 5, rationals: decimalToDmsRationals(gpsConfig.lng) },
            { tag: 0x0005, type: 1, byteVal: altRef },
            { tag: 0x0006, type: 5, rationals: [[absAlt, 100]] },
            { tag: 0x0007, type: 5, rationals: [[hh, 1], [mm, 1], [ss, 1]] },
            { tag: 0x001b, type: 7, data: procMethod },
            { tag: 0x001d, type: 2, data: asciiBytes(datePart || '2026:12:12') },
          ];
        }

        const allocateIfdData = (specList, startOffset) => {
          let cur = startOffset;
          const blocks = [];
          for (const item of specList) {
            if ((item.type === 2 || item.type === 7) && item.data && item.data.length > 4) {
              item.offset = cur;
              blocks.push(item.data);
              cur += item.data.length;
              if (cur % 2 === 1) { blocks.push(new Uint8Array([0])); cur += 1; }
            } else if (item.type === 5 && item.rationals) {
              item.offset = cur;
              const buf = new Uint8Array(item.rationals.length * 8);
              const dv = new DataView(buf.buffer);
              item.rationals.forEach(([num, den], idx) => {
                dv.setUint32(idx * 8, num >>> 0, true);
                dv.setUint32(idx * 8 + 4, (den || 1) >>> 0, true);
              });
              blocks.push(buf);
              cur += buf.length;
            }
          }
          return { nextOffset: cur, blocks };
        };

        const ifd0HeaderSize = 2 + ifd0Spec.length * 12 + 4;
        const ifd0Alloc = allocateIfdData(ifd0Spec, 8 + ifd0HeaderSize);
        const exifSubIfdOffset = ifd0Alloc.nextOffset;
        const exifSubHeaderSize = 2 + exifSubSpec.length * 12 + 4;
        const exifSubAlloc = allocateIfdData(exifSubSpec, exifSubIfdOffset + exifSubHeaderSize);

        let gpsIfdOffset = 0, gpsSubHeaderSize = 0;
        let gpsSubAlloc = { nextOffset: exifSubAlloc.nextOffset, blocks: [] };
        if (gpsSubSpec.length > 0) {
          gpsIfdOffset = exifSubAlloc.nextOffset;
          gpsSubHeaderSize = 2 + gpsSubSpec.length * 12 + 4;
          gpsSubAlloc = allocateIfdData(gpsSubSpec, gpsIfdOffset + gpsSubHeaderSize);
        }

        const tiffTotalLength = gpsSubAlloc.nextOffset;
        const app1Segment = new Uint8Array(4 + 6 + tiffTotalLength);
        const view = new DataView(app1Segment.buffer);

        app1Segment[0] = 0xff;
        app1Segment[1] = 0xe1;
        view.setUint16(2, 2 + 6 + tiffTotalLength, false);
        app1Segment.set([0x45, 0x78, 0x69, 0x66, 0x00, 0x00], 4);

        const tiffBase = 10;
        app1Segment[tiffBase] = 0x49;
        app1Segment[tiffBase + 1] = 0x49;
        view.setUint16(tiffBase + 2, 42, true);
        view.setUint32(tiffBase + 4, 8, true);

        const writeIfd = (baseOffset, entries) => {
          view.setUint16(tiffBase + baseOffset, entries.length, true);
          entries.forEach((entry, idx) => {
            const pos = tiffBase + baseOffset + 2 + idx * 12;
            view.setUint16(pos, entry.tag, true);
            view.setUint16(pos + 2, entry.type, true);
            if (entry.isSubIfdPointer) {
              view.setUint32(pos + 4, 1, true);
              view.setUint32(pos + 8, exifSubIfdOffset, true);
            } else if (entry.isGpsIfdPointer) {
              view.setUint32(pos + 4, 1, true);
              view.setUint32(pos + 8, gpsIfdOffset, true);
            } else if (entry.type === 1) {
              if (entry.raw4) { view.setUint32(pos + 4, 4, true); app1Segment.set(entry.raw4, pos + 8); }
              else { view.setUint32(pos + 4, 1, true); app1Segment[pos + 8] = entry.byteVal || 0; }
            } else if (entry.type === 2 || entry.type === 7) {
              if (entry.raw4) { view.setUint32(pos + 4, 4, true); app1Segment.set(entry.raw4, pos + 8); }
              else {
                view.setUint32(pos + 4, entry.data.length, true);
                if (entry.data.length <= 4) app1Segment.set(entry.data, pos + 8);
                else view.setUint32(pos + 8, entry.offset, true);
              }
            } else if (entry.type === 3) {
              view.setUint32(pos + 4, 1, true);
              view.setUint16(pos + 8, entry.value, true);
            } else if (entry.type === 4) {
              view.setUint32(pos + 4, 1, true);
              view.setUint32(pos + 8, entry.value, true);
            } else if (entry.type === 5) {
              view.setUint32(pos + 4, entry.rationals.length, true);
              view.setUint32(pos + 8, entry.offset, true);
            }
          });
          view.setUint32(tiffBase + baseOffset + 2 + entries.length * 12, 0, true);
        };

        writeIfd(8, ifd0Spec);
        let writePos = tiffBase + 8 + ifd0HeaderSize;
        for (const blk of ifd0Alloc.blocks) { app1Segment.set(blk, writePos); writePos += blk.length; }

        writeIfd(exifSubIfdOffset, exifSubSpec);
        writePos = tiffBase + exifSubIfdOffset + exifSubHeaderSize;
        for (const blk of exifSubAlloc.blocks) { app1Segment.set(blk, writePos); writePos += blk.length; }

        if (gpsSubSpec.length > 0) {
          writeIfd(gpsIfdOffset, gpsSubSpec);
          writePos = tiffBase + gpsIfdOffset + gpsSubHeaderSize;
          for (const blk of gpsSubAlloc.blocks) { app1Segment.set(blk, writePos); writePos += blk.length; }
        }

        return app1Segment;
      }

      async function injectExifIntoJpegBlob(jpegBlob, profile, timestampStr, gpsConfig = null, overrideW = 0, overrideH = 0) {
        const buffer = await jpegBlob.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return jpegBlob;

        let width = overrideW;
        let height = overrideH;
        if (!width || !height) {
          const dv = new DataView(buffer);
          let pos = 2;
          while (pos + 9 < bytes.length) {
            if (bytes[pos] !== 0xff) { pos++; continue; }
            const m = bytes[pos + 1];
            if (m === 0xda || m === 0xd9) break;
            const len = dv.getUint16(pos + 2, false);
            if ((m === 0xc0 || m === 0xc2) && pos + 9 < bytes.length) {
              height = dv.getUint16(pos + 5, false);
              width = dv.getUint16(pos + 7, false);
              break;
            }
            pos += 2 + len;
          }
        }

        const app1Bytes = buildExifApp1Segment(profile, timestampStr, width, height, gpsConfig);
        return new Blob([bytes.slice(0, 2), app1Bytes, bytes.slice(2)], { type: 'image/jpeg' });
      }

      // =========================================================================
      // 6. LOSSLESS BINARY STRIPPER
      // =========================================================================
      function stripBinaryLossless(buffer, mimeType) {
        const bytes = new Uint8Array(buffer);
        const view = new DataView(buffer);

        if (bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
          const chunks = [bytes.slice(0, 8)];
          const stripTypes = new Set(['tEXt', 'iTXt', 'zTXt', 'eXIf', 'caBX', 'jumb', 'JUMB', 'tIME']);
          let offset = 8;
          while (offset + 12 <= bytes.length) {
            const length = view.getUint32(offset, false);
            const type = String.fromCharCode(bytes[offset + 4], bytes[offset + 5], bytes[offset + 6], bytes[offset + 7]);
            const fullChunkEnd = Math.min(offset + 12 + length, bytes.length);
            if (!stripTypes.has(type)) chunks.push(bytes.slice(offset, fullChunkEnd));
            if (type === 'IEND') break;
            offset = fullChunkEnd;
          }
          return new Blob(chunks, { type: 'image/png' });
        }

        if (bytes.length > 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
          const segments = [bytes.slice(0, 2)];
          const stripMarkers = new Set([0xe1, 0xe2, 0xeb, 0xed, 0xfe]);
          let offset = 2;
          while (offset + 4 <= bytes.length) {
            if (bytes[offset] !== 0xff) { offset++; continue; }
            const marker = bytes[offset + 1];
            if (marker === 0xda) { segments.push(bytes.slice(offset)); break; }
            if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
              segments.push(bytes.slice(offset, offset + 2));
              offset += 2;
              continue;
            }
            const segLength = view.getUint16(offset + 2, false);
            const segEnd = Math.min(offset + 2 + segLength, bytes.length);
            if (!stripMarkers.has(marker)) segments.push(bytes.slice(offset, segEnd));
            offset = segEnd;
          }
          return new Blob(segments, { type: 'image/jpeg' });
        }

        if (
          bytes.length > 12 &&
          decodeAscii(bytes.slice(0, 4)) === 'RIFF' &&
          decodeAscii(bytes.slice(8, 12)) === 'WEBP'
        ) {
          const keptChunks = [];
          const stripFourCC = new Set(['EXIF', 'XMP ', 'C2PA', 'JUMB']);
          let offset = 12;
          while (offset + 8 <= bytes.length) {
            const fourCC = decodeAscii(bytes.slice(offset, offset + 4));
            const chunkSize = view.getUint32(offset + 4, true);
            const paddedSize = chunkSize + (chunkSize % 2);
            const chunkEnd = Math.min(offset + 8 + paddedSize, bytes.length);
            if (!stripFourCC.has(fourCC)) {
              const chunkCopy = bytes.slice(offset, chunkEnd);
              if (fourCC === 'VP8X' && chunkCopy.length > 8) chunkCopy[8] = chunkCopy[8] & ~0x0c;
              keptChunks.push(chunkCopy);
            }
            offset = chunkEnd;
          }
          const bodySize = keptChunks.reduce((acc, c) => acc + c.length, 4);
          const riffHeader = new Uint8Array(12);
          riffHeader.set([0x52, 0x49, 0x46, 0x46], 0);
          new DataView(riffHeader.buffer).setUint32(4, bodySize, true);
          riffHeader.set([0x57, 0x45, 0x42, 0x50], 8);
          return new Blob([riffHeader, ...keptChunks], { type: 'image/webp' });
        }

        return new Blob([buffer], { type: mimeType });
      }

      // =========================================================================
      // 7. QUEUE & CLEANING PIPELINE
      // =========================================================================
      async function ingestFiles(fileList) {
        const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
        const files = Array.from(fileList);
        let addedCount = 0;

        for (const file of files) {
          if (!validTypes.includes(file.type)) {
            showToast(t('toastUnsupported')(file.name), 'warn');
            continue;
          }
          try {
            const buffer = await file.arrayBuffer();
            const inspection = inspectImageBuffer(buffer);
            state.items.unshift({
              id: `item_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
              file,
              name: file.name,
              type: file.type,
              originalSize: file.size,
              previewUrl: URL.createObjectURL(file),
              inspection,
              status: 'inspected',
              cleanBlob: null,
              cleanSize: null,
              cleanVerification: null,
              cleanFormat: null,
              injectedMeta: null,
              injectedGps: null,
              dspSteps: [],
              expanded: false,
            });
            addedCount++;
          } catch {
            showToast(t('toastReadErr')(file.name), 'error');
          }
        }

        if (addedCount > 0) {
          renderQueue();
          showToast(t('toastIngested')(addedCount), 'info');
        }
      }

      function getCurrentDspConfig() {
        return {
          enabled: state.dsp.enabled,
          preset: state.dsp.preset,
          modWarp: el.dspModWarp.checked,
          modNoise: el.dspModNoise.checked,
          modRatio: el.dspModRatio.checked,
          modIsp: el.dspModIsp.checked,
          modTone: el.dspModTone.checked,
        };
      }

      async function cleanSingleItem(id) {
        const item = state.items.find((x) => x.id === id);
        if (!item) return;

        item.status = 'cleaning';
        renderQueue();

        try {
          const mode = document.querySelector('input[name="cleanMode"]:checked').value;
          const selectedFormat = el.outputFormat.value;
          const quality = parseInt(el.qualitySlider.value, 10) / 100;
          const cameraProfile = CAMERA_PROFILES[el.cameraProfile.value] || null;
          const gpsEnabled = state.gps.enabled;
          const dspConfig = getCurrentDspConfig();
          const shouldInjectExif = Boolean(cameraProfile || gpsEnabled);

          let targetMime = item.type;
          if (mode === 'reencode' && selectedFormat !== 'original') targetMime = selectedFormat;
          if (shouldInjectExif) targetMime = 'image/jpeg';

          let cleanBlob;
          let outW = 0;
          let outH = 0;
          let dspSteps = [];

          if (mode === 'binary' && !dspConfig.enabled && (!shouldInjectExif || item.type === 'image/jpeg')) {
            const rawBuffer = await item.file.arrayBuffer();
            cleanBlob = stripBinaryLossless(rawBuffer, item.type);
            targetMime = cleanBlob.type || item.type;
          } else {
            const res = await processImageWithPipeline(item.file, {
              targetMime,
              quality,
              dspConfig,
              cameraProfile,
            });
            cleanBlob = res.blob;
            outW = res.width;
            outH = res.height;
            dspSteps = res.dspSteps;
          }

          let injectedMeta = null;
          let injectedGps = null;
          if (shouldInjectExif) {
            const timestampStr = formatExifTimestamp(el.randomizeTimestamp.checked);
            const gpsPayload = gpsEnabled
              ? { enabled: true, lat: state.gps.lat, lng: state.gps.lng, alt: state.gps.alt }
              : null;
            cleanBlob = await injectExifIntoJpegBlob(cleanBlob, cameraProfile, timestampStr, gpsPayload, outW, outH);
            targetMime = 'image/jpeg';
            if (cameraProfile) injectedMeta = { ...cameraProfile, timestamp: timestampStr };
            if (gpsPayload) injectedGps = { ...gpsPayload, dms: formatDecimalToDmsString(gpsPayload.lat, gpsPayload.lng) };
          }

          const cleanBuffer = await cleanBlob.arrayBuffer();
          const verification = inspectImageBuffer(cleanBuffer);

          item.cleanBlob = cleanBlob;
          item.cleanSize = cleanBlob.size;
          item.cleanVerification = verification;
          item.cleanFormat = targetMime;
          item.injectedMeta = injectedMeta;
          item.injectedGps = injectedGps;
          item.dspSteps = dspSteps;
          item.status = 'cleaned';

          renderQueue();
        } catch (err) {
          item.status = 'inspected';
          renderQueue();
          showToast(`${item.name}: ${err.message}`, 'error');
        }
      }

      async function cleanAllItems() {
        const pending = state.items.filter((x) => x.status !== 'cleaned');
        const targets = pending.length > 0 ? pending : state.items;
        for (const item of targets) await cleanSingleItem(item.id);
        showToast(t('toastCleanAllDone'), 'success');
      }

      function getCleanFilename(item) {
        const extMap = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
        const ext = extMap[item.cleanFormat] || 'png';
        const baseName = item.name.replace(/\.[^/.]+$/, '');
        return `${baseName}_clean.${ext}`;
      }

      function triggerDownloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      }

      async function downloadAllCleaned() {
        const cleanedItems = state.items.filter((x) => x.status === 'cleaned' && x.cleanBlob);
        if (cleanedItems.length === 0) return;

        if (cleanedItems.length === 1) {
          triggerDownloadBlob(cleanedItems[0].cleanBlob, getCleanFilename(cleanedItems[0]));
          return;
        }

        if (typeof window.JSZip !== 'undefined') {
          try {
            const zip = new window.JSZip();
            for (const item of cleanedItems) zip.file(getCleanFilename(item), item.cleanBlob);
            const zipBlob = await zip.generateAsync({ type: 'blob' });
            triggerDownloadBlob(zipBlob, `meta-strip-clean-${Date.now()}.zip`);
            showToast(t('toastZipDone')(cleanedItems.length), 'success');
            return;
          } catch {
            // Fall through to sequential download
          }
        }

        cleanedItems.forEach((item, idx) => {
          setTimeout(() => triggerDownloadBlob(item.cleanBlob, getCleanFilename(item)), idx * 250);
        });
      }

      // =========================================================================
      // 8. ULTRA-CLEAN QUEUE RENDERING
      // =========================================================================
      function updateStats() {
        const total = state.items.length;
        const flagged = state.items.filter((x) => x.inspection.totalTags > 0).length;
        const cleaned = state.items.filter((x) => x.status === 'cleaned').length;

        el.statTotal.textContent = total;
        el.statFlagged.textContent = flagged;
        el.statCleaned.textContent = cleaned;

        el.cleanAllBtn.disabled = total === 0;
        el.downloadAllBtn.disabled = cleaned === 0;

        el.statsBar.classList.toggle('hidden', total === 0);
        el.emptyState.classList.toggle('hidden', total > 0);
      }

      function renderQueue() {
        updateStats();
        el.fileList.innerHTML = '';

        for (const item of state.items) {
          const { inspection, status } = item;

          // Single compact status pill
          let statusBadgeHtml = '';
          if (status === 'cleaned') {
            const extras = [];
            if (item.dspSteps && item.dspSteps.length > 0) extras.push('DSP');
            if (item.injectedMeta) extras.push('EXIF');
            if (item.injectedGps) extras.push('GPS');
            const suffix = extras.length > 0 ? ` + ${extras.join(' + ')}` : '';
            statusBadgeHtml = `<span class="status-badge clean">✓ ${escapeHtml(t('badgeVerified'))}${escapeHtml(suffix)}</span>`;
          } else if (inspection.hasAiProvenance) {
            statusBadgeHtml = `<span class="status-badge ai">${escapeHtml(t('badgeAi')(inspection.totalTags))}</span>`;
          } else if (inspection.totalTags > 0) {
            statusBadgeHtml = `<span class="status-badge meta">${escapeHtml(t('badgeMeta')(inspection.totalTags))}</span>`;
          } else {
            statusBadgeHtml = `<span class="status-badge neutral">${escapeHtml(t('badgeZero'))}</span>`;
          }

          // Primary action button
          const primaryBtnHtml =
            status === 'cleaned'
              ? `<button type="button" data-action="download" data-id="${item.id}" class="btn-card-download">
                   <svg fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" style="width:14px;height:14px;">
                     <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                   </svg>
                   <span>${escapeHtml(t('cardDownloadBtn'))}</span>
                 </button>`
              : `<button type="button" data-action="clean" data-id="${item.id}" ${status === 'cleaning' ? 'disabled' : ''} class="btn-card-primary">
                   <span>${escapeHtml(status === 'cleaning' ? t('cardProcessing') : t('cardCleanBtn'))}</span>
                 </button>`;

          // Drawer details
          const sizeSummary =
            status === 'cleaned' && item.cleanSize
              ? `${escapeHtml(t('drawerSize'))}: ${formatBytes(item.originalSize)} → ${formatBytes(item.cleanSize)}`
              : `${escapeHtml(t('drawerSize'))}: ${formatBytes(item.originalSize)} (${item.type.split('/')[1].toUpperCase()})`;

          let injectedBlockHtml = '';
          if (status === 'cleaned' && (item.injectedMeta || item.injectedGps || (item.dspSteps && item.dspSteps.length > 0))) {
            injectedBlockHtml = `
              <div class="injected-box">
                <div class="injected-box-title">✓ ${escapeHtml(t('drawerOutputVerified'))}</div>
                <div class="injected-grid">
                  ${item.dspSteps && item.dspSteps.length > 0 ? `<div style="grid-column:1/-1;"><span class="lbl">DSP:</span> ${escapeHtml(item.dspSteps.join(' • '))}</div>` : ''}
                  ${item.injectedMeta ? `<div><span class="lbl">Cam:</span> ${escapeHtml(item.injectedMeta.label)}</div><div><span class="lbl">ISO:</span> ${item.injectedMeta.iso} (${escapeHtml(item.injectedMeta.fNumberDisplay)})</div>` : ''}
                  ${item.injectedGps ? `<div style="grid-column:1/-1;"><span class="lbl">GPS:</span> ${item.injectedGps.lat.toFixed(5)}, ${item.injectedGps.lng.toFixed(5)} (${Math.round(item.injectedGps.alt)}m)</div>` : ''}
                </div>
              </div>`;
          }

          const findingsHtml =
            inspection.findings.length === 0
              ? `<div style="font-family:var(--font-mono);font-size:11px;color:#64748b;padding:6px 0;">${escapeHtml(t('drawerNoTags'))}</div>`
              : inspection.findings
                  .map(
                    (f) => `
                    <div class="tag-item">
                      <div class="tag-item-top">
                        <span class="tag-marker ${f.aiFlag ? 'ai' : ''}">${escapeHtml(f.marker)}</span>
                        <span style="color:var(--text-muted);">${formatBytes(f.size)}</span>
                      </div>
                      <div class="tag-cat">${escapeHtml(f.category)}</div>
                      <div class="tag-snippet">${escapeHtml(f.snippet)}</div>
                    </div>`
                  )
                  .join('');

          const card = document.createElement('article');
          card.className = 'file-card';
          card.innerHTML = `
            <div class="file-card-main">
              <div class="file-card-left">
                <img src="${item.previewUrl}" alt="${escapeHtml(item.name)}" class="file-thumb" />
                <div class="file-meta-col">
                  <h3 class="file-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</h3>
                  ${statusBadgeHtml}
                </div>
              </div>
              <div class="file-card-actions">
                ${primaryBtnHtml}
                <button type="button" data-action="toggle" data-id="${item.id}" class="btn-expand ${item.expanded ? 'open' : ''}" aria-label="Details">
                  <svg fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" style="width:14px;height:14px;">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
              </div>
            </div>
            <div class="file-drawer ${item.expanded ? '' : 'hidden'}">
              <div class="drawer-top-strip">
                <span>${sizeSummary}</span>
                <div class="drawer-secondary-actions">
                  ${status === 'cleaned' ? `<button type="button" data-action="clean" data-id="${item.id}" class="btn-mini">${escapeHtml(t('cardReprocess'))}</button>` : ''}
                  <button type="button" data-action="remove" data-id="${item.id}" class="btn-mini danger">${escapeHtml(t('cardRemove'))}</button>
                </div>
              </div>
              ${injectedBlockHtml}
              <div class="tag-list-box">
                <div class="tag-list-heading">${escapeHtml(t('drawerOrigScan'))} (${inspection.totalTags})</div>
                ${findingsHtml}
              </div>
            </div>
          `;
          el.fileList.appendChild(card);
        }
      }

      // =========================================================================
      // 9. INTERACTIVE LEAFLET GPS MAP (NORMAL MODE DEFAULT + RADAR PIN)
      // =========================================================================
      function syncGpsCoordinates(lat, lng, alt = state.gps.alt, label = null, panMap = true) {
        const clampedLat = Math.max(-90, Math.min(90, Number(lat) || 0));
        const clampedLng = Math.max(-180, Math.min(180, Number(lng) || 0));
        const cleanAlt = Math.max(-500, Math.min(9000, Number(alt) || 0));

        state.gps.lat = Number(clampedLat.toFixed(6));
        state.gps.lng = Number(clampedLng.toFixed(6));
        state.gps.alt = Math.round(cleanAlt);
        if (label) state.gps.locationLabel = label;

        el.gpsLatInput.value = state.gps.lat;
        el.gpsLngInput.value = state.gps.lng;
        el.gpsAltInput.value = state.gps.alt;
        el.gpsDmsPreview.textContent = `${formatDecimalToDmsString(state.gps.lat, state.gps.lng)} • ${state.gps.alt}m`;

        if (state.gps.marker) state.gps.marker.setLatLng([state.gps.lat, state.gps.lng]);
        if (panMap && state.gps.map) {
          state.gps.map.setView([state.gps.lat, state.gps.lng], Math.max(state.gps.map.getZoom(), 13));
        }
      }

      function setMapLayer(layerKey) {
        const cfg = MAP_LAYERS[layerKey] || MAP_LAYERS.normal;
        state.gps.activeLayerKey = layerKey;

        document.querySelectorAll('button[data-map-layer]').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.mapLayer === layerKey);
        });

        if (!state.gps.map || typeof window.L === 'undefined') return;
        if (state.gps.tileLayer) state.gps.map.removeLayer(state.gps.tileLayer);

        let tileErrors = 0;
        const tl = window.L.tileLayer(cfg.url, {
          attribution: cfg.attribution,
          className: cfg.className || '',
          maxZoom: cfg.maxZoom || 19,
        });

        tl.on('tileerror', () => {
          tileErrors++;
          if (tileErrors >= 4 && layerKey !== 'osm') {
            setMapLayer('osm');
            showToast(t('toastMapFallback'), 'warn');
          }
        });

        tl.addTo(state.gps.map);
        state.gps.tileLayer = tl;
      }

      function initGpsMap() {
        if (state.gps.map) {
          setTimeout(() => state.gps.map.invalidateSize(), 80);
          return;
        }
        if (typeof window.L === 'undefined') {
          el.gpsMap.classList.add('hidden');
          el.gpsMapOfflineNotice.classList.remove('hidden');
          return;
        }

        try {
          el.gpsMap.classList.remove('hidden');
          el.gpsMapOfflineNotice.classList.add('hidden');

          const map = window.L.map('gpsMap', {
            center: [state.gps.lat, state.gps.lng],
            zoom: 13,
            zoomControl: true,
          });

          const radarPinIcon = window.L.divIcon({
            className: 'custom-radar-pin',
            html: `<div style="width:22px;height:22px;border-radius:9999px;background:rgba(56,189,248,0.32);border:2.5px solid #0284c7;display:flex;align-items:center;justify-content:center;box-shadow:0 0 14px rgba(14,165,233,0.85);">
                    <div style="width:8px;height:8px;border-radius:9999px;background:#ffffff;box-shadow:0 0 3px rgba(0,0,0,0.6);"></div>
                   </div>`,
            iconSize: [22, 22],
            iconAnchor: [11, 11],
          });

          const marker = window.L.marker([state.gps.lat, state.gps.lng], {
            draggable: true,
            icon: radarPinIcon,
          }).addTo(map);

          marker.on('dragend', () => {
            const pos = marker.getLatLng();
            syncGpsCoordinates(pos.lat, pos.lng, state.gps.alt, 'Custom Pin', false);
          });

          map.on('click', (e) => {
            syncGpsCoordinates(e.latlng.lat, e.latlng.lng, state.gps.alt, 'Custom Pin', false);
          });

          state.gps.map = map;
          state.gps.marker = marker;
          setMapLayer(state.gps.activeLayerKey || 'normal');

          if (typeof ResizeObserver !== 'undefined' && !state.gps.resizeObserver) {
            state.gps.resizeObserver = new ResizeObserver(() => {
              if (state.gps.map) state.gps.map.invalidateSize();
            });
            state.gps.resizeObserver.observe(el.gpsMap);
          }

          setTimeout(() => map.invalidateSize(), 120);
        } catch {
          el.gpsMap.classList.add('hidden');
          el.gpsMapOfflineNotice.classList.remove('hidden');
        }
      }

      // =========================================================================
      // 10. EVENT LISTENERS & INITIALIZATION
      // =========================================================================
      // Header state uses a wide hysteresis band and rAF scheduling. The header's
      // layout height is kept stable in CSS so changing state cannot move the
      // scroll position and accidentally retrigger the opposite state.
      let isHeaderCompact = false;
      let headerScrollFrame = 0;
      function syncCompactHeaderOnScroll() {
        if (headerScrollFrame) return;
        headerScrollFrame = window.requestAnimationFrame(() => {
          headerScrollFrame = 0;
          const y = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
          const shouldCompact = isHeaderCompact ? y > 36 : y > 88;
          if (shouldCompact === isHeaderCompact) return;
          isHeaderCompact = shouldCompact;
          el.appHeader.classList.toggle('scrolled', shouldCompact);
          if (shouldCompact && !el.techInfoDrawer.classList.contains('hidden')) {
            el.techInfoDrawer.classList.add('hidden');
            el.techInfoToggleBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      window.addEventListener('scroll', syncCompactHeaderOnScroll, { passive: true });
      window.addEventListener('resize', syncCompactHeaderOnScroll, { passive: true });

      el.langIdBtn.addEventListener('click', () => applyLanguageUI('id'));
      el.langEnBtn.addEventListener('click', () => applyLanguageUI('en'));

      el.techInfoToggleBtn.addEventListener('click', () => {
        const willOpen = el.techInfoDrawer.classList.contains('hidden');
        el.techInfoDrawer.classList.toggle('hidden', !willOpen);
        el.techInfoToggleBtn.setAttribute('aria-expanded', String(willOpen));
      });
      el.techInfoCloseBtn.addEventListener('click', () => {
        el.techInfoDrawer.classList.add('hidden');
        el.techInfoToggleBtn.setAttribute('aria-expanded', 'false');
      });

      // Dropzone & File Input
      el.dropZone.addEventListener('click', () => el.fileInput.click());
      el.dropZone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.fileInput.click(); }
      });
      el.fileInput.addEventListener('change', (e) => {
        if (e.target.files?.length) { ingestFiles(e.target.files); el.fileInput.value = ''; }
      });
      ['dragenter', 'dragover'].forEach((evt) => {
        el.dropZone.addEventListener(evt, (e) => { e.preventDefault(); el.dropZone.classList.add('drag-over'); });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        el.dropZone.addEventListener(evt, (e) => { e.preventDefault(); el.dropZone.classList.remove('drag-over'); });
      });
      el.dropZone.addEventListener('drop', (e) => {
        if (e.dataTransfer?.files?.length) ingestFiles(e.dataTransfer.files);
      });

      // Cleaning Mode Radio
      document.querySelectorAll('input[name="cleanMode"]').forEach((radio) => {
        radio.addEventListener('change', (e) => {
          const isReencode = e.target.value === 'reencode';
          el.reencodeOptions.classList.toggle('disabled', !isReencode);
          el.modeReencodeCard.classList.toggle('selected', isReencode);
          el.modeBinaryCard.classList.toggle('selected', !isReencode);
        });
      });

      el.qualitySlider.addEventListener('input', (e) => {
        el.qualityValue.textContent = `${e.target.value}%`;
      });

      // Anti-Detection Pixel DSP Controls (OFF by default)
      function updateDspUI() {
        const active = el.dspToggle.checked;
        state.dsp.enabled = active;
        el.dspPanel.classList.toggle('hidden', !active);
        el.dspModeBadge.textContent = active ? state.dsp.preset.toUpperCase() : 'OFF';
        el.dspModeBadge.className = active ? 'state-badge active-violet' : 'state-badge';
      }

      el.dspToggle.addEventListener('change', updateDspUI);
      document.querySelectorAll('button[data-dsp-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.dsp.preset = btn.dataset.dspPreset;
          document.querySelectorAll('button[data-dsp-preset]').forEach((b) => {
            b.classList.toggle('active', b.dataset.dspPreset === state.dsp.preset);
          });
          updateDspUI();
        });
      });

      // Camera EXIF Controls (OFF by default)
      function updateCameraPreviewUI() {
        const prof = CAMERA_PROFILES[el.cameraProfile.value];
        if (!prof) {
          el.cameraPreviewCard.classList.add('hidden');
          const raybanNotice = document.getElementById('raybanMetaNotice');
          if (raybanNotice) raybanNotice.classList.add('hidden');
          el.exifModeBadge.textContent = 'OFF';
          el.exifModeBadge.className = 'state-badge';
          return;
        }
        el.exifModeBadge.textContent = 'ACTIVE';
        el.exifModeBadge.className = 'state-badge active-emerald';
        const raybanNotice = document.getElementById('raybanMetaNotice');
        if (raybanNotice) raybanNotice.classList.toggle('hidden', el.cameraProfile.value !== 'raybanMetaRef');
        el.camPreviewTitle.textContent = `${prof.make} ${prof.model} (${prof.software})`;
        const sampleTime = formatExifTimestamp(el.randomizeTimestamp.checked);
        el.camPreviewGrid.innerHTML = `
          <div><span class="lbl">Make:</span> ${escapeHtml(prof.make)}</div>
          <div><span class="lbl">Model:</span> ${escapeHtml(prof.model)}</div>
          <div><span class="lbl">Aperture:</span> ${escapeHtml(prof.fNumberDisplay)}</div>
          <div><span class="lbl">Shutter:</span> ${escapeHtml(prof.exposureDisplay)}</div>
          <div><span class="lbl">ISO:</span> ${prof.iso}</div>
          <div><span class="lbl">Focal:</span> ${escapeHtml(prof.focalLengthDisplay)}</div>
          <div style="grid-column:1/-1;"><span class="lbl">Timestamp:</span> ${escapeHtml(sampleTime)}</div>
        `;
        el.cameraPreviewCard.classList.remove('hidden');
      }

      el.cameraProfile.addEventListener('change', updateCameraPreviewUI);
      el.randomizeTimestamp.addEventListener('change', updateCameraPreviewUI);

      // GPS Geotag Controls (OFF by default)
      function setGpsPanelActive(active) {
        state.gps.enabled = active;
        el.gpsToggle.checked = active;
        el.gpsPanel.classList.toggle('hidden', !active);
        el.gpsModeBadge.textContent = active ? 'ACTIVE' : 'OFF';
        el.gpsModeBadge.className = active ? 'state-badge active-sky' : 'state-badge';
        if (active) {
          initGpsMap();
          syncGpsCoordinates(state.gps.lat, state.gps.lng, state.gps.alt, null, false);
        }
      }

      el.gpsToggle.addEventListener('change', (e) => setGpsPanelActive(e.target.checked));
      el.retryMapBtn.addEventListener('click', () => initGpsMap());

      document.querySelectorAll('button[data-map-layer]').forEach((btn) => {
        btn.addEventListener('click', () => setMapLayer(btn.dataset.mapLayer));
      });

      el.gpsCenterPinBtn.addEventListener('click', () => {
        if (state.gps.map) state.gps.map.setView([state.gps.lat, state.gps.lng], 15);
      });

      document.querySelectorAll('button[data-gps-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const preset = GPS_PRESETS[btn.dataset.gpsPreset];
          if (!preset) return;
          syncGpsCoordinates(preset.lat, preset.lng, preset.alt, preset.label, true);
          showToast(t('toastGpsPreset')(preset.label), 'info');
        });
      });

      el.gpsCurrentLocBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
          showToast(t('toastGeoUnsupported'), 'warn');
          return;
        }
        el.gpsCurrentLocBtn.disabled = true;
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            el.gpsCurrentLocBtn.disabled = false;
            const alt = pos.coords.altitude !== null ? pos.coords.altitude : state.gps.alt;
            syncGpsCoordinates(pos.coords.latitude, pos.coords.longitude, alt, 'Current Device GPS', true);
            showToast(t('toastGeoSuccess'), 'success');
          },
          (err) => {
            el.gpsCurrentLocBtn.disabled = false;
            showToast(t('toastGeoErr')(err.message), 'warn');
          },
          { enableHighAccuracy: true, timeout: 8000 }
        );
      });

      async function searchGpsLocation() {
        const query = el.gpsSearchInput.value.trim();
        if (!query) return;
        el.gpsSearchBtn.disabled = true;
        try {
          const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
          const res = await fetch(url, { headers: { Accept: 'application/json' } });
          const results = await res.json();
          if (results && results.length > 0) {
            const top = results[0];
            syncGpsCoordinates(parseFloat(top.lat), parseFloat(top.lon), state.gps.alt, top.display_name, true);
            showToast(t('toastSearchFound')(top.display_name.split(',')[0]), 'success');
          } else {
            showToast(t('toastSearchNotFound'), 'warn');
          }
        } catch {
          showToast(t('toastSearchErr'), 'error');
        } finally {
          el.gpsSearchBtn.disabled = false;
        }
      }

      el.gpsSearchBtn.addEventListener('click', searchGpsLocation);
      el.gpsSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); searchGpsLocation(); }
      });

      [el.gpsLatInput, el.gpsLngInput, el.gpsAltInput].forEach((inp) => {
        inp.addEventListener('change', () => {
          syncGpsCoordinates(el.gpsLatInput.value, el.gpsLngInput.value, el.gpsAltInput.value, 'Manual Coordinates', true);
        });
      });

      // Batch & Queue Actions
      el.cleanAllBtn.addEventListener('click', cleanAllItems);
      el.downloadAllBtn.addEventListener('click', downloadAllCleaned);

      el.clearQueueBtn.addEventListener('click', () => {
        state.items.forEach((item) => URL.revokeObjectURL(item.previewUrl));
        state.items = [];
        renderQueue();
        showToast(t('toastQueueCleared'), 'info');
      });

      el.fileList.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const { action, id } = btn.dataset;
        const item = state.items.find((x) => x.id === id);
        if (!item) return;

        if (action === 'toggle') {
          item.expanded = !item.expanded;
          renderQueue();
        } else if (action === 'clean') {
          cleanSingleItem(id);
        } else if (action === 'download' && item.cleanBlob) {
          triggerDownloadBlob(item.cleanBlob, getCleanFilename(item));
        } else if (action === 'remove') {
          URL.revokeObjectURL(item.previewUrl);
          state.items = state.items.filter((x) => x.id !== id);
          renderQueue();
        }
      });

      // =========================================================================
      //  AI PHOTO DETECTOR — local heuristic pixel forensics (not an AI classifier)
      // =========================================================================
      const cleanerTabBtn = document.getElementById('cleanerTabBtn');
      const detectorTabBtn = document.getElementById('detectorTabBtn');
      const cleanerPanel = document.getElementById('cleanerPanel');
      const detectorPanel = document.getElementById('detectorPanel');
      function activateToolTab(which) {
        const detector = which === 'detector';
        cleanerPanel.hidden = detector;
        detectorPanel.hidden = !detector;
        cleanerTabBtn.classList.toggle('active', !detector);
        detectorTabBtn.classList.toggle('active', detector);
        cleanerTabBtn.setAttribute('aria-selected', String(!detector));
        detectorTabBtn.setAttribute('aria-selected', String(detector));
      }
      cleanerTabBtn.addEventListener('click', () => activateToolTab('cleaner'));
      detectorTabBtn.addEventListener('click', () => activateToolTab('detector'));

      const aiDropZone = document.getElementById('aiDropZone');
      const aiFileInput = document.getElementById('aiFileInput');
      const aiChooseBtn = document.getElementById('aiChooseBtn');
      const aiResults = document.getElementById('aiResults');
      const aiCanvas = document.getElementById('aiCanvas');
      const aiCtx = aiCanvas.getContext('2d', { willReadFrequently: true });
      const aiSignals = document.getElementById('aiSignals');
      const aiRegions = document.getElementById('aiRegions');
      let aiImageBitmap = null;
      let aiScanData = null;
      let aiView = 'heat';

      aiChooseBtn.addEventListener('click', (event) => { event.stopPropagation(); aiFileInput.click(); });
      aiDropZone.addEventListener('click', (event) => { if (event.target !== aiChooseBtn) aiFileInput.click(); });
      aiDropZone.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); aiFileInput.click(); } });
      ['dragenter','dragover'].forEach(type => aiDropZone.addEventListener(type, e => { e.preventDefault(); aiDropZone.classList.add('drag-over'); }));
      ['dragleave','drop'].forEach(type => aiDropZone.addEventListener(type, e => { e.preventDefault(); aiDropZone.classList.remove('drag-over'); }));
      aiDropZone.addEventListener('drop', e => { const f=e.dataTransfer.files && e.dataTransfer.files[0]; if(f) processAiPhoto(f); });
      aiFileInput.addEventListener('change', () => { if(aiFileInput.files[0]) processAiPhoto(aiFileInput.files[0]); });
      document.getElementById('aiResetBtn').addEventListener('click', () => {
        aiResults.classList.add('hidden'); aiDropZone.classList.remove('hidden'); aiFileInput.value=''; aiScanData=null;
      });
      document.querySelectorAll('[data-ai-view]').forEach(btn => btn.addEventListener('click', () => {
        aiView=btn.dataset.aiView; document.querySelectorAll('[data-ai-view]').forEach(b=>b.classList.toggle('active',b===btn));
        if(aiScanData) renderAiCanvas();
      }));

      async function processAiPhoto(file) {
        if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { showToast('Format tidak didukung. Gunakan JPG, PNG, atau WebP.','warn'); return; }
        try {
          const source = await createImageBitmap(file);
          aiImageBitmap = source;
          const scale = Math.min(1, 1200 / Math.max(source.width, source.height));
          const width = Math.max(1, Math.round(source.width * scale));
          const height = Math.max(1, Math.round(source.height * scale));
          aiCanvas.width=width; aiCanvas.height=height;
          const work=document.createElement('canvas'); work.width=width; work.height=height;
          const ctx=work.getContext('2d',{willReadFrequently:true}); ctx.drawImage(source,0,0,width,height);
          const pixels=ctx.getImageData(0,0,width,height).data;
          aiScanData=analyzeAiPixels(pixels,width,height);
          aiScanData.preview=work;
          document.getElementById('aiOverall').textContent=aiScanData.score+'/100';
          document.getElementById('aiVerdict').textContent=aiScanData.verdict;
          document.getElementById('aiMarked').textContent=aiScanData.marked+' blok';
          document.getElementById('aiDimensions').textContent=source.width+' × '+source.height;
          document.getElementById('aiFileName').textContent=file.name;
          aiSignals.innerHTML=aiScanData.signals.map(x=>`<div class="ai-signal-row"><span>${x.label}</span><strong>${x.value}</strong></div>`).join('');
          aiRegions.innerHTML=aiScanData.regions.length ? aiScanData.regions.map((r,i)=>`<div class="ai-region"><strong>#${i+1} · Skor anomali ${r.score.toFixed(0)}/100</strong><span>Area X:${r.x} Y:${r.y} · ${r.w}×${r.h} px · ${r.reason}</span></div>`).join('') : '<p class="ai-signal-row"><span>Tidak ada blok yang menonjol dibanding area lain pada foto ini.</span></p>';
          aiDropZone.classList.add('hidden'); aiResults.classList.remove('hidden'); renderAiCanvas();
        } catch(err) { console.error(err); showToast('Foto gagal dianalisis. Coba file gambar lain.','error'); }
      }

      function analyzeAiPixels(data,w,h) {
        const tile=32, tiles=[];
        for(let y0=0;y0<h;y0+=tile) for(let x0=0;x0<w;x0+=tile) {
          const x1=Math.min(w,x0+tile),y1=Math.min(h,y0+tile); let n=0,sum=0,sum2=0,grad=0,resid=0,chroma=0,edge=0;
          for(let y=y0;y<y1;y+=1) for(let x=x0;x<x1;x+=1) {
            const i=(y*w+x)*4, r=data[i],g=data[i+1],b=data[i+2]; const lum=.2126*r+.7152*g+.0722*b;
            sum+=lum; sum2+=lum*lum; chroma+=Math.max(r,g,b)-Math.min(r,g,b); n++;
            if(x+1<x1){const j=i+4, l2=.2126*data[j]+.7152*data[j+1]+.0722*data[j+2];const d=Math.abs(lum-l2);grad+=d;resid+=Math.abs(d-9);if(d>32)edge++;}
            if(y+1<y1){const j=i+w*4,l2=.2126*data[j]+.7152*data[j+1]+.0722*data[j+2];grad+=Math.abs(lum-l2);}
          }
          const mean=sum/n,variance=Math.max(0,sum2/n-mean*mean);
          tiles.push({x:x0,y:y0,w:x1-x0,h:y1-y0,variance,texture:grad/(n*2),residual:resid/n,chroma:chroma/n,edge:edge/n});
        }
        const keys=['variance','texture','residual','chroma','edge'];
        const stats={}; keys.forEach(k=>{const vals=tiles.map(t=>t[k]),mean=vals.reduce((a,b)=>a+b,0)/vals.length,sd=Math.sqrt(vals.reduce((a,b)=>a+(b-mean)**2,0)/vals.length)||1;stats[k]={mean,sd};});
        tiles.forEach(t=>{
          const z=keys.map(k=>Math.abs((t[k]-stats[k].mean)/stats[k].sd));
          // Relative tile outliers only; this is not a learned AI signature.
          t.anomaly=Math.min(100,Math.max(0,(z[0]*.16+z[1]*.25+z[2]*.28+z[3]*.13+z[4]*.18)*13));
          t.reason= t.residual>stats.residual.mean+stats.residual.sd ? 'residual/noise tidak lazim' : t.texture>stats.texture.mean+stats.texture.sd ? 'tekstur/tepi tidak seragam' : 'distribusi warna/kontras menyimpang';
        });
        const sorted=[...tiles].sort((a,b)=>b.anomaly-a.anomaly), threshold=Math.max(34,sorted[Math.min(sorted.length-1,Math.floor(sorted.length*.12))]?.anomaly||34);
        const flagged=tiles.filter(t=>t.anomaly>=threshold && t.anomaly>=34);
        const avg=tiles.reduce((a,t)=>a+t.anomaly,0)/Math.max(1,tiles.length);
        const score=Math.round(Math.min(95,Math.max(3,avg*.72+flagged.length/Math.max(1,tiles.length)*100*.28)));
        const regions=flagged.sort((a,b)=>b.anomaly-a.anomaly).slice(0,8).map(t=>({...t,score:t.anomaly}));
        const pct=(v)=>Math.round(v*100)/100;
        return {tiles,threshold,score,marked:flagged.length,regions,verdict:score>=60?'Anomali relatif tinggi':score>=35?'Perlu pemeriksaan lanjutan':'Anomali relatif rendah',signals:[
          {label:'Variasi luminans (rata-rata)',value:pct(stats.variance.mean)},
          {label:'Kekuatan tekstur / gradien',value:pct(stats.texture.mean)},
          {label:'Residual lokal (indikasi noise)',value:pct(stats.residual.mean)},
          {label:'Variasi chroma / warna',value:pct(stats.chroma.mean)},
          {label:'Kepadatan tepi tajam',value:pct(stats.edge.mean*100)+'%'},
          {label:'Ukuran blok pemeriksaan',value:tile+' × '+tile+' px'},
          {label:'Blok di atas ambang relatif',value:flagged.length+' / '+tiles.length}
        ]};
      }

      function renderAiCanvas() {
        if(!aiScanData) return;
        const ctx=aiCtx, base=aiScanData.preview; ctx.clearRect(0,0,aiCanvas.width,aiCanvas.height); ctx.drawImage(base,0,0);
        if(aiView==='original') return;
        aiScanData.tiles.forEach(t=>{
          if(t.anomaly<aiScanData.threshold || t.anomaly<34) return;
          const alpha=Math.min(.72,.18+t.anomaly/150);
          ctx.fillStyle=t.anomaly>65?`rgba(239,68,68,${alpha})`:t.anomaly>45?`rgba(250,204,21,${alpha})`:`rgba(34,211,238,${alpha})`;
          ctx.fillRect(t.x,t.y,t.w,t.h);
          ctx.strokeStyle='rgba(255,255,255,.38)';ctx.lineWidth=.7;ctx.strokeRect(t.x+.5,t.y+.5,Math.max(0,t.w-1),Math.max(0,t.h-1));
        });
      }

      // Boot UI (All optional features OFF by default)
      el.dspToggle.checked = false;
      el.cameraProfile.value = 'none';
      applyLanguageUI(state.lang);
      updateDspUI();
      updateCameraPreviewUI();
      setGpsPanelActive(false);
      syncCompactHeaderOnScroll();
    })();
