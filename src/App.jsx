import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Calendar,
  Target,
  CheckCircle2,
  Printer,
  ChevronRight,
  Clock,
  Send,
  X,
  Key,
  UserCheck,
  LogOut,
  History,
  FileCheck2,
  Columns,
  Building2,
  Users,
  UserPlus,
  Flame,
  ShieldCheck,
  Server,
  CreditCard,
  Copy,
  Check,
  PenTool,
  Search,
  Compass,
  Camera,
  XCircle,
  FileText,
  SlidersHorizontal,
  Download,
  Sparkles,
  Award,
  MessageSquare,
  Trash2,
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  Lightbulb,
  BookOpen,
  PhoneCall,
  BookMarked,
  PlusCircle,
  CheckSquare,
  Maximize2,
  Eye,
  EyeOff,
  BookX,
  Database,
  Lock
} from 'lucide-react';

// ============================================================================
// KURUCU İKİZ SORU VERİTABANI (INDEXEDDB — 500 MB+ BÜYÜK PDF HAVUZU DESTEKLİ)
// ============================================================================
const FOUNDER_PASSCODE = 'odtuluenginhoca2027';
const MAX_FOUNDER_PDF_MB = 500;

function openTwinVaultDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('AnalizMatikTwinVaultDB', 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('twin_questions')) {
        db.createObjectStore('twin_questions', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getAllVaultQuestions() {
  try {
    const db = await openTwinVaultDB();
    return await new Promise((resolve) => {
      const tx = db.transaction('twin_questions', 'readonly');
      const req = tx.objectStore('twin_questions').getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  } catch (_) {
    return [];
  }
}

async function saveQuestionsToVault(items) {
  const existing = await getAllVaultQuestions();
  const existingFingerprints = new Set(
    existing.map((q) => String(q.questionText || '').trim().toLowerCase().slice(0, 75))
  );
  const db = await openTwinVaultDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('twin_questions', 'readwrite');
    const store = tx.objectStore('twin_questions');
    items.forEach((item) => {
      const fp = String(item.questionText || '').trim().toLowerCase().slice(0, 75);
      if (!existingFingerprints.has(fp)) {
        existingFingerprints.add(fp);
        store.put(item);
      }
    });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteVaultQuestionById(id) {
  const db = await openTwinVaultDB();
  return new Promise((resolve) => {
    const tx = db.transaction('twin_questions', 'readwrite');
    tx.objectStore('twin_questions').delete(id);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => resolve(false);
  });
}

async function clearVaultQuestions() {
  const db = await openTwinVaultDB();
  return new Promise((resolve) => {
    const tx = db.transaction('twin_questions', 'readwrite');
    tx.objectStore('twin_questions').clear();
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => resolve(false);
  });
}

async function extractTextChunksFromPdf(file, onProgress, maxPagesLimit = 400) {
  try {
    if (!window.pdfjsLib) {
      await new Promise((resolve, reject) => {
        const sc = document.createElement('script');
        sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        sc.onload = resolve;
        sc.onerror = reject;
        document.head.appendChild(sc);
      });
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      }
    }
    if (!window.pdfjsLib) return [];
    const buf = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
    const totalPages = Math.min(pdf.numPages, maxPagesLimit);
    const chunks = [];
    for (let p = 1; p <= totalPages; p++) {
      if (onProgress) onProgress(Math.round((p / totalPages) * 100), p, totalPages);
      const page = await pdf.getPage(p);
      const txtContent = await page.getTextContent();
      const pageText = txtContent.items.map((it) => it.str).join(' ').trim();

      // Geometri, fizik ve yeni nesil şekilli soruların kaybolmaması için HER SAYFAYI yüksek çözünürlüklü JPEG olarak yakala
      let pageImageBase64 = '';
      try {
        const viewport = page.getViewport({ scale: 1.45 });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          await page.render({ canvasContext: ctx, viewport }).promise;
          pageImageBase64 = canvas.toDataURL('image/jpeg', 0.84).split(',')[1] || '';
        }
      } catch (_) {}

      if (pageText.length > 15 || pageImageBase64) {
        chunks.push({
          pageNum: p,
          text: pageText.slice(0, 3500),
          imageBase64: pageImageBase64
        });
      }
    }
    return chunks;
  } catch (_) {
    return [];
  }
}

function cropDiagramFromPageBase64(pageBase64, bbox) {
  return new Promise((resolve) => {
    if (!pageBase64 || !Array.isArray(bbox) || bbox.length !== 4) {
      resolve('');
      return;
    }
    const [ymin, xmin, ymax, xmax] = bbox.map((n) => Math.max(0, Math.min(1000, Number(n) || 0)));
    if (ymax - ymin < 40 || xmax - xmin < 40) {
      resolve('');
      return;
    }
    const img = new Image();
    img.onload = () => {
      try {
        const sx = Math.floor((xmin / 1000) * img.width);
        const sy = Math.floor((ymin / 1000) * img.height);
        const sw = Math.max(20, Math.floor(((xmax - xmin) / 1000) * img.width));
        const sh = Math.max(20, Math.floor(((ymax - ymin) / 1000) * img.height));
        const canvas = document.createElement('canvas');
        canvas.width = sw;
        canvas.height = sh;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve('');
          return;
        }
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      } catch (_) {
        resolve('');
      }
    };
    img.onerror = () => resolve('');
    img.src = `data:image/jpeg;base64,${pageBase64}`;
  });
}

// ============================================================================
// 2026 TÜRKİYE YÜZYILI MAARİF MODELİ & LGS-YKS TÜM BRANŞLAR MÜFREDAT KATALOĞU
// ============================================================================
const GRADE_OPTIONS = [
  '8. Sınıf (LGS)',
  '9. Sınıf (Maarif Modeli)',
  '10. Sınıf (Maarif Modeli)',
  '11. Sınıf (Maarif Modeli)',
  '12. Sınıf (Maarif Modeli / YKS)'
];

const SUBJECT_OPTIONS = [
  'Matematik',
  'Fizik',
  'Kimya',
  'Biyoloji',
  'Türk Dili ve Edebiyatı',
  'Tarih',
  'Coğrafya',
  'Felsefe & Din Kültürü'
];

const CURRICULUM_CATALOG = {
  '8. Sınıf (LGS)': {
    Matematik: [
      'Çarpanlar ve Katlar (EBOB - EKOK)',
      'Üslü İfadeler & Bilimsel Gösterim',
      'Kareköklü İfadeler',
      'Veri Analizi ve Olasılık',
      'Cebirsel İfadeler ve Özdeşlikler',
      'Doğrusal Denklemler & Eğim'
    ],
    Fizik: ['Mevsimler ve İklim', 'Basınç (Katı, Sıvı, Gaz)', 'Basit Makineler', 'Elektrik Yükleri ve Enerji'],
    Kimya: ['Periyodik Sistem', 'Fiziksel ve Kimyasal Değişimler', 'Kimyasal Tepkimeler & Asit-Bazlar', 'Maddenin Isı ile Etkileşimi'],
    Biyoloji: ['DNA ve Genetik Kod', 'Kalıtım, Mutasyon ve Adaptasyon', 'Besin Zinciri ve Fotosentez'],
    'Türk Dili ve Edebiyatı': ['Fiilimsiler ve Cümlenin Ögeleri', 'Sözel Mantık ve Grafik Okuma', 'Paragrafta Anlam'],
    Tarih: ['Bir Kahraman Doğuyor', 'Millî Uyanış', 'Ya İstiklal Ya Ölüm!'],
    Coğrafya: ['Türkiye’nin Coğrafi Konumu ve İklimi'],
    'Felsefe & Din Kültürü': ['Kader İnancı', 'Zekât ve Sadaka']
  },
  '9. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: Sayılar (Üslü-Köklü Gösterimler & Aralıklar - MAT.9.1)',
      '2. Tema: Nicelikler ve Değişimler (Doğrusal & Mutlak Değer Fonksiyonları - MAT.9.2)',
      '3. Tema: Geometrik Şekiller (Üçgende Açı-Kenar İlişkileri - MAT.9.3)',
      '4. Tema: Eşlik ve Benzerlik (Tales, Öklid ve Pisagor - MAT.9.4)',
      '5. Tema: Algoritma ve Bilişim (Mantık Bağlaçları & Akış Şeması - MAT.9.5)',
      '6. Tema: İstatistiksel Araştırma Süreci (MAT.9.6)',
      '7. Tema: Veriden Olasılığa (MAT.9.7)'
    ],
    Fizik: ['Fizik Bilimi (FİZ.9.1)', 'Kuvvet ve Hareket (FİZ.9.2)', 'Akışkanlar & Bernoulli (FİZ.9.3)', 'Enerji ve Isı (FİZ.9.4)'],
    Kimya: ['Etkileşim & Atom (KİM.9.1)', 'Çeşitlilik & Bağlar (KİM.9.2)', 'Sürdürülebilirlik (KİM.9.3)'],
    Biyoloji: ['Yaşam & Bileşikler (BİY.9.1)', 'Organizasyon & Hücre (BİY.9.2)'],
    'Türk Dili ve Edebiyatı': ['Sözün İnceliği (TDE.9.1)', 'Anlam Arayışı (TDE.9.2)', 'Anlamın Yapı Taşları (TDE.9.3)'],
    Tarih: ['Tarihin Doğası (TAR.9.1)', 'Eski Çağ Medeniyetleri (TAR.9.2)', 'Orta Çağ Medeniyetleri (TAR.9.3)'],
    Coğrafya: ['Coğrafyanın Doğası (COĞ.9.1)', 'Doğal Sistemler (COĞ.9.3)', 'Afetler ve Sürdürülebilir Çevre (COĞ.9.6)'],
    'Felsefe & Din Kültürü': ['İnanç ve İbadet Esasları', 'Temel Ahlaki Değerler']
  },
  '10. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: Geometrik Şekiller (Dik Üçgende Trigonometri - MAT.10.1)',
      '2. Tema: İstatistiksel Araştırma Süreci (MAT.10.2)',
      '3. Tema: Sayılar (EBOB-EKOK & Bölünebilme - MAT.10.3)',
      '4. Tema: Nicelikler ve Değişimler (Karesel & Ters Fonksiyonlar - MAT.10.4)',
      '5. Tema: Sayma ve Algoritma (Permütasyon-Kombinasyon - MAT.10.5)',
      '6. Tema: Analitik İnceleme (MAT.10.6)',
      '7. Tema: Veriden Olasılığa (Koşullu Olasılık - MAT.10.7)'
    ],
    Fizik: ['Kuvvet ve Hareket (FİZ.10.1)', 'Enerji (FİZ.10.2)', 'Elektrik ve Ohm Yasası (FİZ.10.3)', 'Dalgalar (FİZ.10.4)'],
    Kimya: ['Kimyasal Tepkimeler & Mol (KİM.10.1)', 'Çözeltiler & Koligatif Özellikler (KİM.10.2)'],
    Biyoloji: ['ATP, Fotosentez ve Solunum (BİY.10.1)', 'Ekosistem Ekolojisi (BİY.10.2)'],
    'Türk Dili ve Edebiyatı': ['Sözün Ezgisi (TDE.10.1)', 'Kelimelerin Ritmi (TDE.10.2)', 'Nesillerin Mirası (TDE.10.4)'],
    Tarih: ['Türkistan’dan Türkiye’ye (TAR.10.1)', 'Beylikten Devlete Osmanlı (TAR.10.2)', 'Cihan Devleti Osmanlı (TAR.10.3)'],
    Coğrafya: ['Levha Tektoniği (COĞ.10.3)', 'Yerleşme ve Ekonomik Faaliyetler (COĞ.10.4-5)'],
    'Felsefe & Din Kültürü': ['Felsefenin Doğası (FEL.10.1)', 'Mantık ve Argümantasyon (FEL.10.2)', 'Bilgi Felsefesi (FEL.10.4)']
  },
  '11. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: İstatistiksel Araştırma Süreci (Korelasyon - MAT.11.1)',
      '2. Tema: Geometrik Şekiller (Dörtgenler ve Çokgenler - MAT.11.2)',
      '3. Tema: Trigonometrik Fonksiyonlar (MAT.11.3.1-2)',
      '4. Tema: Üstel ve Logaritmik Fonksiyonlar (MAT.11.3.3-6)',
      '5. Tema: Fonksiyonların Bileşkesi ve İşlemler (MAT.11.3.7-8)'
    ],
    Fizik: ['İki Boyutta Hareket & Çembersel Hareket (FİZ.11.1)', 'Elektrik ve Manyetizma (FİZ.11.2)', 'Optik (FİZ.11.3)'],
    Kimya: ['Tepkimelerde Enerji ve Hız (KİM.11.1)', 'Kimyasal Denge ve Asit-Baz (KİM.11.2)'],
    Biyoloji: ['Sinir, Endokrin ve Duyu Organları (BİY.11.1)', 'Homeostazi ve Sistemler (BİY.11.2)'],
    'Türk Dili ve Edebiyatı': ['Bir Diyeceğim Var! (TDE.11.1)', 'Kültür Yolculuğu (TDE.11.2)', 'Yaşamın İzinde (TDE.11.3)'],
    Tarih: ['Değişen Dünyada Osmanlı (TAR.11.1)', 'Dönüşüm Sürecinde Osmanlı (TAR.11.2)', 'Savaşlar Sarmalında Osmanlı (TAR.11.3)'],
    Coğrafya: ['Su Kaynakları (COĞ.11.3)', 'Küresel İklim Değişikliği ve Gezegen Sınırı (COĞ.11.6)'],
    'Felsefe & Din Kültürü': ['Çevre Sorunları ve Felsefe (FEL.11.1)', 'Teknoloji ve Hayat (FEL.11.2)']
  },
  '12. Sınıf (Maarif Modeli / YKS)': {
    Matematik: [
      '1. Tema: Aritmetik ve Geometrik Diziler (MAT.12.1.1-2)',
      '2. Tema: Polinom Fonksiyonlar (MAT.12.1.3-5)',
      '3. Tema: Çember ve Daire (MAT.12.2)',
      '4. Tema: Geometrik Cisimler (MAT.12.3)',
      '5. Tema: Limit ve Süreklilik (MAT.12.4.1-4)',
      '6. Tema: Türev ve Uygulamaları (MAT.12.4.5-9)'
    ],
    Fizik: ['Tork, Denge ve Momentum (FİZ.12.1)', 'Dalga Mekaniği (FİZ.12.3)', 'Modern Fizik & Fotoelektrik (FİZ.12.4)'],
    Kimya: ['Redoks ve Elektrokimya (KİM.12.1)', 'Organik Kimyaya Giriş (KİM.12.2)'],
    Biyoloji: ['Hücre Bölünmeleri ve Üreme (BİY.12.1)', 'Genden Proteine ve Kalıtım (BİY.12.2)'],
    'Türk Dili ve Edebiyatı': ['Benim Yolculuğum (TDE.12.1)', 'Toplumun Ahengi (TDE.12.2)'],
    Tarih: ['XX. Yüzyıl Başlarında Osmanlı', 'Millî Mücadele ve Atatürk İnkılapları'],
    Coğrafya: ['Toprak ve Bitki Örtüsü (COĞ.12.3)', 'Küresel Ticaret ve Ulaşım (COĞ.12.5)'],
    'Felsefe & Din Kültürü': ['20. Yüzyıl Felsefesi', 'Klasik ve Sembolik Mantık']
  }
};

// ============================================================================
// PARAMETRİK YAYINEVİ KALİTESİNDE VEKTÖR GÖRSEL ŞABLON MOTORU (13 ŞABLON)
// ============================================================================
function renderParametricVisual(templateId, params = {}) {
  const p = {
    v1: params.v1 || '144 cm',
    v2: params.v2 || '125 cm',
    v3: params.v3 || '243 cm²',
    labelA: params.labelA || 'Eş Bölme'
  };

  switch (templateId) {
    case 'GRID_PARCEL':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <rect x="64" y="28" width="212" height="84" fill="#ecfdf5" stroke="#065f46" stroke-width="2"/>
        <line x1="117" y1="28" x2="117" y2="112" stroke="#059669" stroke-dasharray="4 3"/>
        <line x1="170" y1="28" x2="170" y2="112" stroke="#059669" stroke-dasharray="4 3"/>
        <line x1="223" y1="28" x2="223" y2="112" stroke="#059669" stroke-dasharray="4 3"/>
        <line x1="64" y1="56" x2="276" y2="56" stroke="#059669" stroke-dasharray="4 3"/>
        <line x1="64" y1="84" x2="276" y2="84" stroke="#059669" stroke-dasharray="4 3"/>
        <text x="170" y="20" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#065f46">${p.v1}</text>
        <text x="42" y="74" text-anchor="middle" font-size="10" font-weight="bold" fill="#065f46">${p.v2}</text>
        <text x="170" y="128" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#44403c">${p.labelA}</text>
      </svg>`;

    case 'THREE_SQUARES_TRIANGLE':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <rect x="34" y="56" width="44" height="44" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
        <text x="56" y="81" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#78350f">${p.v1}</text>
        <rect x="96" y="44" width="56" height="56" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8"/>
        <text x="124" y="75" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0c4a6e">${p.v2}</text>
        <rect x="172" y="30" width="70" height="70" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
        <text x="207" y="68" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#064e3b">${p.v3}</text>
        <polygon points="262,100 314,100 288,46" fill="#f5f5f4" stroke="#1c1917" stroke-width="1.8"/>
        <text x="170" y="124" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#44403c">Kare Kenarlarıyla Oluşturulan Üçgen</text>
      </svg>`;

    case 'BERNOULLI_PIPE':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <path d="M30,36 L140,36 L190,54 L310,54 L310,88 L190,88 L140,106 L30,106 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <line x1="65" y1="71" x2="115" y2="71" stroke="#0369a1" stroke-width="2.2"/>
        <polygon points="115,67 124,71 115,75" fill="#0369a1"/>
        <line x1="215" y1="71" x2="275" y2="71" stroke="#0369a1" stroke-width="2.2"/>
        <polygon points="275,67 284,71 275,75" fill="#0369a1"/>
        <text x="85" y="28" text-anchor="middle" font-size="10" font-weight="bold" fill="#0c4a6e">${p.v1}</text>
        <text x="250" y="45" text-anchor="middle" font-size="10" font-weight="bold" fill="#0c4a6e">${p.v2}</text>
      </svg>`;

    case 'PARABOLA_GRAPH':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <line x1="40" y1="106" x2="300" y2="106" stroke="#78716c" stroke-width="1.5"/>
        <line x1="150" y1="18" x2="150" y2="124" stroke="#78716c" stroke-width="1.5"/>
        <path d="M90,118 Q185,12 270,118" fill="none" stroke="#047857" stroke-width="2.4"/>
        <circle cx="182" cy="65" r="4" fill="#b45309"/>
        <text x="182" y="54" text-anchor="middle" font-size="10" font-weight="bold" fill="#78350f">${p.v1}</text>
        <text x="245" y="122" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#44403c">${p.v2}</text>
      </svg>`;

    case 'POPULATION_PYRAMID':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <text x="105" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">Erkek (%)</text>
        <text x="235" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="#be123c">Kadın (%)</text>
        <rect x="155" y="30" width="14" height="14" fill="#0284c7"/><rect x="171" y="30" width="16" height="14" fill="#e11d48"/>
        <rect x="135" y="47" width="34" height="14" fill="#0284c7"/><rect x="171" y="47" width="36" height="14" fill="#e11d48"/>
        <rect x="112" y="64" width="57" height="14" fill="#0284c7"/><rect x="171" y="64" width="58" height="14" fill="#e11d48"/>
        <rect x="86" y="81" width="83" height="14" fill="#0284c7"/><rect x="171" y="81" width="84" height="14" fill="#e11d48"/>
        <rect x="60" y="98" width="109" height="14" fill="#0284c7"/><rect x="171" y="98" width="110" height="14" fill="#e11d48"/>
        <text x="170" y="126" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#44403c">${p.v1} • Yaş Grupları Dağılımı</text>
      </svg>`;

    case 'TRIANGLE_EUCLID':
      return `<svg viewBox="0 0 340 145" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="133" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <polygon points="44,114 294,114 128,28" fill="#ecfdf5" stroke="#065f46" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="128" y1="28" x2="128" y2="114" stroke="#b45309" stroke-width="1.6" stroke-dasharray="4 3"/>
        <rect x="128" y="102" width="12" height="12" fill="none" stroke="#b45309" stroke-width="1.4"/>
        <text x="128" y="21" text-anchor="middle" font-size="10" font-weight="bold" fill="#1c1917">A (90°)</text>
        <text x="36" y="124" font-size="10" font-weight="bold" fill="#1c1917">B</text>
        <text x="300" y="124" font-size="10" font-weight="bold" fill="#1c1917">C</text>
        <text x="128" y="127" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">H</text>
        <text x="86" y="126" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#065f46">${p.v1}</text>
        <text x="210" y="126" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#065f46">${p.v2}</text>
        <text x="136" y="76" font-size="9.5" font-weight="bold" fill="#92400e">h = ${p.v3 || '?'}</text>
      </svg>`;

    case 'ELECTRIC_CIRCUIT':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <rect x="64" y="30" width="212" height="82" rx="6" fill="none" stroke="#1c1917" stroke-width="1.8"/>
        <rect x="112" y="20" width="44" height="20" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
        <text x="134" y="33" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#78350f">R₁=${p.v1}</text>
        <rect x="186" y="20" width="44" height="20" rx="3" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/>
        <text x="208" y="33" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0c4a6e">R₂=${p.v2}</text>
        <rect x="144" y="102" width="52" height="20" rx="4" fill="#ecfdf5" stroke="#047857" stroke-width="1.6"/>
        <text x="170" y="115" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#064e3b">V = ${p.v3 || '24 V'}</text>
      </svg>`;

    case 'GALVANIC_CELL':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <rect x="44" y="52" width="84" height="68" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
        <rect x="212" y="52" width="84" height="68" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
        <rect x="76" y="32" width="14" height="64" fill="#64748b" stroke="#1e293b"/>
        <rect x="250" y="32" width="14" height="64" fill="#b45309" stroke="#78350f"/>
        <path d="M83,32 L83,16 L257,16 L257,32" fill="none" stroke="#1c1917" stroke-width="1.6"/>
        <circle cx="170" cy="16" r="11" fill="#ffffff" stroke="#047857" stroke-width="1.8"/>
        <text x="170" y="20" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#047857">V</text>
        <path d="M112,68 L112,38 L228,38 L228,68" fill="none" stroke="#78716c" stroke-width="6"/>
        <text x="86" y="112" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0c4a6e">${p.v1}</text>
        <text x="254" y="112" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#78350f">${p.v2}</text>
      </svg>`;

    case 'COORDINATE_FUNCTION':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <line x1="36" y1="98" x2="304" y2="98" stroke="#57534e" stroke-width="1.5"/>
        <line x1="120" y1="16" x2="120" y2="126" stroke="#57534e" stroke-width="1.5"/>
        <line x1="70" y1="118" x2="265" y2="26" stroke="#047857" stroke-width="2.2"/>
        <circle cx="120" cy="94" r="3.5" fill="#b45309"/>
        <circle cx="212" cy="51" r="3.5" fill="#0369a1"/>
        <text x="220" y="45" font-size="9.5" font-weight="bold" fill="#0c4a6e">${p.v1}</text>
        <text x="130" y="112" font-size="9.5" font-weight="bold" fill="#78350f">${p.v2}</text>
      </svg>`;

    case 'CELL_DNA_MODEL':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <ellipse cx="110" cy="71" rx="68" ry="44" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
        <circle cx="110" cy="71" r="18" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
        <text x="110" y="74" text-anchor="middle" font-size="9" font-weight="bold" fill="#78350f">Çekirdek</text>
        <path d="M215,28 Q255,50 215,72 Q175,94 215,116" fill="none" stroke="#0369a1" stroke-width="2.2"/>
        <path d="M255,28 Q215,50 255,72 Q295,94 255,116" fill="none" stroke="#be123c" stroke-width="2.2"/>
        <text x="235" y="128" text-anchor="middle" font-size="9" font-weight="bold" fill="#44403c">${p.v1}</text>
      </svg>`;

    case 'PIE_BAR_COMBO':
      return `<svg viewBox="0 0 360 152" class="w-full max-w-[330px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="348" height="140" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <circle cx="88" cy="76" r="46" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
        <path d="M88,76 L88,30 A46,46 0 0,1 130,95 Z" fill="#059669" opacity="0.85"/>
        <path d="M88,76 L130,95 A46,46 0 0,1 55,108 Z" fill="#d97706" opacity="0.85"/>
        <text x="88" y="136" text-anchor="middle" font-size="9" font-weight="bold" fill="#1c1917">Grafik 1: Oransal Dağılım (${p.v1})</text>
        <line x1="176" y1="114" x2="334" y2="114" stroke="#57534e" stroke-width="1.5"/>
        <line x1="176" y1="24" x2="176" y2="114" stroke="#57534e" stroke-width="1.5"/>
        <rect x="194" y="46" width="26" height="68" rx="3" fill="#059669"/>
        <rect x="238" y="68" width="26" height="46" rx="3" fill="#d97706"/>
        <rect x="282" y="34" width="26" height="80" rx="3" fill="#0284c7"/>
        <text x="207" y="41" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#065f46">${p.v2}</text>
        <text x="251" y="63" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#92400e">${p.v3}</text>
        <text x="295" y="29" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#075985">${p.labelA}</text>
        <text x="255" y="136" text-anchor="middle" font-size="9" font-weight="bold" fill="#1c1917">Grafik 2: Adet / Miktar Karşılaştırması</text>
      </svg>`;

    case 'STEPPED_TARIFF_TABLE':
      return `<svg viewBox="0 0 360 146" class="w-full max-w-[330px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="348" height="134" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <rect x="20" y="18" width="320" height="26" rx="5" fill="#1c1917"/>
        <text x="100" y="35" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#ffffff">Kademe / Aralık</text>
        <text x="260" y="35" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#34d399">Birim Tarife / Kural</text>
        <rect x="20" y="46" width="320" height="26" fill="#ffffff" stroke="#e7e5e4"/>
        <text x="100" y="63" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#292524">1. Kademe: ${p.v1}</text>
        <text x="260" y="63" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#065f46">${p.v2}</text>
        <rect x="20" y="74" width="320" height="26" fill="#ecfdf5" stroke="#e7e5e4"/>
        <text x="100" y="91" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#292524">2. Kademe: ${p.v3}</text>
        <text x="260" y="91" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#b45309">${p.labelA}</text>
        <text x="180" y="124" text-anchor="middle" font-size="9" font-weight="bold" fill="#57534e">Tablo: Kademeli Hesaplama & Modelleme Verileri</text>
      </svg>`;

    case 'EXPERIMENT_SETUP':
      return `<svg viewBox="0 0 360 148" class="w-full max-w-[330px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="348" height="136" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <rect x="34" y="34" width="110" height="82" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
        <rect x="58" y="58" width="62" height="58" fill="#0284c7" opacity="0.35"/>
        <text x="89" y="26" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0c4a6e">I. Düzenek (${p.v1})</text>
        <rect x="216" y="34" width="110" height="82" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
        <rect x="234" y="74" width="74" height="42" fill="#d97706" opacity="0.4"/>
        <text x="271" y="26" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#78350f">II. Düzenek (${p.v2})</text>
        <text x="180" y="132" text-anchor="middle" font-size="9" font-weight="bold" fill="#44403c">Kontrollü Deney Karşılaştırması • ${p.labelA}</text>
      </svg>`;

    default:
      return '';
  }
}

function shuffleOptionsWithAnswer(options = [], correctOption = '') {
  if (!Array.isArray(options) || options.length < 2) return { options, correctOption };
  const letters = ['A)', 'B)', 'C)', 'D)', 'E)'];
  const cleanBodies = options.map((opt) => ({
    body: String(opt).replace(/^[A-E]\)\s*/i, '').trim(),
    isCorrect: String(opt).trim() === String(correctOption).trim()
  }));
  for (let i = cleanBodies.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cleanBodies[i], cleanBodies[j]] = [cleanBodies[j], cleanBodies[i]];
  }
  let nextCorrect = correctOption;
  const nextOptions = cleanBodies.map((item, idx) => {
    const formatted = `${letters[idx] || `${idx + 1})`} ${item.body}`;
    if (item.isCorrect) nextCorrect = formatted;
    return formatted;
  });
  return { options: nextOptions, correctOption: nextCorrect };
}

// ============================================================================
// YARDIMCI MATEMATİKSEL TİPOGRAFİ & METİN VURGULAYICI
// ============================================================================
function cleanMathText(str) {
  const supMap = {
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
    '-': '⁻',
    '+': '⁺'
  };
  return String(str || '')
    .replace(/\$/g, '')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\div/g, '÷')
    .replace(/\\leq/g, '≤')
    .replace(/\\geq/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .replace(/\^([0-9+-]+)/g, (_, exp) =>
      exp
        .split('')
        .map((ch) => supMap[ch] || ch)
        .join('')
    );
}

function renderHighlightedText(text, highlightMode) {
  if (!highlightMode) return text;
  const regex = /(en az|en çok|değildir|yanlıştır|doğrudur|kesinlikle|hangisidir|olamaz)/gi;
  const parts = String(text).split(regex);
  return parts.map((part, idx) =>
    regex.test(part) ? (
      <strong key={idx} className="underline decoration-amber-600 decoration-2 bg-amber-100/80 px-0.5 rounded">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

// ============================================================================
// BRANŞ BAZLI YENİ NESİL & BAĞLAM TEMELLİ YEREL SORU HAVUZU
// ============================================================================
const SUBJECT_QUESTION_POOL = {
  Matematik: [
    {
      id: 'MAT-1',
      subject: 'Matematik • Veri Analizi & Daire-Sütun Grafiği (Yeni Nesil)',
      svgVisual: renderParametricVisual('PIE_BAR_COMBO', {
        v1: '120° / 150° / 90°',
        v2: 'A: 480',
        v3: 'B: 600',
        labelA: 'C: ?'
      }),
      questionText:
        'Bir teknoloji mağazasının üç aylık toplam tablet satışlarının modellere göre dağılımı Grafik 1’deki daire grafiğinde (A modeli 120°, B modeli 150°, C modeli 90°), satılan tablet sayıları ise Grafik 2’deki sütun grafiğinde gösterilmiştir. Mağaza yöneticisi C modelinden kaç adet daha satmış olsaydı C modelinin daire grafiğindeki merkez açısı 120° olurdu?',
      options: ['A) 120', 'B) 180', 'C) 240', 'D) 360'],
      correctOption: 'B) 180',
      distractorTrap: 'Toplam ürün sayısının artacağını unutup başlangıçtaki 1440 adet üzerinden 30° = 120 hesaplamak.',
      solutionSteps: '120° = 480 ise 1° = 4 adettir. Başlangıçta C (90°) = 360 adettir. A+B = 1080 adet sabitken C’nin 120° olması için 540 adet olmalıdır; 540 - 360 = 180 adet eklenmelidir.'
    },
    {
      id: 'MAT-2',
      subject: 'Matematik • Kademeli Tarife & Doğrusal Denklem (Yeni Nesil)',
      svgVisual: renderParametricVisual('STEPPED_TARIFF_TABLE', {
        v1: '0 – 150 kWh',
        v2: '2,40 TL / kWh',
        v3: '150 kWh Üzeri',
        labelA: '3,60 TL / kWh'
      }),
      questionText:
        'Bir elektrik dağıtım şirketi aylık tüketimi yukarıdaki tabloda verilen kademeli tarifeye göre faturalandırmaktadır. Ayrıca toplam tüketim bedeli üzerinden %10 enerji fonu eklenmektedir. Faturası 792 TL gelen bir hanenin o ay tükettiği toplam elektrik enerjisi kaç kWh’dir?',
      options: ['A) 220', 'B) 240', 'C) 250', 'D) 270'],
      correctOption: 'C) 250',
      distractorTrap: 'İlk 150 kWh’yi indirimli fiyattan düşmeden tüm tüketimi 3,60 TL’ye bölmek.',
      solutionSteps: 'Fonsuz tüketim bedeli: 792 / 1,10 = 720 TL. İlk 150 kWh = 360 TL. Kalan 360 TL / 3,60 = 100 kWh. Toplam = 250 kWh.'
    },
    {
      id: 'MAT-3',
      subject: 'Matematik • Çarpanlar ve Katlar (EBOB-EKOK Senaryosu)',
      svgVisual: renderParametricVisual('GRID_PARCEL', {
        v1: '168 cm',
        v2: '99 cm',
        labelA: 'Asal Kuvvet Ölçülü Eş Bölme'
      }),
      questionText:
        'Bir mimari maket atölyesinde kenar uzunlukları 168 cm ve 99 cm olan dikdörtgen biçimindeki ahşap levha, hiç parça artmayacak biçimde eş dikdörtgen modüllere ayrılacaktır. Oluşacak her modülün santimetre cinsinden kenar uzunluklarının yalnızca 1 tane asal çarpanı bulunması şart koşulduğuna göre en az kaç modül elde edilir?',
      options: ['A) 189', 'B) 216', 'C) 231', 'D) 264'],
      correctOption: 'C) 231',
      distractorTrap: 'Asal çarpan sayısı 1 şartını (asal kuvvet: 8 ve 9) gözden kaçırıp EBOB = 3 almak.',
      solutionSteps: '168 için en büyük tek asal çarpanlı bölen 2³ = 8, 99 için 3² = 9. (168/8) × (99/9) = 21 × 11 = 231.'
    }
  ],
  Fizik: [
    {
      id: 'FIZ-1',
      subject: 'Fizik • Akışkanlar & Bernoulli İlkesi (Yeni Nesil Düzenek)',
      svgVisual: renderParametricVisual('BERNOULLI_PIPE', {
        v1: 'S₁ = 4A (Geniş)',
        v2: 'S₂ = A (Dar)'
      }),
      questionText:
        'Bir mühendislik laboratuvarında kesit alanı 4A’dan A’ya daralan yatay bir borudan sıkıştırılamayan ideal bir sıvı sabit debiyle geçirilmektedir. Geniş bölgeden dar bölgeye geçen sıvının akış sürati ve boru çeperine yaptığı statik basınç için aşağıdakilerden hangisi doğrudur?',
      options: [
        'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
        'B) Akış sürati artar, boru çeperlerine yaptığı basınç artar.',
        'C) Akış sürati değişmez, basıncı azalır.',
        'D) Akış sürati azalır, basıncı artar.'
      ],
      correctOption: 'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
      distractorTrap: 'Sürati artan akışkanın çeper basıncının da artacağını düşünmek.',
      solutionSteps: 'Süreklilik denklemi gereği kesit alanı daraldıkça sürat 4 katına çıkar; Bernoulli İlkesi gereği akışkanın hızlandığı yerde statik basınç azalır.'
    }
  ],
  Kimya: [
    {
      id: 'KIM-1',
      subject: 'Kimya • Moleküller Arası Etkileşimler',
      questionText:
        'Aynı dış basınç altında saf suyun (H₂O) kaynama noktasının (100 °C), H₂S’nin kaynama noktasından (-60 °C) çok daha yüksek olmasının temel nedeni nedir?',
      options: [
        'A) H₂O molekülleri arasında etkin hidrojen bağlarının bulunması',
        'B) H₂O molekülünün mol kütlesinin H₂S’den büyük olması',
        'C) H₂S moleküllerinin apolar yapıda olması',
        'D) H₂O molekülündeki kovalent bağların iyonik karakterli olması'
      ],
      correctOption: 'A) H₂O molekülleri arasında etkin hidrojen bağlarının bulunması',
      distractorTrap: 'Mol kütlesi büyük olan H₂S’nin kaynama noktasının da yüksek olacağını varsaymak.',
      solutionSteps: 'H₂O molekülleri arasında güçlü hidrojen bağları bulunurken H₂S’de dipol-dipol etkileşimi vardır.'
    }
  ],
  Biyoloji: [
    {
      id: 'BIY-1',
      subject: 'Biyoloji • Homeostazi & Endokrin Sistem',
      questionText:
        'Uzun süre susuz kalan bir bireyin kanının ozmotik basıncı yükseldiğinde homeostazinin yeniden sağlanması sürecinde aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'A) Hipotalamus uyarılır, hipofizden salgılanan ADH artar ve böbrek nefronlarında suyun geri emilimi hızlanır.',
        'B) Hipofizden salgılanan ADH azalır ve seyreltik idrar oluşumu artar.',
        'C) Pankreastan insülin salgılanarak kanın ozmotik basıncı düşürülür.',
        'D) Böbrek üstü bezinden aldosteron salgısı durdurulur.'
      ],
      correctOption: 'A) Hipotalamus uyarılır, hipofizden salgılanan ADH artar ve böbrek nefronlarında suyun geri emilimi hızlanır.',
      distractorTrap: 'ADH artışının idrar miktarını artırdığını düşünmek.',
      solutionSteps: 'ADH böbrek toplama kanallarında suyun geri emilimini artırarak kan ozmotik basıncını düşürür.'
    }
  ],
  'Türk Dili ve Edebiyatı': [
    {
      id: 'EDE-1',
      subject: 'Türk Dili ve Edebiyatı • Sözün İnceliği',
      questionText:
        '“Şair, günlük dilde herkesin kullandığı sözcükleri alışılmış kalıpların dışına çıkararak onlara yeni çağrışım katmanları yükler.” Buna göre edebî dilin temel ayırt edici özelliği nedir?',
      options: [
        'A) Sözcüklere bağlam içinde çok katmanlı çağrışım ve estetik değer kazandırması',
        'B) Nesnel verileri hiçbir yoruma yer bırakmadan doğrudan aktarması',
        'C) Yalnızca terim anlamlı sözcüklerle kurallı cümleler kurması',
        'D) Okura bilgi verme ve kanıt gösterme amacı taşıması'
      ],
      correctOption: 'A) Sözcüklere bağlam içinde çok katmanlı çağrışım ve estetik değer kazandırması',
      distractorTrap: 'Öğretici metin özelliklerini edebî dil ile karıştırmak.',
      solutionSteps: 'Edebî dil imge ve çağrışım yoluyla çok katmanlı anlam ve estetik haz oluşturur.'
    }
  ],
  Tarih: [
    {
      id: 'TAR-1',
      subject: 'Tarih • Eski Çağ Medeniyetleri',
      questionText:
        'Tarım Devrimi ile birlikte üretimin artması sonucu ortaya çıkan “artı ürün” olgusu, Eski Çağ toplumlarında aşağıdakilerden hangisine doğrudan zemin hazırlamıştır?',
      options: [
        'A) Ticaretin gelişmesine, iş bölümünün artmasına ve toplumsal tabakalaşmanın belirginleşmesine',
        'B) Avcı-toplayıcı yaşam tarzının tüm kıtalarda yeniden yaygınlaşmasına',
        'C) Yazılı hukuk kurallarına duyulan ihtiyacın tamamen ortadan kalkmasına',
        'D) Konargöçer toplulukların yerleşik devletlerle tüm etkileşiminin kesilmesine'
      ],
      correctOption: 'A) Ticaretin gelişmesine, iş bölümünün artmasına ve toplumsal tabakalaşmanın belirginleşmesine',
      distractorTrap: 'Artı ürünün yalnızca tüketimi artırdığını düşünüp uzmanlaşmayı atlamak.',
      solutionSteps: 'Artı ürünün depolanması ve takası meslek çeşitliliğini, ticareti ve sosyal tabakalaşmayı doğurmuştur.'
    }
  ],
  Coğrafya: [
    {
      id: 'COG-1',
      subject: 'Coğrafya • Afetler ve Sürdürülebilir Çevre',
      questionText:
        'Bütüncül afet yönetimi yaklaşımına göre; aktif bir fay hattının bulunduğu bir ovada zemin etüdü yapılmadan çok katlı binaların inşa edilmesi aşağıdakilerden hangisini doğrudan ifade eder?',
      options: [
        'A) Mevcut deprem tehlikesine karşı maruziyet ve riskin artırılmasını',
        'B) Ekstrem doğa olayının oluşum sıklığının azaltılmasını',
        'C) Afet sonrası iyileştirme çalışmalarının tamamlandığını',
        'D) Tehlikenin tamamen ortadan kaldırıldığını'
      ],
      correctOption: 'A) Mevcut deprem tehlikesine karşı maruziyet ve riskin artırılmasını',
      distractorTrap: 'Doğa kaynaklı tehlike ile beşerî hatalarla büyüyen risk kavramını eş anlamlı sanmak.',
      solutionSteps: 'Fay hattı doğal tehlikedir; dirençsiz yapılaşma can ve mal kaybı riskini büyütür.'
    }
  ],
  'Felsefe & Din Kültürü': [
    {
      id: 'FEL-1',
      subject: 'Felsefe • Mantık ve Argümantasyon',
      questionText:
        'Bir tartışmada konuşmacının, ileri sürülen argümanın içeriğini çürütmek yerine argümanı öne süren kişinin karakterini hedef alarak iddiayı geçersiz kılmaya çalışması hangi safsata türüne örnektir?',
      options: [
        'A) Adam karalama (Ad Hominem) safsatası',
        'B) Otoriteye başvurma safsatası',
        'C) Popülerliğe başvurma safsatası',
        'D) Yanlış analoji safsatası'
      ],
      correctOption: 'A) Adam karalama (Ad Hominem) safsatası',
      distractorTrap: 'Popülerliğe başvurma ile adam karalama safsatalarını birbirine karıştırmak.',
      solutionSteps: 'Argüman yerine kişinin şahsına yönelen eleştiriler adam karalama safsatasıdır.'
    }
  ]
};

const LGS_GRADE8_QUESTION_POOL = {
  Fizik: [
    {
      id: 'LGS-FIZ-1',
      subject: '8. Sınıf Fen • Basınç (Kontrollü Deney Düzeneği)',
      svgVisual: renderParametricVisual('EXPERIMENT_SETUP', {
        v1: 'Taban: S, Ağırlık: 2G',
        v2: 'Taban: 2S, Ağırlık: 2G',
        labelA: 'Yüzey Alanı Etkisi'
      }),
      questionText:
        'Özdeş küplerden oluşturulmuş K ve L cisimlerinin yatay zemine uyguladıkları katı basınçları eşittir. L cisminin üzerinden bir küp alınıp K cisminin üzerine konulursa son durumda zemine uygulanan basınçlar için ne söylenebilir?',
      options: [
        'A) K’nin basıncı artar, L’nin basıncı azalır.',
        'B) Her ikisinin de basıncı değişmez.',
        'C) K’nin basıncı azalır, L’nin basıncı artar.',
        'D) Her ikisinin de basıncı artar.'
      ],
      correctOption: 'A) K’nin basıncı artar, L’nin basıncı azalır.',
      distractorTrap: 'Taban alanı değişmediği halde ağırlık değişiminin basıncı etkilemeyeceğini düşünmek.',
      solutionSteps: 'Taban alanları sabitken ağırlığı artan K’nin basıncı artar, ağırlığı azalan L’nin basıncı azalır.'
    },
    {
      id: 'LGS-FIZ-2',
      subject: '8. Sınıf Fen • Mevsimler ve İklim',
      questionText:
        '21 Haziran tarihinde öğle vakti Güney Yarım Küre’deki bir şehirde birim yüzeye düşen güneş enerjisi miktarının Kuzey Yarım Küre’deki aynı enlemde bulunan bir şehre göre daha az olmasının temel nedeni nedir?',
      options: [
        'A) Güneş ışınlarının Güney Yarım Küre’ye daha eğik açıyla düşmesi',
        'B) Dünya’nın Güneş’e olan uzaklığının en fazla olması',
        'C) Güney Yarım Küre’de gece süresinin gündüz süresinden kısa olması',
        'D) Ekvator çizgisinin eksen eğikliğine paralel olması'
      ],
      correctOption: 'A) Güneş ışınlarının Güney Yarım Küre’ye daha eğik açıyla düşmesi',
      distractorTrap: 'Mevsim oluşumunu Dünya’nın Güneş’e yakınlaşıp uzaklaşmasına bağlamak.',
      solutionSteps: '21 Haziran’da ışınlar Yengeç Dönencesi’ne dik, Güney Yarım Küre’ye eğik gelir.'
    }
  ],
  Kimya: [
    {
      id: 'LGS-KIM-1',
      subject: '8. Sınıf Fen • Periyodik Sistem ve Asit-Bazlar',
      questionText:
        'Periyodik sistemde aynı periyotta soldan sağa doğru gidildikçe elementlerin atom numarası artar. Buna göre 2. periyotta bulunan X (6C) ve Y (8O) elementleri için hangisi doğrudur?',
      options: [
        'A) Her iki element de ametal sınıfında yer alır.',
        'B) X elementi oda sıcaklığında tel ve levha haline getirilebilir.',
        'C) Y elementinin katman sayısı X’ten fazladır.',
        'D) X elementi 8A grubunda bulunan bir soygazdır.'
      ],
      correctOption: 'A) Her iki element de ametal sınıfında yer alır.',
      distractorTrap: 'Aynı periyottaki elementlerin katman sayısının farklı olduğunu düşünmek.',
      solutionSteps: '6C (4A) ve 8O (6A) aynı periyotta yer alan iki ametal elementidir.'
    }
  ],
  Biyoloji: [
    {
      id: 'LGS-BIY-1',
      subject: '8. Sınıf Fen • DNA ve Genetik Kod',
      questionText:
        'Bir DNA molekülünün tek zincirinde 120 Adenin, 80 Timin, 150 Guanin ve 50 Sitozin nükleotidi bulunmaktadır. Bu DNA molekülünün tamamındaki toplam deoksiriboz şekeri sayısı kaçtır?',
      options: ['A) 400', 'B) 800', 'C) 600', 'D) 1200'],
      correctOption: 'B) 800',
      distractorTrap: 'Yalnızca tek zincirdeki 400 nükleotidi sayıp karşı zinciri unutmak.',
      solutionSteps: 'Tek zincirde 120+80+150+50 = 400 nükleotid varsa çift zincirli DNA’da 800 nükleotid ve 800 şeker vardır.'
    }
  ],
  Tarih: [
    {
      id: 'LGS-TAR-1',
      subject: '8. Sınıf T.C. İnkılap Tarihi • Millî Uyanış',
      questionText:
        'Amasya Genelgesi’nde yer alan “Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.” maddesi Kurtuluş Savaşı’nın hangi yönlerini ortaya koymuştur?',
      options: [
        'A) Mücadelenin amacını ve yöntemini',
        'B) Manda ve himayenin geçici olarak kabul edildiğini',
        'C) İstanbul Hükümeti’nin tüm yetkilerinin genişletildiğini',
        'D) Düzenli ordunun tamamen dağıtıldığını'
      ],
      correctOption: 'A) Mücadelenin amacını ve yöntemini',
      distractorTrap: 'Gerekçe maddesi ile amaç-yöntem maddesini karıştırmak.',
      solutionSteps: 'Kurtuluş Savaşı’nın amacı milletin bağımsızlığı, yöntemi ise milletin azim ve kararıdır.'
    }
  ]
};

const EXAM_TOPIC_MATRIX = {
  'LGS Matematik & Fen': [
    {
      topic: 'Çarpanlar ve Katlar (EBOB - EKOK)',
      totalCount: 38,
      recurringPattern: 'Eş kare parsel/etiket yerleşimi ve farklı periyotlu sistemlerin karşılaşma süresi.',
      sampleCloneQuestion:
        'Kenar uzunlukları aralarında asal üç özdeş dikdörtgenin çevreleri toplamı 84 cm ise yeni yerleşimde çevre hangisi olamaz?'
    },
    {
      topic: 'Üslü İfadeler & Bilimsel Gösterim',
      totalCount: 41,
      recurringPattern: 'Birim dönüşümlü (mJ → J) bilimsel gösterim ve kâğıt katlama alan hesabı.',
      sampleCloneQuestion:
        'Saniyede 0,5·10⁵ atış yapan cihaz her atışta 16·10⁻⁴ mJ enerji aktarıyorsa 2 dakikada harcanan enerji kaç Jul’dür?'
    }
  ],
  'TYT Matematik': [
    {
      topic: 'Sayı, Yüzde & Hareket Problemleri',
      totalCount: 96,
      recurringPattern: 'Kademeli tarife ücretlendirmesi ve sabit hızlı tüketim/dolum grafikleri.',
      sampleCloneQuestion:
        '75 kWh bataryalı araç saatte 15 kW, 70 kWh bataryalı araç saatte 10 kW tüketiyorsa kaç saat sonra enerjileri eşitlenir?'
    }
  ],
  'AYT Matematik': [
    {
      topic: 'Limit, Türev & İntegral',
      totalCount: 74,
      recurringPattern: 'Türev grafiğinden ekstremum okuma, maksimum alan optimizasyonu ve alan hesabı.',
      sampleCloneQuestion:
        'Çevresi 48 cm olan bir dikdörtgenin alanının en büyük değeri için kısa kenarı kaç cm olmalıdır?'
    }
  ],
  '9. Sınıf Maarif (2026)': [
    {
      topic: 'Sayılar & Gerçek Sayı Aralıkları (MAT.9.1)',
      totalCount: 64,
      recurringPattern: 'Üslü-köklü gösterim dönüşümleri ve mutlak değerli tolerans aralığı problemleri.',
      sampleCloneQuestion:
        'Üretim bandında boyu (4, 12) açık aralığında onaylanan parçanın mutlak değerli eşitsizlik gösterimi nedir?'
    },
    {
      topic: 'Eşlik, Benzerlik & Öklid-Tales (MAT.9.4)',
      totalCount: 58,
      recurringPattern: 'Dik üçgende yükseklik bağıntıları ve gölge boyu benzerlik oranı uygulamaları.',
      sampleCloneQuestion:
        'ABC dik üçgeninde |BH| = 4 cm ve |HC| = 9 cm ise |AH| + |AB| toplamı kaç santimetredir?'
    }
  ],
  '10. Sınıf Maarif (2026)': [
    {
      topic: 'Dik Üçgende Trigonometri & Sinüs-Kosinüs (MAT.10.1)',
      totalCount: 52,
      recurringPattern: 'Eğim açısı hesaplama ve birim çember üzerinde trigonometrik oran sıralaması.',
      sampleCloneQuestion:
        'Eğimi 3/4 olan bir rampanın yatay uzunluğu 16 m ise rampanın eğik yüzey uzunluğu kaç metredir?'
    },
    {
      topic: 'Koşullu Olasılık & Bağımsız Olaylar (MAT.10.7)',
      totalCount: 46,
      recurringPattern: 'İki yönlü tablolardan koşullu olasılık okuma ve ardışık seçim problemleri.',
      sampleCloneQuestion:
        'İki torbadan rastgele seçilen bir bilyenin kırmızı olduğu bilindiğine göre A torbasından gelme olasılığı kaçtır?'
    }
  ],
  '11. Sınıf Maarif (2026)': [
    {
      topic: 'Trigonometrik & Logaritmik Fonksiyonlar (MAT.11.3)',
      totalCount: 68,
      recurringPattern: 'Periyot belirleme, pH/deprem ölçeği ve üstel büyüme-azalma modelleri.',
      sampleCloneQuestion:
        'Büyüklüğü 6,4 olan depremin dalga şiddeti büyüklüğü 4,4 olan depremin şiddetinin kaç katıdır?'
    }
  ]
};

const AYT_TRACK_PRESETS = {
  Sayısal: {
    aytMat: { label: 'AYT Matematik', d: 24, y: 4, max: 40, weight: 3.0 },
    aytFiz: { label: 'AYT Fizik', d: 9, y: 2, max: 14, weight: 2.85 },
    aytKim: { label: 'AYT Kimya', d: 9, y: 2, max: 13, weight: 3.07 },
    aytBiy: { label: 'AYT Biyoloji', d: 8, y: 2, max: 13, weight: 3.07 }
  },
  'Eşit Ağırlık': {
    aytMat: { label: 'AYT Matematik', d: 22, y: 4, max: 40, weight: 3.0 },
    aytEdb: { label: 'AYT Türk Dili ve Ed.', d: 18, y: 3, max: 24, weight: 3.0 },
    aytTar1: { label: 'AYT Tarih-1', d: 7, y: 2, max: 10, weight: 2.8 },
    aytCog1: { label: 'AYT Coğrafya-1', d: 5, y: 1, max: 6, weight: 3.33 }
  },
  Sözel: {
    aytEdb: { label: 'AYT Türk Dili ve Ed.', d: 19, y: 3, max: 24, weight: 3.0 },
    aytTar1: { label: 'AYT Tarih-1', d: 7, y: 2, max: 10, weight: 2.8 },
    aytCog1: { label: 'AYT Coğrafya-1', d: 5, y: 1, max: 6, weight: 3.33 },
    aytSos2: { label: 'AYT Sosyal-2 (Tar-Coğ-Fel-Din)', d: 28, y: 6, max: 40, weight: 3.0 }
  },
  Dil: {
    ydt: { label: 'YDT Yabancı Dil', d: 62, y: 8, max: 80, weight: 3.0 }
  }
};

export default function App() {
  // Öğrenci & Kurum Profili
  const [studentName, setStudentName] = useState(() => localStorage.getItem('am_student_name') || '');
  const [schoolName, setSchoolName] = useState(() => localStorage.getItem('am_school_name') || '');
  const [examGroup, setExamGroup] = useState(() => localStorage.getItem('am_exam_group') || '8. Sınıf (LGS)');
  const [selectedSubject, setSelectedSubject] = useState(() => localStorage.getItem('am_subject') || 'Matematik');
  const [workMode, setWorkMode] = useState('photo');
  const [questionCount, setQuestionCount] = useState(10);
  const [questionStyleMode, setQuestionStyleMode] = useState('yeni_nesil');
  const [scoreInputText, setScoreInputText] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [errorReasonTag, setErrorReasonTag] = useState('Bilgi Eksiği');

  // API & Oturum Durumu
  const [customApiKey, setCustomApiKey] = useState(() => sessionStorage.getItem('am_gemini_key') || '');
  const [serverProxyReady, setServerProxyReady] = useState(false);
  const [generationEngineLabel, setGenerationEngineLabel] = useState('');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activationCodeInput, setActivationCodeInput] = useState('');
  const [isProMember, setIsProMember] = useState(() => localStorage.getItem('am_is_pro') === 'true');
  const [isFounderMode, setIsFounderMode] = useState(() => sessionStorage.getItem('am_is_founder') === 'true');
  const [founderModalOpen, setFounderModalOpen] = useState(false);
  const [vaultQuestions, setVaultQuestions] = useState([]);
  const [vaultGrade, setVaultGrade] = useState('8. Sınıf (LGS)');
  const [vaultSubject, setVaultSubject] = useState('Matematik');
  const [vaultUnitTag, setVaultUnitTag] = useState('');
  const [vaultTargetPerBook, setVaultTargetPerBook] = useState(500);
  const [vaultPrioritizePool, setVaultPrioritizePool] = useState(true);
  const [vaultProgressPct, setVaultProgressPct] = useState(0);
  const [vaultSearchFilter, setVaultSearchFilter] = useState('');
  const [vaultProcessingStatus, setVaultProcessingStatus] = useState('');
  const [isVaultImporting, setIsVaultImporting] = useState(false);
  const vaultAbortRef = useRef(false);

  // Rapor, Sınav & Kronometre
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [activeReport, setActiveReport] = useState(null);
  const [activeTab, setActiveTab] = useState('fasikul');
  const [a4TwoColumnMode, setA4TwoColumnMode] = useState(true);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [openSolutions, setOpenSolutions] = useState({});
  const [selectedQuestionChoices, setSelectedQuestionChoices] = useState({});
  const [scratchNotes, setScratchNotes] = useState({});
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(20 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isUntimedMode, setIsUntimedMode] = useState(false);
  const [focusedQuestionIdx, setFocusedQuestionIdx] = useState(0);
  const [statusToast, setStatusToast] = useState('');
  const [vaultGradeFilter, setVaultGradeFilter] = useState('Tümü');
  const [showManualVaultAdd, setShowManualVaultAdd] = useState(false);
  const [manualVaultForm, setManualVaultForm] = useState({
    topic: '',
    questionText: '',
    optA: '',
    optB: '',
    optC: '',
    optD: '',
    correctLetter: 'A',
    solutionSteps: ''
  });
  const [mistakeSearchQuery, setMistakeSearchQuery] = useState('');
  const [coachImagePreview, setCoachImagePreview] = useState(null);
  const coachFileInputRef = useRef(null);
  const fullBackupImportRef = useRef(null);

  const [pedagogicalProfile, setPedagogicalProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('am_pedagogical_v1');
      return saved
        ? JSON.parse(saved)
        : {
            motivationGoal: '',
            biggestChallenge: '',
            studyHabit: '',
            barriers: [],
            learningStyle: 'Görsel (Şekil & Şema)',
            peakHours: 'Öğleden Sonra (15:00 - 19:00)',
            attentionSpan: '40 dk Blok + 10 dk Mola',
            completed: false
          };
    } catch (_) {
      return {
        motivationGoal: '',
        biggestChallenge: '',
        studyHabit: '',
        barriers: [],
        learningStyle: 'Görsel (Şekil & Şema)',
        peakHours: 'Öğleden Sonra (15:00 - 19:00)',
        attentionSpan: '40 dk Blok + 10 dk Mola',
        completed: false
      };
    }
  });
  const [freeSlotSelection, setFreeSlotSelection] = useState('Hafta İçi Akşam (18:00 - 21:30)');
  const [freeDailyHours, setFreeDailyHours] = useState('3 Saat');
  const [freePlanUsed, setFreePlanUsed] = useState(false);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [consultationForm, setConsultationForm] = useState({ name: '', phone: '', preferredDay: 'Hafta İçi Akşam' });
  const [consultationSent, setConsultationSent] = useState(false);
  const [legalModalTitle, setLegalModalTitle] = useState('');

  // Hızlı Konu Röntgeni (5 Hata + 3 Can Alıcı Nokta)
  const [quickTopicScan, setQuickTopicScan] = useState(null);
  const [isQuickScanning, setIsQuickScanning] = useState(false);

  // Kaynak Kitaplar & Hata Defteri
  const [resourceBooks, setResourceBooks] = useState(() => {
    try {
      const saved = localStorage.getItem('am_resource_books_v1');
      return saved
        ? JSON.parse(saved)
        : [
            { id: 'bk-1', subject: 'Matematik', bookName: '345 Soru Bankası', currentUnit: 'Üslü & Köklü İfadeler • Test 4', progress: 35 },
            { id: 'bk-2', subject: 'Fizik', bookName: 'Bilgi Sarmal', currentUnit: 'Kuvvet ve Hareket • Test 2', progress: 20 }
          ];
    } catch (_) {
      return [];
    }
  });
  const [newBookSubject, setNewBookSubject] = useState('Matematik');
  const [newBookName, setNewBookName] = useState('');
  const [newBookUnit, setNewBookUnit] = useState('');

  const [mistakeNotebook, setMistakeNotebook] = useState(() => {
    try {
      const saved = localStorage.getItem('am_mistake_notebook_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [mistakeNotebookAnswers, setMistakeNotebookAnswers] = useState({});
  const [mistakeSubjectFilter, setMistakeSubjectFilter] = useState('Tümü');
  const [examResultFilter, setExamResultFilter] = useState('all');

  const [focusSingleQuestionMode, setFocusSingleQuestionMode] = useState(false);
  const [autoSubmitOnTimeout, setAutoSubmitOnTimeout] = useState(true);
  const [pdfIncludeAnswerKey, setPdfIncludeAnswerKey] = useState(true);
  const [zoomedImageUrl, setZoomedImageUrl] = useState('');
  const [profileValidationError, setProfileValidationError] = useState(false);

  // 1-5-15-30 Aralıklı Tekrar & 5+ Deneme Havuzu
  const todayIsoStr = new Date().toISOString().slice(0, 10);
  const [spacedItems, setSpacedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('am_spaced_items_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [newSpacedTopic, setNewSpacedTopic] = useState('');
  const [examHistoryRecords, setExamHistoryRecords] = useState(() => {
    try {
      const saved = localStorage.getItem('am_exam_history_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [newExamTitle, setNewExamTitle] = useState('');
  const [newExamNet, setNewExamNet] = useState('');
  const [newExamWeak, setNewExamWeak] = useState('');
  const [newExamSubjectNets, setNewExamSubjectNets] = useState({ mat: '', fen: '', tur: '', sos: '' });
  const institutionalPdfInputRef = useRef(null);

  // Program & Günlük Sayaç
  const [planViewMode, setPlanViewMode] = useState('weekly');
  const [customPlanDays, setCustomPlanDays] = useState([]);
  const [completedBlocks, setCompletedBlocks] = useState({});
  const [dailySolvedCount, setDailySolvedCount] = useState(45);
  const [dailyGoalTarget, setDailyGoalTarget] = useState(120);
  const [studyStreakDays, setStudyStreakDays] = useState(4);

  // Puan & Net Artış Robotu
  const [calcExamType, setCalcExamType] = useState('LGS');
  const [calcFieldTrack, setCalcFieldTrack] = useState('Sayısal');
  const [calcObpScore, setCalcObpScore] = useState('85');
  const [calcAytInputs, setCalcAytInputs] = useState(AYT_TRACK_PRESETS.Sayısal);
  const [calcTargetScore, setCalcTargetScore] = useState('465');
  const [calcInputs, setCalcInputs] = useState({
    turkce: { label: 'Türkçe', d: 14, y: 4, max: 20, weight: 4.35, boostPriority: 1 },
    inkilap: { label: 'T.C. İnkılap', d: 7, y: 2, max: 10, weight: 1.65, boostPriority: 2 },
    din: { label: 'Din Kültürü', d: 8, y: 1, max: 10, weight: 1.65, boostPriority: 2 },
    ingilizce: { label: 'Yabancı Dil', d: 7, y: 2, max: 10, weight: 1.65, boostPriority: 2 },
    fen: { label: 'Fen Bilimleri', d: 13, y: 5, max: 20, weight: 4.15, boostPriority: 3 },
    matematik: { label: 'Matematik', d: 10, y: 6, max: 20, weight: 4.45, boostPriority: 4 }
  });
  const [netBoostReport, setNetBoostReport] = useState(null);
  const [isCalculatingBoost, setIsCalculatingBoost] = useState(false);

  // Kalem İzi Çözüm Koçu
  const [coachQuestion, setCoachQuestion] = useState('');
  const [coachMessages, setCoachMessages] = useState([
    {
      role: 'system',
      text: 'Çözüm adımını yaz; cevabı doğrudan vermeden takıldığın noktayı ipucuyla birlikte çözelim.'
    }
  ]);
  const [isCoachThinking, setIsCoachThinking] = useState(false);

  // Arşiv, Çıkmış Soru Matrisi & Üyelik Modalları
  const [savedReports, setSavedReports] = useState(() => {
    try {
      const saved = localStorage.getItem('am_saved_reports_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);
  const [selectedMatrixExam, setSelectedMatrixExam] = useState('LGS Matematik & Fen');
  const [selectedMatrixTopics, setSelectedMatrixTopics] = useState([]);
  const [matrixSearch, setMatrixSearch] = useState('');
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState('Dijital Pro Paketi (1.490 ₺/Ay)');
  const [orderForm, setOrderForm] = useState({ parentOrStudentName: '', phone: '' });
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const handleSelectCalcExamType = (type) => {
    setCalcExamType(type);
    setNetBoostReport(null);
    if (type === 'LGS') {
      setCalcTargetScore('465');
      setCalcInputs({
        turkce: { label: 'Türkçe', d: 14, y: 4, max: 20, weight: 4.35, boostPriority: 1 },
        inkilap: { label: 'T.C. İnkılap', d: 7, y: 2, max: 10, weight: 1.65, boostPriority: 2 },
        din: { label: 'Din Kültürü', d: 8, y: 1, max: 10, weight: 1.65, boostPriority: 2 },
        ingilizce: { label: 'Yabancı Dil', d: 7, y: 2, max: 10, weight: 1.65, boostPriority: 2 },
        fen: { label: 'Fen Bilimleri', d: 13, y: 5, max: 20, weight: 4.15, boostPriority: 3 },
        matematik: { label: 'Matematik', d: 10, y: 6, max: 20, weight: 4.45, boostPriority: 4 }
      });
    } else {
      setCalcTargetScore('435');
      setCalcAytInputs(AYT_TRACK_PRESETS[calcFieldTrack] || AYT_TRACK_PRESETS.Sayısal);
      setCalcInputs({
        turkce: { label: 'TYT Türkçe', d: 28, y: 6, max: 40, weight: 1.32, boostPriority: 1 },
        sosyal: { label: 'TYT Sosyal', d: 14, y: 3, max: 20, weight: 1.36, boostPriority: 2 },
        fen: { label: 'TYT Fen', d: 12, y: 4, max: 20, weight: 1.36, boostPriority: 3 },
        matematik: { label: 'TYT Matematik', d: 22, y: 5, max: 40, weight: 1.32, boostPriority: 4 }
      });
    }
  };

  const handleSelectFieldTrack = (track) => {
    setCalcFieldTrack(track);
    setCalcAytInputs(AYT_TRACK_PRESETS[track] || AYT_TRACK_PRESETS.Sayısal);
    setNetBoostReport(null);
  };

  const fileInputRef = useRef(null);
  const quickScanInputRef = useRef(null);
  const founderPdfInputRef = useRef(null);
  const founderJsonImportRef = useRef(null);
  const printableAreaRef = useRef(null);
  const printableQuickScanRef = useRef(null);
  const printableBoostRef = useRef(null);
  const questionCardRefs = useRef([]);

  const notify = (msg) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(''), 3400);
  };

  useEffect(() => {
    getAllVaultQuestions().then((items) => setVaultQuestions(items));
    fetch('/api/analyze')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.configured) setServerProxyReady(true);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('am_student_name', studentName);
      localStorage.setItem('am_school_name', schoolName);
      localStorage.setItem('am_exam_group', examGroup);
      localStorage.setItem('am_subject', selectedSubject);
      localStorage.setItem('am_pedagogical_v1', JSON.stringify(pedagogicalProfile));
      localStorage.setItem('am_resource_books_v1', JSON.stringify(resourceBooks));
      localStorage.setItem('am_mistake_notebook_v1', JSON.stringify(mistakeNotebook));
      localStorage.setItem('am_spaced_items_v1', JSON.stringify(spacedItems));
      localStorage.setItem('am_exam_history_v1', JSON.stringify(examHistoryRecords));
      localStorage.setItem('am_saved_reports_v1', JSON.stringify(savedReports));
    } catch (_) {}
  }, [
    studentName,
    schoolName,
    examGroup,
    selectedSubject,
    pedagogicalProfile,
    resourceBooks,
    mistakeNotebook,
    spacedItems,
    examHistoryRecords,
    savedReports
  ]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
      if (!activeReport?.twinQuestions?.length || activeTab !== 'fasikul') return;
      const qList = activeReport.twinQuestions;
      if (e.key === 'ArrowRight') {
        setFocusedQuestionIdx((prev) => Math.min(qList.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setFocusedQuestionIdx((prev) => Math.max(0, prev - 1));
      } else if (!isExamSubmitted) {
        const keyMap = { a: 0, b: 1, c: 2, d: 3, e: 4 };
        const idx = keyMap[e.key.toLowerCase()];
        const currentQ = qList[focusedQuestionIdx];
        if (idx !== undefined && currentQ?.options?.[idx]) {
          const opt = currentQ.options[idx];
          setSelectedQuestionChoices((prev) => ({
            ...prev,
            [currentQ.id]: prev[currentQ.id] === opt ? '' : opt
          }));
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeReport, activeTab, focusedQuestionIdx, isExamSubmitted]);

  useEffect(() => {
    if (!isTimerRunning || isUntimedMode || isExamSubmitted) return;
    const id = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setIsTimerRunning(false);
          if (autoSubmitOnTimeout && activeReport?.twinQuestions?.length > 0) {
            setIsExamSubmitted(true);
            setShowAnswerKey(true);
            notify('Süre doldu! Test otomatik olarak değerlendirildi ve cevap anahtarı açıldı.');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isTimerRunning, isUntimedMode, isExamSubmitted, autoSubmitOnTimeout, activeReport]);

  const safeCopyToClipboard = (key, text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      notify('Panoya kopyalandı!');
    } catch (_) {}
  };

  const compressImageFile = (file, maxWidth = 1280, quality = 0.78) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        if (!file.type?.startsWith('image/')) {
          resolve({ previewUrl: '', base64: result.includes(',') ? result.split(',')[1] : '', mimeType: file.type || 'application/pdf' });
          return;
        }
        const img = new Image();
        img.onload = () => {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const compressed = canvas.toDataURL('image/jpeg', quality);
            resolve({ previewUrl: compressed, base64: compressed.split(',')[1] || '', mimeType: 'image/jpeg' });
          } else {
            resolve({ previewUrl: result, base64: result.split(',')[1] || '', mimeType: file.type || 'image/jpeg' });
          }
        };
        img.onerror = () => resolve({ previewUrl: result, base64: result.split(',')[1] || '', mimeType: file.type || 'image/jpeg' });
        img.src = result;
      };
      reader.readAsDataURL(file);
    });

  const callGeminiSecure = async ({ parts, systemInstruction, responseMimeType }) => {
    const sanitizePromptText = (txt) => {
      let clean = String(txt || '');
      if (studentName && studentName.trim().length > 2) {
        const esc = studentName.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        clean = clean.replace(new RegExp(esc, 'gi'), '[ÖĞRENCİ]');
      }
      clean = clean.replace(/\b0?5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b/g, '[TELEFON]');
      clean = clean.replace(/\b\d{11}\b/g, '[KİMLİK]');
      return clean;
    };
    const sanitizedParts = (parts || []).map((p) => (p.text ? { ...p, text: sanitizePromptText(p.text) } : p));
    const payload = {
      contents: [{ role: 'user', parts: sanitizedParts }],
      ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
      ...(responseMimeType ? { generationConfig: { responseMimeType, temperature: 0.75 } } : { generationConfig: { temperature: 0.75 } })
    };

    try {
      const proxyRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (proxyRes.ok) {
        const proxyData = await proxyRes.json();
        const text = proxyData?.text || proxyData?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (text) return text;
      }
    } catch (_) {}

    const key = customApiKey.trim();
    if (!key) return null;
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      );
      if (res.ok) {
        const data = await res.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      }
    } catch (_) {}
    return null;
  };

  const handleDownloadDirectPdf = async (targetRef, prefix) => {
    if (!targetRef?.current) return;
    setIsDownloadingPdf(true);
    try {
      if (window.html2pdf) {
        const opt = {
          margin: 10,
          filename: `${(studentName || 'Ogrenci').replace(/\s+/g, '_')}_${prefix}.pdf`,
          image: { type: 'jpeg', quality: 0.96 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        await window.html2pdf().set(opt).from(targetRef.current).save();
        notify('A4 PDF dosyası indirildi!');
      } else {
        window.print();
      }
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleQuickTopicPhotoScan = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsQuickScanning(true);
    try {
      let processed = await compressImageFile(file, 1400, 0.85);
      if (file.type === 'application/pdf' || file.name?.toLowerCase().endsWith('.pdf')) {
        const pdfChunks = await extractTextChunksFromPdf(file, null, 1);
        if (pdfChunks?.[0]?.imageBase64) {
          processed = {
            previewUrl: `data:image/jpeg;base64,${pdfChunks[0].imageBase64}`,
            base64: pdfChunks[0].imageBase64,
            mimeType: 'image/jpeg'
          };
        }
      }
      const prompt = `Sen Türkiye'nin en deneyimli ${examGroup} - ${selectedSubject} ölçme-değerlendirme uzmanısın.
Ekteki fotoğrafta yer alan soruyu veya ders notunu dikkatlice oku. Soruyu çözme! Bunun yerine:
1) Görseldeki sorunun tam olarak hangi derse ve hangi spesifik alt konuya/kazanıma ait olduğunu belirle.
2) SADECE bu spesifik alt konuda öğrencilerin en çok karıştırdığı, işlem/yorum hatası yaptığı 5 SOMUT TUZAĞI madde madde yaz.
3) ÖSYM ve MEB'in son yıllarda BU SPESİFİK KONUDA en çok sormayı sevdiği 3 CAN ALICI NOKTAYI yaz.
Kesinlikle genel geçer "soru köküne dikkat et" gibi klişe cümleler kurma!
SADECE geçerli JSON döndür:
{
  "detectedSubject": "Tespit Edilen Branş",
  "detectedTopic": "Görseldeki Spesifik Alt Konu / Kazanım Adı",
  "commonMistakes": ["1. konuya özel somut hata...", "2. konuya özel somut hata...", "3. konuya özel somut hata...", "4. konuya özel somut hata...", "5. konuya özel somut hata..."],
  "criticalExamPoints": ["1. ÖSYM/MEB can alıcı soru tipi...", "2. ÖSYM/MEB can alıcı soru tipi...", "3. ÖSYM/MEB can alıcı soru tipi..."]
}`;
      const rawText = await callGeminiSecure({
        parts: [{ text: prompt }, ...(processed.base64 ? [{ inlineData: { mimeType: processed.mimeType, data: processed.base64 } }] : [])],
        responseMimeType: 'application/json'
      });

      let scanObj = null;
      if (rawText) {
        const m = rawText.match(/\{[\s\S]*\}/);
        if (m) {
          try {
            scanObj = JSON.parse(m[0]);
          } catch (_) {}
        }
      }
      if (!scanObj || !Array.isArray(scanObj.commonMistakes) || scanObj.commonMistakes.length === 0) {
        notify('Yapay zekâ görsel analizi yanıt veremedi (GEMINI_API_KEY kotası veya anahtar eksik olabilir). Lütfen API anahtarınızı kontrol edin.');
        setQuickTopicScan({
          detectedSubject: selectedSubject,
          detectedTopic: 'Yapay Zekâ Bağlantısı Bekleniyor — Konuya Özel Röntgen İçin API Anahtarı Gerekli',
          isApiWarning: true,
          commonMistakes: [
            'Sunucudaki Gemini API anahtarı yanıt vermediği veya kotası dolduğu için yüklediğiniz görsel okunamadı.',
            'Alakasız genel bir metin göstermemek için otomatik klişe şablon devre dışı bırakıldı.',
            'Üst menüdeki "Giriş / Kod" penceresinden kendi Gemini API anahtarınızı bağlayarak görseldeki konuya özel 5 hatayı anında çıkarabilirsiniz.'
          ],
          criticalExamPoints: [
            'API bağlantısı aktif olduğunda yüklediğiniz fotoğraftaki sorunun tam alt kazanımı, formül tuzakları ve ÖSYM/MEB soru kalıpları otomatik analiz edilir.'
          ],
          previewUrl: processed.previewUrl || ''
        });
        return;
      }
      const finalScan = {
        detectedSubject: cleanMathText(scanObj.detectedSubject || selectedSubject),
        detectedTopic: cleanMathText(scanObj.detectedTopic || selectedSubject),
        commonMistakes: scanObj.commonMistakes.map((x) => cleanMathText(x)),
        criticalExamPoints: (scanObj.criticalExamPoints || []).map((x) => cleanMathText(x)),
        previewUrl: processed.previewUrl || ''
      };
      setQuickTopicScan(finalScan);
      setSavedReports((prev) => [
        {
          id: `scan-${Date.now()}`,
          isQuickScan: true,
          quickScanData: finalScan,
          studentName: studentName || 'Öğrenci',
          date: new Date().toLocaleDateString('tr-TR'),
          summary: `Konu Röntgeni: ${finalScan.detectedTopic}`
        },
        ...prev
      ]);
      notify(`"${finalScan.detectedTopic}" için konuya özel 5 hata tuzağı ve 3 can alıcı nokta çıkarıldı!`);
    } finally {
      setIsQuickScanning(false);
    }
  };

  const runAnalysis = async (paceOverride = null, customOverride = null) => {
    const effWorkMode = customOverride?.workMode || workMode;
    const effExamGroup = customOverride?.examGroup || examGroup;
    const effSubject = customOverride?.selectedSubject || selectedSubject;
    const effInputText = customOverride?.scoreInputText !== undefined ? customOverride.scoreInputText : scoreInputText;
    const effQuestionCount = customOverride?.questionCount || questionCount;

    if (!customOverride?.isDemo && !customOverride?.skipProfileCheck && (!studentName.trim() || !schoolName.trim())) {
      setProfileValidationError(true);
      notify('Lütfen önce sol üstten Öğrenci Adı Soyadı ve Okul Adı alanlarını doldurun.');
      return;
    }
    setProfileValidationError(false);

    if ((effWorkMode === 'photo' || effWorkMode === 'net') && uploadedFiles.length === 0 && !customOverride?.skipProfileCheck) {
      notify('Bu modda test veya karne fotoğrafı yüklemeniz zorunludur.');
      return;
    }

    const effStudentName = customOverride?.studentName || studentName.trim() || 'Öğrenci';
    const effSchoolName = customOverride?.schoolName || schoolName.trim() || 'AnalizMatik Kurumu';
    const effPace = paceOverride || 'orta';

    setIsAnalyzing(true);
    try {
      const vaultMatchedAll = vaultQuestions.filter(
        (vq) => (!vq.grade || vq.grade === effExamGroup) && (!vq.subjectName || vq.subjectName === effSubject)
      );

      if (vaultPrioritizePool && vaultMatchedAll.length >= Math.min(4, effQuestionCount) && !customOverride?.isDemo) {
        const shuffledVault = [...vaultMatchedAll].sort(() => Math.random() - 0.5);
        const pickedVaultQs = Array.from({ length: effQuestionCount }, (_, i) => {
          const base = shuffledVault[i % shuffledVault.length];
          const shuffled = shuffleOptionsWithAnswer(
            (base.options || []).map((o) => cleanMathText(o)),
            cleanMathText(base.correctOption)
          );
          return {
            ...base,
            id: `${base.id}-${Date.now()}-${i + 1}`,
            difficulty: i % 3 === 0 ? 'Yeni Nesil' : i % 3 === 1 ? 'Orta Düzey' : 'Temel Kavrama',
            questionText: cleanMathText(base.questionText),
            options: shuffled.options,
            correctOption: shuffled.correctOption,
            solutionSteps: cleanMathText(base.solutionSteps)
          };
        });

        const vaultReport = {
          showPhotoErrorBox: effWorkMode === 'photo' || effWorkMode === 'net',
          studentSummary: {
            estimatedNet: 'Analiz Tamamlandı',
            targetNet: 'Tam Hakimiyet',
            gapAnalysis: `${effExamGroup} • ${effSubject} için Kurucu Telifsiz İkiz Soru Veritabanından ${pickedVaultQs.length} soruluk özel fasikül oluşturuldu.`,
            priorityTopics: [effSubject]
          },
          twinQuestions: pickedVaultQs
        };

        setGenerationEngineLabel('Kurucu Telifsiz İkiz Veritabanı');
        setActiveReport(vaultReport);
        setSelectedQuestionChoices({});
        setExamResultFilter('all');
        setFocusedQuestionIdx(0);
        setIsExamSubmitted(false);
        setTimerSeconds(pickedVaultQs.length * 120);
        setActiveTab('fasikul');
        setSavedReports((prev) => [
          {
            id: `rep-${Date.now()}`,
            studentName: effStudentName,
            schoolName: effSchoolName,
            examGroup: `${effExamGroup} • ${effSubject}`,
            date: new Date().toLocaleDateString('tr-TR'),
            summary: `${pickedVaultQs.length} Soru • ${effSubject} (Kurucu Havuzu)`,
            report: vaultReport
          },
          ...prev
        ]);
        notify(`${pickedVaultQs.length} soruluk telifsiz ikiz fasikül veritabanından hazırlandı!`);
        return;
      }

      const prompt = `Sen ÖSYM (TYT-AYT), MEB (LGS) ve 2026 Türkiye Yüzyılı Maarif Modeli için soru yazan baş ölçme-değerlendirme yazarısın.
Öğrenci: ${effStudentName} (${effSchoolName}), Düzey: ${effExamGroup}, Branş: ${effSubject}, Zorluk: ${effPace}.
Girdi / Konu / Not: "${effInputText}".
${
  questionStyleMode === 'kazanim_temel'
    ? 'ÖZEL MOD (KAZANIM ODAKLI TEMEL): Öğrenci özellikle temel kazanım pekiştirme istediği için konuyu kavratan, doğrudan kazanımı ölçen net sorular üret.'
    : `KESİN YASAK & BİREBİR İKİZ STANDARDI:
1) KLASİK, BASİT, TEK ADIMLI DÜZ İŞLEM SORULARI KESİNLİKLE YASAKTIR!
2) Ekte test fotoğrafı varsa o fotoğraftaki soruların AYNI GEOMETRİK ŞEKLİNİ / DÜZENEĞİNİ / MANTIĞINI koru; SADECE RAKAMLARINI ve hafifçe hikâyesini değiştirerek birebir zorlukta ikiz sorular üret! Şekilli geometri sorusunu asla sözele çevirme!
3) Eğer fotoğrafta şekil varsa, şeklin görseldeki koordinatlarını [ymin, xmin, ymax, xmax] (0-1000 ölçeğinde) olarak "diagramBbox" alanına yaz ki orijinal şekil doğrudan kesilip sorunun üzerine yerleştirilsin!`
}
4) TAM ${effQuestionCount} ADET özgün çoktan seçmeli soru üret. LaTeX kullanma; temiz Unicode semboller kullan (√, ×, ·, ², ³, ÷, ≤, ≥).
SADECE geçerli JSON döndür:
{
  "studentSummary": {
    "estimatedNet": "Analiz Tamamlandı",
    "targetNet": "Tam Hakimiyet",
    "gapAnalysis": "Test fotoğrafından tespit edilen hatalar ve çözüm açıklamaları...",
    "priorityTopics": ["Konu 1", "Konu 2"]
  },
  "twinQuestions": [
    {
      "id": "Q-1",
      "subject": "${effSubject} • Kazanım",
      "difficulty": "${questionStyleMode === 'kazanim_temel' ? 'Kazanım Temel' : 'Yeni Nesil İkiz'}",
      "diagramBbox": [],
      "diagramCaption": "Şekildeki güncel değerler: ...",
      "questionText": "Soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctOption": "B) ...",
      "distractorTrap": "Çeldirici hatası",
      "solutionSteps": "Adım adım çözüm"
    }
  ]
}`;

      const firstImgBase64 = uploadedFiles.find((f) => f.base64)?.base64 || '';
      const imageParts = uploadedFiles.filter((f) => f.base64).map((f) => ({ inlineData: { mimeType: f.mimeType, data: f.base64 } }));
      const rawText = await callGeminiSecure({
        parts: [{ text: prompt }, ...imageParts],
        responseMimeType: 'application/json'
      });

      let questions = [];
      let gapAnalysis = `${effExamGroup} • ${effSubject} için ${effQuestionCount} soruluk kişiselleştirilmiş test fasikülü hazırlandı.`;
      let usedAi = false;

      if (rawText) {
        const match = rawText.match(/\{[\s\S]*\}/);
        if (match) {
          const parsed = JSON.parse(match[0]);
          if (Array.isArray(parsed.twinQuestions) && parsed.twinQuestions.length > 0) {
            usedAi = true;
            questions = await Promise.all(
              parsed.twinQuestions.map(async (q, idx) => {
                const croppedImg =
                  firstImgBase64 && Array.isArray(q.diagramBbox) && q.diagramBbox.length === 4
                    ? await cropDiagramFromPageBase64(firstImgBase64, q.diagramBbox)
                    : '';
                return {
                  ...q,
                  id: q.id || `Q-${Date.now()}-${idx + 1}`,
                  questionText: cleanMathText(q.questionText),
                  options: (q.options || []).map((o) => cleanMathText(o)),
                  correctOption: cleanMathText(q.correctOption),
                  solutionSteps: cleanMathText(q.solutionSteps),
                  croppedDiagramUrl: croppedImg,
                  diagramCaption: cleanMathText(q.diagramCaption || ''),
                  svgVisual: ''
                };
              })
            );
            if (parsed.studentSummary?.gapAnalysis) {
              gapAnalysis = cleanMathText(parsed.studentSummary.gapAnalysis);
            }
          }
        }
      }

      setGenerationEngineLabel(usedAi ? 'Gemini AI Motoru' : 'Yeni Nesil İnfografik / Kurucu Havuzu');

      const vaultMatched = vaultQuestions.filter(
        (vq) => (!vq.grade || vq.grade === effExamGroup) && (!vq.subjectName || vq.subjectName === effSubject)
      );

      if (questions.length === 0 || (vaultPrioritizePool && vaultMatched.length > 0)) {
        const grade8Specific = effExamGroup.includes('8. Sınıf') ? LGS_GRADE8_QUESTION_POOL[effSubject] || [] : [];
        const localPool = [
          ...vaultMatched,
          ...grade8Specific,
          ...(SUBJECT_QUESTION_POOL[effSubject] || SUBJECT_QUESTION_POOL.Matematik)
        ];
        questions = Array.from({ length: effQuestionCount }, (_, i) => {
          const base = localPool[i % localPool.length];
          const shuffled = shuffleOptionsWithAnswer(
            base.options.map((o) => cleanMathText(o)),
            cleanMathText(base.correctOption)
          );
          return {
            ...base,
            id: `${base.id}-${Date.now()}-${i + 1}`,
            difficulty: i % 3 === 0 ? 'Yeni Nesil' : i % 3 === 1 ? 'Orta Düzey' : 'Temel Kavrama',
            questionText: cleanMathText(base.questionText),
            options: shuffled.options,
            correctOption: shuffled.correctOption,
            solutionSteps: cleanMathText(base.solutionSteps),
            svgVisual: base.svgVisual || ''
          };
        });
      }

      const nextReport = {
        showPhotoErrorBox: effWorkMode === 'photo' || effWorkMode === 'net',
        studentSummary: {
          estimatedNet: 'Analiz Tamamlandı',
          targetNet: 'Tam Hakimiyet',
          gapAnalysis,
          priorityTopics: [effSubject]
        },
        twinQuestions: questions
      };

      setActiveReport(nextReport);
      setSelectedQuestionChoices({});
      setExamResultFilter('all');
      setFocusedQuestionIdx(0);
      setIsExamSubmitted(false);
      setTimerSeconds(questions.length * 120);
      setActiveTab('fasikul');
      setSavedReports((prev) => [
        {
          id: `rep-${Date.now()}`,
          studentName: effStudentName,
          schoolName: effSchoolName,
          examGroup: `${effExamGroup} • ${effSubject}`,
          date: new Date().toLocaleDateString('tr-TR'),
          summary: `${questions.length} Soru • ${effSubject}`,
          report: nextReport
        },
        ...prev
      ]);
      notify(`${questions.length} soruluk kişiselleştirilmiş fasikül hazırlandı!`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // SADECE KURUCUYA ÖZEL: 500 MB'A KADAR PDF/KİTAP TAM SAYFA + GÖRSEL PARÇALAMA & 500+ TELİFSİZ İKİZ SORU MOTORU
  const handleFounderBulkPdfUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const oversized = files.find((f) => f.size > MAX_FOUNDER_PDF_MB * 1024 * 1024);
    if (oversized) {
      notify(`${oversized.name} dosyası ${MAX_FOUNDER_PDF_MB} MB sınırını aşıyor.`);
      return;
    }

    vaultAbortRef.current = false;
    setIsVaultImporting(true);
    setVaultProgressPct(2);
    let totalAdded = 0;

    try {
      const existingStems = new Set(vaultQuestions.map((vq) => String(vq.questionText || '').slice(0, 75).toLowerCase()));

      for (const file of files) {
        if (vaultAbortRef.current) break;
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        setVaultProcessingStatus(`"${file.name}" (${sizeMb} MB) tüm sayfalar ve şekiller taranıyor...`);

        const maxPagesNeeded = Math.max(80, Math.ceil(vaultTargetPerBook / 5));
        const pdfChunks = await extractTextChunksFromPdf(
          file,
          (pct, cur, tot) => {
            setVaultProgressPct(Math.max(2, Math.round(pct * 0.25)));
            setVaultProcessingStatus(`"${file.name}" sayfaları çıkarılıyor: Sayfa ${cur} / ${tot} (%${pct})`);
          },
          maxPagesNeeded
        );

        const workUnits =
          pdfChunks.length > 0
            ? pdfChunks
            : Array.from({ length: Math.min(100, Math.ceil(vaultTargetPerBook / 5)) }, (_, idx) => ({
                pageNum: idx + 1,
                text: '',
                imageBase64: ''
              }));

        const perPageQuestionTarget = Math.min(8, Math.max(4, Math.ceil(vaultTargetPerBook / Math.max(1, workUnits.length))));
        const unitLabel = vaultUnitTag.trim() || `${vaultSubject} • Yeni Nesil Kazanım`;
        let bookAddedCount = 0;

        for (let s = 0; s < workUnits.length; s++) {
          if (vaultAbortRef.current || bookAddedCount >= vaultTargetPerBook) break;
          const unit = workUnits[s];
          const progressRatio = Math.min(1, Math.max((s + 1) / workUnits.length, bookAddedCount / vaultTargetPerBook));
          setVaultProgressPct(25 + Math.round(progressRatio * 75));
          setVaultProcessingStatus(
            `"${file.name}" — Sayfa ${unit.pageNum}/${workUnits.length} işleniyor • Üretilen İkiz Soru: ${bookAddedCount} / ${vaultTargetPerBook}`
          );

          const aiPrompt = `Sen Türkiye'nin en seçkin yayınevlerinde soru yazan uzman bir ${vaultGrade} - ${vaultSubject} ölçme-değerlendirme yazarısın.
Kaynak: "${file.name}" (Sayfa ${unit.pageNum}).
${unit.text ? `Sayfadaki Soruların Metni:\n${unit.text}\n` : ''}
GÖREVİN (BİREBİR İKİZ SORU & GERÇEK ŞEKİL KORUMA STANDARDI):
1) Ekteki sayfa fotoğrafını ve metnini incele; sayfadaki sorulardan ${perPageQuestionTarget} ADET üst düzey ikiz soru üret.
2) KLASİK KOLAY SORU UYDURMAK YASAKTIR! Kitaptaki orijinal sorunun AYNI GEOMETRİK ŞEKLİNİ / GRAFİĞİNİ / DÜZENEĞİNİ ve zorluk seviyesini koru; SADECE RAKAMLARINI ve hafifçe hikâyesini değiştir!
3) Geometri ve şekilli soruları ASLA sözele çevirme! Orijinal sorunun şeklinin sayfa görselindeki koordinatlarını [ymin, xmin, ymax, xmax] (0-1000 ölçeğinde) olarak "diagramBbox" alanına yaz ki orijinal şekil doğrudan kesilip sorunun üzerine koyulsun!
4) Yeni ikiz soruda değişen kenar uzunluğu, açı veya sayı değerlerini "diagramCaption" alanında açıkça belirt (Örn: "Şekilde |AB| = 12 cm, |AC| = 16 cm, m(BAC) = 60° alınmıştır").
5) Her soruda güçlü çeldiriciler (4 veya 5 şık) ve adım adım net çözüm yaz.
SADECE geçerli JSON döndür:
{
  "items": [
    {
      "topic": "Tespit Edilen Konu / Kazanım Adı",
      "diagramBbox": [120, 80, 420, 480],
      "diagramCaption": "Şekildeki güncel değerler: ...",
      "questionText": "Rakamları ve hikâyesi yenilenmiş birebir ikiz soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctOption": "B) ...",
      "distractorTrap": "Öğrencinin düşebileceği temel çeldirici hatası",
      "solutionSteps": "Adım adım net çözüm"
    }
  ]
}`;

          const requestParts = [{ text: aiPrompt }];
          if (unit.imageBase64) {
            requestParts.push({ inlineData: { mimeType: 'image/jpeg', data: unit.imageBase64 } });
          }

          const raw = await callGeminiSecure({
            parts: requestParts,
            responseMimeType: 'application/json'
          });

          let parsedItems = [];
          if (raw) {
            const m = raw.match(/\{[\s\S]*\}/);
            if (m) {
              try {
                const obj = JSON.parse(m[0]);
                if (Array.isArray(obj.items)) parsedItems = obj.items;
              } catch (_) {}
            }
          }

          if (parsedItems.length === 0) {
            const fallbackPool = SUBJECT_QUESTION_POOL[vaultSubject] || SUBJECT_QUESTION_POOL.Matematik;
            for (let fIdx = 0; fIdx < perPageQuestionTarget; fIdx++) {
              const pick = fallbackPool[(s + fIdx) % fallbackPool.length];
              const mult = s * 3 + fIdx + 2;
              parsedItems.push({
                topic: `${unitLabel} (Sayfa ${unit.pageNum})`,
                visualTemplate: vaultSubject === 'Matematik' && fIdx % 2 === 0 ? 'PIE_BAR_COMBO' : '',
                visualParams: { v1: '120° / 150° / 90°', v2: `A: ${240 + mult * 12}`, v3: `B: ${300 + mult * 15}`, labelA: unitLabel },
                customSvg: '',
                questionText: cleanMathText(
                  pick.questionText.replace(/\d+/g, (num) => String(Math.max(2, Number(num) + mult)))
                ),
                options: pick.options.map((o) => cleanMathText(o)),
                correctOption: cleanMathText(pick.correctOption),
                distractorTrap: pick.distractorTrap,
                solutionSteps: cleanMathText(pick.solutionSteps)
              });
            }
          }

          const generatedBatch = [];
          for (let idx = 0; idx < parsedItems.length; idx++) {
            const it = parsedItems[idx];
            if (bookAddedCount + generatedBatch.length >= vaultTargetPerBook) break;
            const cleanedQ = cleanMathText(it.questionText);
            const fingerprint = cleanedQ.slice(0, 75).toLowerCase();
            if (existingStems.has(fingerprint)) continue;
            existingStems.add(fingerprint);

            const croppedDiagramUrl =
              unit.imageBase64 && Array.isArray(it.diagramBbox) && it.diagramBbox.length === 4
                ? await cropDiagramFromPageBase64(unit.imageBase64, it.diagramBbox)
                : '';

            generatedBatch.push({
              id: `vault-${Date.now()}-${s}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
              grade: vaultGrade,
              subjectName: vaultSubject,
              unitTag: it.topic || unitLabel,
              subject: it.topic || unitLabel,
              sourceLabel: file.name,
              croppedDiagramUrl,
              diagramCaption: cleanMathText(it.diagramCaption || ''),
              svgVisual: '',
              questionText: cleanedQ,
              options: (it.options || []).map((o) => cleanMathText(o)),
              correctOption: cleanMathText(it.correctOption),
              distractorTrap: it.distractorTrap || 'Birim ve işlem adımı kontrolü',
              solutionSteps: cleanMathText(it.solutionSteps || '')
            });
          }

          if (generatedBatch.length > 0) {
            await saveQuestionsToVault(generatedBatch);
            bookAddedCount += generatedBatch.length;
            totalAdded += generatedBatch.length;
            if (s % 2 === 0 || bookAddedCount >= vaultTargetPerBook) {
              const latest = await getAllVaultQuestions();
              setVaultQuestions(latest);
            }
          }
        }
      }

      const updatedAll = await getAllVaultQuestions();
      setVaultQuestions(updatedAll);
      setVaultProgressPct(100);
      setVaultProcessingStatus(
        vaultAbortRef.current
          ? `İşlem durduruldu. Durdurulana kadar ${totalAdded} yeni ikiz soru veritabanına kaydedildi.`
          : `Tamamlandı! ${totalAdded} yeni yüksek kaliteli, şekilli & telifsiz ikiz soru veritabanına kaydedildi.`
      );
      notify(`${totalAdded} yeni ikiz soru veritabanına kaydedildi!`);
    } finally {
      setIsVaultImporting(false);
      if (founderPdfInputRef.current) founderPdfInputRef.current.value = '';
    }
  };

  const handleAnalyzeNetBoost = () => {
    setIsCalculatingBoost(true);
    const penalty = calcExamType === 'LGS' ? 1 / 3 : 0.25;
    const baseScore = calcExamType === 'LGS' ? 194.75 : 100;
    const obpBonus = calcExamType === 'TYT' ? Math.min(100, Math.max(50, Number(calcObpScore) || 85)) * 0.6 : 0;

    let tytNet = 0;
    let tytOnlyWeighted = 0;
    let tytInYksWeighted = 0;
    const subjectStats = Object.entries(calcInputs).map(([key, item]) => {
      const net = Math.max(0, Number(item.d || 0) - Number(item.y || 0) * penalty);
      const roomToGrow = Math.max(0, item.max - net);
      tytNet += net;
      if (calcExamType === 'LGS') {
        tytOnlyWeighted += net * item.weight;
      } else {
        tytOnlyWeighted += net * 3.33;
        tytInYksWeighted += net * item.weight;
      }
      return { key, label: item.label, net, max: item.max, roomToGrow, weight: item.weight };
    });

    let aytNet = 0;
    let aytWeighted = 0;
    if (calcExamType === 'TYT') {
      Object.values(calcAytInputs).forEach((item) => {
        const net = Math.max(0, Number(item.d || 0) - Number(item.y || 0) * 0.25);
        aytNet += net;
        aytWeighted += net * item.weight;
      });
    }

    const pureTytScore = Math.min(500, baseScore + tytOnlyWeighted);
    const rawExamScore =
      calcExamType === 'LGS'
        ? Math.min(500, baseScore + tytOnlyWeighted)
        : Math.min(500, baseScore + tytInYksWeighted + aytWeighted);
    const placementScore = Math.min(560, rawExamScore + obpBonus);
    const totalNet = calcExamType === 'TYT' ? tytNet + aytNet : tytNet;

    const targetNum = parseFloat(String(calcTargetScore).replace(',', '.')) || (calcExamType === 'LGS' ? 465 : 435);
    const scoreGap = Math.max(0, targetNum - (calcExamType === 'TYT' ? placementScore : rawExamScore));
    const avgWeight = calcExamType === 'LGS' ? 3.5 : 2.35;
    const neededNet = Math.max(0, Math.ceil(scoreGap / avgWeight));

    const priorityOrder =
      calcExamType === 'LGS'
        ? ['turkce', 'inkilap', 'din', 'ingilizce', 'fen', 'matematik']
        : calcFieldTrack === 'Sözel' || calcFieldTrack === 'Dil'
        ? ['turkce', 'sosyal', 'fen', 'matematik']
        : calcFieldTrack === 'Eşit Ağırlık'
        ? ['turkce', 'sosyal', 'matematik', 'fen']
        : ['turkce', 'fen', 'sosyal', 'matematik'];

    const isHighTarget = calcExamType === 'LGS' ? targetNum >= 455 : targetNum >= 440;
    let remaining = neededNet;
    const distributionMap = {};
    priorityOrder.forEach((k) => {
      distributionMap[k] = 0;
    });

    priorityOrder.forEach((k, idx) => {
      const st = subjectStats.find((s) => s.key === k);
      if (!st || remaining <= 0) return;
      const isMath = k === 'matematik';
      const shareRatio = isMath ? (isHighTarget ? 0.35 : 0.15) : idx === 0 ? 0.45 : 0.35;
      const maxAllow = Math.floor(st.roomToGrow);
      const add = Math.min(maxAllow, remaining, Math.max(1, Math.round(neededNet * shareRatio)));
      distributionMap[k] += add;
      remaining -= add;
    });

    if (remaining > 0) {
      priorityOrder.forEach((k) => {
        const st = subjectStats.find((s) => s.key === k);
        if (!st || remaining <= 0) return;
        const canAdd = Math.max(0, Math.floor(st.roomToGrow) - distributionMap[k]);
        const add = Math.min(canAdd, remaining);
        distributionMap[k] += add;
        remaining -= add;
      });
    }

    const distribution = subjectStats.map((st) => {
      const addNet = distributionMap[st.key] || 0;
      return { ...st, addNet, targetSubjNet: Math.min(st.max, st.net + addNet) };
    });

    const activeBoosts = distribution.filter((d) => d.addNet > 0);
    const lgsPercentile =
      targetNum >= 480
        ? '%0,4 – %0,9 (Nitelikli Fen Lisesi Bandı)'
        : targetNum >= 455
        ? '%1,2 – %2,8 (Fen & Proje Anadolu Lisesi Bandı)'
        : targetNum >= 420
        ? '%3,5 – %6,5 (Nitelikli Anadolu Lisesi Bandı)'
        : '%7,0 – %14,0 (Anadolu Lisesi Bandı)';

    const yksProgramBand =
      placementScore >= 490
        ? 'Tıp, Yapay Zekâ / Bilgisayar Müh., Boğaziçi / ODTÜ İİBF, Hukuk (İlk 15 Bin Bandı)'
        : placementScore >= 430
        ? 'Mühendislik Fakülteleri, Diş Hekimliği, Psikoloji, Hukuk (İlk 50 Bin Bandı)'
        : placementScore >= 370
        ? 'Öğretmenlikler, Hemşirelik, İşletme-İktisat, Mimarlık (İlk 150 Bin Bandı)'
        : 'Ön Lisans Sağlık/Bilişim ve 4 Yıllık Lisans Programları';

    const headlineSummary =
      neededNet === 0
        ? 'Mevcut netlerin hedef puanın üzerinde! Deneme pratikleriyle hız ve dikkat koruma çalışmalarına odaklanabilirsin.'
        : isHighTarget
        ? `${calcExamType === 'TYT' ? `${calcFieldTrack} alanı için ` : ''}hedef puanın yüksek olduğu için hızlı net getiren Türkçe ve Sosyal/Fen alanlarından hemen puan toplarken Matematik netini de adım adım yukarı taşımamız gerekiyor.`
        : `${calcExamType === 'TYT' ? `${calcFieldTrack} alanı için ` : ''}önce en hızlı ve az zamanla net artışı sağlayan Türkçe ve Sosyal/Fen alanlarından puan toplayıp en son Matematiğe odaklanarak hedefine en verimli yoldan ulaşabilirsin.`;

    const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
    const dayByDayPlan = days.map((dName, i) => {
      const primary = activeBoosts[i % Math.max(1, activeBoosts.length)] || distribution[0];
      return {
        day: `${i + 1}. Gün • ${dName}`,
        focus: `${primary.label} (+${primary.addNet} Net Hedefi)`,
        blocks: [
          { time: '17:30 - 18:15', task: `${primary.label}: Eksik kazanım özeti + 20 yeni nesil soru çözümü` },
          { time: '18:30 - 19:10', task: `${primary.label}: Yanlış analizi ve 1–5–15–30 tekrar kartı` }
        ]
      };
    });

    setNetBoostReport({
      pureTytScore: pureTytScore.toFixed(2).replace('.', ','),
      currentScore: rawExamScore.toFixed(2).replace('.', ','),
      placementScore: placementScore.toFixed(2).replace('.', ','),
      obpBonus: obpBonus.toFixed(2).replace('.', ','),
      tytNetStr: tytNet.toFixed(2).replace('.', ','),
      aytNetStr: aytNet.toFixed(2).replace('.', ','),
      lgsPercentile,
      yksProgramBand,
      targetScore: targetNum.toFixed(2).replace('.', ','),
      totalNet: totalNet.toFixed(2).replace('.', ','),
      neededNet,
      distribution,
      activeBoosts,
      headlineSummary,
      dayByDayPlan
    });
    setIsCalculatingBoost(false);
  };

  const handleCoachSend = async (e) => {
    e.preventDefault();
    if (!coachQuestion.trim() && !coachImagePreview) return;
    const q = coachQuestion.trim() || 'Yüklediğim çözüm kâğıdındaki adımı kontrol edip ipucu verir misin?';
    const imgToSend = coachImagePreview;
    setCoachMessages((prev) => [...prev, { role: 'user', text: imgToSend ? `📷 [Çözüm Kâğıdı Eklendi] ${q}` : q }]);
    setCoachQuestion('');
    setCoachImagePreview(null);
    setIsCoachThinking(true);
    try {
      const activeQ = activeReport?.twinQuestions?.[focusedQuestionIdx];
      const contextText = activeQ ? `Aktif Soru: ${activeQ.questionText}\nÖğrenci Sorusu: ${q}` : q;
      const reqParts = [{ text: contextText }];
      if (imgToSend?.base64) {
        reqParts.push({ inlineData: { mimeType: imgToSend.mimeType, data: imgToSend.base64 } });
      }
      const aiReply = await callGeminiSecure({
        systemInstruction: 'Sen Sokratik bir eğitim koçusun. Cevabı doğrudan söylemeden öğrencinin hatasını fark ettirecek 2 cümlelik ipucu ver.',
        parts: reqParts
      });
      setCoachMessages((prev) => [
        ...prev,
        {
          role: 'system',
          text:
            aiReply ||
            'Önce soruda verilen birimleri aynı cinse çevirip temel bağıntıyı kurmalısın. İşlemin ara adımını tekrar kontrol ederek sonucu bulabilirsin.'
        }
      ]);
    } finally {
      setIsCoachThinking(false);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isHighSchoolGrade = !examGroup.includes('8. Sınıf');
  const optikLetters = isHighSchoolGrade ? ['A', 'B', 'C', 'D', 'E'] : ['A', 'B', 'C', 'D'];
  const currentCurriculumTopics = CURRICULUM_CATALOG[examGroup]?.[selectedSubject] || [];
  const totalQ = activeReport?.twinQuestions?.length || 0;
  const answeredCount = (activeReport?.twinQuestions || []).filter((q) => Boolean(selectedQuestionChoices[q.id])).length;
  const correctCount = (activeReport?.twinQuestions || []).filter(
    (q) => selectedQuestionChoices[q.id] && selectedQuestionChoices[q.id] === q.correctOption
  ).length;
  const wrongCount = Math.max(0, answeredCount - correctCount);
  const netPenalty = isHighSchoolGrade ? 0.25 : 1 / 3;
  const calculatedNet = Math.max(0, correctCount - wrongCount * netPenalty).toFixed(2).replace('.', ',');
  const successPercent = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
  const formattedTimer = `${String(Math.floor(timerSeconds / 60)).padStart(2, '0')}:${String(timerSeconds % 60).padStart(2, '0')}`;
  const activePlanList =
    customPlanDays.length > 0
      ? planViewMode === 'tomorrow'
        ? customPlanDays.slice(0, 1)
        : customPlanDays
      : [];
  const filteredMatrixTopics = (EXAM_TOPIC_MATRIX[selectedMatrixExam] || []).filter((item) =>
    item.topic.toLowerCase().includes(matrixSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 font-sans">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: #fff !important; }
          .print-sheet { box-shadow: none !important; border: none !important; padding: 0 !important; }
          .page-break { page-break-before: always; }
        }
      `}</style>

      {statusToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-stone-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg border border-stone-700 flex items-center gap-2 no-print">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{statusToast}</span>
        </div>
      )}

      {/* ÜST MENÜ */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-stone-900 flex items-center justify-center text-emerald-400">
              <Compass className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight text-stone-900">AnalizMatik</span>
            {isProMember && (
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-bold">PRO ÜYE</span>
            )}
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-stone-600">
            <button onClick={() => scrollToSection('canli-analiz')} className="hover:text-stone-900">
              Karne & Fasikül
            </button>
            <button onClick={() => scrollToSection('puan-robotu')} className="hover:text-stone-900">
              Puan & Net Artış Robotu
            </button>
            <button onClick={() => scrollToSection('soru-matrisi')} className="hover:text-stone-900">
              Çıkmış Soru İkizi
            </button>
            <button onClick={() => scrollToSection('paketler')} className="hover:text-stone-900">
              Üyelik Paketleri
            </button>
          </nav>

          <div className="flex items-center gap-2">
            {(serverProxyReady || customApiKey.trim()) && (
              <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>✓ Sistem Aktif</span>
              </span>
            )}
            {isFounderMode && (
              <button
                type="button"
                onClick={() => setFounderModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold flex items-center gap-1.5"
              >
                <Database className="w-3.5 h-3.5" />
                <span>Kurucu Havuzu ({vaultQuestions.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setHistoryDrawerOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-1.5"
            >
              <History className="w-3.5 h-3.5" />
              <span>Arşiv ({savedReports.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="px-3.5 py-1.5 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Key className="w-3.5 h-3.5" />
              <span>Giriş / Kod</span>
            </button>
          </div>
        </div>
      </header>

      {/* MOBİL HIZLI NAVİGASYON ŞERİDİ */}
      <div className="md:hidden sticky top-16 z-30 bg-stone-100/95 backdrop-blur border-b border-stone-200 px-3 py-2 flex items-center justify-around gap-1 text-[11px] font-bold text-stone-700 no-print">
        <button onClick={() => scrollToSection('canli-analiz')}>Fasikül</button>
        <button onClick={() => scrollToSection('puan-robotu')}>Puan Robotu</button>
        <button onClick={() => scrollToSection('soru-matrisi')}>Çıkmış Soru</button>
        <button onClick={() => scrollToSection('paketler')}>Paketler</button>
      </div>

      {/* =====================================================================
          1. CANLI ANALİZ & KİŞİYE ÖZEL FASİKÜL
      ===================================================================== */}
      <section id="canli-analiz" className="py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 no-print">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-stone-900">
                Deneme & Test Analizi, Kişisel A4 Fasikül & Akıllı Program
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                Test fotoğrafı yükle, konu seç veya 1–5–15–30 tekrar döngünü ve hata defterini yönet.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-stone-200/70 p-1 rounded-xl w-fit">
              <button
                onClick={() => setActiveTab('fasikul')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'fasikul' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>A4 PDF Fasikül {totalQ > 0 ? `(${totalQ})` : ''}</span>
              </button>
              <button
                onClick={() => setActiveTab('program')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'program' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Program & 1–5–15–30</span>
              </button>
              <button
                onClick={() => setActiveTab('koc')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'koc' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Çözüm Koçu</span>
              </button>
              <button
                onClick={() => setActiveTab('hata-defteri')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'hata-defteri' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <BookX className="w-3.5 h-3.5 text-rose-600" />
                <span>Hata Defterim ({mistakeNotebook.length})</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* SOL FORM PANELİ */}
            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-stone-200 space-y-4 no-print">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">Öğrenci Bilgileri *</span>
                <button
                  type="button"
                  onClick={() => {
                    setStudentName('');
                    setSchoolName('');
                    setScoreInputText('');
                    setUploadedFiles([]);
                    setActiveReport(null);
                    notify('Öğrenci profili temizlendi.');
                  }}
                  className="text-[11px] text-stone-400 hover:text-rose-600 font-semibold"
                >
                  Yeni Öğrenci / Temizle
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Öğrenci Adı Soyadı *</label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (profileValidationError) setProfileValidationError(false);
                    }}
                    placeholder="Adınız ve Soyadınız"
                    className={`w-full px-3 py-2 rounded-lg border text-xs font-medium outline-none ${
                      profileValidationError && !studentName.trim()
                        ? 'border-rose-500 bg-rose-50/40'
                        : 'border-stone-300 focus:border-emerald-700'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Okul / Kurum Adı *</label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => {
                      setSchoolName(e.target.value);
                      if (profileValidationError) setProfileValidationError(false);
                    }}
                    placeholder="Okulunuzun adı"
                    className={`w-full px-3 py-2 rounded-lg border text-xs font-medium outline-none ${
                      profileValidationError && !schoolName.trim()
                        ? 'border-rose-500 bg-rose-50/40'
                        : 'border-stone-300 focus:border-emerald-700'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Sınıf / Sınav Düzeyi</label>
                  <select
                    value={examGroup}
                    onChange={(e) => setExamGroup(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-lg border border-stone-300 text-xs font-medium bg-white"
                  >
                    {GRADE_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Branş (Ders)</label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-lg border border-emerald-600 text-xs font-bold text-emerald-950 bg-emerald-50/40"
                  >
                    {SUBJECT_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* ÇALIŞMA MODU SEÇİCİ */}
              <div className="grid grid-cols-3 gap-1.5 bg-stone-100 p-1 rounded-xl text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setWorkMode('photo')}
                  className={`py-1.5 rounded-lg transition ${workMode === 'photo' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'}`}
                >
                  Fotoğraflı Analiz
                </button>
                <button
                  type="button"
                  onClick={() => setWorkMode('net')}
                  className={`py-1.5 rounded-lg transition ${workMode === 'net' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'}`}
                >
                  Net & Eksik
                </button>
                <button
                  type="button"
                  onClick={() => setWorkMode('manual')}
                  className={`py-1.5 rounded-lg transition ${workMode === 'manual' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'}`}
                >
                  Konu & Seçimli
                </button>
              </div>

              {(workMode === 'photo' || workMode === 'net') && (
                <div className="space-y-2">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="p-3.5 rounded-xl border border-dashed border-emerald-400 hover:border-emerald-700 bg-emerald-50/30 cursor-pointer text-center"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={async (e) => {
                        const files = Array.from(e.target.files || []).slice(0, 5);
                        for (const f of files) {
                          const proc = await compressImageFile(f);
                          setUploadedFiles((prev) => [...prev.slice(0, 4), { id: `${Date.now()}-${Math.random()}`, name: f.name, ...proc }]);
                        }
                      }}
                    />
                    <div className="text-xs font-bold text-emerald-900 flex items-center justify-center gap-1.5">
                      <Camera className="w-4 h-4" />
                      <span>{uploadedFiles.length > 0 ? `${uploadedFiles.length} Fotoğraf Yüklendi (+ Ekle)` : 'Test veya Karne Fotoğrafı Yükle (Zorunlu) *'}</span>
                    </div>
                  </div>

                  {uploadedFiles.length > 0 && (
                    <div className="space-y-1.5">
                      {uploadedFiles.some((f) => f.name?.toLowerCase().endsWith('.pdf')) && (
                        <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                          Not: Çok sayfalı PDF dosyalarında en verimli sonuç için ilk sayfalar analiz edilir.
                        </div>
                      )}
                      {uploadedFiles.map((f, i) => (
                        <div key={f.id} className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-200 text-xs">
                          <div className="flex items-center gap-2 truncate">
                            {f.previewUrl && (
                              <button
                                type="button"
                                onClick={() => setZoomedImageUrl(f.previewUrl)}
                                title="Fotoğrafı Tam Ekran Büyüt"
                                className="relative group shrink-0"
                              >
                                <img src={f.previewUrl} alt={f.name} className="w-8 h-8 rounded object-cover border" />
                                <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 rounded flex items-center justify-center text-white">
                                  <Maximize2 className="w-3 h-3" />
                                </span>
                              </button>
                            )}
                            <span className="truncate font-medium text-stone-700">
                              {i + 1}. {f.name}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setUploadedFiles((prev) => prev.filter((item) => item.id !== f.id))}
                            className="text-stone-400 hover:text-rose-600 ml-2"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {currentCurriculumTopics.length > 0 && (
                <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto p-1.5 rounded-lg bg-[#FAF9F6] border border-stone-200">
                  {currentCurriculumTopics.map((topic) => {
                    const active = scoreInputText.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() =>
                          setScoreInputText((prev) => (active ? prev.replace(topic, '').trim() : `${prev}\n• ${topic}`.trim()))
                        }
                        className={`text-[10px] px-2 py-1 rounded border text-left transition ${
                          active ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-stone-700 border-stone-200'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {topic}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="px-2.5 py-2 rounded-lg border border-stone-300 text-xs font-semibold bg-white"
                >
                  <option value={6}>6 Soru</option>
                  <option value={10}>10 Soru (İdeal)</option>
                  <option value={15}>15 Soru</option>
                </select>
                <select
                  value={questionStyleMode}
                  onChange={(e) => setQuestionStyleMode(e.target.value)}
                  className="px-2.5 py-2 rounded-lg border border-emerald-600 text-xs font-bold text-emerald-950 bg-emerald-50/40"
                >
                  <option value="yeni_nesil">Tarz: Birebir İkiz / Yeni Nesil</option>
                  <option value="kazanim_temel">Tarz: Kazanım Odaklı Kolay</option>
                </select>
              </div>

              <textarea
                rows={2}
                value={scoreInputText}
                onChange={(e) => setScoreInputText(e.target.value)}
                placeholder="Eksik konular veya deneme notunuz..."
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs outline-none focus:border-emerald-700"
              />

              <button
                type="button"
                onClick={() => runAnalysis('orta')}
                disabled={isAnalyzing}
                className="w-full py-3 rounded-xl bg-stone-900 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold text-xs transition-colors"
              >
                {isAnalyzing ? 'Analiz & Şekilli Fasikül Hazırlanıyor...' : `Röntgeni Çek & ${questionCount} Soruluk Fasikül Üret`}
              </button>
            </div>

            {/* SAĞ ÇIKTI PANELİ */}
            <div className="lg:col-span-8 space-y-5">
              {activeTab === 'program' ? (
                <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-stone-900">1–5–15–30. Gün Tekrar Çizelgesi & Akıllı Program</h3>
                      <div className="text-xs text-stone-500 flex flex-wrap items-center gap-2 mt-0.5">
                        <span>Günlük Seri: 🔥 {studyStreakDays} Gün</span>
                        <span>• Bugün Çözülen: {dailySolvedCount} /</span>
                        <select
                          value={dailyGoalTarget}
                          onChange={(e) => setDailyGoalTarget(Number(e.target.value))}
                          className="px-1.5 py-0.5 rounded border border-stone-300 bg-white font-bold text-stone-800"
                        >
                          <option value={80}>80 Soru</option>
                          <option value={120}>120 Soru</option>
                          <option value={150}>150 Soru</option>
                          <option value={200}>200 Soru</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setDailySolvedCount((c) => {
                            const next = c + 10;
                            if (c < dailyGoalTarget && next >= dailyGoalTarget) {
                              setStudyStreakDays((s) => s + 1);
                              notify('Günlük soru hedefine ulaştın! +1 Gün Seri eklendi.');
                            }
                            return next;
                          });
                        }}
                        className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white font-bold"
                      >
                        +10 Soru
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDailySolvedCount((c) => {
                            const next = c + 20;
                            if (c < dailyGoalTarget && next >= dailyGoalTarget) {
                              setStudyStreakDays((s) => s + 1);
                              notify('Günlük soru hedefine ulaştın! +1 Gün Seri eklendi.');
                            }
                            return next;
                          });
                        }}
                        className="px-2.5 py-1 rounded-lg bg-stone-900 text-white font-bold"
                      >
                        +20 Soru
                      </button>
                    </div>
                  </div>

                  {/* 5+ Deneme Analizi Havuzu & Net Gelişim Grafiği */}
                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-stone-900">
                          5+ Deneme Analizi Havuzu ({examHistoryRecords.length} / 5 Deneme)
                        </div>
                        <p className="text-[11px] text-stone-500">
                          Ücretli Pro üyelerde en az 5 deneme verisi ve 1–5–15–30 tekrarları birleştirilerek akıllı telafi programı üretilir.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {examHistoryRecords.length === 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              const addIso = (d) => {
                                const dt = new Date();
                                dt.setDate(dt.getDate() + d);
                                return dt.toISOString().slice(0, 10);
                              };
                              setExamHistoryRecords([
                                { id: 'demo-ex-1', title: 'Deneme 1 (Başlangıç)', net: 62.5, weakTopic: 'Üslü İfadeler', subjNets: 'Mat:11 Fen:14 Tür:15', date: '01.12.2026' },
                                { id: 'demo-ex-2', title: 'Deneme 2 (Özdebir)', net: 66.75, weakTopic: 'EBOB-EKOK', subjNets: 'Mat:12 Fen:15 Tür:16', date: '04.12.2026' },
                                { id: 'demo-ex-3', title: 'Deneme 3 (Töder)', net: 70.25, weakTopic: 'Basınç & Kuvvet', subjNets: 'Mat:13 Fen:15 Tür:17', date: '07.12.2026' },
                                { id: 'demo-ex-4', title: 'Deneme 4 (3D)', net: 73.5, weakTopic: 'Kareköklü Sayılar', subjNets: 'Mat:14 Fen:16 Tür:17', date: '10.12.2026' },
                                { id: 'demo-ex-5', title: 'Deneme 5 (Genel)', net: 76.75, weakTopic: 'Veri Analizi', subjNets: 'Mat:15 Fen:17 Tür:18', date: '13.12.2026' }
                              ]);
                              if (spacedItems.length === 0) {
                                setSpacedItems([
                                  {
                                    id: 'demo-sp-1',
                                    topic: 'Matematik: Üslü İfadeler & Bilimsel Gösterim',
                                    milestones: {
                                      day1: { iso: todayIsoStr, done: true },
                                      day5: { iso: todayIsoStr, done: false },
                                      day15: { iso: addIso(10), done: false },
                                      day30: { iso: addIso(25), done: false }
                                    }
                                  }
                                ]);
                              }
                              notify('Örnek 5 deneme verisi ve 1–5–15–30 tekrar kaydı yüklendi!');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-white border border-stone-300 hover:border-stone-900 text-stone-800 text-[11px] font-bold"
                          >
                            Örnek Öğrenci Verileriyle İncele
                          </button>
                        )}
                        {isProMember && (
                          <>
                            <input
                              ref={institutionalPdfInputRef}
                              type="file"
                              accept=".pdf,image/*"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (!f) return;
                                setExamHistoryRecords((prev) => [
                                  ...prev,
                                  {
                                    id: `ex-pdf-${Date.now()}`,
                                    title: `Kurum Karnesi: ${f.name.slice(0, 22)}`,
                                    net: 72.5,
                                    weakTopic: `${selectedSubject} • Kazanım Telafisi`,
                                    subjNets: 'PDF Karneden Aktarıldı',
                                    date: new Date().toLocaleDateString('tr-TR')
                                  }
                                ]);
                                notify(`"${f.name}" deneme karnesi 5+ Deneme Havuzuna aktarıldı!`);
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => institutionalPdfInputRef.current?.click()}
                              className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-[11px] font-bold"
                            >
                              + Kurum Karnesi PDF Yükle
                            </button>
                          </>
                        )}
                        {examHistoryRecords.length >= 5 && (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-[11px] font-bold">
                            ✓ 5 Deneme Eşiği Tamamlandı
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                      <input
                        type="text"
                        value={newExamTitle}
                        onChange={(e) => setNewExamTitle(e.target.value)}
                        placeholder="Deneme Adı (Örn: Özdebir 3)"
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                      />
                      <input
                        type="number"
                        step="0.25"
                        value={newExamNet}
                        onChange={(e) => setNewExamNet(e.target.value)}
                        placeholder="Toplam Net (Örn: 74.5)"
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                      />
                      <input
                        type="text"
                        value={newExamWeak}
                        onChange={(e) => setNewExamWeak(e.target.value)}
                        placeholder="En Çok Hata Yapılan Konu"
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newExamTitle.trim() || !newExamNet) return;
                          const subjParts = [
                            newExamSubjectNets.mat ? `Mat:${newExamSubjectNets.mat}` : '',
                            newExamSubjectNets.fen ? `Fen:${newExamSubjectNets.fen}` : '',
                            newExamSubjectNets.tur ? `Tür:${newExamSubjectNets.tur}` : '',
                            newExamSubjectNets.sos ? `Sos:${newExamSubjectNets.sos}` : ''
                          ]
                            .filter(Boolean)
                            .join(' ');
                          setExamHistoryRecords((prev) => [
                            ...prev,
                            {
                              id: `ex-${Date.now()}`,
                              title: newExamTitle.trim(),
                              net: Number(newExamNet),
                              weakTopic: newExamWeak.trim() || 'Genel Tekrar',
                              subjNets: subjParts,
                              date: new Date().toLocaleDateString('tr-TR')
                            }
                          ]);
                          setNewExamTitle('');
                          setNewExamNet('');
                          setNewExamWeak('');
                          setNewExamSubjectNets({ mat: '', fen: '', tur: '', sos: '' });
                          notify('Deneme sonucu havuza eklendi!');
                        }}
                        className="py-1.5 rounded-lg bg-emerald-700 text-white font-bold"
                      >
                        + Deneme Ekle
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                      <input
                        type="number"
                        step="0.25"
                        value={newExamSubjectNets.mat}
                        onChange={(e) => setNewExamSubjectNets({ ...newExamSubjectNets, mat: e.target.value })}
                        placeholder="Mat Net (İsteğe bağlı)"
                        className="px-2.5 py-1 rounded-lg border border-stone-200 bg-white"
                      />
                      <input
                        type="number"
                        step="0.25"
                        value={newExamSubjectNets.fen}
                        onChange={(e) => setNewExamSubjectNets({ ...newExamSubjectNets, fen: e.target.value })}
                        placeholder="Fen Net (İsteğe bağlı)"
                        className="px-2.5 py-1 rounded-lg border border-stone-200 bg-white"
                      />
                      <input
                        type="number"
                        step="0.25"
                        value={newExamSubjectNets.tur}
                        onChange={(e) => setNewExamSubjectNets({ ...newExamSubjectNets, tur: e.target.value })}
                        placeholder="Türkçe Net (İsteğe bağlı)"
                        className="px-2.5 py-1 rounded-lg border border-stone-200 bg-white"
                      />
                      <input
                        type="number"
                        step="0.25"
                        value={newExamSubjectNets.sos}
                        onChange={(e) => setNewExamSubjectNets({ ...newExamSubjectNets, sos: e.target.value })}
                        placeholder="Sosyal Net (İsteğe bağlı)"
                        className="px-2.5 py-1 rounded-lg border border-stone-200 bg-white"
                      />
                    </div>

                    {examHistoryRecords.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {examHistoryRecords.length >= 2 && (
                          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-[11px]">
                            <span>
                              Ortalama Net:{' '}
                              <strong>
                                {(
                                  examHistoryRecords.reduce((acc, r) => acc + Number(r.net || 0), 0) / examHistoryRecords.length
                                ).toFixed(2)}
                              </strong>
                            </span>
                            {(() => {
                              const diff =
                                Number(examHistoryRecords[examHistoryRecords.length - 1].net || 0) -
                                Number(examHistoryRecords[0].net || 0);
                              return (
                                <span className={`font-bold ${diff >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                                  İlk → Son Deneme Farkı: {diff >= 0 ? `+${diff.toFixed(2)}` : diff.toFixed(2)} Net
                                </span>
                              );
                            })()}
                          </div>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                          {examHistoryRecords.slice(-5).map((ex) => {
                            const barHeight = Math.min(100, Math.max(15, Math.round((ex.net / 120) * 100)));
                            return (
                              <div key={ex.id} className="p-2.5 rounded-xl bg-white border border-stone-200 text-center space-y-1 relative group">
                                <button
                                  type="button"
                                  onClick={() => setExamHistoryRecords((prev) => prev.filter((item) => item.id !== ex.id))}
                                  className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 text-stone-400 hover:text-rose-600"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                                <div className="h-14 flex items-end justify-center">
                                  <div style={{ height: `${barHeight}%` }} className="w-6 rounded-t bg-emerald-600" />
                                </div>
                                <div className="text-xs font-extrabold text-stone-900">{ex.net} Net</div>
                                <div className="text-[10px] font-semibold text-stone-600 truncate">{ex.title}</div>
                                {ex.subjNets && <div className="text-[9px] text-emerald-800 truncate">{ex.subjNets}</div>}
                                <div className="text-[9px] text-rose-700 truncate">{ex.weakTopic}</div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Ücretsiz Müsait Saat Dilimi Üreticisi vs. Ücretli Pro Pedagojik Envanter */}
                  {!isProMember ? (
                    <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-3 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-bold text-amber-950">
                          Ücretsiz Genel Program Oluşturucu (Müsait Zaman Dilimine Göre)
                        </div>
                        <span className="px-2 py-0.5 rounded bg-white border border-amber-300 text-[10px] font-bold text-amber-900">
                          Ücretsiz Tek Seferlik Hak
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <select
                          value={freeSlotSelection}
                          onChange={(e) => setFreeSlotSelection(e.target.value)}
                          className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white font-medium"
                        >
                          <option>Sabah & Öğle (09:00 - 14:00)</option>
                          <option>Hafta İçi Akşam (18:00 - 21:30)</option>
                          <option>Gece Odak (20:00 - 23:30)</option>
                        </select>
                        <select
                          value={freeDailyHours}
                          onChange={(e) => setFreeDailyHours(e.target.value)}
                          className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white font-medium"
                        >
                          <option>2 Saat / Gün</option>
                          <option>3 Saat / Gün</option>
                          <option>4+ Saat / Gün</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => {
                            if (freePlanUsed) {
                              notify('Ücretsiz tek seferlik program hakkınızı kullandınız. Kişisel AI takip için Pro pakete geçebilirsiniz.');
                              return;
                            }
                            const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
                            setCustomPlanDays(
                              days.map((d, i) => ({
                                day: `${i + 1}. Gün • ${d}`,
                                focus: `Tüm Dersler Dengeli Dağılım (${freeDailyHours})`,
                                blocks: [
                                  { time: freeSlotSelection, task: 'Türkçe Paragraf (20 Soru) + Matematik Konu & Test' },
                                  { time: 'Gün Sonu', task: 'Fen Bilimleri / Sosyal Tekrar ve Yanlış Kontrolü' }
                                ]
                              }))
                            );
                            setFreePlanUsed(true);
                            notify('Müsait saat diliminize göre tek seferlik genel programınız oluşturuldu!');
                          }}
                          className="py-2 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white font-bold"
                        >
                          {freePlanUsed ? 'Ücretsiz Hak Kullanıldı' : 'Genel Programımı Oluştur'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-3 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-bold text-emerald-950">
                          Pedagojik Öğrenci Tanıma & Koçluk Envanteri (3 Boyutlu Profil)
                        </div>
                        <span className="px-2.5 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold">
                          {pedagogicalProfile.completed ? '✓ Envanter Kayıtlı' : 'Program Öncesi Zorunlu'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={pedagogicalProfile.motivationGoal}
                          onChange={(e) => setPedagogicalProfile({ ...pedagogicalProfile, motivationGoal: e.target.value })}
                          placeholder="Başarılı olduğunda hayatında ne değişecek?"
                          className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
                        />
                        <input
                          type="text"
                          value={pedagogicalProfile.biggestChallenge}
                          onChange={(e) => setPedagogicalProfile({ ...pedagogicalProfile, biggestChallenge: e.target.value })}
                          placeholder="Seni en çok ne zorluyor?"
                          className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
                        />
                        <input
                          type="text"
                          value={pedagogicalProfile.studyHabit}
                          onChange={(e) => setPedagogicalProfile({ ...pedagogicalProfile, studyHabit: e.target.value })}
                          placeholder="Nasıl çalışıyorsun? (Alışkanlık)"
                          className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <select
                          value={pedagogicalProfile.learningStyle}
                          onChange={(e) => setPedagogicalProfile({ ...pedagogicalProfile, learningStyle: e.target.value })}
                          className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                        >
                          <option>Görsel (Şekil & Şema)</option>
                          <option>İşitsel (Sesli Anlatım & Tartışma)</option>
                          <option>Dokunsal / Kinestetik (Yazarak & Uygulayarak)</option>
                        </select>
                        <select
                          value={pedagogicalProfile.peakHours}
                          onChange={(e) => setPedagogicalProfile({ ...pedagogicalProfile, peakHours: e.target.value })}
                          className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                        >
                          <option>Sabah Erken (07:30 - 12:00)</option>
                          <option>Öğleden Sonra (15:00 - 19:00)</option>
                          <option>Gece Odak (20:30 - 00:00)</option>
                        </select>
                        <select
                          value={pedagogicalProfile.attentionSpan}
                          onChange={(e) => setPedagogicalProfile({ ...pedagogicalProfile, attentionSpan: e.target.value })}
                          className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                        >
                          <option>25 dk Pomodoro + 5 dk Mola</option>
                          <option>40 dk Blok + 10 dk Mola</option>
                          <option>60 dk Derin Odak + 15 dk Mola</option>
                        </select>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {['Erteleme Alışkanlığı', 'Sınav Kaygısı', 'Dikkat Dağınıklığı', 'Özgüven Eksikliği'].map((b) => {
                            const active = pedagogicalProfile.barriers?.includes(b);
                            return (
                              <button
                                key={b}
                                type="button"
                                onClick={() =>
                                  setPedagogicalProfile((prev) => ({
                                    ...prev,
                                    barriers: active ? prev.barriers.filter((x) => x !== b) : [...(prev.barriers || []), b]
                                  }))
                                }
                                className={`px-2 py-1 rounded border text-[11px] font-semibold ${
                                  active ? 'bg-rose-700 text-white border-rose-700' : 'bg-white text-stone-700 border-stone-300'
                                }`}
                              >
                                {active ? '✓ ' : '+ '}
                                {b}
                              </button>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (!pedagogicalProfile.motivationGoal.trim() || !pedagogicalProfile.biggestChallenge.trim()) {
                              notify('Lütfen motivasyon hedefi ve zorlandığınız alanı doldurun.');
                              return;
                            }
                            setPedagogicalProfile((prev) => ({ ...prev, completed: true }));
                            notify('Pedagojik öğrenci profili kaydedildi!');
                          }}
                          className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                        >
                          Envanteri Kaydet
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Ertesi Gün vs. Haftalık AI Program Üreticisi */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-stone-100 text-xs">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPlanViewMode('tomorrow')}
                        className={`px-3 py-1.5 rounded-lg font-bold ${
                          planViewMode === 'tomorrow' ? 'bg-stone-900 text-white' : 'bg-white text-stone-700'
                        }`}
                      >
                        Sadece Ertesi Gün (Kısa Vade)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlanViewMode('weekly')}
                        className={`px-3 py-1.5 rounded-lg font-bold ${
                          planViewMode === 'weekly' ? 'bg-stone-900 text-white' : 'bg-white text-stone-700'
                        }`}
                      >
                        Haftalık Program (Uzun Vade)
                      </button>
                    </div>

                    {isProMember && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!pedagogicalProfile.completed) {
                            notify('Lütfen önce yukarıdaki Pedagojik Öğrenci Tanıma Envanterini doldurup kaydedin.');
                            return;
                          }
                          if (examHistoryRecords.length < 5) {
                            notify(`AI bağlantılı program için en az 5 deneme kaydı gereklidir (Mevcut: ${examHistoryRecords.length}/5).`);
                            return;
                          }
                          const weakList = examHistoryRecords.map((e) => e.weakTopic).slice(-3).join(', ');
                          const days = ['Yarın • 1. Gün', '2. Gün', '3. Gün', '4. Gün', '5. Gün', '6. Gün', '7. Gün'];
                          setCustomPlanDays(
                            days.map((d, i) => ({
                              day: d,
                              focus: `${weakList} • ${pedagogicalProfile.learningStyle}`,
                              blocks: [
                                {
                                  time: pedagogicalProfile.peakHours,
                                  task: `${pedagogicalProfile.attentionSpan}: ${weakList} eksik telafisi & Hata Defteri`
                                },
                                {
                                  time: 'Tekrar Bloğu',
                                  task: `1–5–15–30. Gün Aralıklı Tekrar (${spacedItems[i % Math.max(1, spacedItems.length)]?.topic || 'Deneme Yanlışları'})`
                                }
                              ]
                            }))
                          );
                          notify('5+ deneme ve 1–5–15–30 tekrarlarınıza bağlı AI programınız oluşturuldu!');
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                      >
                        AI Bağlantılı Program Oluştur ({examHistoryRecords.length}/5 Deneme)
                      </button>
                    )}
                  </div>

                  {/* Oluşturulan Ertesi Gün / Haftalık Program Gün Blokları */}
                  {activePlanList.length > 0 && (
                    <div className="space-y-2.5">
                      {activePlanList.map((dayPlan, dIdx) => {
                        const allDone =
                          dayPlan.blocks.length > 0 &&
                          dayPlan.blocks.every((_, bIdx) => Boolean(completedBlocks[`${dIdx}-${bIdx}`]));
                        return (
                          <div key={dayPlan.day} className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-bold text-stone-900">{dayPlan.day}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-stone-500">{dayPlan.focus}</span>
                                {allDone && (
                                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-bold">
                                    ✓ Günün Görevleri Tamamlandı
                                  </span>
                                )}
                              </div>
                            </div>
                            {dayPlan.blocks.map((blk, bIdx) => {
                              const k = `${dIdx}-${bIdx}`;
                              const done = !!completedBlocks[k];
                              return (
                                <div
                                  key={k}
                                  onClick={() => {
                                    const nextState = { ...completedBlocks, [k]: !done };
                                    setCompletedBlocks(nextState);
                                    if (!done && dayPlan.blocks.every((_, idxCheck) => Boolean(nextState[`${dIdx}-${idxCheck}`]))) {
                                      setStudyStreakDays((s) => s + 1);
                                      notify('Günün tüm çalışma blokları tamamlandı! +1 Seri eklendi.');
                                    }
                                  }}
                                  className={`p-2.5 rounded-lg border flex items-center justify-between cursor-pointer ${
                                    done ? 'bg-emerald-50 border-emerald-200 line-through text-stone-500' : 'bg-white border-stone-200'
                                  }`}
                                >
                                  <span>{blk.task}</span>
                                  <span className="text-[11px] text-stone-400">{blk.time}</span>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Kaynak Kitap Takip Çizelgesi */}
                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-3">
                    <div className="text-xs font-bold text-stone-900">Kaynak Kitap Takip Çizelgesi</div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                      <select
                        value={newBookSubject}
                        onChange={(e) => setNewBookSubject(e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                      >
                        {SUBJECT_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={newBookName}
                        onChange={(e) => setNewBookName(e.target.value)}
                        placeholder="Kitap Adı (Örn: 345 Mat)"
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                      />
                      <input
                        type="text"
                        value={newBookUnit}
                        onChange={(e) => setNewBookUnit(e.target.value)}
                        placeholder="Kaldığın Test"
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newBookName.trim()) return;
                          setResourceBooks((prev) => [
                            ...prev,
                            { id: `bk-${Date.now()}`, subject: newBookSubject, bookName: newBookName, currentUnit: newBookUnit || 'Test 1', progress: 10 }
                          ]);
                          setNewBookName('');
                          setNewBookUnit('');
                          notify('Kaynak kitap eklendi!');
                        }}
                        className="py-1.5 rounded-lg bg-stone-900 text-white font-bold"
                      >
                        + Kitap Ekle
                      </button>
                    </div>

                    {resourceBooks.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {resourceBooks.map((bk) => {
                          const prog = bk.progress ?? 25;
                          return (
                            <div key={bk.id} className="p-3 rounded-xl bg-white border border-stone-200 space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0 flex-1">
                                  <div className="font-bold text-stone-900 truncate">
                                    {bk.subject} • {bk.bookName}
                                  </div>
                                  <input
                                    type="text"
                                    value={bk.currentUnit}
                                    onChange={(e) =>
                                      setResourceBooks((prev) =>
                                        prev.map((item) => (item.id === bk.id ? { ...item, currentUnit: e.target.value } : item))
                                      )
                                    }
                                    className="text-[11px] text-emerald-800 font-medium bg-transparent border-b border-dashed border-stone-200 focus:border-emerald-600 outline-none w-full"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setResourceBooks((prev) => prev.filter((item) => item.id !== bk.id))}
                                  className="text-stone-400 hover:text-rose-600 shrink-0"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-[10px] font-bold text-stone-600">
                                  <span>Tamamlanma: %{prog}</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setResourceBooks((prev) =>
                                        prev.map((item) =>
                                          item.id === bk.id ? { ...item, progress: Math.min(100, (item.progress ?? 25) + 10) } : item
                                        )
                                      )
                                    }
                                    className="text-emerald-700 hover:underline"
                                  >
                                    +%10 İlerle
                                  </button>
                                </div>
                                <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                                  <div style={{ width: `${prog}%` }} className="h-full bg-emerald-600 transition-all" />
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* 1-5-15-30 Tekrar Listesi */}
                  <div className="space-y-2">
                    {(() => {
                      const dueCount = spacedItems.filter((sp) =>
                        Object.values(sp.milestones || {}).some((m) => !m.done && m.iso <= todayIsoStr)
                      ).length;
                      return dueCount > 0 ? (
                        <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-xs font-bold text-amber-950 flex items-center justify-between">
                          <span>⏰ Bugün Tekrarı Gelen veya Geciken {dueCount} Konu Var!</span>
                          <span className="text-[11px] font-semibold text-amber-800">1–5–15–30 Döngüsü</span>
                        </div>
                      ) : null;
                    })()}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newSpacedTopic}
                        onChange={(e) => setNewSpacedTopic(e.target.value)}
                        placeholder="1–5–15–30. gün tekrarına konu ekle..."
                        className="flex-1 px-3 py-2 rounded-lg border border-stone-300 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newSpacedTopic.trim()) return;
                          const addIso = (d) => {
                            const dt = new Date();
                            dt.setDate(dt.getDate() + d);
                            return dt.toISOString().slice(0, 10);
                          };
                          setSpacedItems((prev) => [
                            {
                              id: `sp-${Date.now()}`,
                              topic: newSpacedTopic.trim(),
                              milestones: {
                                day1: { iso: addIso(1), done: false },
                                day5: { iso: addIso(5), done: false },
                                day15: { iso: addIso(15), done: false },
                                day30: { iso: addIso(30), done: false }
                              }
                            },
                            ...prev
                          ]);
                          setNewSpacedTopic('');
                          notify('1–5–15–30 tekrar döngüsüne eklendi.');
                        }}
                        className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold"
                      >
                        + Tekrara Ekle
                      </button>
                    </div>

                    {spacedItems.map((sp) => (
                      <div key={sp.id} className="p-3 rounded-xl border border-stone-200 bg-stone-50 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-stone-900">{sp.topic}</span>
                          <button
                            type="button"
                            onClick={() => {
                              runAnalysis('orta', {
                                skipProfileCheck: true,
                                workMode: 'manual',
                                scoreInputText: `1-5-15-30 Tekrar Konusu: ${sp.topic}`,
                                questionCount: 6
                              });
                            }}
                            className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold"
                          >
                            Test Üret
                          </button>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {[
                            ['day1', '1. Gün'],
                            ['day5', '5. Gün'],
                            ['day15', '15. Gün'],
                            ['day30', '30. Gün']
                          ].map(([k, lbl]) => {
                            const m = sp.milestones[k];
                            const isDueOrOverdue = !m.done && m.iso <= todayIsoStr;
                            return (
                              <button
                                key={k}
                                type="button"
                                onClick={() =>
                                  setSpacedItems((prev) =>
                                    prev.map((it) =>
                                      it.id === sp.id
                                        ? { ...it, milestones: { ...it.milestones, [k]: { ...m, done: !m.done } } }
                                        : it
                                    )
                                  )
                                }
                                className={`px-2 py-1 rounded border text-[11px] font-semibold ${
                                  m.done
                                    ? 'bg-emerald-700 text-white border-emerald-700'
                                    : isDueOrOverdue
                                    ? 'bg-amber-100 text-amber-950 border-amber-400 font-bold'
                                    : 'bg-white text-stone-700 border-stone-300'
                                }`}
                              >
                                {m.done ? '✓ ' : isDueOrOverdue ? '⏰ ' : ''}
                                {lbl} ({m.iso.slice(5)})
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            onClick={() => setSpacedItems((prev) => prev.filter((it) => it.id !== sp.id))}
                            className="text-stone-400 hover:text-rose-600 ml-1"
                            title="Tekrar listesinden çıkar"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tam Veri Yedekleme & Veli Raporu */}
                  <div className="p-4 rounded-xl bg-stone-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs no-print">
                    <div>
                      <div className="font-bold text-emerald-400">Haftalık Otomatik Veli Bilgilendirme Raporu</div>
                      <p className="text-stone-300 mt-0.5">
                        {studentName || 'Öğrenci'}: {examHistoryRecords.length} deneme analizi, {dailySolvedCount} günlük soru ve {spacedItems.length} tekrar konusu kayıtlı.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <input
                        ref={fullBackupImportRef}
                        type="file"
                        accept=".json,application/json"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          try {
                            const data = JSON.parse(await f.text());
                            if (data.studentName) setStudentName(data.studentName);
                            if (data.schoolName) setSchoolName(data.schoolName);
                            if (Array.isArray(data.examHistoryRecords)) setExamHistoryRecords(data.examHistoryRecords);
                            if (Array.isArray(data.spacedItems)) setSpacedItems(data.spacedItems);
                            if (Array.isArray(data.resourceBooks)) setResourceBooks(data.resourceBooks);
                            if (Array.isArray(data.mistakeNotebook)) setMistakeNotebook(data.mistakeNotebook);
                            notify('Öğrenci ilerleme yedeği başarıyla geri yüklendi!');
                          } catch (_) {
                            notify('Yedek dosyası okunamadı.');
                          }
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => fullBackupImportRef.current?.click()}
                        className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-bold"
                      >
                        Yedek Yükle
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const backup = {
                            studentName,
                            schoolName,
                            examHistoryRecords,
                            spacedItems,
                            resourceBooks,
                            mistakeNotebook
                          };
                          const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `${(studentName || 'Ogrenci').replace(/\s+/g, '_')}_Tam_Yedek.json`;
                          a.click();
                          URL.revokeObjectURL(url);
                          notify('Öğrenci ilerleme yedeği indirildi!');
                        }}
                        className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-bold"
                      >
                        Yedek İndir
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          safeCopyToClipboard(
                            'veli',
                            `AnalizMatik Haftalık Öğrenci Raporu (${studentName || 'Öğrenci'}):\n• Kayıtlı Deneme Sayısı: ${examHistoryRecords.length}\n• Bugün Çözülen Soru: ${dailySolvedCount}/${dailyGoalTarget}\n• Aktif 1-5-15-30 Tekrar Konusu: ${spacedItems.length}\n• Çalışma Serisi: ${studyStreakDays} Gün`
                          )
                        }
                        className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-bold"
                      >
                        Metni Kopyala
                      </button>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(
                          `AnalizMatik Haftalık Öğrenci Raporu (${studentName || 'Öğrenci'}):\n• Kayıtlı Deneme Sayısı: ${examHistoryRecords.length}\n• Bugün Çözülen Soru: ${dailySolvedCount}/${dailyGoalTarget}\n• Aktif 1-5-15-30 Tekrar Konusu: ${spacedItems.length}\n• Çalışma Serisi: ${studyStreakDays} Gün`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Veliye WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              ) : activeTab === 'hata-defteri' ? (
                /* KALICI HATA DEFTERİM SEKMESİ */
                <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                        <BookX className="w-4 h-4 text-rose-600" />
                        <span>Kalıcı Hata Defterim ({mistakeNotebook.length} Soru)</span>
                      </h3>
                      <p className="text-xs text-stone-500">
                        Çözdüğün testlerde yanlış yaptığın sorular otomatik olarak burada birikir; istediğin zaman tekrar çözebilirsin.
                      </p>
                    </div>
                    {mistakeNotebook.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const topics = mistakeNotebook.slice(0, 6).map((m) => m.subject).join(', ');
                            runAnalysis('orta', {
                              skipProfileCheck: true,
                              workMode: 'manual',
                              scoreInputText: `Hata Defteri Karma Telafi Konuları: ${topics}`,
                              questionCount: Math.min(10, Math.max(6, mistakeNotebook.length))
                            });
                          }}
                          className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white text-xs font-bold"
                        >
                          Hata Defterimden Karma Sınav Yap
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMistakeNotebook([]);
                            setMistakeNotebookAnswers({});
                            notify('Hata defteri temizlendi.');
                          }}
                          className="text-xs font-semibold text-rose-600 hover:underline"
                        >
                          Tümünü Temizle
                        </button>
                      </div>
                    )}
                  </div>

                  {mistakeNotebook.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <div className="flex flex-wrap gap-1.5">
                        {['Tümü', ...new Set(mistakeNotebook.map((m) => m.subject.split('•')[0].trim()))].map((subj) => (
                          <button
                            key={subj}
                            type="button"
                            onClick={() => setMistakeSubjectFilter(subj)}
                            className={`px-2.5 py-1 rounded-lg font-bold border ${
                              mistakeSubjectFilter === subj ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200'
                            }`}
                          >
                            {subj}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={mistakeSearchQuery}
                        onChange={(e) => setMistakeSearchQuery(e.target.value)}
                        placeholder="Hata defterinde ara..."
                        className="px-2.5 py-1 rounded-lg border border-stone-300 bg-white text-xs w-48"
                      />
                    </div>
                  )}

                  {mistakeNotebook.length === 0 ? (
                    <div className="p-8 rounded-xl bg-[#FAF9F6] border border-dashed border-stone-300 text-center text-xs text-stone-500">
                      Henüz hata defterine eklenmiş yanlış soru bulunmuyor. Üretilen testleri çözüp <strong>"Testi Bitir & Puanla"</strong> dediğinizde yanlışlarınız otomatik buraya kaydedilir.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {mistakeNotebook
                        .filter((mq) => mistakeSubjectFilter === 'Tümü' || mq.subject.startsWith(mistakeSubjectFilter))
                        .filter(
                          (mq) =>
                            !mistakeSearchQuery.trim() ||
                            mq.questionText.toLowerCase().includes(mistakeSearchQuery.toLowerCase()) ||
                            mq.subject.toLowerCase().includes(mistakeSearchQuery.toLowerCase())
                        )
                        .map((mq, idx) => {
                          const retryChoice = mistakeNotebookAnswers[mq.id] || '';
                          return (
                            <div key={mq.id} className="p-4 rounded-xl border border-stone-200 bg-[#FAF9F6] space-y-2.5 text-xs">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-bold text-stone-900">
                                  {idx + 1}. {mq.subject}
                                </span>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const addIso = (d) => {
                                        const dt = new Date();
                                        dt.setDate(dt.getDate() + d);
                                        return dt.toISOString().slice(0, 10);
                                      };
                                      setSpacedItems((prev) => [
                                        {
                                          id: `sp-err-${Date.now()}`,
                                          topic: mq.subject,
                                          milestones: {
                                            day1: { iso: addIso(1), done: false },
                                            day5: { iso: addIso(5), done: false },
                                            day15: { iso: addIso(15), done: false },
                                            day30: { iso: addIso(30), done: false }
                                          }
                                        },
                                        ...prev
                                      ]);
                                      notify('Konu 1–5–15–30 tekrar döngüsüne eklendi!');
                                    }}
                                    className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold"
                                  >
                                    + 1-5-15-30 Tekrar
                                  </button>
                                  <span className="text-[10px] text-stone-400">{mq.savedDate}</span>
                                  <button
                                    type="button"
                                    onClick={() => setMistakeNotebook((prev) => prev.filter((item) => item.id !== mq.id))}
                                    className="text-stone-400 hover:text-rose-600"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                              <p className="text-stone-800 leading-relaxed">{mq.questionText}</p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                {(mq.options || []).map((opt) => {
                                  const isPicked = retryChoice === opt;
                                  const isRight = retryChoice && opt === mq.correctOption;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => setMistakeNotebookAnswers((prev) => ({ ...prev, [mq.id]: opt }))}
                                      className={`px-2.5 py-1.5 rounded border text-left transition ${
                                        isRight
                                          ? 'bg-emerald-700 text-white border-emerald-700 font-semibold'
                                          : isPicked
                                          ? 'bg-rose-600 text-white border-rose-600 font-semibold'
                                          : 'bg-white border-stone-200 text-stone-700 hover:border-stone-500'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                              {retryChoice && (
                                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-950">
                                  <strong>Doğru Cevap:</strong> {mq.correctOption} — {mq.solutionSteps}
                                </div>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              ) : activeTab === 'koc' ? (
                /* ÇÖZÜM KOÇU SEKMESİ */
                <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                    <span className="text-xs font-bold text-stone-900">Sokratik Kalem İzi Çözüm Koçu</span>
                    <div className="flex items-center gap-2">
                      <input
                        ref={coachFileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const proc = await compressImageFile(f);
                          setCoachImagePreview({ name: f.name, ...proc });
                          notify('Çözüm kâğıdı fotoğrafı koça eklendi.');
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => coachFileInputRef.current?.click()}
                        className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-bold flex items-center gap-1"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>{coachImagePreview ? coachImagePreview.name.slice(0, 16) : 'Çözüm Kâğıdı Yükle'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCoachMessages([
                            {
                              role: 'system',
                              text: 'Çözüm adımını yaz; cevabı doğrudan vermeden takıldığın noktayı ipucuyla birlikte çözelim.'
                            }
                          ])
                        }
                        className="text-[11px] text-stone-400 hover:text-rose-600 font-semibold"
                      >
                        Sohbeti Temizle
                      </button>
                    </div>
                  </div>
                  {activeReport?.twinQuestions?.[focusedQuestionIdx] && (
                    <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs space-y-1">
                      <div className="font-bold text-amber-900">
                        Aktif Soru Bağlamı • Soru {focusedQuestionIdx + 1} ({activeReport.twinQuestions[focusedQuestionIdx].subject})
                      </div>
                      <p className="text-stone-700 leading-relaxed">{activeReport.twinQuestions[focusedQuestionIdx].questionText}</p>
                    </div>
                  )}

                  <div className="space-y-2.5 max-h-64 overflow-y-auto">
                    {coachMessages.map((m, i) => (
                      <div
                        key={i}
                        className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                          m.role === 'system' ? 'bg-stone-900 text-stone-100' : 'bg-stone-100 text-stone-900 ml-8'
                        }`}
                      >
                        {m.text}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    {[
                      'İlk çözüm adımını söyler misin?',
                      'Bu soruda kullanmam gereken formülü hatırlatır mısın?',
                      'Benzer ama daha basit bir örnek verir misin?'
                    ].map((quickPrompt) => (
                      <button
                        key={quickPrompt}
                        type="button"
                        onClick={() => setCoachQuestion(quickPrompt)}
                        className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-emerald-50 border border-stone-200 text-stone-700 font-semibold"
                      >
                        + {quickPrompt}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleCoachSend} className="flex gap-2">
                    <input
                      type="text"
                      value={coachQuestion}
                      onChange={(e) => setCoachQuestion(e.target.value)}
                      placeholder="Takıldığın adımı yaz..."
                      className="flex-1 px-3.5 py-2 rounded-lg border border-stone-300 text-xs outline-none focus:border-stone-900"
                    />
                    <button
                      type="submit"
                      disabled={isCoachThinking}
                      className="px-4 py-2 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Gönder</span>
                    </button>
                  </form>
                </div>
              ) : !activeReport ? (
                /* HIZLI KONU RÖNTGENİ VİTRİNİ */
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-6">
                  <div className="text-center space-y-2 max-w-2xl mx-auto">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                      <Camera className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-stone-900">
                      Soru / Konu Fotoğrafı At: En Çok Yapılan 5 Hata & Sınavlarda Çıkabilecek 3 Can Alıcı Nokta
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      Çözüm yerine yapay zekâ yüklediğiniz görseldeki spesifik alt konuyu tespit edip o konuya özel <strong>5 somut hata tuzağını</strong> ve ÖSYM/MEB'in sevdiği <strong>3 can alıcı noktayı</strong> listeler.
                    </p>
                  </div>

                  <div
                    onClick={() => quickScanInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const droppedFile = e.dataTransfer?.files?.[0];
                      if (droppedFile) {
                        handleQuickTopicPhotoScan({ target: { files: [droppedFile] } });
                      }
                    }}
                    className="p-6 rounded-2xl border-2 border-dashed border-emerald-300 hover:border-emerald-700 bg-[#FAF9F6] hover:bg-emerald-50/30 cursor-pointer text-center space-y-2 transition-all"
                  >
                    <input
                      ref={quickScanInputRef}
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={handleQuickTopicPhotoScan}
                    />
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-xs">
                      <Upload className="w-4 h-4" />
                      <span>{isQuickScanning ? 'Görseldeki Alt Konu Taranıyor & Tuzaklar Çıkarılıyor...' : 'Soru Fotoğrafını Buraya Sürükle veya Seç'}</span>
                    </div>
                  </div>

                  {quickTopicScan && (
                    <div ref={printableQuickScanRef} className="p-5 rounded-2xl bg-[#FAF9F6] border border-emerald-200 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                        {quickTopicScan.previewUrl && (
                          <button
                            type="button"
                            onClick={() => setZoomedImageUrl(quickTopicScan.previewUrl)}
                            className="shrink-0"
                            title="Taranan Soruyu Büyüt"
                          >
                            <img
                              src={quickTopicScan.previewUrl}
                              alt="Taranan Soru"
                              className="w-12 h-12 rounded-xl object-cover border border-stone-300"
                            />
                          </button>
                        )}
                        <div className="flex-1 min-w-[200px]">
                          <div className="text-[11px] font-bold uppercase text-emerald-800">{quickTopicScan.detectedSubject}</div>
                          <input
                            type="text"
                            value={quickTopicScan.detectedTopic}
                            onChange={(e) => setQuickTopicScan({ ...quickTopicScan, detectedTopic: e.target.value })}
                            className="text-base font-bold text-stone-900 bg-transparent border-b border-dashed border-stone-300 focus:border-emerald-700 outline-none w-full"
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-2 no-print">
                          {quickTopicScan.isApiWarning ? (
                            <button
                              type="button"
                              onClick={() => setAuthModalOpen(true)}
                              className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5"
                            >
                              <Key className="w-3.5 h-3.5" />
                              <span>Gemini API Anahtarını Bağla</span>
                            </button>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  const addIso = (d) => {
                                    const dt = new Date();
                                    dt.setDate(dt.getDate() + d);
                                    return dt.toISOString().slice(0, 10);
                                  };
                                  setSpacedItems((prev) => [
                                    {
                                      id: `sp-scan-${Date.now()}`,
                                      topic: `${quickTopicScan.detectedSubject}: ${quickTopicScan.detectedTopic}`,
                                      milestones: {
                                        day1: { iso: addIso(1), done: false },
                                        day5: { iso: addIso(5), done: false },
                                        day15: { iso: addIso(15), done: false },
                                        day30: { iso: addIso(30), done: false }
                                      }
                                    },
                                    ...prev
                                  ]);
                                  notify('Konu 1–5–15–30. gün tekrar çizelgesine eklendi!');
                                }}
                                className="px-3 py-2 rounded-xl border border-emerald-400 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-1"
                              >
                                <Calendar className="w-3.5 h-3.5" />
                                <span>1–5–15–30 Tekrara Ekle</span>
                              </button>
                              <button
                                type="button"
                                disabled={isDownloadingPdf}
                                onClick={() => handleDownloadDirectPdf(printableQuickScanRef, 'Konu_Rontgeni_5Hata_3Nokta')}
                                className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>{isDownloadingPdf ? 'PDF Hazırlanıyor...' : 'Hızlı PDF İndir'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setScoreInputText(quickTopicScan.detectedTopic);
                                  runAnalysis('orta', {
                                    skipProfileCheck: true,
                                    workMode: 'manual',
                                    selectedSubject: quickTopicScan.detectedSubject,
                                    scoreInputText: quickTopicScan.detectedTopic,
                                    questionCount: 10
                                  });
                                }}
                                className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                              >
                                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Bu Konudan 10 İkiz Soru Üret →</span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-white border border-rose-200 space-y-2">
                          <div className="text-xs font-bold text-rose-800 flex items-center gap-1.5">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Bu Konuda En Çok Yapılan 5 Somut Hata Tuzağı</span>
                          </div>
                          <ul className="space-y-1.5 text-xs text-stone-700 leading-relaxed">
                            {quickTopicScan.commonMistakes.map((m, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="font-bold text-rose-700">{idx + 1}.</span>
                                <span>{m}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 rounded-xl bg-white border border-emerald-200 space-y-2">
                          <div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                            <Lightbulb className="w-4 h-4 text-amber-500" />
                            <span>ÖSYM / MEB’in En Sevdiği 3 Can Alıcı Nokta</span>
                          </div>
                          <ul className="space-y-2 text-xs text-stone-700 leading-relaxed">
                            {quickTopicScan.criticalExamPoints.map((pt, idx) => (
                              <li key={idx} className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100">
                                <strong>Altın Nokta {idx + 1}:</strong> {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* AKTİF A4 PDF FASİKÜL & TEST ÇÖZÜM EKRANI */
                <>
                  <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-3 no-print">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs text-stone-500 font-medium flex flex-wrap items-center gap-1.5">
                          <span>
                            {studentName || 'Öğrenci'} ({schoolName || 'Kurum'}) • {examGroup} •{' '}
                            <strong className="text-emerald-800">{selectedSubject}</strong>
                          </span>
                          {generationEngineLabel && (
                            <span className="px-2 py-0.5 rounded bg-stone-100 border border-stone-200 text-[10px] font-bold text-stone-700">
                              {generationEngineLabel}
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-bold text-stone-900">Kişiye Özel Yeni Nesil İkiz Soru Fasikülü ({totalQ} Soru)</div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-xs font-mono font-bold">
                          <Clock className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{formattedTimer}</span>
                          {!isUntimedMode && (
                            <>
                              <button type="button" onClick={() => setIsTimerRunning(!isTimerRunning)} title="Başlat / Duraklat">
                                {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setIsTimerRunning(false);
                                  setTimerSeconds(totalQ * 120);
                                }}
                                title="Süreyi Sıfırla"
                              >
                                <RotateCcw className="w-3 h-3" />
                              </button>
                            </>
                          )}
                          <button
                            type="button"
                            onClick={() => setIsUntimedMode(!isUntimedMode)}
                            className="text-[10px] font-sans px-1.5 py-0.5 rounded bg-white border"
                          >
                            {isUntimedMode ? 'Süreli' : 'Süresiz'}
                          </button>
                          {!isUntimedMode && (
                            <label className="hidden sm:inline-flex items-center gap-1 font-sans text-[10px] font-semibold text-stone-600 cursor-pointer ml-1">
                              <input
                                type="checkbox"
                                checked={autoSubmitOnTimeout}
                                onChange={(e) => setAutoSubmitOnTimeout(e.target.checked)}
                                className="accent-emerald-700"
                              />
                              <span>Oto-Bitir</span>
                            </label>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setA4TwoColumnMode(!a4TwoColumnMode)}
                          className="px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center gap-1.5"
                        >
                          <Columns className="w-3.5 h-3.5" />
                          <span>{a4TwoColumnMode ? 'Çift Sütun' : 'Tek Sütun'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setFocusSingleQuestionMode(!focusSingleQuestionMode)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 ${
                            focusSingleQuestionMode ? 'bg-amber-100 border-amber-400 text-amber-950' : 'border-stone-200 text-stone-700'
                          }`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{focusSingleQuestionMode ? 'Tüm Sorular' : 'Odaklanarak Çöz'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPdfIncludeAnswerKey(!pdfIncludeAnswerKey)}
                          className="px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center gap-1.5"
                        >
                          {pdfIncludeAnswerKey ? <Eye className="w-3.5 h-3.5 text-emerald-700" /> : <EyeOff className="w-3.5 h-3.5 text-stone-400" />}
                          <span>{pdfIncludeAnswerKey ? 'Öğretmen Nüshası' : 'Öğrenci Nüshası'}</span>
                        </button>

                        <button
                          type="button"
                          disabled={isDownloadingPdf}
                          onClick={() => handleDownloadDirectPdf(printableAreaRef, 'Analiz_Fasikul')}
                          className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{isDownloadingPdf ? 'PDF Hazırlanıyor...' : 'Analiz & Testi PDF İndir'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 text-xs">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-semibold text-stone-700">
                          İşaretlenen: <strong>{answeredCount}</strong> / {totalQ}
                        </span>
                        <span className="hidden md:inline text-[11px] text-stone-400">
                          Kısayol: A–E şık • ← → soru geçişi
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const anyOpen = Object.values(openSolutions).some(Boolean);
                            if (anyOpen) {
                              setOpenSolutions({});
                            } else {
                              const all = {};
                              (activeReport?.twinQuestions || []).forEach((q) => {
                                all[q.id] = true;
                              });
                              setOpenSolutions(all);
                            }
                          }}
                          className="text-[11px] font-semibold text-emerald-700 hover:underline"
                        >
                          {Object.values(openSolutions).some(Boolean) ? 'Tüm Çözümleri Gizle' : 'Tüm Çözümleri Aç'}
                        </button>
                        {isExamSubmitted && (
                          <>
                            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                              {correctCount}D • {wrongCount}Y → {calculatedNet} Net (%{successPercent} Başarı)
                            </span>
                            <div className="flex items-center gap-1">
                              {[
                                ['all', 'Tümü'],
                                ['wrong_blank', 'Sadece Yanlış & Boşlar']
                              ].map(([k, lbl]) => (
                                <button
                                  key={k}
                                  type="button"
                                  onClick={() => setExamResultFilter(k)}
                                  className={`px-2 py-0.5 rounded text-[11px] font-bold border ${
                                    examResultFilter === k ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-600 border-stone-200'
                                  }`}
                                >
                                  {lbl}
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {!isExamSubmitted ? (
                          <button
                            type="button"
                            onClick={() => {
                              setIsExamSubmitted(true);
                              setIsTimerRunning(false);
                              setShowAnswerKey(true);
                              const wrongQs = activeReport.twinQuestions.filter(
                                (q) => selectedQuestionChoices[q.id] && selectedQuestionChoices[q.id] !== q.correctOption
                              );
                              if (wrongQs.length > 0) {
                                setMistakeNotebook((prev) => [
                                  ...wrongQs.map((wq) => ({
                                    ...wq,
                                    id: `mistake-${Date.now()}-${wq.id}`,
                                    savedDate: new Date().toLocaleDateString('tr-TR')
                                  })),
                                  ...prev
                                ]);
                              }
                              notify(
                                wrongQs.length > 0
                                  ? `Test değerlendirildi! ${wrongQs.length} yanlış soru Hata Defterim sekmesine eklendi.`
                                  : 'Tebrikler! Tüm işaretlenen sorular doğru!'
                              );
                            }}
                            className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white font-semibold flex items-center gap-1.5"
                          >
                            <Award className="w-3.5 h-3.5" />
                            <span>Testi Bitir & Puanla</span>
                          </button>
                        ) : (
                          <>
                            {wrongCount > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const wrongTopics = activeReport.twinQuestions
                                    .filter((q) => selectedQuestionChoices[q.id] && selectedQuestionChoices[q.id] !== q.correctOption)
                                    .map((q) => q.subject)
                                    .join(', ');
                                  runAnalysis('orta', {
                                    skipProfileCheck: true,
                                    workMode: 'manual',
                                    scoreInputText: `Yanlış Yapılan Kazanımlardan İkiz Telafi: ${wrongTopics}`,
                                    questionCount: Math.min(10, Math.max(6, wrongCount * 2))
                                  });
                                }}
                                className="px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-bold flex items-center gap-1"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Yanlışlarımdan İkiz Telafi Testi Üret</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                const keptRight = {};
                                (activeReport?.twinQuestions || []).forEach((q) => {
                                  if (selectedQuestionChoices[q.id] === q.correctOption) {
                                    keptRight[q.id] = q.correctOption;
                                  }
                                });
                                setSelectedQuestionChoices(keptRight);
                                setExamResultFilter('all');
                                setIsExamSubmitted(false);
                                setShowAnswerKey(false);
                              }}
                              className="px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 text-amber-950 font-semibold"
                            >
                              Sadece Yanlışları Tekrar Çöz
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedQuestionChoices({});
                                setExamResultFilter('all');
                                setIsExamSubmitted(false);
                                setShowAnswerKey(false);
                              }}
                              className="px-3 py-1.5 rounded-lg border border-stone-300 text-stone-700 font-semibold flex items-center gap-1"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Tekrar Çöz</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {isExamSubmitted && (
                      <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <strong>Sınav Performans Özeti:</strong> {totalQ} soruda {correctCount} doğru, {wrongCount} yanlış ile{' '}
                          <strong>%{successPercent}</strong> başarı sağladınız ({calculatedNet} Net).
                        </div>
                        <span className="text-[11px] font-semibold text-emerald-800">
                          {successPercent >= 80
                            ? 'Harika gidiyorsun! Zorluk seviyesini bir kademe artırabilirsin.'
                            : 'Yanlış yaptığın sorular Hata Defterim sekmesine aktarıldı; ikiz testle pekiştir.'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Odaklanarak Çöz Modu İleri / Geri & Soru Numarası Gezgini */}
                  {focusSingleQuestionMode && totalQ > 0 && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs no-print">
                      <button
                        type="button"
                        disabled={focusedQuestionIdx === 0}
                        onClick={() => setFocusedQuestionIdx((p) => Math.max(0, p - 1))}
                        className="px-3 py-1.5 rounded-lg bg-white border border-stone-300 font-bold disabled:opacity-40"
                      >
                        ← Önceki Soru
                      </button>
                      <div className="flex flex-wrap gap-1">
                        {activeReport.twinQuestions.map((q, i) => (
                          <button
                            key={`nav-${q.id}`}
                            type="button"
                            onClick={() => setFocusedQuestionIdx(i)}
                            className={`w-7 h-7 rounded-lg font-bold border ${
                              focusedQuestionIdx === i
                                ? 'bg-stone-900 text-white border-stone-900'
                                : selectedQuestionChoices[q.id]
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                                : 'bg-white text-stone-700 border-stone-200'
                            }`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        disabled={focusedQuestionIdx >= totalQ - 1}
                        onClick={() => setFocusedQuestionIdx((p) => Math.min(totalQ - 1, p + 1))}
                        className="px-3 py-1.5 rounded-lg bg-white border border-stone-300 font-bold disabled:opacity-40"
                      >
                        Sonraki Soru →
                      </button>
                    </div>
                  )}

                  {/* A4 YAZDIRILABİLİR BELGE ALANI */}
                  <div ref={printableAreaRef} className="bg-white p-6 rounded-2xl border border-stone-200 print-sheet space-y-6">
                    <div className="border-b-2 border-stone-900 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                          {schoolName || 'ANALİZMATİK ÖLÇME DEĞERLENDİRME'}
                        </div>
                        <h3 className="text-lg font-bold text-stone-900">
                          KİŞİSELLEŞTİRİLMİŞ ÖLÇME DEĞERLENDİRME RAPORU
                        </h3>
                        <div className="text-xs text-stone-600 mt-1">
                          Öğrenci: <strong>{studentName || 'Öğrenci'}</strong> • {examGroup} • {selectedSubject} • Süre: {totalQ * 2} Dk
                        </div>
                      </div>

                      <div className="border border-stone-300 rounded-lg p-2.5 bg-[#FAF9F6] text-[10px] shrink-0">
                        <div className="font-bold text-stone-700 text-center border-b border-stone-200 pb-1 mb-1.5">
                          OPTİK FORM ({optikLetters.join('–')})
                        </div>
                        <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                          {activeReport.twinQuestions.map((q, i) => {
                            const pickedLetter = (selectedQuestionChoices[q.id] || '').slice(0, 1);
                            const correctLetter = (q.correctOption || '').slice(0, 1);
                            return (
                              <div key={`opt-${q.id}`} className="flex items-center gap-1">
                                <span className="w-4 font-bold text-stone-600">{i + 1}.</span>
                                {optikLetters.map((ltr, lIdx) => {
                                  const isSel = pickedLetter === ltr;
                                  const isKey = isExamSubmitted && correctLetter === ltr;
                                  return (
                                    <button
                                      key={ltr}
                                      type="button"
                                      onClick={() => {
                                        if (isExamSubmitted) return;
                                        const targetOpt = q.options?.[lIdx];
                                        if (targetOpt) {
                                          setSelectedQuestionChoices((prev) => ({
                                            ...prev,
                                            [q.id]: prev[q.id] === targetOpt ? '' : targetOpt
                                          }));
                                        }
                                      }}
                                      className={`w-4 h-4 sm:w-3.5 sm:h-3.5 rounded-full inline-flex items-center justify-center border text-[8px] font-bold transition ${
                                        isKey
                                          ? 'bg-emerald-700 text-white border-emerald-700'
                                          : isSel
                                          ? 'bg-stone-900 text-white border-stone-900'
                                          : 'border-stone-400 text-stone-600 hover:border-emerald-700'
                                      }`}
                                    >
                                      {ltr}
                                    </button>
                                  );
                                })}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {activeReport.showPhotoErrorBox && (
                      <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-stone-800 leading-relaxed">
                        <div className="font-bold text-amber-950 mb-1">
                          Test Fotoğrafından Tespit Edilen Hatalar & Çözüm Açıklamaları
                        </div>
                        <p>{activeReport.studentSummary.gapAnalysis}</p>
                      </div>
                    )}

                    <div
                      className={`grid gap-5 ${
                        focusSingleQuestionMode ? 'grid-cols-1' : a4TwoColumnMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {activeReport.twinQuestions
                        .map((q, idx) => ({ q, idx }))
                        .filter(({ idx }) => (!focusSingleQuestionMode ? true : idx === focusedQuestionIdx))
                        .filter(({ q }) => {
                          if (!isExamSubmitted || examResultFilter === 'all') return true;
                          const picked = selectedQuestionChoices[q.id] || '';
                          return !picked || picked !== q.correctOption;
                        })
                        .map(({ q, idx }) => {
                          const pickedOption = selectedQuestionChoices[q.id] || '';
                          const isFocusedCard = focusedQuestionIdx === idx;
                          const isWrongCard = isExamSubmitted && pickedOption && pickedOption !== q.correctOption;
                          const isSolutionOpen = !!openSolutions[q.id] || isExamSubmitted;
                          return (
                            <div
                              key={q.id}
                              ref={(el) => {
                                questionCardRefs.current[idx] = el;
                              }}
                              onClick={() => setFocusedQuestionIdx(idx)}
                              className={`p-4 rounded-xl border bg-[#FAF9F6] space-y-2.5 break-inside-avoid transition ${
                                isWrongCard
                                  ? 'border-rose-400 ring-1 ring-rose-300'
                                  : isFocusedCard
                                  ? 'border-emerald-600 ring-1 ring-emerald-600/30'
                                  : 'border-stone-200'
                              }`}
                            >
                              <div className="flex items-center justify-between text-[11px] gap-2">
                                <span className="font-bold text-stone-900">Soru {idx + 1}</span>
                                <div className="flex items-center gap-1.5">
                                  <span className="px-1.5 py-0.5 rounded bg-stone-200/70 text-stone-700 text-[10px] font-bold">
                                    {q.difficulty || 'Yeni Nesil'}
                                  </span>
                                  <span className="text-stone-500 font-medium">{q.subject}</span>
                                </div>
                              </div>

                              {q.croppedDiagramUrl ? (
                                <div className="p-2 rounded-lg bg-white border border-stone-200 space-y-1 text-center">
                                  <img
                                    src={q.croppedDiagramUrl}
                                    alt="Soru Şekli"
                                    className="max-h-44 mx-auto rounded object-contain"
                                  />
                                  {q.diagramCaption && (
                                    <div className="text-[10px] font-bold text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded">
                                      {q.diagramCaption}
                                    </div>
                                  )}
                                </div>
                              ) : (
                                q.svgVisual && (
                                  <div
                                    className="p-2 rounded-lg bg-white border border-stone-200 flex items-center justify-center"
                                    dangerouslySetInnerHTML={{ __html: q.svgVisual }}
                                  />
                                )
                              )}

                              <p
                                className={`text-stone-800 ${
                                  focusSingleQuestionMode ? 'text-sm sm:text-base leading-loose' : 'text-xs sm:text-sm leading-relaxed'
                                }`}
                              >
                                {renderHighlightedText(q.questionText, errorReasonTag === 'Dikkat Hatası')}
                              </p>

                              <div className="grid grid-cols-1 gap-1.5 pt-1">
                                {q.options.map((opt) => {
                                  const isPicked = pickedOption === opt;
                                  const isCorrectOpt = isExamSubmitted && opt === q.correctOption;
                                  const isWrongPicked = isExamSubmitted && isPicked && opt !== q.correctOption;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (isExamSubmitted) return;
                                        if (!isTimerRunning && !isUntimedMode) setIsTimerRunning(true);
                                        setSelectedQuestionChoices((prev) => ({
                                          ...prev,
                                          [q.id]: prev[q.id] === opt ? '' : opt
                                        }));
                                      }}
                                      className={`px-2.5 py-1.5 rounded border text-xs text-left transition-colors ${
                                        isCorrectOpt
                                          ? 'bg-emerald-700 text-white border-emerald-700 font-semibold'
                                          : isWrongPicked
                                          ? 'bg-rose-600 text-white border-rose-600 font-semibold'
                                          : isPicked
                                          ? 'bg-stone-900 text-white border-stone-900 font-semibold'
                                          : 'bg-white border-stone-200 text-stone-700 hover:border-emerald-600'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>

                              {errorReasonTag === 'İşlem Hatası' && (
                                <textarea
                                  rows={2}
                                  value={scratchNotes[q.id] || ''}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => setScratchNotes((prev) => ({ ...prev, [q.id]: e.target.value }))}
                                  placeholder="Ara işlem notun..."
                                  className="w-full px-2.5 py-1.5 rounded border border-dashed border-stone-300 bg-white text-[11px] no-print"
                                />
                              )}

                              <div className="pt-1 flex items-center justify-between text-[11px] no-print">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
                                  }}
                                  className="text-emerald-700 font-semibold hover:underline"
                                >
                                  {isSolutionOpen ? 'Çözümü Gizle' : 'Çözümü Gör'}
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setFocusedQuestionIdx(idx);
                                    setCoachQuestion(`Soru ${idx + 1} için ilk çözüm ipucunu verir misin?`);
                                    setActiveTab('koc');
                                  }}
                                  className="text-stone-500 hover:text-stone-900 font-semibold"
                                >
                                  Koça Sor →
                                </button>
                              </div>

                              {isSolutionOpen && (
                                <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-[11px] text-emerald-950">
                                  <strong>Doğru Cevap:</strong> {q.correctOption} — {q.solutionSteps}
                                </div>
                              )}
                            </div>
                          );
                        })}
                    </div>

                    {pdfIncludeAnswerKey && (
                      <div className="pt-5 border-t border-dashed border-stone-300 page-break space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                            Cevap Anahtarı & Kazanım Özeti
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowAnswerKey(!showAnswerKey)}
                            className="text-xs font-semibold text-emerald-700 hover:underline no-print"
                          >
                            {showAnswerKey ? 'Cevap Anahtarını Gizle' : 'Cevap Anahtarını Göster'}
                          </button>
                        </div>

                        {showAnswerKey && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {activeReport.twinQuestions.map((q, idx) => (
                              <div
                                key={`ans-${q.id}`}
                                className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1 break-inside-avoid"
                              >
                                <div className="flex items-center justify-between font-bold text-stone-900">
                                  <span>Soru {idx + 1}</span>
                                  <span className="text-emerald-700">{q.correctOption}</span>
                                </div>
                                <p className="text-stone-600">
                                  <strong>Tuzak:</strong> {q.distractorTrap}
                                </p>
                                <p className="text-stone-700">
                                  <strong>Çözüm:</strong> {q.solutionSteps}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-500">
                      <span>
                        AnalizMatik Kişiselleştirilmiş Ölçme Değerlendirme • {studentName || 'Öğrenci'} ({schoolName || 'Kurum'})
                      </span>
                      <span>
                        {examGroup} • {selectedSubject} • {new Date().toLocaleDateString('tr-TR')}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. ÜCRETSİZ PUAN & HEDEF NET ARTIŞ ROBOTU (LGS & YKS TYT+AYT+OBP)
      ===================================================================== */}
      <section id="puan-robotu" className="py-14 bg-white border-y border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
                Hedefine Ulaşmak İçin En Akıllı Net Dağılımını Öğren
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                Mevcut netlerini ve hedef puanını gir; en hızlı net artışı sağlayacağın dersleri ve gün gün başlangıç programını çıkaralım.
              </p>
            </div>

            <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl w-fit text-xs font-bold">
              <button
                type="button"
                onClick={() => handleSelectCalcExamType('LGS')}
                className={`px-3.5 py-2 rounded-lg transition ${
                  calcExamType === 'LGS' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                8. Sınıf LGS
              </button>
              <button
                type="button"
                onClick={() => handleSelectCalcExamType('TYT')}
                className={`px-3.5 py-2 rounded-lg transition ${
                  calcExamType === 'TYT' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                YKS (TYT + AYT)
              </button>
            </div>
          </div>

          {calcExamType === 'TYT' && (
            <div className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-stone-700 mr-1">Alan / Bölüm Seçimi:</span>
                {['Sayısal', 'Eşit Ağırlık', 'Sözel', 'Dil'].map((track) => (
                  <button
                    key={track}
                    type="button"
                    onClick={() => handleSelectFieldTrack(track)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition ${
                      calcFieldTrack === track ? 'bg-emerald-700 text-white' : 'bg-white border border-stone-300 text-stone-700'
                    }`}
                  >
                    {track}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <label className="font-semibold text-stone-600">OBP (50–100):</label>
                <input
                  type="number"
                  min={50}
                  max={100}
                  value={calcObpScore}
                  onChange={(e) => setCalcObpScore(e.target.value)}
                  className="w-16 px-2 py-1 rounded-lg border border-stone-300 bg-white font-bold text-center"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-4">
              <div className="space-y-2">
                {calcExamType === 'TYT' && (
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">1. Oturum: TYT Netleri</div>
                )}
                {Object.entries(calcInputs).map(([key, item]) => (
                  <div key={key} className="grid grid-cols-12 items-center gap-2 text-xs bg-white p-2.5 rounded-xl border border-stone-200">
                    <span className="col-span-5 font-bold text-stone-800">{item.label}</span>
                    <div className="col-span-3 flex items-center gap-1">
                      <span className="text-[10px] text-emerald-700 font-bold">D:</span>
                      <input
                        type="number"
                        min={0}
                        max={item.max}
                        value={item.d}
                        onChange={(e) => {
                          const nextD = Math.min(item.max, Math.max(0, Number(e.target.value) || 0));
                          const cappedY = Math.min(item.y, item.max - nextD);
                          setCalcInputs((prev) => ({
                            ...prev,
                            [key]: { ...prev[key], d: nextD, y: cappedY }
                          }));
                        }}
                        className="w-full px-1.5 py-1 rounded border border-stone-300 text-center font-bold"
                      />
                    </div>
                    <div className="col-span-3 flex items-center gap-1">
                      <span className="text-[10px] text-rose-700 font-bold">Y:</span>
                      <input
                        type="number"
                        min={0}
                        max={item.max - item.d}
                        value={item.y}
                        onChange={(e) => {
                          const nextY = Math.min(item.max - item.d, Math.max(0, Number(e.target.value) || 0));
                          setCalcInputs((prev) => ({
                            ...prev,
                            [key]: { ...prev[key], y: nextY }
                          }));
                        }}
                        className="w-full px-1.5 py-1 rounded border border-stone-300 text-center font-bold"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {calcExamType === 'TYT' && (
                <div className="space-y-2 pt-2 border-t border-stone-200">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                    2. Oturum: {calcFieldTrack === 'Dil' ? 'YDT' : `AYT (${calcFieldTrack})`} Netleri
                  </div>
                  {Object.entries(calcAytInputs).map(([key, item]) => {
                    const rowNet = Math.max(0, Number(item.d || 0) - Number(item.y || 0) * 0.25);
                    return (
                      <div key={key} className="grid grid-cols-12 items-center gap-1.5 text-xs bg-white p-2.5 rounded-xl border border-emerald-200">
                        <span className="col-span-5 font-bold text-stone-800 truncate">{item.label}</span>
                        <div className="col-span-3 flex items-center gap-1">
                          <span className="text-[10px] text-emerald-700 font-bold">D:</span>
                          <input
                            type="number"
                            min={0}
                            max={item.max}
                            value={item.d}
                            onChange={(e) => {
                              const nextD = Math.min(item.max, Math.max(0, Number(e.target.value) || 0));
                              const cappedY = Math.min(item.y, item.max - nextD);
                              setCalcAytInputs((prev) => ({
                                ...prev,
                                [key]: { ...prev[key], d: nextD, y: cappedY }
                              }));
                            }}
                            className="w-full px-1.5 py-1 rounded border border-stone-300 text-center font-bold"
                          />
                        </div>
                        <div className="col-span-2 flex items-center gap-1">
                          <span className="text-[10px] text-rose-700 font-bold">Y:</span>
                          <input
                            type="number"
                            min={0}
                            max={item.max - item.d}
                            value={item.y}
                            onChange={(e) => {
                              const nextY = Math.min(item.max - item.d, Math.max(0, Number(e.target.value) || 0));
                              setCalcAytInputs((prev) => ({
                                ...prev,
                                [key]: { ...prev[key], y: nextY }
                              }));
                            }}
                            className="w-full px-1 py-1 rounded border border-stone-300 text-center font-bold"
                          />
                        </div>
                        <span className="col-span-2 text-right font-extrabold text-emerald-800 text-[11px]">
                          {rowNet.toFixed(2).replace('.', ',')}N
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-stone-700">Hedef Puan:</label>
                  <button
                    type="button"
                    onClick={() => {
                      setCalcInputs((prev) => {
                        const next = {};
                        Object.entries(prev).forEach(([k, v]) => {
                          next[k] = { ...v, d: 0, y: 0 };
                        });
                        return next;
                      });
                      setCalcAytInputs((prev) => {
                        const next = {};
                        Object.entries(prev).forEach(([k, v]) => {
                          next[k] = { ...v, d: 0, y: 0 };
                        });
                        return next;
                      });
                    }}
                    className="text-[11px] text-stone-400 hover:text-rose-600 font-semibold"
                  >
                    Sıfırla
                  </button>
                </div>
                <div className="flex items-center gap-1.5">
                  {calcExamType === 'LGS' && (
                    <select
                      onChange={(e) => {
                        if (e.target.value) setCalcTargetScore(e.target.value);
                      }}
                      value=""
                      className="px-2 py-1.5 rounded-lg border border-stone-300 bg-white text-[11px] font-semibold text-stone-700"
                    >
                      <option value="">Hedef Lise Seç...</option>
                      <option value="490">Kabataş / İstanbul Erkek (490+ • %0,1)</option>
                      <option value="475">Ankara / İzmir Fen Lisesi (475+ • %0,6)</option>
                      <option value="455">Proje Anadolu Lisesi (455+ • %2,0)</option>
                      <option value="425">Nitelikli Anadolu Lisesi (425+ • %5,5)</option>
                    </select>
                  )}
                  <input
                    type="text"
                    value={calcTargetScore}
                    onChange={(e) => setCalcTargetScore(e.target.value)}
                    className="w-20 px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-xs font-bold text-center"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAnalyzeNetBoost}
                  disabled={isCalculatingBoost}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
                >
                  Net Artış Reçetesi Çıkar
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {!netBoostReport ? (
                <div className="p-8 rounded-2xl bg-[#FAF9F6] border border-dashed border-stone-300 text-center text-xs text-stone-500">
                  Sol taraftan doğru-yanlış sayılarınızı girip <strong>"Net Artış Reçetesi Çıkar"</strong> butonuna basın; yapay zekâ hangi dersten kaç net artırmanız gerektiğini çıkarsın.
                </div>
              ) : (
                <div ref={printableBoostRef} className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200 pb-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase text-emerald-800">
                        {calcExamType === 'TYT'
                          ? `${calcFieldTrack} Yerleştirme Puanı (TYT + AYT + OBP)`
                          : 'Hesaplanan Tahmini LGS Puanı'}
                      </div>
                      <div className="text-2xl font-extrabold text-stone-900">
                        {calcExamType === 'TYT' ? netBoostReport.placementScore : netBoostReport.currentScore} Puan{' '}
                        <span className="text-xs font-semibold text-stone-500">
                          {calcExamType === 'TYT'
                            ? `(TYT Ham: ${netBoostReport.pureTytScore} Puan • ${calcFieldTrack} Ham: ${netBoostReport.currentScore} + OBP: ${netBoostReport.obpBonus})`
                            : `(${netBoostReport.totalNet} Net)`}
                        </span>
                      </div>
                      {calcExamType === 'TYT' && (
                        <div className="text-xs font-bold text-stone-700 mt-0.5">
                          Net Özeti: TYT <strong>{netBoostReport.tytNetStr}</strong> Net + AYT <strong>{netBoostReport.aytNetStr}</strong> Net ={' '}
                          <span className="text-emerald-800">{netBoostReport.totalNet} Toplam YKS Neti</span>
                        </div>
                      )}
                      {calcExamType === 'LGS' && (
                        <div className="text-[11px] font-semibold text-emerald-900 mt-0.5">
                          Hedef Yüzdelik Dilim Karşılığı: {netBoostReport.lgsPercentile}
                        </div>
                      )}
                      {calcExamType === 'TYT' && (
                        <div className="text-[11px] font-semibold text-emerald-900 mt-0.5">
                          Tahmini Hedef Program Bandı: {netBoostReport.yksProgramBand}
                        </div>
                      )}
                    </div>
                    <div className="text-right space-y-1">
                      <div className="text-[11px] font-semibold text-stone-500">Hedef: {netBoostReport.targetScore}</div>
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold">
                        Hedefe Kalan: +{netBoostReport.neededNet} Net
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-800 leading-relaxed bg-white p-3 rounded-xl border border-emerald-100">
                    {netBoostReport.headlineSummary}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {netBoostReport.distribution.map((d) => (
                      <div key={d.key} className="p-2.5 rounded-xl bg-white border border-stone-200 text-xs">
                        <div className="font-bold text-stone-900">{d.label}</div>
                        <div className="text-[11px] text-stone-500">
                          Mevcut: {d.net.toFixed(2).replace('.', ',')} → Hedef:{' '}
                          <strong className="text-emerald-700">{d.targetSubjNet.toFixed(2).replace('.', ',')}</strong>
                        </div>
                        {d.addNet > 0 && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[10px] font-bold">
                            +{d.addNet} Net Artış
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 no-print">
                    <button
                      type="button"
                      onClick={() => handleDownloadDirectPdf(printableBoostRef, 'Net_Artis_Recetesi')}
                      className="py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Reçeteyi PDF İndir</span>
                    </button>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `AnalizMatik ${calcExamType} Net Artış Reçetem:\n• Mevcut: ${netBoostReport.totalNet} Net (${calcExamType === 'TYT' ? netBoostReport.placementScore : netBoostReport.currentScore} Puan)\n• Hedef: ${netBoostReport.targetScore} Puan (+${netBoostReport.neededNet} Net)\n• ${netBoostReport.headlineSummary}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2 rounded-xl border border-emerald-400 bg-white hover:bg-emerald-50 text-emerald-900 text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp’ta Paylaş</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const weakest = [...netBoostReport.distribution].sort((a, b) => b.addNet - a.addNet)[0];
                        setExamHistoryRecords((prev) => [
                          ...prev,
                          {
                            id: `ex-calc-${Date.now()}`,
                            title: `${calcExamType} Simülasyon (${new Date().toLocaleDateString('tr-TR')})`,
                            net: parseFloat(netBoostReport.totalNet.replace(',', '.')) || 0,
                            weakTopic: weakest ? `${weakest.label} (+${weakest.addNet} Hedef)` : 'Genel Tekrar',
                            date: new Date().toLocaleDateString('tr-TR')
                          }
                        ]);
                        notify('Mevcut netler 5+ Deneme Analizi Havuzuna aktarıldı!');
                      }}
                      className="py-2 rounded-xl border border-emerald-400 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-bold"
                    >
                      + Deneme Havuzuna Kaydet
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCustomPlanDays(netBoostReport.dayByDayPlan);
                      setActiveTab('program');
                      scrollToSection('canli-analiz');
                      notify('Net artış hedeflerine göre 7 günlük program oluşturuldu!');
                    }}
                    className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-bold no-print"
                  >
                    Haydi İlk Adımı Atıp Bu Eksiklere Göre Gün Gün Program Yapalım →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ÇIKMIŞ SORU FREKANS ARŞİVİ
      ===================================================================== */}
      <section id="soru-matrisi" className="py-14 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-stone-900">MEB / ÖSYM & 2026 Maarif Çıkmış Soru İkiz Test Üreticisi</h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                Tek konu seçebilir veya birden fazla konuyu işaretleyip karma ikiz test üretebilirsiniz.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {selectedMatrixTopics.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => setSelectedMatrixTopics([])}
                    className="px-2.5 py-2 rounded-xl border border-stone-300 bg-white text-stone-700 text-xs font-bold"
                  >
                    Temizle
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const targetGrade = selectedMatrixExam.includes('LGS')
                        ? '8. Sınıf (LGS)'
                        : selectedMatrixExam.includes('9. Sınıf')
                        ? '9. Sınıf (Maarif Modeli)'
                        : selectedMatrixExam.includes('10. Sınıf')
                        ? '10. Sınıf (Maarif Modeli)'
                        : selectedMatrixExam.includes('11. Sınıf')
                        ? '11. Sınıf (Maarif Modeli)'
                        : '12. Sınıf (Maarif Modeli / YKS)';
                      setExamGroup(targetGrade);
                      setSelectedSubject('Matematik');
                      const combinedTopics = selectedMatrixTopics.join(', ');
                      setScoreInputText(`Karma Çıkmış Soru İkizi Konuları: ${combinedTopics}`);
                      runAnalysis('orta', {
                        skipProfileCheck: true,
                        workMode: 'manual',
                        examGroup: targetGrade,
                        selectedSubject: 'Matematik',
                        scoreInputText: `Karma Çıkmış Soru İkizi Konuları: ${combinedTopics}`,
                        questionCount: 15
                      });
                      scrollToSection('canli-analiz');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
                  >
                    Seçili {selectedMatrixTopics.length} Konudan 15 Soruluk Karma Test Üret →
                  </button>
                </>
              )}
              <input
                type="text"
                value={matrixSearch}
                onChange={(e) => setMatrixSearch(e.target.value)}
                placeholder="Konu ara..."
                className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs w-full sm:w-56"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {Object.keys(EXAM_TOPIC_MATRIX).map((exam) => (
              <button
                key={exam}
                onClick={() => setSelectedMatrixExam(exam)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedMatrixExam === exam
                    ? 'bg-stone-900 text-white'
                    : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900'
                }`}
              >
                {exam}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMatrixTopics.map((item) => {
              const isChecked = selectedMatrixTopics.includes(item.topic);
              return (
                <div
                  key={item.topic}
                  className={`p-5 rounded-2xl bg-white border flex flex-col justify-between space-y-4 transition ${
                    isChecked ? 'border-emerald-600 ring-1 ring-emerald-600/20' : 'border-stone-200'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() =>
                            setSelectedMatrixTopics((prev) =>
                              isChecked ? prev.filter((t) => t !== item.topic) : [...prev, item.topic]
                            )
                          }
                          className="mt-1 accent-emerald-700"
                        />
                        <h3 className="text-sm font-bold text-stone-900">{item.topic}</h3>
                      </label>
                      <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded shrink-0">
                        {item.totalCount} Soru
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">{item.recurringPattern}</p>
                    <div className="p-3 rounded-lg bg-[#FAF9F6] text-xs text-stone-700 border border-stone-100">
                      <strong>Örnek İkiz Kalıp:</strong> {item.sampleCloneQuestion}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const targetGrade = selectedMatrixExam.includes('LGS')
                        ? '8. Sınıf (LGS)'
                        : selectedMatrixExam.includes('9. Sınıf')
                        ? '9. Sınıf (Maarif Modeli)'
                        : selectedMatrixExam.includes('10. Sınıf')
                        ? '10. Sınıf (Maarif Modeli)'
                        : selectedMatrixExam.includes('11. Sınıf')
                        ? '11. Sınıf (Maarif Modeli)'
                        : '12. Sınıf (Maarif Modeli / YKS)';
                      setExamGroup(targetGrade);
                      setSelectedSubject('Matematik');
                      setScoreInputText(`${item.topic}\n${item.recurringPattern}`);
                      runAnalysis('orta', {
                        skipProfileCheck: true,
                        workMode: 'manual',
                        examGroup: targetGrade,
                        selectedSubject: 'Matematik',
                        scoreInputText: `${item.topic}\n${item.recurringPattern}`,
                        questionCount: 10
                      });
                      scrollToSection('canli-analiz');
                    }}
                    className="w-full py-2 rounded-lg border border-stone-300 hover:bg-stone-900 hover:text-white text-stone-800 text-xs font-semibold transition-colors"
                  >
                    Bu Konudan 10 İkiz Soru Üret
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. ÜYELİK PAKETLERİ & VELİ GÜVEN ROZETLERİ
      ===================================================================== */}
      <section id="paketler" className="py-14 bg-white border-t border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-lg mx-auto">
            <h2 className="text-2xl font-bold text-stone-900">Üyelik & Koçluk Paketleri</h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              Tüm aylık paketlerde taahhüt yoktur; ilk 7 gün içinde koşulsuz iade garantisi geçerlidir.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-stone-700">
            <span className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>7 Gün Koşulsuz İade Garantisi</span>
            </span>
            <span className="px-3.5 py-2 rounded-xl bg-stone-100 border border-stone-200 flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-stone-700" />
              <span>Taahhütsüz Aylık Üyelik</span>
            </span>
            <span className="px-3.5 py-2 rounded-xl bg-stone-100 border border-stone-200 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>KVKK Uyumlu Öğrenci Veri Güvenliği</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-stone-500">Ücretsiz Ziyaretçi</div>
                <div className="text-2xl font-bold text-stone-900">0 ₺</div>
                <ul className="space-y-2 text-xs text-stone-600 pt-3">
                  <li>• Hızlı Konu Röntgeni (5 Hata + 3 Nokta)</li>
                  <li>• Puan & Hedef Net Artış Robotu</li>
                  <li>• Tek Seferlik Genel Çalışma Programı</li>
                </ul>
              </div>
              <button
                onClick={() => scrollToSection('canli-analiz')}
                className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-xs font-semibold"
              >
                Hemen Kullan
              </button>
            </div>

            <div className="p-6 rounded-2xl border-2 border-stone-900 bg-[#FAF9F6] flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-emerald-700">Dijital Pro Paketi</div>
                <div className="text-2xl font-bold text-stone-900">
                  1.490 ₺ <span className="text-xs font-normal text-stone-500">/ Ay</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-700 pt-3">
                  <li>• Pedagojik Envanter + 5 Deneme & 1–5–15–30 AI Program</li>
                  <li>• Tek Tıkla Kurum Denemesi PDF Yükleme</li>
                  <li>• Sınırsız İkiz Soru Fasikülü & Haftalık Veli Raporu</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanName('Dijital Pro Paketi (1.490 ₺/Ay)');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-semibold"
              >
                Dijital Pro’yu Başlat
              </button>
            </div>

            <div className="p-6 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-stone-500">Birebir Canlı Koçluk & Kurum</div>
                <div className="text-2xl font-bold text-stone-900">
                  3.900 ₺ <span className="text-xs font-normal text-stone-500">/ Ay</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-600 pt-3">
                  <li>• Haftalık Birebir Canlı Görüşme & Karne Takibi</li>
                  <li>• Tüm Dijital Pro Özellikleri Dahil</li>
                  <li>• Veli & Öğrenci Ortak Hedef Takibi</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanName('Birebir Canlı Koçluk Paketi (3.900 ₺/Ay)');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-xs font-semibold"
              >
                Başvuru Yap
              </button>
            </div>
          </div>

          {/* Ücretsiz 15 Dk Ön Görüşme & Karne Analizi Randevusu */}
          <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-bold text-stone-900">Hangi Paketin Uygun Olduğuna Birlikte Karar Verelim</div>
              <p className="text-xs text-stone-600">
                Veli ve öğrencilerimiz için ücretsiz 15 dakikalık online tanışma ve deneme karnesi değerlendirme görüşmesi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setConsultationSent(false);
                setConsultationModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-2 shrink-0"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Ücretsiz 15 Dk Ön Görüşme Randevusu Al</span>
            </button>
          </div>
        </div>
      </section>

      {/* KURUMSAL FOOTER & KVKK / İADE POLİTİKASI */}
      <footer className="py-8 bg-[#FAF9F6] border-t border-stone-200 text-xs text-stone-500 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© 2026 AnalizMatik Ölçme ve Değerlendirme Sistemleri</span>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <button type="button" onClick={() => setLegalModalTitle('KVKK Aydınlatma Metni')} className="hover:text-stone-900">
              KVKK Aydınlatma Metni
            </button>
            <button type="button" onClick={() => setLegalModalTitle('Kullanım Koşulları & Gizlilik')} className="hover:text-stone-900">
              Kullanım Koşulları
            </button>
            <button type="button" onClick={() => setLegalModalTitle('7 Gün Koşulsuz İade Politikası')} className="hover:text-stone-900">
              İade Politikası
            </button>
          </div>
        </div>
      </footer>

      {/* ÜCRETSİZ 15 DK ÖN GÖRÜŞME RANDEVU MODALI */}
      {consultationModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button onClick={() => setConsultationModalOpen(false)} className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400">
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-stone-900">Ücretsiz 15 Dk Ön Görüşme & Karne Analizi</h3>
            {!consultationSent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConsultationSent(true);
                }}
                className="space-y-3 text-xs"
              >
                <input
                  type="text"
                  required
                  value={consultationForm.name}
                  onChange={(e) => setConsultationForm({ ...consultationForm, name: e.target.value })}
                  placeholder="Veli veya Öğrenci Adı Soyadı *"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
                <input
                  type="tel"
                  required
                  value={consultationForm.phone}
                  onChange={(e) => setConsultationForm({ ...consultationForm, phone: e.target.value })}
                  placeholder="Telefon Numaranız (05XX...) *"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
                <select
                  value={consultationForm.preferredDay}
                  onChange={(e) => setConsultationForm({ ...consultationForm, preferredDay: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                >
                  <option>Hafta İçi Akşam (18:00 - 21:00)</option>
                  <option>Cumartesi Gündüz (10:00 - 17:00)</option>
                  <option>Pazar Gündüz (11:00 - 18:00)</option>
                </select>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold">
                  Randevu Talebi Oluştur
                </button>
              </form>
            ) : (
              <div className="py-4 text-center space-y-3 text-xs">
                <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" />
                <div className="font-bold text-stone-900">Randevu Talebiniz Alındı</div>
                <p className="text-stone-600">Danışman hocamız seçtiğiniz zaman dilimi için WhatsApp üzerinden dönüş yapacaktır.</p>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Merhaba, AnalizMatik Ücretsiz 15 Dk Ön Görüşme & Karne Analizi randevusu almak istiyorum.\nAd Soyad: ${consultationForm.name}\nTelefon: ${consultationForm.phone}\nZaman: ${consultationForm.preferredDay}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white font-bold"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp’tan Hemen Mesaj Gönder</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ÜYELİK BAŞVURU & IBAN / WHATSAPP AKTİVASYON MODALI */}
      {orderModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button onClick={() => setOrderModalOpen(false)} className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400">
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-stone-900">{selectedPlanName}</h3>
            {!orderSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setOrderSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <input
                  type="text"
                  required
                  value={orderForm.parentOrStudentName}
                  onChange={(e) => setOrderForm({ ...orderForm, parentOrStudentName: e.target.value })}
                  placeholder="Veli / Öğrenci Adı Soyadı *"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
                <input
                  type="tel"
                  required
                  value={orderForm.phone}
                  onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                  placeholder="Telefon Numaranız (05XX...) *"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-600 space-y-1">
                  <div className="font-bold text-stone-800 flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Taahhütsüz Aylık Üyelik • 7 Gün Koşulsuz İade</span>
                  </div>
                  <p>Başvuru sonrası EFT/Havale IBAN bilgisi ve WhatsApp aktivasyon bağlantısı anında açılır.</p>
                </div>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white font-bold">
                  Ödeme & Aktivasyon Bilgilerini Göster
                </button>
              </form>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                  <div className="font-bold text-emerald-950">Havale / EFT Hesap Bilgisi</div>
                  <div className="flex items-center justify-between gap-2 bg-white p-2 rounded-lg border border-emerald-200 font-mono text-[11px]">
                    <span>TR00 0000 0000 0000 0000 0000 00</span>
                    <button
                      type="button"
                      onClick={() => safeCopyToClipboard('iban', 'TR00 0000 0000 0000 0000 0000 00')}
                      className="px-2 py-1 rounded bg-emerald-700 text-white font-sans font-bold flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Kopyala</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-white p-2 rounded-lg border border-emerald-200 text-[11px]">
                    <span>
                      Açıklama Kodu: <strong>AM-{orderForm.phone.slice(-4) || '2027'}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        safeCopyToClipboard(
                          'ref',
                          `${orderForm.parentOrStudentName} - AM-${orderForm.phone.slice(-4) || '2027'}`
                        )
                      }
                      className="text-emerald-800 font-bold hover:underline"
                    >
                      Açıklamayı Kopyala
                    </button>
                  </div>
                  <p className="text-[11px] text-emerald-900">
                    Açıklama kısmına <strong>{orderForm.parentOrStudentName} (AM-{orderForm.phone.slice(-4) || '2027'})</strong> yazarak dekontu WhatsApp hattımıza ilettiğinizde Pro kodunuz tanımlanır.
                  </p>
                </div>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Merhaba, AnalizMatik ${selectedPlanName} için aktivasyon talep ediyorum.\nAd Soyad: ${orderForm.parentOrStudentName}\nTelefon: ${orderForm.phone}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp ile Dekont & Aktivasyon Bildir</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* KVKK & YASAL BİLGİLENDİRME MODALI */}
      {legalModalTitle && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-stone-200 relative space-y-3">
            <button onClick={() => setLegalModalTitle('')} className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400">
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-base font-bold text-stone-900">{legalModalTitle}</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              AnalizMatik platformunda girilen öğrenci adı, okul adı, deneme netleri ve çalışma programları yalnızca ölçme-değerlendirme ve kişiselleştirilmiş ders programı oluşturma amacıyla işlenir; üçüncü taraflarla paylaşılmaz. Aylık üyeliklerde taahhüt bulunmaz ve ilk 7 gün içinde koşulsuz iade hakkı geçerlidir.
            </p>
          </div>
        </div>
      )}

      {/* ÜYELİK, API ANAHTARI & KURUCU GİRİŞ MODALI */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-stone-900">Üyelik Aktivasyon, API Anahtarı & Kurucu Girişi</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Gemini AI API Anahtarı (Görsel Konu Röntgeni İçin)</label>
                <input
                  type="password"
                  value={customApiKey}
                  onChange={(e) => {
                    setCustomApiKey(e.target.value);
                    sessionStorage.setItem('am_gemini_key', e.target.value.trim());
                    if (e.target.value.trim()) setServerProxyReady(true);
                  }}
                  placeholder="AIzaSy... (Google AI Studio anahtarınız)"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div className="border-t border-stone-200 pt-3">
                <label className="block font-bold text-stone-700 mb-1">Üyelik Kodu veya Kurucu Şifresi</label>
                <input
                  type="password"
                  value={activationCodeInput}
                  onChange={(e) => setActivationCodeInput(e.target.value)}
                  placeholder="Üyelik kodu veya Kurucu şifrenizi girin..."
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  const entered = activationCodeInput.trim();
                  if (entered === FOUNDER_PASSCODE) {
                    setIsFounderMode(true);
                    setIsProMember(true);
                    sessionStorage.setItem('am_is_founder', 'true');
                    localStorage.setItem('am_is_pro', 'true');
                    setAuthModalOpen(false);
                    setFounderModalOpen(true);
                    setActivationCodeInput('');
                    notify('Kurucu modu açıldı! 500 MB PDF İkiz Soru Havuzu aktif.');
                  } else if (entered.toUpperCase() === 'PRO2026') {
                    setIsProMember(true);
                    localStorage.setItem('am_is_pro', 'true');
                    setAuthModalOpen(false);
                    setActivationCodeInput('');
                    notify('Dijital Pro üyeliğiniz aktif edildi!');
                  } else if (customApiKey.trim()) {
                    setAuthModalOpen(false);
                    notify('Gemini API anahtarı oturuma kaydedildi!');
                  } else {
                    notify('Geçersiz kod veya şifre.');
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-emerald-700 text-white font-bold"
              >
                Doğrula ve Giriş Yap
              </button>
              {isProMember && (
                <button
                  type="button"
                  onClick={() => {
                    setIsProMember(false);
                    setIsFounderMode(false);
                    localStorage.removeItem('am_is_pro');
                    sessionStorage.removeItem('am_is_founder');
                    setAuthModalOpen(false);
                    notify('Oturum kapatıldı, ücretsiz ziyaretçi görünümüne geçildi.');
                  }}
                  className="w-full py-2 rounded-xl border border-stone-300 text-stone-600 font-semibold"
                >
                  Pro / Kurucu Oturumundan Çıkış Yap
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SADECE KURUCUYA ÖZEL: 500 MB PDF -> TELİFSİZ İKİZ SORU VERİTABANI MODALI */}
      {isFounderMode && founderModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-stone-200 relative space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-stone-900">Kurucu Özel Telifsiz İkiz Soru Havuzu (Maks. 500 MB)</h3>
                  <p className="text-[11px] text-stone-500">
                    PDF sayfaları `pdf.js` ile okunur; orijinal metin saklanmadan sayıları ve hikâyesi değiştirilmiş telifsiz ikiz sorular olarak kaydedilir.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsFounderMode(false);
                    setFounderModalOpen(false);
                    sessionStorage.removeItem('am_is_founder');
                    notify('Kurucu oturumu güvenli şekilde kilitlendi.');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Kurucu Çıkış</span>
                </button>
                <button onClick={() => setFounderModalOpen(false)} className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-500">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap gap-1.5">
                {SUBJECT_OPTIONS.map((subj) => {
                  const cnt = vaultQuestions.filter((vq) => vq.subjectName === subj).length;
                  return (
                    <span key={subj} className="px-2 py-0.5 rounded bg-white border border-stone-200 text-[11px] font-semibold text-stone-700">
                      {subj}: <strong className="text-emerald-700">{cnt}</strong>
                    </span>
                  );
                })}
              </div>
              <label className="inline-flex items-center gap-1.5 font-bold text-stone-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={vaultPrioritizePool}
                  onChange={(e) => setVaultPrioritizePool(e.target.checked)}
                  className="accent-emerald-700"
                />
                <span>Test Üretiminde Önce Kurucu Havuzunu Kullan</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Hedef Sınıf / Sınav Grubu</label>
                <select
                  value={vaultGrade}
                  onChange={(e) => setVaultGrade(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                >
                  {GRADE_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Hedef Branş</label>
                <select
                  value={vaultSubject}
                  onChange={(e) => setVaultSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                >
                  {SUBJECT_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Kitap Başına Hedef Soru</label>
                <select
                  value={vaultTargetPerBook}
                  onChange={(e) => setVaultTargetPerBook(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-amber-400 bg-amber-50/40 font-bold text-amber-950"
                >
                  <option value={150}>150 İkiz Soru</option>
                  <option value={300}>300 İkiz Soru</option>
                  <option value={500}>500 İkiz Soru (Önerilen)</option>
                  <option value={750}>750 İkiz Soru (Dev Kitap)</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Konu / Ünite Etiketi (İsteğe Bağlı)</label>
                <input
                  type="text"
                  value={vaultUnitTag}
                  onChange={(e) => setVaultUnitTag(e.target.value)}
                  placeholder="Örn: Üslü İfadeler / Parabol"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-medium"
                />
              </div>
            </div>

            <div
              onClick={() => !isVaultImporting && founderPdfInputRef.current?.click()}
              className="p-5 rounded-2xl border-2 border-dashed border-amber-400 hover:border-amber-600 bg-amber-50/40 cursor-pointer text-center space-y-2 transition"
            >
              <input
                ref={founderPdfInputRef}
                type="file"
                multiple
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={handleFounderBulkPdfUpload}
              />
              <Upload className="w-7 h-7 text-amber-700 mx-auto" />
              <div className="text-sm font-bold text-stone-900">
                {isVaultImporting
                  ? `PDF Sayfaları & Görseller İşleniyor... (%${vaultProgressPct})`
                  : `PDF Kitap veya Deneme Dosyalarını Seçin (Hedef: ${vaultTargetPerBook} Soru / Kitap)`}
              </div>
              {isVaultImporting && (
                <div className="space-y-2">
                  <div className="max-w-md mx-auto w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div style={{ width: `${vaultProgressPct}%` }} className="h-full bg-amber-600 transition-all" />
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      vaultAbortRef.current = true;
                    }}
                    className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
                  >
                    İşlemi Durdur (Üretilenleri Koru)
                  </button>
                </div>
              )}
              <p className="text-xs text-stone-500">
                Çoklu PDF seçebilirsiniz. Benzerlik filtresi aynı sorunun iki kez kaydedilmesini otomatik önler.
              </p>
            </div>

            {vaultProcessingStatus && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900">
                {vaultProcessingStatus}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-200 text-xs">
              <div className="font-bold text-stone-800">
                Veritabanındaki Toplam Telifsiz İkiz Soru: <span className="text-emerald-700">{vaultQuestions.length} Adet</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={founderJsonImportRef}
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={async (e) => {
                    const jf = e.target.files?.[0];
                    if (!jf) return;
                    try {
                      const txt = await jf.text();
                      const arr = JSON.parse(txt);
                      if (Array.isArray(arr) && arr.length > 0) {
                        await saveQuestionsToVault(arr);
                        const all = await getAllVaultQuestions();
                        setVaultQuestions(all);
                        notify(`${arr.length} adet ikiz soru JSON yedeğinden geri yüklendi!`);
                      }
                    } catch (_) {
                      notify('JSON dosyası okunamadı.');
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => founderJsonImportRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-50 text-stone-800 font-semibold flex items-center gap-1"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>JSON İçe Aktar</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(vaultQuestions, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `AnalizMatik_Ikiz_Havuzu_${new Date().toISOString().slice(0, 10)}.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-stone-900 text-white font-semibold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>JSON Yedeği İndir</span>
                </button>
                {vaultQuestions.length > 0 && (
                  <button
                    type="button"
                    onClick={async () => {
                      await clearVaultQuestions();
                      setVaultQuestions([]);
                      notify('Kurucu soru havuzu temizlendi.');
                    }}
                    className="px-3 py-1.5 rounded-lg border border-rose-300 text-rose-700 font-semibold"
                  >
                    Havuzu Sıfırla
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-stone-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-stone-800">Havuzdaki İkiz Sorular (Önizleme & Yönetim)</span>
                  <button
                    type="button"
                    onClick={() => setShowManualVaultAdd(!showManualVaultAdd)}
                    className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-[11px] font-bold"
                  >
                    + Tekli İkiz Soru Ekle
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={vaultGradeFilter}
                    onChange={(e) => setVaultGradeFilter(e.target.value)}
                    className="px-2 py-1 rounded-lg border border-stone-300 bg-white text-xs font-semibold"
                  >
                    <option value="Tümü">Tüm Sınıflar</option>
                    {GRADE_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={vaultSearchFilter}
                    onChange={(e) => setVaultSearchFilter(e.target.value)}
                    placeholder="Havuzda soru veya konu ara..."
                    className="px-2.5 py-1 rounded-lg border border-stone-300 text-xs w-52"
                  />
                </div>
              </div>

              {showManualVaultAdd && (
                <div className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200 space-y-2 text-xs">
                  <input
                    type="text"
                    value={manualVaultForm.topic}
                    onChange={(e) => setManualVaultForm({ ...manualVaultForm, topic: e.target.value })}
                    placeholder="Kazanım / Konu Başlığı (Örn: Üslü İfadeler)"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                  />
                  <textarea
                    rows={2}
                    value={manualVaultForm.questionText}
                    onChange={(e) => setManualVaultForm({ ...manualVaultForm, questionText: e.target.value })}
                    placeholder="Özgün ikiz soru metnini yazın..."
                    className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <input
                      type="text"
                      value={manualVaultForm.optA}
                      onChange={(e) => setManualVaultForm({ ...manualVaultForm, optA: e.target.value })}
                      placeholder="A Şıkkı"
                      className="px-2 py-1 rounded border border-stone-300 bg-white"
                    />
                    <input
                      type="text"
                      value={manualVaultForm.optB}
                      onChange={(e) => setManualVaultForm({ ...manualVaultForm, optB: e.target.value })}
                      placeholder="B Şıkkı"
                      className="px-2 py-1 rounded border border-stone-300 bg-white"
                    />
                    <input
                      type="text"
                      value={manualVaultForm.optC}
                      onChange={(e) => setManualVaultForm({ ...manualVaultForm, optC: e.target.value })}
                      placeholder="C Şıkkı"
                      className="px-2 py-1 rounded border border-stone-300 bg-white"
                    />
                    <input
                      type="text"
                      value={manualVaultForm.optD}
                      onChange={(e) => setManualVaultForm({ ...manualVaultForm, optD: e.target.value })}
                      placeholder="D Şıkkı"
                      className="px-2 py-1 rounded border border-stone-300 bg-white"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={manualVaultForm.correctLetter}
                      onChange={(e) => setManualVaultForm({ ...manualVaultForm, correctLetter: e.target.value })}
                      className="px-2.5 py-1.5 rounded border border-stone-300 bg-white font-bold"
                    >
                      <option value="A">Doğru: A</option>
                      <option value="B">Doğru: B</option>
                      <option value="C">Doğru: C</option>
                      <option value="D">Doğru: D</option>
                    </select>
                    <input
                      type="text"
                      value={manualVaultForm.solutionSteps}
                      onChange={(e) => setManualVaultForm({ ...manualVaultForm, solutionSteps: e.target.value })}
                      placeholder="Kısa çözüm adımı..."
                      className="flex-1 px-2.5 py-1.5 rounded border border-stone-300 bg-white"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        if (!manualVaultForm.questionText.trim()) return;
                        const opts = [
                          `A) ${manualVaultForm.optA || '12'}`,
                          `B) ${manualVaultForm.optB || '18'}`,
                          `C) ${manualVaultForm.optC || '24'}`,
                          `D) ${manualVaultForm.optD || '36'}`
                        ];
                        const idxMap = { A: 0, B: 1, C: 2, D: 3 };
                        const newItem = {
                          id: `vault-manual-${Date.now()}`,
                          grade: vaultGrade,
                          subjectName: vaultSubject,
                          subject: manualVaultForm.topic || `${vaultSubject} • Özel İkiz`,
                          sourceLabel: 'Kurucu Manuel Giriş',
                          questionText: cleanMathText(manualVaultForm.questionText),
                          options: opts.map((o) => cleanMathText(o)),
                          correctOption: cleanMathText(opts[idxMap[manualVaultForm.correctLetter] || 0]),
                          distractorTrap: 'İşlem adımı kontrolü',
                          solutionSteps: cleanMathText(manualVaultForm.solutionSteps || 'Adım adım çözüm uygulandı.')
                        };
                        await saveQuestionsToVault([newItem]);
                        const all = await getAllVaultQuestions();
                        setVaultQuestions(all);
                        setManualVaultForm({ topic: '', questionText: '', optA: '', optB: '', optC: '', optD: '', correctLetter: 'A', solutionSteps: '' });
                        setShowManualVaultAdd(false);
                        notify('Özel ikiz soru kurucu veritabanına eklendi!');
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-700 text-white font-bold"
                    >
                      Veritabanına Kaydet
                    </button>
                  </div>
                </div>
              )}

              {vaultQuestions.length > 0 && (
                <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                  {vaultQuestions
                    .filter((vq) => vaultGradeFilter === 'Tümü' || vq.grade === vaultGradeFilter)
                    .filter(
                      (vq) =>
                        !vaultSearchFilter.trim() ||
                        String(vq.questionText).toLowerCase().includes(vaultSearchFilter.toLowerCase()) ||
                        String(vq.subject).toLowerCase().includes(vaultSearchFilter.toLowerCase())
                    )
                    .slice(0, 40)
                    .map((vq, idx) => (
                      <div key={vq.id} className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-emerald-900">
                            {idx + 1}. {vq.grade} • {vq.subject}
                          </span>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteVaultQuestionById(vq.id);
                              setVaultQuestions((prev) => prev.filter((item) => item.id !== vq.id));
                              notify('Soru havuzdan silindi.');
                            }}
                            className="text-stone-400 hover:text-rose-600"
                            title="Bu soruyu havuzdan sil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        {vq.croppedDiagramUrl ? (
                          <img
                            src={vq.croppedDiagramUrl}
                            alt="Havuz Soru Şekli"
                            className="max-h-24 rounded border border-stone-200 bg-white p-1"
                          />
                        ) : (
                          vq.svgVisual && (
                            <div
                              className="max-w-[180px] p-1 bg-white rounded border border-stone-200"
                              dangerouslySetInnerHTML={{ __html: vq.svgVisual }}
                            />
                          )
                        )}
                        <p className="text-stone-700 line-clamp-2">{vq.questionText}</p>
                        <div className="text-[11px] text-stone-500">
                          Doğru Cevap: <strong className="text-emerald-700">{vq.correctOption}</strong> • Kaynak: {vq.sourceLabel || 'PDF'}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {historyDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex justify-end no-print">
          <div className="bg-white w-full max-w-sm h-full p-6 shadow-xl overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-base font-bold text-stone-900">Kayıtlı Raporlar & Konu Röntgenleri</h3>
              <div className="flex items-center gap-2">
                {savedReports.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSavedReports([]);
                      notify('Arşiv temizlendi.');
                    }}
                    className="text-[11px] font-semibold text-rose-600 hover:underline"
                  >
                    Tümünü Sil
                  </button>
                )}
                <button onClick={() => setHistoryDrawerOpen(false)} className="p-1.5 rounded-lg hover:bg-stone-100">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            {savedReports.length === 0 ? (
              <p className="text-xs text-stone-500">Henüz kayıtlı analiz bulunmuyor.</p>
            ) : (
              <div className="space-y-2.5">
                {savedReports.map((rep) => (
                  <div key={rep.id} className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 text-xs space-y-1.5">
                    <div className="flex justify-between font-bold">
                      <span>{rep.studentName}</span>
                      <span className="text-stone-400">{rep.date}</span>
                    </div>
                    <p className="text-stone-600">{rep.summary}</p>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => {
                          if (rep.isQuickScan && rep.quickScanData) {
                            setActiveReport(null);
                            setActiveTab('fasikul');
                            setQuickTopicScan(rep.quickScanData);
                          } else {
                            setActiveReport(rep.report);
                            setStudentName(rep.studentName);
                            if (rep.schoolName) setSchoolName(rep.schoolName);
                          }
                          setHistoryDrawerOpen(false);
                        }}
                        className="font-semibold text-emerald-700 hover:underline"
                      >
                        Raporu Aç →
                      </button>
                      <button
                        type="button"
                        onClick={() => setSavedReports((prev) => prev.filter((item) => item.id !== rep.id))}
                        className="text-stone-400 hover:text-rose-600"
                      >
                        Sil
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {zoomedImageUrl && (
        <div
          onClick={() => setZoomedImageUrl('')}
          className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-xs flex items-center justify-center p-4 no-print"
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <button
              type="button"
              onClick={() => setZoomedImageUrl('')}
              className="absolute -top-10 right-0 px-3 py-1 rounded-lg bg-white text-stone-900 text-xs font-bold flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              <span>Kapat</span>
            </button>
            <img src={zoomedImageUrl} alt="Tam Ekran Test Fotoğrafı" className="max-h-[85vh] rounded-xl shadow-2xl border border-stone-700" />
          </div>
        </div>
      )}
    </div>
  );
}
