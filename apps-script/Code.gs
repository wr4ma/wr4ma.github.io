const FOLDER_ID = SECRETS.FOLDER_ID;
const SHEET_NAME = "responses_webform";
const START_COL = 4;
const MITRA_VALUE = "Mitra";
const FORCED_VENDOR = "MYROBIN";
const FORCED_REGION = "Jawa Barat";
const DEFAULT_REGION = FORCED_REGION;
const BLOCK_DUPLICATE_KTP = true;
const MAX_FILE_BYTES = 1000 * 1000;
const MAX_BODY_CHARS = 20 * 1000 * 1000;

const FILE_KEYS = ["foto_selfie", "foto_ktp", "foto_sim", "foto_stnk1", "foto_stnk2", "foto_ijazah"];
const REQUIRED_FILES = ["foto_selfie", "foto_ktp", "foto_sim", "foto_stnk1", "foto_stnk2"];

const TEXT_KEYS = [
  "email", "vendor", "sumber_lowongan", "kode_referal",
  "category", "posisi", "region", "hub",
  "nama", "ktp", "tgl_lahir", "wa", "telp_darurat", "nama_darurat", "hubungan_darurat",
  "jenis_kelamin", "agama", "kota", "kecamatan", "alamat",
  "no_sim", "type_sim", "masa_sim", "plat", "no_stnk", "tgl_stnk",
  "no_rek", "nama_rek", "bank",
  "deklarasi", "persetujuan"
];
const HEADERS = ["id", "timestamp"].concat(TEXT_KEYS, FILE_KEYS, ["folder", "done_at"]);

const REQUIRED = [
  "email", "sumber_lowongan", "category", "posisi", "region", "hub",
  "nama", "ktp", "tgl_lahir", "wa", "telp_darurat", "nama_darurat", "hubungan_darurat",
  "jenis_kelamin", "agama", "kota", "kecamatan", "alamat",
  "no_sim", "type_sim", "masa_sim", "plat", "no_stnk", "tgl_stnk",
  "no_rek", "nama_rek", "bank",
  "deklarasi", "persetujuan"
];

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || "";
    if (!raw || raw.length > MAX_BODY_CHARS) fail("Data tidak valid atau terlalu besar.");
    const d = JSON.parse(raw);
    if (d.action === "list") return handleList(String(d.key || ""));
    if (d.action === "config") return handleConfig(d);
    if (d.action === "mark") return handleMark(d);
    if (d.action === "sethub") return handleSetHub(d);
    if (d.action === "detail") return handleDetail(d);
    if (d.action === "photo") return handlePhoto(d);
    if (d.action === "prefill") return handlePrefill(d);
    if (d.action === "thumb") return handleThumb(d);

    const cfg = getConfig();
    if (!cfg.enabled) fail("Pendaftaran sedang ditutup sementara.");
    if (cfg.mode === "test") return out({ ok: true, test: true });

    d.vendor = FORCED_VENDOR;
    d.region = FORCED_REGION;
    if (cfg.mitraOnly) d.category = MITRA_VALUE;

    const t = {};
    TEXT_KEYS.forEach(k => {
      t[k] = String(d[k] == null ? "" : d[k]).trim().slice(0, 500);
    });
    validate(t, d);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (BLOCK_DUPLICATE_KTP && isDuplicate(sh, t.ktp)) fail("Nomor KTP ini sudah terdaftar.");

    const id = Utilities.getUuid().slice(0, 8);
    const safeName = (t.nama || "TANPA NAMA").replace(/[\\\/:*?"<>|]/g, "").slice(0, 60);
    const folder = DriveApp.getFolderById(FOLDER_ID).createFolder(safeName + " - " + id);

    const row = Object.assign({
      id: id,
      timestamp: Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss")
    }, t);

    FILE_KEYS.forEach(k => {
      const f = d[k];
      if (!f || !f.data) return;
      const bytes = Utilities.base64Decode(f.data);
      const isJpeg = bytes.length > 2 && bytes[0] === -1 && bytes[1] === -40;
      if (bytes.length > MAX_FILE_BYTES || !isJpeg) {
        folder.setTrashed(true);
        fail("File " + k + " tidak valid (harus foto JPG, maksimal 1 MB).");
      }

      row[k] = folder.createFile(Utilities.newBlob(bytes, "image/jpeg", k + ".jpg")).getUrl();
    });
    row.folder = folder.getUrl();

    const lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      if (BLOCK_DUPLICATE_KTP && isDuplicate(sh, t.ktp)) {
        folder.setTrashed(true);
        fail("Nomor KTP ini sudah terdaftar.");
      }
      const headers = ensureHeaders(sh);
      const r = lastRowInCol(sh, START_COL) + 1;
      if (r > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), r - sh.getMaxRows());
      const range = sh.getRange(r, START_COL, 1, headers.length);
      range.setNumberFormat("@");
      range.setValues([headers.map(h => row[h] === undefined ? "" : String(row[h]))]);

      const c1 = String(sh.getRange(1, 3).getValue());
      if (!c1 || c1 === "Remark Google Form Pusat") sh.getRange(1, 3).setValue("Remark Form SPX");
      sh.getRange(r, 3).setValue("Tidak done");
    } finally {
      lock.releaseLock();
    }

    return out({ ok: true, id: id });
  } catch (err) {
    const m = String((err && err.message) || err);
    if (m.indexOf("USER:") === 0) return out({ ok: false, error: m.slice(5) });
    console.error(err);
    const dbg = PropertiesService.getScriptProperties().getProperty("DEBUG") === "true";
    return out({ ok: false, error: dbg ? "DEBUG: " + m + " | " + String((err && err.stack) || "").split("\n").slice(0, 3).join(" > ") : "Terjadi kesalahan di server. Silakan coba lagi." });
  }
}

function validate(t, d) {
  REQUIRED.forEach(k => { if (!t[k]) fail("Kolom wajib belum diisi: " + k); });
  REQUIRED_FILES.forEach(k => { if (!d[k] || !d[k].data) fail("Foto wajib belum diunggah: " + k); });
  if (!/^\d{16}$/.test(t.ktp)) fail("Nomor KTP harus 16 digit angka.");
  if (!/^0\d{8,13}$/.test(t.wa)) fail("Nomor WhatsApp tidak valid.");
  if (!/^0\d{8,13}$/.test(t.telp_darurat)) fail("Nomor telepon darurat tidak valid.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email)) fail("Format email tidak valid.");
}

function readHeaders(sh) {
  const w = Math.max(1, sh.getMaxColumns() - START_COL + 1);
  const row = sh.getRange(1, START_COL, 1, w).getValues()[0].map(String);
  let n = row.length;
  while (n > 0 && row[n - 1] === "") n--;
  return row.slice(0, n);
}

function ensureHeaders(sh) {
  const cur = readHeaders(sh);
  const missing = HEADERS.filter(h => cur.indexOf(h) === -1);
  const all = cur.concat(missing);
  const needCols = START_COL + all.length - 1;
  if (sh.getMaxColumns() < needCols) sh.insertColumnsAfter(sh.getMaxColumns(), needCols - sh.getMaxColumns());
  if (missing.length) sh.getRange(1, START_COL + cur.length, 1, missing.length).setValues([missing]);
  return all;
}

function lastRowInCol(sh, col) {
  const vals = sh.getRange(1, col, sh.getMaxRows(), 1).getValues();
  let i = vals.length;
  while (i > 1 && vals[i - 1][0] === "") i--;
  return i;
}

function isDuplicate(sh, ktp) {
  const idx = readHeaders(sh).indexOf("ktp");
  const last = lastRowInCol(sh, START_COL);
  if (idx < 0 || last < 2) return false;
  return sh.getRange(2, START_COL + idx, last - 1, 1).getValues()
    .some(r => String(r[0]).replace(/^'/, "") === ktp);
}

function doGet(e) {
  if (e && e.parameter && e.parameter.action === "status") {
    const c = getConfig();
    return out({ ok: true, enabled: c.enabled, mode: c.mode, mitraOnly: c.mitraOnly });
  }
  return out({ ok: true, info: "Web app aktif" });
}

const PANEL_KEYS = JSON.parse(SECRETS.PANEL_KEYS || "{}");
const ADMINS = ["wildhan"];
const HUB_ALL = "Baleendah Hub|Cicalengka Hub|Pacet Bandung Hub|Rancaekek Hub|Solokan Jeruk Hub|Bojongsoang Hub|Majalaya Hub|Cileunyi Hub|Balonggede Hub|Bandung Timur Hub|Bojongloa Kidul Hub|Banjaran Hub|Ciwidey Hub|Pangalengan Hub|Soreang Hub|Arjasari Hub|Dayeuhkolot 2 Hub|Katapang Hub|Dayeuhkolot Hub|Margaasih Hub|Bandung Kulon Hub|Bandung Utara Hub|Cibabat Hub|Ngamprah Hub|Bandung Barat Hub|Sindangkerta Hub|Batujajar Hub|Gununghalu Hub|Cipatat Hub|Cimahi Hub|Cimahi Tengah Hub|Cimahi Utara Hub|Cipeundeuy Kab. Bandung Barat Hub|Antapani Hub|Lembang Hub|Astana Anyar Hub|Bojongloa Kaler Hub|Bandung Hub|Kiaracondong Hub|Coblong Hub|Cibeunying Kidul Hub|Sukajadi Hub|Panyileukan Hub|Cipadung Kulon Hub|Cidadap Hub|Regol 2 Hub|Babakan Ciparay 3 Hub|Cikancung Hub|Pasirjambu 2 Hub|Andir Hub|Cihampelas Hub|Arcamanik Hub|Cipongkor Hub|Ciparay Hub|Rancasari Hub|Cimahi Tengah 2 Hub|Ciparay 2 Hub|Cimahi Selatan Hub|Lengkong Kota Bandung Hub|Rancabali Hub|Cisarua Kab. Bandung Barat Hub|Bojongsoang 2 Hub|Cimahi Utara 2 Hub|Ibun Hub|Kutawaringin 2 Hub|Arjasari 2 Hub|Paseh 3 Hub|Banjaran 3 Hub|Cicalengka 2 Hub|Cibeunying Kidul 2 Hub|Pangalengan 2 Hub|Regol 4 Hub|Baleendah 4 Hub|Baleendah 5 Hub|Margaasih 4 Hub|Cimahi Tengah 3 Hub|Kutawaringin Hub|Agrabinta Hub|Bantargadung Hub|Campaka Hub|Cianjur Hub|Cibadak Hub|Cibinong Cianjur 2 Hub|Cibinong Cianjur Hub|Cicantayan Hub|Cicurug 2 Hub|Cicurug Hub|Cidadap Sukabumi Hub|Cidahu Kab. Sukabumi Hub|Cidaun 2 Hub|Cidaun Hub|Ciemas 3 Hub|Ciemas Hub|Cijati Hub|Cikadu Hub|Cikakak Hub|Cikalongkulon Hub|Cikembar Hub|Cikidang Hub|Cilaku Hub|Cimanggu 3 Hub|Ciracap Hub|Cireunghas Hub|Cisolok Hub|Cugenang Hub|Curugkembar Hub|Geger Bitung Hub|Gunung Guruh Hub|Gunungpuyuh Hub|Haurwangi Hub|Jampang Kulon Hub|Jampang Tengah Hub|Kab. Sukabumi Hub|Kabandungan Hub|Kadupandak Hub|Kalapa Nunggal Hub|Kalibunder Hub|Leles 2 Hub|Lengkong Hub|MH Cibinong Cianjur Hub|Mande Hub|Nagrak Sukabumi Hub|Nyalindung Hub|Pabuaran Kab. Sukabumi Hub|Pacet Hub|Pacet Kab. Cianjur 2 Hub|Pagelaran Kab. Cianjur Hub|Parakan Salak Hub|Parung Kuda Hub|Pasirkuda Hub|Pelabuhan Ratu Hub|Purabaya Hub|Sagaranten Hub|Sawah Gede Hub|Selabintana Sukabumi Hub|Simpenan Hub|Sindangbarang Hub|Sukabumi Hub|Sukalarang Hub|Sukaluyu Hub|Sukanagara Hub|Sukaraja Sukabumi Hub|Sukaresmi Kab. Cianjur Hub|Surade Hub|Takokak Hub|Tegal Buleud Hub|Warungkiara Hub|Warungkondang Hub".split("|");

const PANEL_COLS = ["id", "timestamp", "nama", "wa", "email", "category", "posisi", "hub", "kota", "type_sim", "kendaraan", "plat", "pernah_spx", "folder"];

const AREA_CS = "Agrabinta Hub|Bantargadung Hub|Campaka Hub|Cianjur Hub|Cibadak Hub|Cibinong Cianjur 2 Hub|Cibinong Cianjur Hub|Cicantayan Hub|Cicurug 2 Hub|Cicurug Hub|Cidadap Sukabumi Hub|Cidahu Kab. Sukabumi Hub|Cidaun 2 Hub|Cidaun Hub|Ciemas 3 Hub|Ciemas Hub|Cijati Hub|Cikadu Hub|Cikakak Hub|Cikalongkulon Hub|Cikembar Hub|Cikidang Hub|Cilaku Hub|Cimanggu 3 Hub|Ciracap Hub|Cireunghas Hub|Cisolok Hub|Cugenang Hub|Curugkembar Hub|Geger Bitung Hub|Gunung Guruh Hub|Gunungpuyuh Hub|Haurwangi Hub|Jampang Kulon Hub|Jampang Tengah Hub|Kab. Sukabumi Hub|Kabandungan Hub|Kadupandak Hub|Kalapa Nunggal Hub|Kalibunder Hub|Leles 2 Hub|Lengkong Hub|MH Cibinong Cianjur Hub|Mande Hub|Nagrak Sukabumi Hub|Nyalindung Hub|Pabuaran Kab. Sukabumi Hub|Pacet Hub|Pacet Kab. Cianjur 2 Hub|Pagelaran Kab. Cianjur Hub|Parakan Salak Hub|Parung Kuda Hub|Pasirkuda Hub|Pelabuhan Ratu Hub|Purabaya Hub|Sagaranten Hub|Sawah Gede Hub|Selabintana Sukabumi Hub|Simpenan Hub|Sindangbarang Hub|Sukabumi Hub|Sukalarang Hub|Sukaluyu Hub|Sukanagara Hub|Sukaraja Sukabumi Hub|Sukaresmi Kab. Cianjur Hub|Surade Hub|Takokak Hub|Tegal Buleud Hub|Warungkiara Hub|Warungkondang Hub".split("|");
const AREA_AQSHAL = "Baleendah Hub|Balonggede Hub|Banjaran Hub|Ciwidey Hub|Soreang Hub|Arjasari Hub|Dayeuhkolot 2 Hub|Katapang Hub|Dayeuhkolot Hub|Margaasih Hub|Bandung Kulon Hub|Cibabat Hub|Ngamprah Hub|Bandung Barat Hub|Sindangkerta Hub|Batujajar Hub|Gununghalu Hub|Cipatat Hub|Cimahi Hub|Cimahi Tengah Hub|Cimahi Utara Hub|Cipeundeuy Kab. Bandung Barat Hub|Lembang Hub|Cipadung Kulon Hub|Pasirjambu 2 Hub|Andir Hub|Cihampelas Hub|Arcamanik Hub|Cipongkor Hub|Cimahi Tengah 2 Hub|Cimahi Selatan Hub|Lengkong Kota Bandung Hub|Rancabali Hub|Cisarua Kab. Bandung Barat Hub|Cimahi Utara 2 Hub|Kutawaringin 2 Hub|Arjasari 2 Hub|Banjaran 3 Hub|Pangalengan 2 Hub|Baleendah 4 Hub|Baleendah 5 Hub|Margaasih 4 Hub|Cimahi Tengah 3 Hub|Kutawaringin Hub".split("|");
function picOfHub(h) {
  if (AREA_CS.indexOf(h) >= 0) return "andhika";
  if (AREA_AQSHAL.indexOf(h) >= 0) return "aqsal";
  return "wildhan";
}

function authKey(key) {
  let who = null;
  Object.keys(PANEL_KEYS).forEach(n => { if (key && String(key).trim().toLowerCase() === String(PANEL_KEYS[n]).toLowerCase()) who = n; });
  if (!who) { Utilities.sleep(1500); fail("Kode akses salah."); }
  return who;
}

function getConfig() {
  const p = PropertiesService.getScriptProperties();
  return { enabled: p.getProperty("enabled") !== "false", mode: p.getProperty("mode") === "test" ? "test" : "live", mitraOnly: p.getProperty("mitraOnly") !== "false" };
}

function handleConfig(d) {
  const who = authKey(String(d.key || ""));
  if (ADMINS.indexOf(who) < 0) fail("Tidak punya akses untuk mengubah pengaturan.");
  const p = PropertiesService.getScriptProperties();
  if (typeof d.enabled === "boolean") p.setProperty("enabled", String(d.enabled));
  if (d.mode === "test" || d.mode === "live") p.setProperty("mode", d.mode);
  if (typeof d.mitraOnly === "boolean") p.setProperty("mitraOnly", String(d.mitraOnly));
  return out({ ok: true, config: getConfig() });
}

function locate(d) {
  const who = authKey(String(d.key || ""));
  const id = String(d.id || "");
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sh || !id) fail("Data tidak ditemukan.");
  const headers = readHeaders(sh), last = lastRowInCol(sh, START_COL);
  const ci = headers.indexOf("id");
  if (ci < 0 || last < 2) fail("Data tidak ditemukan.");
  const ids = sh.getRange(2, START_COL + ci, last - 1, 1).getValues();
  let row = -1;
  for (let i = 0; i < ids.length; i++) { if (String(ids[i][0]) === id) { row = i + 2; break; } }
  if (row < 0) fail("Data tidak ditemukan.");
  const vals = sh.getRange(row, START_COL, 1, headers.length).getValues()[0];
  const rec = {};
  headers.forEach((h, i) => rec[h] = vals[i]);
  if (ADMINS.indexOf(who) < 0 && picOfHub(String(rec.hub || "")) !== who) fail("Data ini bukan di area Anda.");
  return { sh: sh, row: row, rec: rec, who: who };
}

function handleSetHub(d) {
  const hub = String(d.hub || "").trim();
  if (!hub || HUB_ALL.indexOf(hub) < 0) fail("Hub tidak dikenal.");
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const L = locate(d);
    const headers = readHeaders(L.sh);
    const ci = headers.indexOf("hub");
    if (ci < 0) fail("Kolom hub tidak ditemukan di sheet.");
    const cell = L.sh.getRange(L.row, START_COL + ci);
    cell.setNumberFormat("@");
    cell.setValue(hub);
    return out({ ok: true, id: String(d.id), hub: hub, pic: picOfHub(hub) });
  } finally {
    lock.releaseLock();
  }
}
function handleMark(d) {
  const L = locate(d);
  const done = d.status === "done";
  const remark = done ? "Done" : "Tidak done";
  L.sh.getRange(L.row, 3).setValue(remark);

  const headers = ensureHeaders(L.sh);
  const cell = L.sh.getRange(L.row, START_COL + headers.indexOf("done_at"));
  const at = done ? Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss") : "";
  cell.setNumberFormat("@");
  cell.setValue(at);
  return out({ ok: true, id: String(d.id), remark: remark, done_at: at });
}

function tsText(v) {
  return v instanceof Date ? Utilities.formatDate(v, "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss") : String(v || "");
}

function handleDetail(d) {
  const L = locate(d);
  const data = {};
  TEXT_KEYS.forEach(k => { data[k] = String(L.rec[k] == null ? "" : L.rec[k]); });
  return out({ ok: true, data: data });
}

const PREFILL_URL = "https://docs.google.com/forms/d/e/1FAIpQLSft8D6HTdJGX6la79GqWwE3Uavq9tRIZWDHiNHur1T54MRzoA/viewform";

const CONSENT_OPTION = "Ya";
const HEALTH_OPTION = "Ya";

const HUB_ENTRY = {
  "Jabodetabek": "entry.1991369669", "Jawa Barat": "entry.2013300286", "Jawa Tengah": "entry.1913836273",
  "Jawa Timur": "entry.647487476", "Bali-Nusra": "entry.209764301", "Kalimantan": "entry.2055388850",
  "Sulawesi": "entry.242581863", "Sumbagut": "entry.362049354", "Sumbagsel": "entry.2121938043"
};
const POSISI_LABEL = { "Rider": "Kurir Motor (roda 2)", "Driver": "Kurir Mobil (roda 4)" };
const REGION_LABEL = { "Bali-Nusra": "Bali - Nusra" };
const PREFILL_MAP = [
  {k:"email", id:"entry.1612394813"},
  {k:"sumber_lowongan", id:"entry.677665404"},
  {k:"kode_referal", id:"entry.1511917500"},
  {k:"category", id:"entry.472662924"},
  {k:"posisi", id:"entry.1539965034"},
  {k:"region", id:"entry.1639339090"},

  {k:"nama", id:"entry.169163021"},
  {k:"ktp", id:"entry.878393822"},
  {k:"tgl_lahir", id:"entry.532104442", type:"date"},
  {k:"wa", id:"entry.127076855"},
  {k:"telp_darurat", id:"entry.897629215"},
  {k:"nama_darurat", id:"entry.516158537"},
  {k:"hubungan_darurat", id:"entry.1203850453"},
  {k:"jenis_kelamin", id:"entry.1835347111"},
  {k:"agama", id:"entry.910830862"},
  {k:"kota", id:"entry.1851915915"},
  {k:"kecamatan", id:"entry.84556414"},
  {k:"alamat", id:"entry.569986279"},
  {k:"no_sim", id:"entry.49685009"},
  {k:"type_sim", id:"entry.673191506"},
  {k:"masa_sim", id:"entry.1158886249", type:"date"},
  {k:"plat", id:"entry.289570137"},
  {k:"no_stnk", id:"entry.205944611"},
  {k:"tgl_stnk", id:"entry.1767459909", type:"date"},
  {k:"no_rek", id:"entry.935980718"},
  {k:"nama_rek", id:"entry.1563715160"},
  {k:"bank", id:"entry.1678784658"},
  {k:"persetujuan", id:"entry.800358163", type:"const", value: CONSENT_OPTION},
  {k:"deklarasi", id:"entry.1182491507", type:"const", value: HEALTH_OPTION},

];

function handlePrefill(d) {
  const L = locate(d);
  const rec = L.rec, q = ["usp=pp_url"];
  const region = String(rec.region || "").trim() || DEFAULT_REGION;
  PREFILL_MAP.forEach(m => {
    let v = m.k === "region" ? region : rec[m.k];
    if (v instanceof Date) v = Utilities.formatDate(v, "Asia/Jakarta", "yyyy-MM-dd");
    v = String(v == null ? "" : v).trim();
    if (!v) return;
    if (m.type === "const") v = m.value;
    if (m.k === "posisi") v = POSISI_LABEL[v] || v;
    if (m.k === "region") v = REGION_LABEL[v] || v;
    if (m.type === "date") {
      const t = v.split("-");
      if (t.length === 3) q.push(m.id + "_year=" + parseInt(t[0], 10), m.id + "_month=" + parseInt(t[1], 10), m.id + "_day=" + parseInt(t[2], 10));
    } else if (m.type === "multi") {
      v.split(",").map(x => x.trim()).filter(Boolean).forEach(x => q.push(m.id + "=" + encodeURIComponent(x)));
    } else {
      q.push(m.id + "=" + encodeURIComponent(v));
    }
  });
  const hub = String(rec.hub || "").trim(), he = HUB_ENTRY[region];
  if (hub && he) q.push(he + "=" + encodeURIComponent(hub));
  return out({ ok: true, url: PREFILL_URL + "?" + q.join("&") });
}

function handleThumb(d) {
  const L = locate(d);
  const m = String(L.rec["foto_selfie"] || "").match(/[-\w]{25,}/);
  if (!m) fail("Foto tidak tersedia.");
  const cache = CacheService.getScriptCache(), ck = "th_" + m[0];
  const hit = cache.get(ck);
  if (hit) { const i = hit.indexOf("|"); return out({ ok: true, mime: hit.slice(0, i), data: hit.slice(i + 1) }); }
  const file = DriveApp.getFileById(m[0]);
  let blob = null;
  try { blob = file.getThumbnail(); } catch (e) {}
  if (!blob) blob = file.getBlob();
  const b64 = Utilities.base64Encode(blob.getBytes()), mime = blob.getContentType() || "image/jpeg";
  if (b64.length < 90000) cache.put(ck, mime + "|" + b64, 21600);
  return out({ ok: true, mime: mime, data: b64 });
}

function handlePhoto(d) {
  const L = locate(d);
  const f = String(d.field || "");
  if (FILE_KEYS.indexOf(f) < 0) fail("Jenis foto tidak valid.");
  const m = String(L.rec[f] || "").match(/[-\w]{25,}/);
  if (!m) fail("Foto tidak tersedia.");
  const blob = DriveApp.getFileById(m[0]).getBlob();
  return out({ ok: true, data: Utilities.base64Encode(blob.getBytes()), mime: blob.getContentType() });
}

function handleList(key) {
  const who = authKey(key);
  const isAdmin = ADMINS.indexOf(who) >= 0;
  const base = { ok: true, pic: who, admin: isAdmin, config: isAdmin ? getConfig() : null };
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sh) return out(Object.assign(base, { rows: [] }));
  const headers = readHeaders(sh), last = lastRowInCol(sh, START_COL);
  if (last < 2) return out(Object.assign(base, { rows: [] }));
  const idx = {};
  headers.forEach((h, i) => idx[h] = i);
  const vals = sh.getRange(2, START_COL, last - 1, headers.length).getValues();
  const rem = sh.getRange(2, 3, last - 1, 1).getValues();
  const rows = [];
  vals.forEach((r, i) => {
    if (!r[idx.id]) return;
    const pic = picOfHub(String(r[idx.hub] || ""));
    if (!isAdmin && pic !== who) return;
    const o = { pic: pic, remark: String(rem[i][0] || "") };
    o.done_at = idx.done_at === undefined ? "" : tsText(r[idx.done_at]);
    o.fotos = FILE_KEYS.filter(k => idx[k] !== undefined && r[idx[k]]).join(",");
    PANEL_COLS.forEach(c => { o[c] = idx[c] === undefined ? "" : String(r[idx[c]]); });
    rows.push(o);
  });
  rows.reverse();
  return out(Object.assign(base, { rows: rows }));
}

function fail(msg) { throw new Error("USER:" + msg); }

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
