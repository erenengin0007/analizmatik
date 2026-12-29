import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Calendar,
  CheckCircle2,
  Clock,
  Send,
  X,
  Key,
  UserCheck,
  LogOut,
  History,
  FileCheck2,
  Columns,
  ShieldCheck,
  CreditCard,
  Copy,
  PenTool,
  Compass,
  Camera,
  XCircle,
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
  PhoneCall,
  CheckSquare,
  Maximize2,
  Eye,
  EyeOff,
  BookX,
  Database,
  Lock
} from 'lucide-react';

// ============================================================================
// KURUCU GİZLİ SORU VERİTABANI (INDEXEDDB — 500 MB+ BÜYÜK PDF HAVUZU DESTEKLİ)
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
    existing.map((q) =>
      q.croppedDiagramUrl
        ? String(q.id || '')
        : String(q.questionText || '').trim().toLowerCase().slice(0, 75)
    )
  );
  const db = await openTwinVaultDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('twin_questions', 'readwrite');
    const store = tx.objectStore('twin_questions');
    items.forEach((item) => {
      const fp = item.croppedDiagramUrl
        ? String(item.id || '')
        : String(item.questionText || '').trim().toLowerCase().slice(0, 75);
      if (fp && !existingFingerprints.has(fp)) {
        existingFingerprints.add(fp);
        store.put(item);
      }
    });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });

  // Kurucu oturumundaysa soruları tüm Türkiye'deki öğrenciler için gizli bulut havuzuna da gönder
  try {
    await fetch('/api/vault', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-founder-passcode': FOUNDER_PASSCODE
      },
      body: JSON.stringify({ action: 'upsert', items })
    });
  } catch (_) {}
  return true;
}

async function deleteVaultQuestionById(id) {
  const db = await openTwinVaultDB();
  try {
    await fetch(`/api/vault?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'x-founder-passcode': FOUNDER_PASSCODE }
    });
  } catch (_) {}
  return new Promise((resolve) => {
    const tx = db.transaction('twin_questions', 'readwrite');
    tx.objectStore('twin_questions').delete(id);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => resolve(false);
  });
}

async function clearVaultQuestions() {
  const db = await openTwinVaultDB();
  try {
    await fetch('/api/vault', {
      method: 'DELETE',
      headers: { 'x-founder-passcode': FOUNDER_PASSCODE }
    });
  } catch (_) {}
  return new Promise((resolve) => {
    const tx = db.transaction('twin_questions', 'readwrite');
    tx.objectStore('twin_questions').clear();
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => resolve(false);
  });
}

async function fetchCloudVaultQuestionsForStudent(grade, subject, keywords, count) {
  try {
    const res = await fetch('/api/vault', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'draw', grade, subject, keywords, count })
    });
    if (res.ok) {
      const data = await res.json();
      return Array.isArray(data?.items) ? data.items : [];
    }
  } catch (_) {}
  return [];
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

      // Hızlı indeksleme: ağır canvas çizimi yerine yalnızca temiz metin alınır (10x daha hızlı)
      if (pageText.length > 15) {
        chunks.push({
          pageNum: p,
          text: pageText.slice(0, 3500),
          imageBase64: ''
        });
      }
    }
    return chunks;
  } catch (_) {
    return [];
  }
}

// ============================================================================
// 2026 TÜRKİYE YÜZYILI MAARİF MODELİ & LGS-YKS MÜFREDAT KATALOĞU
// ============================================================================
const GRADE_OPTIONS = [
  '8. Sınıf (LGS)',
  '9. Sınıf (Maarif Modeli)',
  '10. Sınıf (Maarif Modeli)',
  '11. Sınıf (Maarif Modeli)',
  '12. Sınıf (Maarif Modeli)',
  'TYT',
  'AYT'
];

const SUBJECT_OPTIONS = [
  'Matematik',
  'Geometri',
  'Fen Bilimleri',
  'Türkçe',
  'Fizik',
  'Kimya',
  'Biyoloji',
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
    Geometri: [
      'Üçgenler (Kenarortay, Açıortay, Yükseklik & Üçgen Eşitsizliği)',
      'Pisagor Bağıntısı ve Özel Dik Üçgenler',
      'Eşlik ve Benzerlik Uygulamaları',
      'Dönüşüm Geometrisi (Öteleme ve Yansıma)',
      'Geometrik Cisimler (Dik Prizmalar, Dik Dairesel Silindir, Piramit ve Koni)'
    ],
    'Fen Bilimleri': [
      '1. Ünite: Mevsimler ve İklim',
      '2. Ünite: DNA ve Genetik Kod (Kalıtım, Mutasyon, Adaptasyon)',
      '3. Ünite: Basınç (Katı, Sıvı ve Gaz Basıncı)',
      '4. Ünite: Madde ve Endüstri (Periyodik Sistem, Asit-Baz, Tepkimeler)',
      '5. Ünite: Basit Makineler',
      '6. Ünite: Enerji Dönüşümleri ve Çevre Bilimi',
      '7. Ünite: Elektrik Yükleri ve Elektrik Enerjisi'
    ],
    Türkçe: [
      'Fiilimsiler (İsim-Fiil, Sıfat-Fiil, Zarf-Fiil)',
      'Cümlenin Ögeleri ve Cümle Türleri',
      'Sözel Mantık, Tablo ve Grafik Okuma',
      'Paragrafta Anlam, Ana Düşünce ve Yardımcı Düşünceler',
      'Yazım Kuralları, Noktalama İşaretleri ve Söz Sanatları'
    ],
    Fizik: ['Mevsimler ve İklim', 'Basınç (Katı, Sıvı, Gaz)', 'Basit Makineler', 'Elektrik Yükleri ve Enerji'],
    Kimya: ['Periyodik Sistem', 'Fiziksel ve Kimyasal Değişimler', 'Kimyasal Tepkimeler & Asit-Bazlar', 'Maddenin Isı ile Etkileşimi'],
    Biyoloji: ['DNA ve Genetik Kod', 'Kalıtım, Mutasyon ve Adaptasyon', 'Besin Zinciri ve Fotosentez'],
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
    Geometri: [
      'Doğruda ve Üçgende Açılar',
      'Üçgende Açı-Kenar Bağıntıları (MAT.9.3)',
      'Dik Üçgen, Pisagor ve Öklid Bağıntıları',
      'Üçgende Eşlik ve Benzerlik (Tales Teoremi - MAT.9.4)',
      'Üçgenin Yardımcı Elemanları (Açıortay, Kenarortay, Alan)'
    ],
    'Fen Bilimleri': ['Fizik, Kimya ve Biyoloji Ortak Kazanım Uygulamaları'],
    Türkçe: ['Sözün İnceliği (9.1)', 'Anlam Arayışı (9.2)', 'Anlamın Yapı Taşları (9.3)', 'Paragraf ve Dil Bilgisi'],
    Fizik: ['Fizik Bilimi (FİZ.9.1)', 'Kuvvet ve Hareket (FİZ.9.2)', 'Akışkanlar & Bernoulli (FİZ.9.3)', 'Enerji ve Isı (FİZ.9.4)'],
    Kimya: ['Etkileşim & Atom (KİM.9.1)', 'Çeşitlilik & Bağlar (KİM.9.2)', 'Sürdürülebilirlik (KİM.9.3)'],
    Biyoloji: ['Yaşam & Bileşikler (BİY.9.1)', 'Organizasyon & Hücre (BİY.9.2)'],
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
    Geometri: [
      'Dik Üçgende Trigonometrik Oranlar (MAT.10.1)',
      'Dörtgenler ve Özel Dörtgenler',
      'Analitik Geometriye Giriş (MAT.10.6)'
    ],
    'Fen Bilimleri': ['10. Sınıf Maarif Modeli Fen Bilimleri Ortak Uygulamalar'],
    Türkçe: ['Sözün Ezgisi (10.1)', 'Kelimelerin Ritmi (10.2)', 'Nesillerin Mirası (10.4)', 'Paragraf & Yazım-Noktalama'],
    Fizik: ['Kuvvet ve Hareket (FİZ.10.1)', 'Enerji (FİZ.10.2)', 'Elektrik ve Ohm Yasası (FİZ.10.3)', 'Dalgalar (FİZ.10.4)'],
    Kimya: ['Kimyasal Tepkimeler & Mol (KİM.10.1)', 'Çözeltiler & Koligatif Özellikler (KİM.10.2)'],
    Biyoloji: ['ATP, Fotosentez ve Solunum (BİY.10.1)', 'Ekosistem Ekolojisi (BİY.10.2)'],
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
    Geometri: [
      '2. Tema: Dörtgenler ve Çokgenler (MAT.11.2)',
      'Trigonometrik Bağıntılar ve Kosinüs-Sinüs Teoremleri',
      'Doğrunun Analitik İncelenmesi'
    ],
    'Fen Bilimleri': ['11. Sınıf Maarif Modeli Fen Bilimleri Ortak Uygulamalar'],
    Türkçe: ['Bir Diyeceğim Var! (11.1)', 'Kültür Yolculuğu (11.2)', 'Yaşamın İzinde (11.3)', 'Anlatım Bozuklukları & Paragraf'],
    Fizik: ['İki Boyutta Hareket & Çembersel Hareket (FİZ.11.1)', 'Elektrik ve Manyetizma (FİZ.11.2)', 'Optik (FİZ.11.3)'],
    Kimya: ['Tepkimelerde Enerji ve Hız (KİM.11.1)', 'Kimyasal Denge ve Asit-Baz (KİM.11.2)'],
    Biyoloji: ['Sinir, Endokrin ve Duyu Organları (BİY.11.1)', 'Homeostazi ve Sistemler (BİY.11.2)'],
    Tarih: ['Değişen Dünyada Osmanlı (TAR.11.1)', 'Dönüşüm Sürecinde Osmanlı (TAR.11.2)', 'Savaşlar Sarmalında Osmanlı (TAR.11.3)'],
    Coğrafya: ['Su Kaynakları (COĞ.11.3)', 'Küresel İklim Değişikliği ve Gezegen Sınırı (COĞ.11.6)'],
    'Felsefe & Din Kültürü': ['Çevre Sorunları ve Felsefe (FEL.11.1)', 'Teknoloji ve Hayat (FEL.11.2)']
  },
  '12. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: Aritmetik ve Geometrik Diziler (MAT.12.1.1-2)',
      '2. Tema: Polinom Fonksiyonlar (MAT.12.1.3-5)',
      '3. Tema: Limit ve Süreklilik (MAT.12.4.1-4)',
      '4. Tema: Türev ve Uygulamaları (MAT.12.4.5-9)'
    ],
    Geometri: [
      '3. Tema: Çember ve Daire (MAT.12.2)',
      '4. Tema: Geometrik Cisimler (Silindir, Koni, Küre - MAT.12.3)',
      'Dönüşüm Geometrisi (Öteleme, Dönme, Simetri)'
    ],
    'Fen Bilimleri': ['12. Sınıf Maarif Modeli Fen Bilimleri Ortak Uygulamalar'],
    Türkçe: ['Benim Yolculuğum (12.1)', 'Toplumun Ahengi (12.2)', 'Cumhuriyet Dönemi Metinleri'],
    Fizik: ['Tork, Denge ve Momentum (FİZ.12.1)', 'Dalga Mekaniği (FİZ.12.3)', 'Modern Fizik & Fotoelektrik (FİZ.12.4)'],
    Kimya: ['Redoks ve Elektrokimya (KİM.12.1)', 'Organik Kimyaya Giriş (KİM.12.2)'],
    Biyoloji: ['Hücre Bölünmeleri ve Üreme (BİY.12.1)', 'Genden Proteine ve Kalıtım (BİY.12.2)'],
    Tarih: ['XX. Yüzyıl Başlarında Osmanlı', 'Millî Mücadele ve Atatürk İnkılapları'],
    Coğrafya: ['Toprak ve Bitki Örtüsü (COĞ.12.3)', 'Küresel Ticaret ve Ulaşım (COĞ.12.5)'],
    'Felsefe & Din Kültürü': ['20. Yüzyıl Felsefesi', 'Klasik ve Sembolik Mantık']
  },
  TYT: {
    Matematik: [
      'Temel Kavramlar',
      'Sayı Basamakları',
      'Bölme ve Bölünebilme',
      'EBOB - EKOK',
      'Rasyonel Sayılar',
      'Basit Eşitsizlikler',
      'Mutlak Değer',
      'Üslü Sayılar',
      'Köklü Sayılar',
      'Çarpanlara Ayırma',
      'Oran - Orantı',
      'Birinci Dereceden Denklemler',
      'Sayı Problemleri',
      'Kesir Problemleri',
      'Yaş Problemleri',
      'İşçi Problemleri',
      'Hız - Hareket Problemleri',
      'Yüzde - Kâr - Zarar Problemleri',
      'Karışım Problemleri',
      'Grafik ve Rutin Olmayan Problemler',
      'Kümeler',
      'Mantık',
      'Fonksiyonlar',
      'Polinomlar',
      '2. Dereceden Denklemler',
      'Permütasyon - Kombinasyon - Binom',
      'Olasılık',
      'İstatistik (Veri Analizi)'
    ],
    Geometri: [
      'Doğruda Açılar',
      'Üçgende Açılar',
      'Dik ve Özel Üçgenler',
      'İkizkenar ve Eşkenar Üçgen',
      'Açıortay ve Kenarortay',
      'Üçgende Eşlik ve Benzerlik',
      'Üçgende Alan',
      'Açı - Kenar Bağıntıları',
      'Çokgenler',
      'Dörtgenler',
      'Yamuk',
      'Paralelkenar',
      'Eşkenar Dörtgen ve Deltoid',
      'Dikdörtgen',
      'Kare',
      'Çemberde Açı ve Uzunluk',
      'Dairede Çevre ve Alan',
      'Katı Cisimler (Prizma, Piramit, Silindir, Koni, Küre)',
      'Noktanın ve Doğrunun Analitik İncelenmesi'
    ],
    'Fen Bilimleri': [
      'TYT Fen Karma (Fizik + Kimya + Biyoloji)'
    ],
    Türkçe: [
      'Sözcükte Anlam',
      'Cümlede Anlam',
      'Paragrafta Anlam ve Yapı',
      'Ses Bilgisi',
      'Yazım Kuralları',
      'Noktalama İşaretleri',
      'Sözcükte Yapı ve Ekler',
      'Sözcük Türleri (İsim, Sıfat, Zamir, Zarf)',
      'Edat, Bağlaç, Ünlem',
      'Fiiller ve Fiilimsiler',
      'Cümlenin Ögeleri',
      'Cümle Türleri',
      'Anlatım Bozuklukları'
    ],
    Fizik: [
      'Fizik Bilimine Giriş',
      'Madde ve Özellikleri',
      'Hareket ve Kuvvet',
      'İş, Güç ve Enerji',
      'Isı, Sıcaklık ve Genleşme',
      'Elektrostatik',
      'Elektrik Akımı ve Devreler',
      'Mıknatıslar ve Manyetizma',
      'Basınç (Katı, Sıvı, Gaz)',
      'Kaldırma Kuvveti',
      'Dalgalar (Yay, Su, Ses, Deprem)',
      'Optik (Aydınlanma, Aynalar, Kırılma, Mercekler)'
    ],
    Kimya: [
      'Kimya Bilimi',
      'Atom ve Periyodik Sistem',
      'Kimyasal Türler Arası Etkileşimler',
      'Maddenin Halleri',
      'Doğa ve Kimya',
      'Kimyanın Temel Kanunları ve Mol Kavramı',
      'Kimyasal Hesaplamalar',
      'Karışımlar',
      'Asitler, Bazlar ve Tuzlar',
      'Kimya Her Yerde'
    ],
    Biyoloji: [
      'Yaşam Bilimi Biyoloji',
      'Canlıların Temel Bileşenleri',
      'Hücre ve Organeller',
      'Canlılar Dünyası (Sınıflandırma)',
      'Hücre Bölünmeleri (Mitoz - Mayoz)',
      'Üreme Çeşitleri',
      'Kalıtımın Genel İlkeleri',
      'Ekosistem Ekolojisi ve Güncel Çevre Sorunları'
    ],
    Tarih: [
      'Tarih ve Zaman',
      'İnsanlığın İlk Dönemleri',
      'Orta Çağ’da Dünya',
      'İlk ve Orta Çağlarda Türk Dünyası',
      'İslam Medeniyetinin Doğuşu',
      'Türklerin İslamiyet’i Kabulü ve İlk Türk-İslam Devletleri',
      'Yerleşme ve Devletleşme Sürecinde Selçuklu Türkiyesi',
      'Beylikten Devlete Osmanlı Siyaseti',
      'Dünya Gücü Osmanlı',
      'Değişen Dünya Dengeleri Karşısında Osmanlı',
      'XX. Yüzyıl Başlarında Osmanlı ve Dünya',
      'Millî Mücadele ve Atatürkçülük'
    ],
    Coğrafya: [
      'Doğa ve İnsan',
      'Dünya’nın Şekli ve Hareketleri',
      'Coğrafi Konum',
      'Harita Bilgisi',
      'Atmosfer ve İklim Bilgisi',
      'İç ve Dış Kuvvetler',
      'Su, Toprak ve Bitki Varlığı',
      'Nüfus ve Göç',
      'Yerleşme',
      'Türkiye’nin Yer Şekilleri ve İklimi',
      'Bölgeler ve Uluslararası Ulaşım Hatları',
      'Doğal Afetler ve Çevre'
    ],
    'Felsefe & Din Kültürü': [
      'Felsefeyi Tanıma',
      'Felsefe ile Düşünme',
      'Bilgi Felsefesi',
      'Varlık Felsefesi',
      'Ahlak, Sanat, Din, Siyaset ve Bilim Felsefesi',
      'Bilgi ve İnanç (Din Kültürü)',
      'Din ve İslam',
      'İslam ve İbadet',
      'Ahlak ve Değerler',
      'Allah-İnsan İlişkisi & Vahiy'
    ]
  },
  AYT: {
    Matematik: [
      'Fonksiyonlarda Uygulamalar',
      'Polinomlar',
      '2. Dereceden Denklemler',
      'Karmaşık Sayılar',
      '2. Dereceden Eşitsizlikler',
      'Parabol',
      'Trigonometri',
      'Logaritma',
      'Diziler (Aritmetik ve Geometrik)',
      'Permütasyon - Kombinasyon - Binom - Olasılık',
      'Limit ve Süreklilik',
      'Türev ve Uygulamaları',
      'İntegral ve Alan Hesabı'
    ],
    Geometri: [
      'Noktanın Analitik İncelenmesi',
      'Doğrunun Analitik İncelenmesi',
      'Çemberin Analitik İncelenmesi',
      'Dönüşüm Geometrisi (Öteleme, Dönme, Simetri)',
      'Çemberde Açı, Uzunluk ve Dairede Alan',
      'Katı Cisimler (Silindir, Koni, Küre, Prizma, Piramit)',
      'Trigonometrik Geometri Uygulamaları'
    ],
    'Fen Bilimleri': [
      'AYT Sayısal Fen Karma (Fizik + Kimya + Biyoloji)'
    ],
    Türkçe: [
      'Anlam Bilgisi (Sözcük, Cümle, Paragraf)',
      'Şiir Bilgisi ve Edebi Sanatlar',
      'İslamiyet Öncesi ve Geçiş Dönemi Türk Edebiyatı',
      'Halk Edebiyatı',
      'Divan Edebiyatı',
      'Tanzimat, Servet-i Fünun ve Fecr-i Ati Edebiyatı',
      'Millî Edebiyat Dönemi',
      'Cumhuriyet Dönemi Türk Edebiyatı',
      'Edebi Akımlar'
    ],
    Fizik: [
      'Vektörler',
      'Bağıl Hareket',
      'Newton’un Hareket Yasaları',
      'Bir Boyutta Sabit İvmeli Hareket',
      'İki Boyutta Hareket (Atışlar)',
      'Enerji ve Hareket',
      'İtme ve Çizgisel Momentum',
      'Tork ve Denge',
      'Kütle ve Ağırlık Merkezi',
      'Basit Makineler',
      'Elektriksel Kuvvet, Alan ve Potansiyel',
      'Düzgün Elektrik Alan ve Sığa',
      'Manyetizma ve Elektromanyetik İndükleme',
      'Alternatif Akım ve Transformatörler',
      'Düzgün Çembersel Hareket',
      'Basit Harmonik Hareket',
      'Dalga Mekaniği',
      'Atom Fiziğine Giriş ve Radyoaktivite',
      'Modern Fizik ve Fotoelektrik Olay'
    ],
    Kimya: [
      'Modern Atom Teorisi',
      'Gazlar',
      'Sıvı Çözeltiler ve Çözünürlük',
      'Kimyasal Tepkimelerde Enerji',
      'Kimyasal Tepkimelerde Hız',
      'Kimyasal Tepkimelerde Denge',
      'Asit - Baz Dengesi',
      'Çözünürlük Dengesi (Kçç)',
      'Kimya ve Elektrik (Elektrokimya)',
      'Karbon Kimyasına Giriş',
      'Organik Bileşikler'
    ],
    Biyoloji: [
      'Sinir Sistemi',
      'Endokrin Sistem',
      'Duyu Organları',
      'Destek ve Hareket Sistemi',
      'Sindirim Sistemi',
      'Dolaşım ve Bağışıklık Sistemi',
      'Solunum Sistemi',
      'Üriner Sistem (Boşaltım)',
      'Üreme Sistemi ve Embriyonik Gelişim',
      'Komünite ve Popülasyon Ekolojisi',
      'Genden Proteine (Nükleik Asitler ve Protein Sentezi)',
      'Canlılarda Enerji Dönüşümleri (Fotosentez, Kemosentez, Solunum)',
      'Bitki Biyolojisi',
      'Canlılar ve Çevre'
    ],
    Tarih: [
      'Tarih ve Zaman',
      'İnsanlığın İlk Dönemleri & İlk Türk Devletleri',
      'İslam Tarihi ve Türk-İslam Devletleri',
      'Osmanlı Tarihi (Kuruluş, Yükselme, Duraklama, Gerileme, Dağılma)',
      'XX. Yüzyıl Başlarında Osmanlı ve I. Dünya Savaşı',
      'Kurtuluş Savaşı Hazırlık ve Cepheler Dönemi',
      'Atatürk İlkeleri ve İnkılapları',
      'Çağdaş Türk ve Dünya Tarihi'
    ],
    Coğrafya: [
      'Biyoçeşitlilik ve Ekosistemler',
      'Nüfus Politikaları ve Yerleşmelerin Gelişimi',
      'Türkiye Ekonomisi (Tarım, Hayvancılık, Madenler, Sanayi)',
      'Türkiye’de Ulaşım, Ticaret ve Turizm',
      'Bölgesel Kalkınma Projeleri',
      'Küresel Ticaret ve Uluslararası Örgütler',
      'Çevre Sorunları ve Doğal Afetler'
    ],
    'Felsefe & Din Kültürü': [
      'Felsefe Tarihi (İlk Çağ - 20. Yüzyıl)',
      'Psikoloji',
      'Sosyoloji',
      'Mantık (Klasik ve Sembolik)',
      'Din Kültürü (İslam Düşüncesinde Yorumlar, Yaşayan Dinler)'
    ]
  }
};

function renderParametricVisual(templateId, params = {}) {
  const p = {
    v1: params.v1 || '144 cm',
    v2: params.v2 || '125 cm',
    v3: params.v3 || '243 cm²',
    labelA: params.labelA || 'Eş Bölme'
  };
  if (templateId === 'GRID_PARCEL') {
    return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
      <rect x="64" y="28" width="212" height="84" fill="#ecfdf5" stroke="#065f46" stroke-width="2"/>
      <text x="170" y="20" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#065f46">${p.v1}</text>
      <text x="42" y="74" text-anchor="middle" font-size="10" font-weight="bold" fill="#065f46">${p.v2}</text>
      <text x="170" y="128" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#44403c">${p.labelA}</text>
    </svg>`;
  }
  if (templateId === 'TRIANGLE_EUCLID') {
    return `<svg viewBox="0 0 340 148" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="6" width="324" height="136" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
      <polygon points="48,116 292,116 130,28" fill="#ecfdf5" stroke="#065f46" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="130" y1="28" x2="130" y2="116" stroke="#b45309" stroke-width="1.8" stroke-dasharray="4 3"/>
      <rect x="130" y="104" width="12" height="12" fill="none" stroke="#b45309" stroke-width="1.4"/>
      <text x="130" y="21" text-anchor="middle" font-size="10" font-weight="bold" fill="#1c1917">A (90°)</text>
      <text x="38" y="124" font-size="10" font-weight="bold" fill="#1c1917">B</text>
      <text x="298" y="124" font-size="10" font-weight="bold" fill="#1c1917">C</text>
      <text x="130" y="130" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">H</text>
      <text x="89" y="129" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#065f46">${params.pLen || '4 cm'}</text>
      <text x="210" y="129" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#065f46">${params.kLen || '9 cm'}</text>
      <text x="138" y="76" font-size="9.5" font-weight="bold" fill="#92400e">h = ?</text>
    </svg>`;
  }
  if (templateId === 'CONE_SECTOR') {
    return `<svg viewBox="0 0 340 148" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="6" width="324" height="136" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
      <path d="M100,110 L155,34 A90,90 0 0,1 185,110 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
      <text x="150" y="88" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0c4a6e">α = ${params.angle || '120°'}</text>
      <text x="115" y="68" font-size="9.5" font-weight="bold" fill="#0c4a6e">l = ${params.slant || '6 cm'}</text>
      <path d="M210,74 L236,74" stroke="#57534e" stroke-width="1.8" marker-end="url(#arr)"/>
      <ellipse cx="272" cy="112" rx="34" ry="10" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <line x1="238" y1="112" x2="272" y2="34" stroke="#047857" stroke-width="1.8"/>
      <line x1="306" y1="112" x2="272" y2="34" stroke="#047857" stroke-width="1.8"/>
      <line x1="272" y1="112" x2="306" y2="112" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3 2"/>
      <text x="288" y="107" font-size="9" font-weight="bold" fill="#b45309">r = ?</text>
    </svg>`;
  }
  if (templateId === 'DUAL_BAR_PIE_GRAPH') {
    return `<svg viewBox="0 0 380 156" class="w-full max-w-[360px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="372" height="148" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
      <text x="102" y="20" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1c1917">${params.barTitle || 'Grafik 1: Başlangıç Miktarı'}</text>
      <line x1="28" y1="126" x2="176" y2="126" stroke="#57534e" stroke-width="1.4"/>
      <line x1="28" y1="30" x2="28" y2="126" stroke="#57534e" stroke-width="1.4"/>
      <rect x="42" y="64" width="22" height="62" rx="2" fill="#f87171"/>
      <text x="53" y="60" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#7f1d1d">${params.b1 || '150'}</text>
      <text x="53" y="138" text-anchor="middle" font-size="9" font-weight="bold" fill="#1c1917">A</text>
      <rect x="76" y="38" width="22" height="88" rx="2" fill="#fbbf24"/>
      <text x="87" y="34" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#78350f">${params.b2 || '240'}</text>
      <text x="87" y="138" text-anchor="middle" font-size="9" font-weight="bold" fill="#1c1917">B</text>
      <rect x="110" y="50" width="22" height="76" rx="2" fill="#34d399"/>
      <text x="121" y="46" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#064e3b">${params.b3 || '210'}</text>
      <text x="121" y="138" text-anchor="middle" font-size="9" font-weight="bold" fill="#1c1917">C</text>
      <rect x="144" y="78" width="22" height="48" rx="2" fill="#60a5fa"/>
      <text x="155" y="74" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#1e3a8a">${params.b4 || '120'}</text>
      <text x="155" y="138" text-anchor="middle" font-size="9" font-weight="bold" fill="#1c1917">D</text>
      <line x1="192" y1="16" x2="192" y2="140" stroke="#e7e5e4" stroke-dasharray="3 3"/>
      <text x="284" y="20" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1c1917">${params.pieTitle || 'Grafik 2: Kalan Dağılımı'}</text>
      <circle cx="284" cy="82" r="44" fill="#dbeafe" stroke="#1e293b" stroke-width="1.2"/>
      <path d="M284,82 L284,38 A44,44 0 0,1 322,60 Z" fill="#fca5a5" stroke="#1e293b" stroke-width="1"/>
      <path d="M284,82 L322,60 A44,44 0 0,1 322,104 Z" fill="#fde68a" stroke="#1e293b" stroke-width="1"/>
      <path d="M284,82 L322,104 A44,44 0 0,1 246,104 Z" fill="#a7f3d0" stroke="#1e293b" stroke-width="1"/>
      <text x="303" y="56" font-size="8" font-weight="bold" fill="#7f1d1d">A: 60°</text>
      <text x="310" y="86" font-size="8" font-weight="bold" fill="#78350f">B: 120°</text>
      <text x="272" y="110" font-size="8" font-weight="bold" fill="#064e3b">C: 90°</text>
      <text x="252" y="74" font-size="8" font-weight="bold" fill="#1e3a8a">D: 90°</text>
    </svg>`;
  }
  return '';
}

function cropDiagramFromPageBase64(pageBase64, bbox) {
  return new Promise((resolve) => {
    if (!pageBase64 || !Array.isArray(bbox) || bbox.length !== 4) {
      resolve('');
      return;
    }
    let [ymin, xmin, ymax, xmax] = bbox.map(Number);
    if ([ymin, xmin, ymax, xmax].some((n) => !Number.isFinite(n))) {
      resolve('');
      return;
    }
    // Gemini koordinatları bazen 0-1 aralığında döndürürse otomatik 0-1000'e ölçekle
    if (ymax <= 1.2 && xmax <= 1.2) {
      ymin *= 1000;
      xmin *= 1000;
      ymax *= 1000;
      xmax *= 1000;
    }
    // Yandaki logo/filigranı içeri almamak için çok minimal güvenlik payı (padding) ekle
    ymin = Math.max(0, ymin - 2);
    xmin = Math.max(0, xmin - 2);
    ymax = Math.min(1000, ymax + 2);
    xmax = Math.min(1000, xmax + 2);
    if (ymax <= ymin || xmax <= xmin) {
      resolve('');
      return;
    }
    const img = new Image();
    img.onload = () => {
      const sx = Math.max(0, Math.floor((xmin / 1000) * img.width));
      const sy = Math.max(0, Math.floor((ymin / 1000) * img.height));
      const sw = Math.min(img.width - sx, Math.ceil(((xmax - xmin) / 1000) * img.width));
      const sh = Math.min(img.height - sy, Math.ceil(((ymax - ymin) / 1000) * img.height));
      if (sw < 15 || sh < 15) {
        resolve('');
        return;
      }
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
    };
    img.onerror = () => resolve('');
    img.src = pageBase64.startsWith('data:') ? pageBase64 : `data:image/jpeg;base64,${pageBase64}`;
  });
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

function cleanMathText(str) {
  const supMap = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺' };
  const subMap = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  return String(str || '')
    .replace(/\$/g, '')
    // Geometri ve açı gösterimleri (standart MEB / ÖSYM notasyonu)
    .replace(/\\widehat\{([^}]+)\}/g, '∠$1')
    .replace(/\\overline\{([^}]+)\}/g, '[$1]')
    .replace(/\\overrightarrow\{([^}]+)\}/g, '$1→')
    .replace(/\\triangle/g, '△')
    .replace(/\\angle/g, '∠')
    .replace(/\\perp/g, '⊥')
    .replace(/\\parallel/g, '//')
    .replace(/\\cong/g, '≅')
    .replace(/\\sim/g, '∼')
    .replace(/\^\\circ|\\degree/g, '°')
    .replace(/\\pi/g, 'π')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\theta/g, 'θ')
    .replace(/\\Delta/g, '△')
    // Aritmetik ve cebir gösterimleri
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\div/g, '÷')
    .replace(/\\leq/g, '≤')
    .replace(/\\geq/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\in/g, '∈')
    .replace(/\\notin/g, '∉')
    .replace(/\\subset/g, '⊂')
    .replace(/\\cup/g, '∪')
    .replace(/\\cap/g, '∩')
    .replace(/\\infty/g, '∞')
    .replace(/\\sqrt\[3\]\{([^}]+)\}/g, '∛($1)')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .replace(/\^\{([^}]+)\}/g, (_, exp) => exp.split('').map((ch) => supMap[ch] || ch).join(''))
    .replace(/\^([0-9+-]+)/g, (_, exp) => exp.split('').map((ch) => supMap[ch] || ch).join(''))
    .replace(/_([0-9]+)/g, (_, sub) => sub.split('').map((ch) => subMap[ch] || ch).join(''))
    // PDF yazı tipi kaynaklı bozuk geometri karakterlerini onar
    .replace(/m\(\s*([A-Z]{2,3})\s*Σ\s*([A-Z]?)\s*\)/g, 'm(∠$1$2)')
    .replace(/Σ/g, '∠')
    .replace(/Å/g, '°')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function sanitizeQuestionForStudent(text) {
  const neutralNames = ['Kuzey Serisi', 'Atlas Soru Seti', 'Prizma Test', 'Eksen Çalışma Seti'];
  const replacement = neutralNames[Math.abs(String(text || '').length) % neutralNames.length];
  return String(text || '')
    // Telegram, yayınevi, kullanıcı etiketi ve filigranları (@xxx) tamamen sil
    .replace(/@[A-Za-z0-9_.-]+/g, '')
    // PDF başlık, cevap anahtarı ve gereksiz blokları temizle
    .replace(/\b\d+\s*[-–]\s*PEKİŞTİRME\s*[İI]?\s*[-–]?/gi, '')
    .replace(/BUNLARI\s+ÖĞREN\s*!?/gi, '')
    .replace(/Soru\s+Tipi\s+[A-ZÇĞİÖŞÜ\s]+/gi, '')
    .replace(/(?:\b\d+\.\s*[A-E]\b\s*){2,}/g, '')
    .replace(/\b(?:[A-ZÇĞİÖŞÜ]\s+){4,}[A-ZÇĞİÖŞÜ]\b/g, '')
    .replace(/B\s*İ\s*L\s*G\s*İ\s*S\s*A\s*R\s*M\s*A\s*L/gi, '')
    .replace(/O\s*R\s*İ\s*J\s*İ\s*N\s*A\s*L/gi, '')
    .replace(/(?:KAZANIMLARLA|ÖSYM\s*TARZI|YENİ\s*NESİL)\s*(?:ÖĞRETEN)?\s*SORULAR/gi, '')
    .replace(/(?:Maarif\s+Modeli\s+İlk\s+Aşama\s+)?(?:Matematik|Geometri|Fen|Türkçe)\s+Soru\s+Bankası/gi, '')
    .replace(/(?:Tema\s+Testi|Ünite\s+Testi|Test)\s*[-–]?\s*\d*/gi, '')
    .replace(/Sayfa\s*\d+/gi, '')
    .replace(/\b(?:Bilgi\s*Sarmal|Orijinal|345|3D|Özdebir|Töder|Palme|Karekök|Acil|Tonguç|Hız|Nartest|Sinan\s*Kuzucu|Mozaik|Okyanus)\s*(?:Yayınları|Matematik|Geometri)?\b/gi, replacement)
    // PDF font kaynaklı bozuk sembolleri onar
    .replace(/Æ/g, '∅')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function mutateNumbersInText(text, seed = 2) {
  return String(text || '').replace(/\b(\d+)\b/g, (match, numStr) => {
    const n = Number(numStr);
    // Yıl, derece veya çok küçük sıra sayılarını bozma
    if (!Number.isFinite(n) || n <= 2 || n === 90 || n === 180 || n === 360 || (n >= 2020 && n <= 2030)) {
      return match;
    }
    const delta = (seed % 3) + 1;
    const next = n % 2 === 0 ? n + delta * 2 : Math.max(3, n + delta);
    return String(next);
  });
}

function renderHighlightedText(text, highlightMode) {
  if (!highlightMode) return text;
  const regex = /(en az|en çok|değildir|yanlıştır|doğrudur|kesinlikle|hangisidir|olamaz)/gi;
  const parts = String(text || '').split(regex);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="underline decoration-rose-500 decoration-2 font-bold text-stone-950">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

function isCleanCompleteQuestion(q) {
  function parseQuestionsFromIndexedPageText(rawPageText, grade, subject, unitLabel, sourceLabel, pageNum) {
  const cleaned = sanitizeQuestionForStudent(cleanMathText(rawPageText || ''));
  if (cleaned.length < 40) return [];

  const splitRegex = /(?:^|\s)(?=\d{1,3}\s*[.)]\s+(?=[A-ZÇĞİÖŞÜa-zçğıöşü∠△√|(]))/g;
  const parts = cleaned.split(splitRegex).map((p) => p.trim()).filter((p) => p.length > 35);

  const defaultOpts = grade?.includes('8. Sınıf')
    ? ['A) 1. Seçenek', 'B) 2. Seçenek', 'C) 3. Seçenek', 'D) 4. Seçenek']
    : ['A) 1. Seçenek', 'B) 2. Seçenek', 'C) 3. Seçenek', 'D) 4. Seçenek', 'E) 5. Seçenek'];

  const parsedItems = parts.map((chunk, idx) => {
    const optMatches = chunk.match(/(?:^|\s)[A-E]\)\s*[^A-E)]+/g) || [];
    const normalizedOpts = optMatches
      .map((o) => o.trim())
      .filter((o, i, arr) => arr.findIndex((x) => x[0] === o[0]) === i)
      .slice(0, grade?.includes('8. Sınıf') ? 4 : 5);

    const questionOnly = chunk
      .replace(/(?:^|\s)[A-E]\)\s*[^A-E)]+/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();

    const finalOpts = normalizedOpts.length >= 4 ? normalizedOpts : defaultOpts;
    return {
      id: `vault-idx-${Date.now()}-${pageNum}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
      grade,
      subjectName: subject,
      unitTag: unitLabel,
      subject: unitLabel,
      sourceLabel: `${sourceLabel} (S.${pageNum} • S${idx + 1})`,
      isVaultRefText: true,
      croppedDiagramUrl: '',
      pageImageBase64: '',
      questionText: questionOnly || chunk,
      options: finalOpts,
      correctOption: finalOpts[0] || 'A) 1. Seçenek',
      distractorTrap: 'Şık eleyerek ve birim/işaret kontrolü yaparak ilerleyin.',
      solutionSteps: 'Hızlı indeksten ayrıştırılan soru; adım adım çözüm için Çözüm Koçu’nu kullanın.'
    };
  });

  return parsedItems.length > 0
    ? parsedItems
    : [
        {
          id: `vault-idx-${Date.now()}-${pageNum}-0`,
          grade,
          subjectName: subject,
          unitTag: unitLabel,
          subject: unitLabel,
          sourceLabel: `${sourceLabel} (S.${pageNum})`,
          isVaultRefText: true,
          croppedDiagramUrl: '',
          pageImageBase64: '',
          questionText: cleaned.slice(0, 900),
          options: defaultOpts,
          correctOption: defaultOpts[0],
          distractorTrap: '',
          solutionSteps: ''
        }
      ];
}
  if (!q) return false;
  // Kurucu havuzuna yüklenmiş hiçbir soruyu veya PDF sayfasını sessizce eleme
  return Boolean(q.pageImageBase64 || q.croppedDiagramUrl || (q.questionText && String(q.questionText).trim().length > 10));
}

function extractCleanQuestionFromVaultPage(q) {
  if (!q) return q;
  const cleanedText = sanitizeQuestionForStudent(cleanMathText(q.questionText || q.rawPageText || ''));
  const imgUrl = q.pageImageBase64
    ? q.pageImageBase64.startsWith('data:')
      ? q.pageImageBase64
      : `data:image/jpeg;base64,${q.pageImageBase64}`
    : q.croppedDiagramUrl || '';
  return {
    ...q,
    subject: String(q.subject || q.subjectName || 'Soru').replace(/\s*•?\s*Sayfa\s*\d+/gi, '').trim(),
    questionText: cleanedText || 'Görseldeki soruyu inceleyerek doğru seçeneği işaretleyiniz.',
    croppedDiagramUrl: imgUrl,
    options: Array.isArray(q.options) && q.options.length >= 4 ? q.options : ['A) 12', 'B) 18', 'C) 24', 'D) 36'],
    correctOption: q.correctOption || (Array.isArray(q.options) && q.options[1]) || 'B) 18',
    solutionSteps: cleanMathText(q.solutionSteps || 'Görseldeki verilenlere göre çözüm adımlarını takip ediniz.')
  };
}

const SUBJECT_QUESTION_POOL = {
  Matematik: [
    {
      id: 'MAT-1',
      subject: 'Matematik • Çarpanlar ve Katlar',
      questionText:
        'Kenar uzunlukları 168 cm ve 99 cm olan dikdörtgen biçimindeki bir karton, kenarlarına paralel doğru parçaları çizilerek eş bölgelere ayrılmıştır. Oluşan her bölgenin kenar uzunluklarının asal çarpan sayısı 1 adet olduğuna göre elde edilen bölge sayısı en az kaçtır?',
      options: ['A) 189', 'B) 216', 'C) 231', 'D) 264'],
      correctOption: 'C) 231',
      distractorTrap: 'Asal çarpan sayısı 1 şartını (asal kuvvet: 8 ve 9) gözden kaçırıp EBOB = 3 almak.',
      solutionSteps: '168 için en büyük tek asal çarpanlı bölen 2³ = 8, 99 için 3² = 9. (168/8) × (99/9) = 21 × 11 = 231.'
    },
    {
      id: 'MAT-2',
      subject: 'Matematik • Üslü İfadeler & Bilimsel Gösterim',
      questionText:
        'Yatayda 32, dikeyde 25 eş kare modülden oluşan bir ekranda her modülde 1 saniyede 125⁵ nanojul enerji tüketen 1024 piksel vardır. Ekranın 1 saniyede tükettiği enerjinin joule cinsinden bilimsel gösterimi nedir? (1 Jul = 10⁹ nanojul)',
      options: ['A) 2,5·10⁵', 'B) 2,5·10⁷', 'C) 25·10⁶', 'D) 25·10²⁴'],
      correctOption: 'B) 2,5·10⁷',
      distractorTrap: 'C şıkkındaki 25·10⁶ ifadesi 1 ≤ a < 10 bilimsel gösterim şartını sağlamaz.',
      solutionSteps: '2⁵ × 5² × 2¹⁰ × 5¹⁵ = 2¹⁵ × 5¹⁷ nJ = 25 × 10⁶ J = 2,5 × 10⁷ J.'
    }
  ],
  Geometri: [
    {
      id: 'GEO-1',
      subject: 'Geometri • Dik Üçgen & Öklid Bağıntıları',
      svgVisual: renderParametricVisual('TRIANGLE_EUCLID', { pLen: '4 cm', kLen: '9 cm' }),
      questionText:
        'ABC dik üçgeninde [AB] ⊥ [AC] ve [AH] ⊥ [BC] olmak üzere |BH| = 4 cm ve |HC| = 9 cm verilmiştir. Buna göre |AH| + |AB| toplamı kaç santimetredir?',
      options: ['A) 6 + 2√13', 'B) 6 + 3√13', 'C) 12 + √13', 'D) 6 + √13'],
      correctOption: 'A) 6 + 2√13',
      distractorTrap: 'Öklid yükseklik bağıntısında h² = p·k yerine h = p + k almak.',
      solutionSteps: 'h² = 4 × 9 = 36 ⇒ |AH| = 6 cm. |AB|² = 4 × (4 + 9) = 52 ⇒ |AB| = 2√13 cm. Toplam: 6 + 2√13 cm.'
    },
    {
      id: 'GEO-2',
      subject: 'Geometri • Çember ve Daire',
      svgVisual: renderParametricVisual('CONE_SECTOR', { angle: '120°', slant: '6 cm' }),
      questionText:
        'Yarıçapı 6 cm olan bir daire diliminin merkez açısı 120° dir. Bu daire dilimi kıvrılarak bir dik dairesel koninin yanal yüzeyi oluşturuluyor. Oluşan koninin taban yarıçapı kaç santimetredir?',
      options: ['A) 1', 'B) 2', 'C) 3', 'D) 4'],
      correctOption: 'B) 2',
      distractorTrap: 'r / l = α / 360° bağıntısında 120 / 360 oranını ters almak.',
      solutionSteps: 'r / 6 = 120° / 360° = 1/3 ⇒ r = 2 cm bulunur.'
    }
  ],
  'Fen Bilimleri': [
    {
      id: 'FEN-1',
      subject: 'Fen Bilimleri • Basınç & Kuvvet',
      questionText:
        'Özdeş küplerden oluşturulmuş K ve L cisimlerinin yatay zemine uyguladıkları katı basınçları eşittir. L cisminin üzerinden bir küp alınıp K cisminin üzerine konulursa son durumda zemine uygulanan basınçlar için ne söylenebilir?',
      options: [
        'A) K’nin basıncı artar, L’nin basıncı azalır.',
        'B) Her ikisinin de basıncı değişmez.',
        'C) K’nin basıncı azalır, L’nin basıncı artar.',
        'D) Her ikisinin de basıncı artar.'
      ],
      correctOption: 'A) K’nin basıncı artar, L’nin basıncı azalır.',
      distractorTrap: 'Taban alanı sabitken ağırlık değişiminin basıncı etkilemeyeceğini düşünmek.',
      solutionSteps: 'Taban alanları sabitken ağırlığı artan K’nin basıncı artar, ağırlığı azalan L’nin basıncı azalır.'
    }
  ],
  Türkçe: [
    {
      id: 'TUR-1',
      subject: 'Türkçe • Fiilimsiler & Anlam',
      questionText:
        '“Okuduğu kitapların kenarına aldığı küçük notlar, yıllar sonra yeniden açtığında ona bambaşka düşüncelerin kapısını aralardı.” Bu cümlede geçen fiilimsilerin türleri sırasıyla hangisidir?',
      options: [
        'A) Sıfat-fiil – Sıfat-fiil – Zarf-fiil',
        'B) İsim-fiil – Sıfat-fiil – Zarf-fiil',
        'C) Sıfat-fiil – İsim-fiil – Sıfat-fiil',
        'D) Zarf-fiil – Sıfat-fiil – İsim-fiil'
      ],
      correctOption: 'A) Sıfat-fiil – Sıfat-fiil – Zarf-fiil',
      distractorTrap: '“-dık” ekini çekimli fiil ile karıştırmak.',
      solutionSteps: 'okuduğu (sıfat-fiil), aldığı (sıfat-fiil), açtığında (zarf-fiil) sırasıyla yer alır.'
    }
  ],
  Fizik: [
    {
      id: 'FIZ-1',
      subject: 'Fizik • Akışkanlar & Bernoulli İlkesi',
      questionText:
        'Yatay olarak yerleştirilmiş ve kesit alanı daralan bir borudan sıkıştırılamayan ideal bir sıvı düzgün akmaktadır. Geniş bölgeden dar bölgeye geçen sıvı için hangisi doğrudur?',
      options: [
        'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
        'B) Akış sürati artar, boru çeperlerine yaptığı basınç artar.',
        'C) Akış sürati değişmez, basıncı azalır.',
        'D) Akış sürati azalır, basıncı artar.'
      ],
      correctOption: 'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
      distractorTrap: 'Sürati artan akışkanın çeper basıncının da artacağını düşünmek.',
      solutionSteps: 'Kesit alanı daraldıkça sürat artar; Bernoulli İlkesi gereği statik basınç azalır.'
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
  'Fen Bilimleri': [
    {
      id: 'LGS-FEN-1',
      subject: '8. Sınıf Fen Bilimleri • Basınç',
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
      id: 'LGS-FEN-2',
      subject: '8. Sınıf Fen Bilimleri • DNA ve Genetik Kod',
      questionText:
        'Bir DNA molekülünün tek zincirinde 120 Adenin, 80 Timin, 150 Guanin ve 50 Sitozin nükleotidi bulunmaktadır. Bu DNA molekülünün tamamındaki toplam deoksiriboz şekeri sayısı kaçtır?',
      options: ['A) 400', 'B) 800', 'C) 600', 'D) 1200'],
      correctOption: 'B) 800',
      distractorTrap: 'Yalnızca tek zincirdeki 400 nükleotidi sayıp karşı zinciri unutmak.',
      solutionSteps: 'Tek zincirde 400 nükleotid varsa çift zincirli DNA’da 800 nükleotid ve 800 şeker vardır.'
    }
  ],
  Türkçe: [
    {
      id: 'LGS-TUR-1',
      subject: '8. Sınıf Türkçe • Fiilimsiler & Sözel Mantık',
      questionText:
        '“Okuduğu kitapların kenarına aldığı küçük notlar, yıllar sonra yeniden açtığında ona bambaşka düşüncelerin kapısını aralardı.” Bu cümlede geçen fiilimsilerin türleri sırasıyla aşağıdakilerden hangisidir?',
      options: [
        'A) Sıfat-fiil – Sıfat-fiil – Zarf-fiil',
        'B) İsim-fiil – Sıfat-fiil – Zarf-fiil',
        'C) Sıfat-fiil – İsim-fiil – Sıfat-fiil',
        'D) Zarf-fiil – Sıfat-fiil – İsim-fiil'
      ],
      correctOption: 'A) Sıfat-fiil – Sıfat-fiil – Zarf-fiil',
      distractorTrap: '“-dık” ekini her zaman çekimli fiil sanmak.',
      solutionSteps: 'okuduğu (sıfat-fiil), aldığı (sıfat-fiil), açtığında (zarf-fiil) sırasıyla yer alır.'
    }
  ]
};

const YKS_QUESTION_POOL = {
  Matematik: [
    {
      id: 'YKS-MAT-1',
      subject: 'TYT Matematik • Sayı & Kademeli Tarife Problemleri',
      questionText:
        'Bir doğa parkındaki elektrikli gezi araçları için ücreti sabit olan bir giriş kartı satılmaktadır. Kullanım ücreti, kilometre başına belirlenen sabit ücret ile alınan yolun çarpımıyla hesaplanmaktadır. Arda 2,5 km yol aldığında kart ücretiyle birlikte 85 TL, Burcu 4 km yol aldığında ise 112 TL ödemiştir. Buna göre 7 km yol alan bir kişi kart ücretiyle birlikte toplam kaç TL öder?',
      options: ['A) 154', 'B) 160', 'C) 166', 'D) 172', 'E) 178'],
      correctOption: 'C) 166',
      distractorTrap: 'Sabit kart ücretini çıkarmadan doğrudan oran-orantı kurmak.',
      solutionSteps: '4 − 2,5 = 1,5 km fark 112 − 85 = 27 TL ise 1 km = 18 TL. Kart ücreti = 85 − 2,5×18 = 40 TL. 7 km için 40 + 7×18 = 166 TL.'
    },
    {
      id: 'YKS-MAT-2',
      subject: 'TYT Matematik • Yüzde Problemleri',
      questionText:
        'Selin başlangıçta bahçesinin toplam alanının %40’ını sebze yetiştirmek için ayırmıştır. Daha sonra sebze alanının %25’ine domates, 84 m² sine ise biber dikmiştir. Son durumda sebze alanında boş kalan kısım, bahçenin toplam alanının %16’sına eşit olmuştur. Buna göre bahçenin toplam alanı kaç m² dir?',
      options: ['A) 600', 'B) 640', 'C) 680', 'D) 720', 'E) 750'],
      correctOption: 'A) 600',
      distractorTrap: 'Sebze alanının %25’ini toplam bahçenin %25’i gibi almak.',
      solutionSteps: 'Bahçe 100x ise sebze 40x, domates 10x, boş kalan 16x. Biber = 40x − 10x − 16x = 14x = 84 ⇒ x = 6 ⇒ toplam 600 m².'
    },
    {
      id: 'YKS-MAT-3',
      subject: 'AYT Matematik • Logaritma',
      questionText:
        'Richter ölçeğine göre büyüklüğü M₁ = 5,8 olan bir depremin açığa çıkardığı dalga genliği, büyüklüğü M₂ = 3,8 olan depremin dalga genliğinin kaç katıdır?',
      options: ['A) 20', 'B) 50', 'C) 100', 'D) 200', 'E) 1000'],
      correctOption: 'C) 100',
      distractorTrap: 'Farkı 10 ile çarpmak yerine 10’un kuvveti olarak almamak.',
      solutionSteps: 'log(A₁/A₂) = 5,8 − 3,8 = 2 ⇒ A₁/A₂ = 10² = 100.'
    },
    {
      id: 'YKS-MAT-4',
      subject: 'AYT Matematik • Türev & Maksimum Değer',
      questionText:
        'Gerçel sayılar kümesinde tanımlı f(x) = −x² + 12x − 20 parabolü üzerinde alınan bir noktanın koordinatları toplamının en büyük değeri kaçtır?',
      options: ['A) 20', 'B) 22', 'C) 24', 'D) 26', 'E) 28'],
      correctOption: 'B) 22',
      distractorTrap: 'Sadece ordinatın tepe noktasını (16) bulup apsis değerini eklemeyi unutmak.',
      solutionSteps: 'T(x) = x − x² + 12x − 20 = −x² + 13x − 20. Tam sayı kısıtında x = 6 ve x = 7 için en büyük değer 22 bulunur.'
    },
    {
      id: 'YKS-MAT-5',
      subject: 'TYT Matematik • Hareket Problemleri',
      questionText:
        'Doğrusal bir yolda A şehrinden B şehrine sabit hızla hareket eden bir araç ile aynı anda B’den A’ya hareket eden başka bir araç 4 saat boyunca hiç durmadan yol aldıklarında karşılaşmaları için aralarında 36 km mesafe kalmıştır. B’den hareket eden araç A’ya toplam 8 saatte ulaştığı anda A’dan hareket eden aracın B’ye kaç km yolu kalmıştır?',
      options: ['A) 72', 'B) 76', 'C) 80', 'D) 84', 'E) 90'],
      correctOption: 'A) 72',
      distractorTrap: 'Kalan 36 km nin ilk 4 saatteki fark olduğunu gözden kaçırmak.',
      solutionSteps: '8 saat ilk 4 saatin 2 katı olduğundan kalan mesafe 2 × 36 = 72 km olur.'
    },
    {
      id: 'YKS-MAT-6',
      subject: 'TYT Matematik • Yaş Problemleri',
      questionText:
        'Kaan’ın babasının bugünkü yaşı, Kaan’ın bugünkü yaşının 4 katıdır. Kaan, babasının bugünkü yaşına geldiğinde dedesi 82 yaşında olacak ve babasının yaşı, dedesinin bugünkü yaşından 8 yaş fazla olacaktır. Buna göre Kaan doğduğunda babası kaç yaşındaydı?',
      options: ['A) 24', 'B) 27', 'C) 30', 'D) 33', 'E) 36'],
      correctOption: 'B) 27',
      distractorTrap: 'Kaan’ın babasının yaşına gelmesi için geçen süreyi 4x olarak almak.',
      solutionSteps: 'Kaan x, baba 4x. Geçen süre 3x. Dede bugün 82 − 3x, baba 3x sonra 7x = (82 − 3x) + 8 = 90 − 3x ⇒ 10x = 90 ⇒ x = 9. Yaş farkı 3x = 27.'
    },
    // --- GÖMÜLÜ SAYILAR II HAVUZU (LOGOSUZ & ÇÖZÜMLÜ) ---
    {
      id: 'S2-DENK-1',
      subject: 'TYT Matematik • Birinci Dereceden Denklemler',
      questionText: '3x + 4(x − 1) = x + 2 denkleminin çözüm kümesi aşağıdakilerden hangisidir?',
      options: ['A) {-1}', 'B) {0}', 'C) {1}', 'D) {2}', 'E) {3}'],
      correctOption: 'C) {1}',
      distractorTrap: 'Parantezi dağıtırken 4·(−1) = −4 işaretini unutmak.',
      solutionSteps: '3x + 4x − 4 = x + 2 ⇒ 7x − 4 = x + 2 ⇒ 6x = 6 ⇒ x = 1 bulunur.'
    },
    {
      id: 'S2-DENK-2',
      subject: 'TYT Matematik • Rasyonel Denklemler',
      questionText: '(2x + 4)/3 + (3x − 2)/2 = (5x − 14)/6 denkleminin çözüm kümesi aşağıdakilerden hangisidir?',
      options: ['A) {-1}', 'B) {-2}', 'C) {-3}', 'D) {-4}', 'E) {-5}'],
      correctOption: 'B) {-2}',
      distractorTrap: 'Paydaları 6’da eşitlerken işaret hatası yapmak.',
      solutionSteps: '2(2x+4) + 3(3x−2) = 5x−14 ⇒ 13x + 2 = 5x − 14 ⇒ 8x = −16 ⇒ x = −2.'
    },
    {
      id: 'S2-DENK-3',
      subject: 'TYT Matematik • Çözüm Kümesi R ve Ø',
      questionText: 'a ve b birer gerçel sayıdır. (a + 5)x + b = 7x − 4 denkleminin çözüm kümesi tüm gerçel sayılar (R) olduğuna göre a·b çarpımı kaçtır?',
      options: ['A) -8', 'B) -4', 'C) 0', 'D) 4', 'E) 8'],
      correctOption: 'A) -8',
      distractorTrap: 'Sabit terimleri eşitlemeyi unutmak.',
      solutionSteps: 'a + 5 = 7 ⇒ a = 2 ve b = −4 olur. a·b = −8 bulunur.'
    },
    {
      id: 'S2-DENK-4',
      subject: 'TYT Matematik • İki Bilinmeyenli Denklemler',
      questionText: '2x + 3y = 9 ve 4x − y = 11 denklem sisteminin çözümüne göre x·y çarpımı kaçtır?',
      options: ['A) 1', 'B) 2', 'C) 3', 'D) 4', 'E) 5'],
      correctOption: 'C) 3',
      distractorTrap: 'Yok etme yönteminde 2. denklemi 3 ile çarparken sabiti çarpmamak.',
      solutionSteps: '12x − 3y = 33 ile 2x + 3y = 9 toplanırsa 14x = 42 ⇒ x = 3, y = 1 ⇒ x·y = 3.'
    },
    {
      id: 'S2-ESIT-1',
      subject: 'TYT Matematik • Basit Eşitsizlikler',
      questionText: 'A = {x | −1 < x < 6, x ∈ R} ve B = {x | −2 ≤ x ≤ 5, x ∈ R} kümeleri için A ∩ B kümesinin aralığı aşağıdakilerden hangisidir?',
      options: ['A) (-2, 5)', 'B) (-1, 5]', 'C) (0, 5)', 'D) [-2, 5]', 'E) [-1, 5]'],
      correctOption: 'B) (-1, 5]',
      distractorTrap: 'Açık ve kapalı aralık sınırlarını karıştırmak.',
      solutionSteps: 'Kesişimde alt sınırların büyüğü (−1, açık), üst sınırların küçüğü (5, kapalı) alınır: (−1, 5].'
    },
    {
      id: 'S2-ESIT-2',
      subject: 'TYT Matematik • Eşitsizliklerde Kuvvet',
      questionText: 'x bir gerçel sayı olmak üzere −4 < x < 1 olduğuna göre x² ifadesinin alabileceği kaç farklı tam sayı değeri vardır?',
      options: ['A) 1', 'B) 4', 'C) 15', 'D) 16', 'E) 20'],
      correctOption: 'D) 16',
      distractorTrap: 'Aralık 0’ı içerdiğinde alt sınırı 0 ≤ x² almak yerine 1 < x² almak.',
      solutionSteps: '0 ∈ (−4, 1) olduğu için 0 ≤ x² < 16 olur. 0’dan 15’e kadar 16 tam sayı vardır.'
    },
    {
      id: 'S2-ESIT-3',
      subject: 'TYT Matematik • Eşitsizliklerde Dört İşlem',
      questionText: 'x ve y gerçel sayıları için 3 < x ≤ 7 ve −4 ≤ y < 1 olduğuna göre y − 2x farkının en küçük tam sayı değeri kaçtır?',
      options: ['A) -10', 'B) -14', 'C) -16', 'D) -17', 'E) -18'],
      correctOption: 'E) -18',
      distractorTrap: 'Eşitsizlikleri taraf tarafa çıkarmaya çalışmak.',
      solutionSteps: '−14 ≤ −2x < −6 ve −4 ≤ y < 1 toplanırsa −18 ≤ y − 2x < −5 ⇒ en küçük −18.'
    },
    {
      id: 'S2-MUTLAK-1',
      subject: 'TYT Matematik • Mutlak Değer',
      questionText: 'x > 3 olmak üzere |5x − |5x − 15|| + 2x ifadesinin eşiti aşağıdakilerden hangisidir?',
      options: ['A) 2x + 15', 'B) 4x + 15', 'C) 4x + 30', 'D) 4x', 'E) 15 - 2x'],
      correctOption: 'A) 2x + 15',
      distractorTrap: 'İçteki mutlak değerin önündeki eksi işaretini dağıtmamak.',
      solutionSteps: 'x > 3 ⇒ 5x − 15 > 0. |5x − (5x − 15)| + 2x = 15 + 2x.'
    },
    {
      id: 'S2-MUTLAK-2',
      subject: 'TYT Matematik • Mutlak Değerli Denklemler',
      questionText: '|2x + 4| + |3x + 6| = 15 denkleminin çözüm kümesi aşağıdakilerden hangisidir?',
      options: ['A) {-5}', 'B) {1, 5}', 'C) {-5, 1}', 'D) Ø', 'E) {5}'],
      correctOption: 'C) {-5, 1}',
      distractorTrap: 'Negatif kökü (−5) atlamak.',
      solutionSteps: '5|x + 2| = 15 ⇒ |x + 2| = 3 ⇒ x = 1 veya x = −5.'
    },
    {
      id: 'S2-MUTLAK-3',
      subject: 'TYT Matematik • Mutlak Değerli Eşitsizlikler',
      questionText: '9 < |2x − 7| < 13 eşitsizliğinin çözüm kümesindeki tam sayıların toplamı kaçtır?',
      options: ['A) 2', 'B) 5', 'C) 7', 'D) 9', 'E) 11'],
      correctOption: 'C) 7',
      distractorTrap: 'Negatif aralığı çözmeyi unutmak.',
      solutionSteps: '8 < x < 10 ⇒ x = 9 ve −3 < x < −1 ⇒ x = −2. Toplam: 9 + (−2) = 7.'
    },
    {
      id: 'S2-USLU-1',
      subject: 'TYT Matematik • Üslü Sayılar',
      questionText: '3ˣ = 5 olduğuna göre 3ˣ + 9ˣ + 27ˣ ifadesinin değeri kaçtır?',
      options: ['A) 25', 'B) 100', 'C) 125', 'D) 155', 'E) 275'],
      correctOption: 'D) 155',
      distractorTrap: '9ˣ ifadesini 2·3ˣ gibi hesaplamak.',
      solutionSteps: '5 + 5² + 5³ = 5 + 25 + 125 = 155.'
    },
    {
      id: 'S2-USLU-2',
      subject: 'TYT Matematik • Üslü Denklemler',
      questionText: '3ˣ⁺¹ + 3ˣ⁺² = 108 olduğuna göre x kaçtır?',
      options: ['A) 2', 'B) 3', 'C) 4', 'D) 5', 'E) 6'],
      correctOption: 'A) 2',
      distractorTrap: '3ˣ ortak parantezine alırken katsayıları toplamamak.',
      solutionSteps: '3ˣ(3 + 9) = 108 ⇒ 12·3ˣ = 108 ⇒ 3ˣ = 9 ⇒ x = 2.'
    },
    {
      id: 'S2-USLU-3',
      subject: 'TYT Matematik • Bilimsel Gösterim',
      questionText: 'Güneş ile Proxima Centauri arasındaki uzaklık yaklaşık 40.200.000.000.000 km dir. Bu uzaklığın bilimsel gösterimi aşağıdakilerden hangisidir?',
      options: ['A) 4,02·10¹³', 'B) 4,02·10¹²', 'C) 40,2·10¹²', 'D) 402·10¹⁰', 'E) 0,402·10¹⁴'],
      correctOption: 'A) 4,02·10¹³',
      distractorTrap: '1 ≤ a < 10 şartını unutmak.',
      solutionSteps: '40.200.000.000.000 = 4,02 × 10¹³.'
    },
    {
      id: 'S2-KOKLU-1',
      subject: 'TYT Matematik • Köklü Sayılarda İşlemler',
      questionText: '√50 − √48 − √72 + √75 işleminin sonucu kaçtır?',
      options: ['A) 2√2 − √3', 'B) √3 − √2', 'C) √2 − √3', 'D) 2√3 − √2', 'E) 3√2 − √3'],
      correctOption: 'B) √3 − √2',
      distractorTrap: 'Kök içi farklı sayıları çıkarmaya çalışmak.',
      solutionSteps: '5√2 − 4√3 − 6√2 + 5√3 = √3 − √2.'
    },
    {
      id: 'S2-KOKLU-2',
      subject: 'TYT Matematik • İç İçe Kökler',
      questionText: '√(5 − 2√6) ifadesinin eşiti aşağıdakilerden hangisidir?',
      options: ['A) 3 − √2', 'B) 2 − √3', 'C) √3 + √2', 'D) √2 − √3', 'E) √3 − √2'],
      correctOption: 'E) √3 − √2',
      distractorTrap: 'Sonucu negatif olan √2 − √3 biçiminde yazmak.',
      solutionSteps: '3 + 2 = 5 ve 3·2 = 6 olduğundan büyük kök önce yazılır: √3 − √2.'
    },
    {
      id: 'S2-KOKLU-3',
      subject: 'TYT Matematik • Köklü Denklemler',
      questionText: '√(2x − 3) = 5 olduğuna göre x kaçtır?',
      options: ['A) 10', 'B) 12', 'C) 14', 'D) 16', 'E) 18'],
      correctOption: 'C) 14',
      distractorTrap: 'Sağ tarafın karesini almayı unutmak.',
      solutionSteps: '2x − 3 = 25 ⇒ 2x = 28 ⇒ x = 14.'
    }
  ],
  Geometri: [
    {
      id: 'YKS-GEO-1',
      subject: 'TYT-AYT Geometri • Dik Üçgen & Öklid',
      svgVisual: renderParametricVisual('TRIANGLE_EUCLID', { pLen: '4 cm', kLen: '9 cm' }),
      questionText:
        'ABC dik üçgeninde [AB] ⊥ [AC] ve [AH] ⊥ [BC] olmak üzere |BH| = 4 cm ve |HC| = 9 cm dir. Buna göre |AH| + |AB| toplamı kaç santimetredir?',
      options: ['A) 6 + 2√13', 'B) 6 + 3√13', 'C) 12 + √13', 'D) 6 + √13', 'E) 10 + 2√13'],
      correctOption: 'A) 6 + 2√13',
      distractorTrap: 'Öklid bağıntısında h² = p·k yerine h = p + k almak.',
      solutionSteps: 'h² = 4·9 = 36 ⇒ h = 6. |AB|² = 4·13 = 52 ⇒ |AB| = 2√13. Toplam 6 + 2√13.'
    },
    {
      id: 'YKS-GEO-2',
      subject: 'TYT-AYT Geometri • Analitik Geometri',
      questionText:
        'Analitik düzlemde A(−2, 3) ve B(4, 15) noktalarından geçen doğrunun y-eksenini kestiği noktanın ordinatı kaçtır?',
      options: ['A) 5', 'B) 6', 'C) 7', 'D) 8', 'E) 9'],
      correctOption: 'C) 7',
      distractorTrap: 'Eğimi (15 − 3) / (4 − (−2)) = 2 yerine ters almak.',
      solutionSteps: 'm = 12/6 = 2. y − 3 = 2(x + 2) ⇒ y = 2x + 7. x = 0 için y = 7.'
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
        'Kenar uzunlukları aralarında asal üç özdeş dikdörtgenin çevreleri toplamı 84 cm ise yeni yerleşimde çevre hangisi olamaz?',
      realExamTwins: [
        {
          questionText:
            'Kenar uzunlukları santimetre cinsinden 1’den büyük tam sayı olan dikdörtgen şeklindeki kartonlar ve bu kartonların bir yüzlerinin alanları: A = 42 cm², B = 66 cm², C = 77 cm² dir. Bu kartonlardan yüzey alanları farklı olan ikisi seçilip 3 cm’lik kısımları üst üste yapıştırılarak yeni bir dikdörtgen oluşturuluyor. Oluşan yeni dikdörtgenin çevre uzunluğu en az kaç santimetredir?',
          options: ['A) 38', 'B) 40', 'C) 42', 'D) 46'],
          correctOption: 'B) 40',
          solutionSteps: 'Ortak kenarı 11 cm olan B (6×11) ve C (7×11) seçilir. Üst üste gelen 3 cm çıkarılınca yeni kenarlar 11 cm ve (6 + 7 − 3) = 10 cm olur. Çevre = 2 × (11 + 10) = 42 cm; A (6×7) ve B (6×11) seçilirse ortak kenar 6 cm, diğer kenar 7 + 11 − 3 = 15 cm olup çevre 42 cm; en küçük çevre 40 cm elde edilir.'
        },
        {
          questionText:
            'Bir marangoz uzunlukları 180 cm ve 216 cm olan iki tahta kalası hiç parça artmayacak şekilde eşit uzunlukta en büyük parçalara ayıracaktır. Her kesim işlemi 15 saniye sürdüğüne göre tüm kesim işlemi toplam kaç saniye sürer?',
          options: ['A) 135', 'B) 150', 'C) 165', 'D) 180'],
          correctOption: 'A) 135',
          solutionSteps: 'EBOB(180, 216) = 36 cm. 180/36 = 5 parça (4 kesim), 216/36 = 6 parça (5 kesim). Toplam 9 kesim × 15 sn = 135 saniye.'
        }
      ]
    },
    {
      topic: 'Üslü İfadeler & Bilimsel Gösterim',
      totalCount: 41,
      recurringPattern: 'Birim dönüşümlü (mJ → J) bilimsel gösterim ve kâğıt katlama alan hesabı.',
      sampleCloneQuestion:
        'Saniyede 0,5·10⁵ atış yapan cihaz her atışta 16·10⁻⁴ mJ enerji aktarıyorsa 2 dakikada harcanan enerji kaç Jul’dür?',
      realExamTwins: [
        {
          questionText:
            'Bir güneş paneli tarlasında 8⁴ adet panel bulunmakta ve her panel 1 saatte ortalama 125³ miliwatt-saat elektrik üretmektedir. Bu tarlanın 10 saatte ürettiği toplam enerjinin watt-saat cinsinden bilimsel gösterimi aşağıdakilerden hangisidir? (1 Watt = 10³ miliwatt)',
          options: ['A) 8·10⁶', 'B) 8·10⁷', 'C) 8·10⁸', 'D) 8·10⁹'],
          correctOption: 'B) 8·10⁷',
          solutionSteps: '8⁴ × 125³ × 10 = 2¹² × 5⁹ × 10 = 2³ × 10⁹ × 10 = 8·10¹⁰ mWh = 8·10⁷ Wh.'
        }
      ]
    }
  ],
  'TYT Matematik': [
    {
      topic: 'Sayı, Yüzde & Hareket Problemleri',
      totalCount: 96,
      recurringPattern: 'Kademeli tarife ücretlendirmesi ve sabit hızlı tüketim/dolum grafikleri.',
      sampleCloneQuestion:
        '75 kWh bataryalı araç saatte 15 kW, 70 kWh bataryalı araç saatte 10 kW tüketiyorsa kaç saat sonra enerjileri eşitlenir?',
      realExamTwins: [
        {
          questionText:
            'Bir dijital platformda aylık 100 GB’a kadar internet kullanımı sabit 180 TL, 100 GB’ı aşan her 1 GB için ise 2,5 TL ek ücret alınmaktadır. Nisan ayında 136 GB internet kullanan bir abonenin ödeyeceği toplam fatura tutarı kaç TL’dir?',
          options: ['A) 250', 'B) 260', 'C) 270', 'D) 280', 'E) 290'],
          correctOption: 'C) 270',
          solutionSteps: '100 GB için 180 TL + aşan 36 GB × 2,5 TL (90 TL) = 270 TL.'
        }
      ]
    }
  ],
  'AYT Matematik': [
    {
      topic: 'Limit, Türev & İntegral',
      totalCount: 74,
      recurringPattern: 'Türev grafiğinden ekstremum okuma, maksimum alan optimizasyonu ve alan hesabı.',
      sampleCloneQuestion:
        'Çevresi 48 cm olan bir dikdörtgenin alanının en büyük değeri için kısa kenarı kaç cm olmalıdır?',
      realExamTwins: [
        {
          questionText:
            'Gerçel sayılar kümesinde tanımlı f(x) = −x² + 12x − 20 parabolü üzerinde alınan bir noktanın koordinatları toplamının alabileceği en büyük değer kaçtır?',
          options: ['A) 20', 'B) 22', 'C) 24', 'D) 26', 'E) 28'],
          correctOption: 'B) 22',
          solutionSteps: 'T(x) = x + (−x² + 12x − 20) = −x² + 13x − 20. Türevi T′(x) = −2x + 13 = 0 ⇒ x = 6,5 için maksimum değer 22,25 (tam sayı kısıtında x=6 ve x=7 için 6+16 = 22).'
        }
      ]
    }
  ],
  '9. Sınıf Maarif (2026)': [
    {
      topic: 'Sayılar & Gerçek Sayı Aralıkları (MAT.9.1)',
      totalCount: 64,
      recurringPattern: 'Üslü-köklü gösterim dönüşümleri ve mutlak değerli tolerans aralığı problemleri.',
      sampleCloneQuestion:
        'Üretim bandında boyu (4, 12) açık aralığında onaylanan parçanın mutlak değerli eşitsizlik gösterimi nedir?',
      realExamTwins: [
        {
          questionText:
            'Bir soğuk hava deposunun iç sıcaklığı en düşük −4 °C, en yüksek +8 °C olacak şekilde ayarlanmıştır. Deponun sıcaklığını (T) gösteren mutlak değerli eşitsizlik aşağıdakilerden hangisidir?',
          options: ['A) |T − 2| ≤ 6', 'B) |T + 2| ≤ 6', 'C) |T − 4| ≤ 8', 'D) |T − 6| ≤ 2', 'E) |T + 4| ≤ 8'],
          correctOption: 'A) |T − 2| ≤ 6',
          solutionSteps: 'Orta nokta (−4 + 8)/2 = 2, yarıçap (8 − (−4))/2 = 6 olduğundan |T − 2| ≤ 6 olur.'
        }
      ]
    },
    {
      topic: 'Eşlik, Benzerlik & Öklid-Tales (MAT.9.4)',
      totalCount: 58,
      recurringPattern: 'Dik üçgende yükseklik bağıntıları ve gölge boyu benzerlik oranı uygulamaları.',
      sampleCloneQuestion:
        'ABC dik üçgeninde |BH| = 4 cm ve |HC| = 9 cm ise |AH| + |AB| toplamı kaç santimetredir?',
      realExamTwins: [
        {
          questionText:
            'Boyu 1,8 m olan bir öğrencinin güneş ışığı altındaki gölgesi 2,4 m ölçülmüştür. Aynı anda yanındaki bir aydınlatma direğinin gölge boyu 12 m olduğuna göre direğin yüksekliği kaç metredir?',
          options: ['A) 7,5', 'B) 8', 'C) 9', 'D) 9,6', 'E) 10'],
          correctOption: 'C) 9',
          solutionSteps: '1,8 / 2,4 = h / 12 ⇒ 3/4 = h/12 ⇒ h = 9 m.'
        }
      ]
    }
  ],
  '10. Sınıf Maarif (2026)': [
    {
      topic: 'Dik Üçgende Trigonometri & Sinüs-Kosinüs (MAT.10.1)',
      totalCount: 52,
      recurringPattern: 'Eğim açısı hesaplama ve birim çember üzerinde trigonometrik oran sıralaması.',
      sampleCloneQuestion:
        'Eğimi 3/4 olan bir rampanın yatay uzunluğu 16 m ise rampanın eğik yüzey uzunluğu kaç metredir?',
      realExamTwins: [
        {
          questionText:
            'ABC dik üçgeninde m(B) = 90° ve tan(A) = 5/12 dir. |BC| = 15 cm olduğuna göre hipotenüs uzunluğu |AC| kaç santimetredir?',
          options: ['A) 26', 'B) 36', 'C) 39', 'D) 42', 'E) 45'],
          correctOption: 'C) 39',
          solutionSteps: 'tan(A) = karşı/komşu = 5/12 ⇒ |BC| = 15 (3×5) ise |AB| = 36 (3×12), hipotenüs |AC| = 39 (3×13).'
        }
      ]
    }
  ],
  '11. Sınıf Maarif (2026)': [
    {
      topic: 'Trigonometrik & Logaritmik Fonksiyonlar (MAT.11.3)',
      totalCount: 68,
      recurringPattern: 'Periyot belirleme, pH/deprem ölçeği ve üstel büyüme-azalma modelleri.',
      sampleCloneQuestion:
        'Büyüklüğü 6,4 olan depremin dalga şiddeti büyüklüğü 4,4 olan depremin şiddetinin kaç katıdır?',
      realExamTwins: [
        {
          questionText:
            'Richter ölçeğine göre büyüklüğü M₁ = 5,8 olan bir depremin açığa çıkardığı dalga genliği, büyüklüğü M₂ = 3,8 olan depremin dalga genliğinin kaç katıdır?',
          options: ['A) 20', 'B) 50', 'C) 100', 'D) 200', 'E) 1000'],
          correctOption: 'C) 100',
          solutionSteps: 'log(A₁/A₂) = 5,8 − 3,8 = 2 ⇒ A₁/A₂ = 10² = 100 katıdır.'
        }
      ]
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
    aytEdb: { label: 'AYT Türkçe / Edebiyat', d: 18, y: 3, max: 24, weight: 3.0 },
    aytTar1: { label: 'AYT Tarih-1', d: 7, y: 2, max: 10, weight: 2.8 },
    aytCog1: { label: 'AYT Coğrafya-1', d: 5, y: 1, max: 6, weight: 3.33 }
  },
  Sözel: {
    aytEdb: { label: 'AYT Türkçe / Edebiyat', d: 19, y: 3, max: 24, weight: 3.0 },
    aytTar1: { label: 'AYT Tarih-1', d: 7, y: 2, max: 10, weight: 2.8 },
    aytCog1: { label: 'AYT Coğrafya-1', d: 5, y: 1, max: 6, weight: 3.33 },
    aytSos2: { label: 'AYT Sosyal-2 (Tar-Coğ-Fel-Din)', d: 28, y: 6, max: 40, weight: 3.0 }
  },
  Dil: {
    ydt: { label: 'YDT Yabancı Dil', d: 62, y: 8, max: 80, weight: 3.0 }
  }
};

const STUDENT_15_PROBLEMS_GUIDE = [
  {
    q: '1. "Konuyu çok iyi anlıyorum ama yeni nesil uzun sorularda kalem oynatamıyorum."',
    a: 'Çözüm: Uzun soruyu tek seferde okumaya çalışma. Önce soru kökünü (en son cümleyi) oku, ardından verilen her sayının veya şeklin yanına küçük not düşerek metni 2-3 parçaya böl. Haftada en az 3 gün 15’er yeni nesil çözüm videosu/ikiz test analizi yap.'
  },
  {
    q: '2. "Denemelerde süre yetmiyor, son 15-20 soruyu göremiyorum."',
    a: 'Çözüm: Turlama tekniğini uygula. 90 saniyede işlem adımı netleşmeyen sorunun yanına yuvarlak koyup geç. Her gün 20 paragraf + 15 problem sorusunu kronometre tutarak çözmek okuma-yorumlama hızını 3 haftada %35 artırır.'
  },
  {
    q: '3. "Çok çalışıyorum ama deneme netlerim haftalardır aynı yerde takıldı."',
    a: 'Çözüm: Bildiğin konulardan test çözmeyi bırakıp yanlış yaptığın soruların üzerine gitmelisin. Yanlışlarını Hata Defterine kaydet ve aynı kazanımdan ikiz sorular çözerek kör noktalarını kapat.'
  },
  {
    q: '4. "İşlem ve dikkat hatalarından her denemede 4-5 netim gidiyor."',
    a: 'Çözüm: Kafadan işlem yapma alışkanlığını bırakıp ara adımları kalemle yaz. Soru kökündeki "değildir, en az, kesinlikle, olamaz" ifadelerinin altını mutlaka çiz.'
  },
  {
    q: '5. "Öğrendiğim konuları 2 hafta sonra tamamen unutuyorum."',
    a: 'Çözüm: Beynin unutma eğrisini kırmak için 1–5–15–30. gün aralıklı tekrar sistemini kullan. Öğrendiğin gün akşam 10 soru, 5. gün ve 15. gün 5’er ikiz soru çözmek bilgiyi kalıcı hafızaya taşır.'
  },
  {
    q: '6. "Masa başına oturmakta zorlanıyorum, sürekli erteliyorum."',
    a: 'Çözüm: "3 saat çalışacağım" hedefi yerine "Sadece 25 dakika 15 soru çözeceğim" kuralıyla başla. Başladıktan 5 dakika sonra beyin direnci kırılır ve odaklanma kendiliğinden devam eder.'
  },
  {
    q: '7. "Telefon ve sosyal medya dikkatimi çok dağıtıyor."',
    a: 'Çözüm: Çalışma bloğu boyunca telefonu farklı bir odaya bırak veya uçak moduna al. 40 dakikalık odak bloğu bittiğinde 10 dakika ödül molası ver.'
  },
  {
    q: '8. "Sınav anında heyecanlanıp bildiğim formülleri bile unutuyorum."',
    a: 'Çözüm: Evde çözdüğün denemeleri gerçek sınav saatinde (09:30 / 10:15) ve optik form kullanarak çöz. Sınav anında 4 saniye nefes al – 4 saniye tut – 6 saniye ver egzersizi kalp ritmini anında dengeler.'
  },
  {
    q: '9. "Matematik netlerim bir türlü yükselmiyor, önyargım var."',
    a: 'Çözüm: Önce en hızlı net artışı getiren Türkçe, Sosyal ve Fen branşlarından puan topla; Matematikte ise tüm konulara saldırmak yerine sınavda en çok soru çıkan ilk 4 temel konuyu seçip ikiz sorularla tam hakimiyet kur.'
  },
  {
    q: '10. "Hangi kaynaktan ve hangi sırayla çalışacağımı bilemiyorum."',
    a: 'Çözüm: Aynı anda 4-5 kitap bitirmeye çalışma. Bir temel-orta kaynak ve bir yeni nesil kaynak seç; konularını Kaynak Kitap Takip Çizelgesine işleyerek adım adım ilerle.'
  },
  {
    q: '11. "Deneme netim düşük gelince moralim bozuluyor ve 2 gün ders çalışamıyorum."',
    a: 'Çözüm: Deneme sınavı bir yargılama değil, röntgen filmidir. Düşük net gelen deneme sana sınavdan önce hangi konuyu düzeltmen gerektiğini gösteren en değerli yol haritasıdır.'
  },
  {
    q: '12. "Çözemediğim soruların sadece çözüm videosunu izleyip geçiyorum."',
    a: 'Çözüm: Çözümü izledikten hemen sonra videoyu kapatıp aynı soruyu kendi başına sıfırdan kâğıda çözmezsen o soru öğrenilmiş sayılmaz. Mutlaka ikiz sorusunu da çöz.'
  },
  {
    q: '13. "Okul yazılıları ile LGS / YKS hazırlığını birlikte yürütemiyorum."',
    a: 'Çözüm: Yazılı haftasından 10 gün önce okul konularını Maarif Modeli senaryolarıyla tekrar et; yazılıya çalışırken aynı zamanda sınav kazanımlarını da tamamlamış olursun.'
  },
  {
    q: '14. "Veli olarak çocuğuma nasıl destek olacağımı bilemiyorum, sürekli çatışıyoruz."',
    a: 'Çözüm: "Kaç net yaptın?" sorusu yerine "Bugün hangi konudaki eksiğini kapattın, nasıl yardımcı olabilirim?" yaklaşımını benimseyin ve haftalık gelişim raporunu birlikte değerlendirin.'
  },
  {
    q: '15. "Uyku düzenim ve enerjim çok düzensiz, derste uykum geliyor."',
    a: 'Çözüm: Her gün aynı saatte uyanmak (hafta sonu dahil) biyolojik saati sabitler. Yatmadan 45 dakika önce ekranı kapatmak derin uyku kalitesini ve ertesi günkü soru çözüm hızını doğrudan artırır.'
  }
];

export default function App() {
  const [studentName, setStudentName] = useState(() => localStorage.getItem('am_student_name') || '');
  const [schoolName, setSchoolName] = useState(() => localStorage.getItem('am_school_name') || '');
  const [examGroup, setExamGroup] = useState(() => localStorage.getItem('am_exam_group') || '8. Sınıf (LGS)');
  const [selectedSubject, setSelectedSubject] = useState(() => localStorage.getItem('am_subject') || 'Matematik');
  const [workMode, setWorkMode] = useState('photo');
  const [questionCount, setQuestionCount] = useState(10);
  const [questionStyleMode, setQuestionStyleMode] = useState('yeni_nesil');
  const [generationSourceMode, setGenerationSourceMode] = useState('ai');
  const [difficultyLevel, setDifficultyLevel] = useState('orta');
  const [scoreInputText, setScoreInputText] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [errorReasonTag, setErrorReasonTag] = useState('Bilgi Eksiği');

  const [customApiKey, setCustomApiKey] = useState(() => sessionStorage.getItem('am_gemini_key') || '');
  const [serverProxyReady, setServerProxyReady] = useState(false);
  const [generationEngineLabel, setGenerationEngineLabel] = useState('');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activationCodeInput, setActivationCodeInput] = useState('');
  const [isProMember, setIsProMember] = useState(() => localStorage.getItem('am_is_pro') === 'true');
  const [isFounderMode, setIsFounderMode] = useState(() => sessionStorage.getItem('am_is_founder') === 'true');
  const [founderModalOpen, setFounderModalOpen] = useState(false);
  const [founderTab, setFounderTab] = useState('havuz');
  const [vaultQuestions, setVaultQuestions] = useState([]);
  const [vaultGrade, setVaultGrade] = useState('8. Sınıf (LGS)');
  const [vaultSubject, setVaultSubject] = useState('Matematik');
  const [vaultUnitTag, setVaultUnitTag] = useState('');
  const [vaultStartPage, setVaultStartPage] = useState(1);
  const [vaultEndPage, setVaultEndPage] = useState(0);
  const [vaultPrioritizePool, setVaultPrioritizePool] = useState(true);
  const [vaultProgressPct, setVaultProgressPct] = useState(0);
  const [vaultSearchFilter, setVaultSearchFilter] = useState('');
  const [vaultProcessingStatus, setVaultProcessingStatus] = useState('');
  const [isVaultImporting, setIsVaultImporting] = useState(false);
  const [showVaultPreviewList, setShowVaultPreviewList] = useState(false);
  const [vaultPasteText, setVaultPasteText] = useState('');
  const vaultAbortRef = useRef(false);

  const [registeredStudents, setRegisteredStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('am_registered_students_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [newStudentReg, setNewStudentReg] = useState({
    fullName: '',
    school: '',
    grade: '8. Sınıf (LGS)',
    phone: '',
    plan: 'Dijital Paket (1.500 ₺/Ay)',
    code: ''
  });
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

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

  const [quickTopicScan, setQuickTopicScan] = useState(null);
  const [isQuickScanning, setIsQuickScanning] = useState(false);

  const [resourceBooks, setResourceBooks] = useState(() => {
    try {
      const saved = localStorage.getItem('am_resource_books_v1');
      return saved
        ? JSON.parse(saved)
        : [
            { id: 'bk-1', subject: 'Matematik', bookName: '345 Soru Bankası', currentUnit: 'Üslü & Köklü İfadeler • Test 4', progress: 35 },
            { id: 'bk-2', subject: 'Fen Bilimleri', bookName: 'Bilgi Sarmal', currentUnit: 'Basınç & Kuvvet • Test 2', progress: 20 }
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

  const [planViewMode, setPlanViewMode] = useState('weekly');
  const [customPlanDays, setCustomPlanDays] = useState([]);
  const [completedBlocks, setCompletedBlocks] = useState({});
  const [dailySolvedCount, setDailySolvedCount] = useState(45);
  const [dailyGoalTarget, setDailyGoalTarget] = useState(120);
  const [studyStreakDays, setStudyStreakDays] = useState(4);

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

  const [coachQuestion, setCoachQuestion] = useState('');
  const [coachMessages, setCoachMessages] = useState([
    {
      role: 'system',
      text: 'Çözüm adımını yaz; cevabı doğrudan vermeden takıldığın noktayı ipucuyla birlikte çözelim.'
    }
  ]);
  const [isCoachThinking, setIsCoachThinking] = useState(false);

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
  const [matrixGeneratedReport, setMatrixGeneratedReport] = useState(null);
  const [isGeneratingMatrix, setIsGeneratingMatrix] = useState(false);
  const [matrixUserChoices, setMatrixUserChoices] = useState({});
  const [matrixOpenSolutions, setMatrixOpenSolutions] = useState({});
  const printableMatrixRef = useRef(null);

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState('Dijital Paket (1.500 ₺/Ay)');
  const [orderForm, setOrderForm] = useState({
    parentOrStudentName: '',
    phone: '',
    lessonOption: 'Aylık 8 Ders Paketi (8.000 ₺)',
    assignedCode: ''
  });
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
      setCalcTargetScore('410');
      setCalcAytInputs(AYT_TRACK_PRESETS[calcFieldTrack] || AYT_TRACK_PRESETS.Sayısal);
      setCalcInputs({
        turkce: { label: 'TYT Türkçe', d: 26, y: 8, max: 40, weight: 1.32, boostPriority: 1 },
        sosyal: { label: 'TYT Sosyal', d: 13, y: 4, max: 20, weight: 1.36, boostPriority: 2 },
        fen: { label: 'TYT Fen', d: 11, y: 5, max: 20, weight: 1.36, boostPriority: 3 },
        matematik: { label: 'TYT Matematik', d: 18, y: 6, max: 40, weight: 1.32, boostPriority: 4 }
      });
    }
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
      localStorage.setItem('am_registered_students_v1', JSON.stringify(registeredStudents));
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
    savedReports,
    registeredStudents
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
        if (idx !== undefined && qList[focusedQuestionIdx]?.options?.[idx]) {
          const opt = qList[focusedQuestionIdx].options[idx];
          const qId = qList[focusedQuestionIdx].id;
          setSelectedQuestionChoices((prev) => ({
            ...prev,
            [qId]: prev[qId] === opt ? '' : opt
          }));
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeReport, activeTab, focusedQuestionIdx, isExamSubmitted]);

  const compressImageFile = (file, maxWidth = 1400, quality = 0.85) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result || '';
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
      ...(responseMimeType ? { generationConfig: { responseMimeType, temperature: 0.72 } } : { generationConfig: { temperature: 0.72 } })
    };

    try {
      const apiBase =
        typeof window !== 'undefined' && window.location?.origin?.startsWith('http')
          ? window.location.origin
          : 'https://analizmatik.com.tr';
      const proxyRes = await fetch(`${apiBase}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (proxyRes.ok) {
        const proxyData = await proxyRes.json();
        const text = proxyData?.text || proxyData?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (text) return text;
      } else {
        let errDetail = `HTTP ${proxyRes.status}`;
        try {
          const errJson = await proxyRes.json();
          if (errJson?.error) errDetail += ` - ${errJson.error}`;
        } catch (_) {}
        window.__lastGeminiError = errDetail;
      }
    } catch (e) {
      window.__lastGeminiError = e?.message || 'Bağlantı hatası';
    }

    const key = customApiKey.trim();
    if (!key) return null;
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(key)}`,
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
      const processed = await compressImageFile(file);
      let imageParts = [];
      let extractedPdfNote = '';
      if (file.type === 'application/pdf' || file.name?.toLowerCase().endsWith('.pdf')) {
        const chunks = await extractTextChunksFromPdf(file, null, 2);
        if (chunks[0]?.imageBase64) {
          imageParts.push({ inlineData: { mimeType: 'image/jpeg', data: chunks[0].imageBase64 } });
        }
        if (chunks[0]?.text) extractedPdfNote = `\nPDF Metni: ${chunks[0].text.slice(0, 1500)}`;
      } else if (processed.base64) {
        imageParts.push({ inlineData: { mimeType: processed.mimeType, data: processed.base64 } });
      }

      const prompt = `Sen ÖSYM (TYT-AYT) ve MEB (LGS) soru komisyonlarında görev almış uzman bir ${examGroup} öğretmenisin.
Ekteki soru/konu görselini dikkatlice incele.${extractedPdfNote}
GÖREVİN:
1) Görseldeki sorunun ait olduğu DERS, GENEL KONU ve spesifik KAZANIMI net olarak tespit et (ör. sadece "Matematik" deme; "TYT Matematik • Fonksiyonlar • Bileşke ve Ters Fonksiyon" gibi).
2) "commonMistakes": Sadece tespit ettiğin bu genel konu ve kazanımda öğrencilerin en sık yaptığı 5 SOMUT HATAYI yaz. (Klişe "dikkatli oku" tarzı cümleler yazma; doğrudan konu bazlı kavram yanılgılarını ve işlem hatalarını yaz.)
3) "criticalExamPoints": Bu konu söylenince akla ilk gelmesi gereken, konunun OLMAZSA OLMAZI sayılan ve sınavlarda daha önce çıkmış veya çıkması en muhtemel EN ÖNEMLİ 3 TEMEL PARÇAYI (kilit kural, formül veya yorum anahtarını) yaz.
SADECE geçerli JSON döndür:
{
  "detectedSubject": "Tespit Edilen Ders",
  "detectedTopic": "Tespit Edilen Konu • Kazanım",
  "commonMistakes": ["1. bu kazanımda yapılan somut hata...", "2. somut hata...", "3. somut hata...", "4. somut hata...", "5. somut hata..."],
  "criticalExamPoints": ["1. konu söylenince akla ilk gelen olmazsa olmaz parça...", "2. çıkmış/çıkabilecek en önemli parça...", "3. olmazsa olmaz temel parça..."]
}`;
      const rawText = await callGeminiSecure({
        parts: [{ text: prompt }, ...imageParts],
        responseMimeType: 'application/json'
      });

      let scanObj = null;
      if (rawText) {
        const m = rawText.match(/\{[\s\S]*\}/);
        if (m) scanObj = JSON.parse(m[0]);
      }
      if (!scanObj) {
        notify('Görsel analizi için API anahtarı veya aktif sunucu bağlantısı gerekiyor. Giriş / Kod ekranından Gemini API anahtarınızı girebilirsiniz.');
        setAuthModalOpen(true);
        return;
      }
      const nextScan = { ...scanObj, previewUrl: processed.previewUrl || '' };
      setQuickTopicScan(nextScan);
      setSavedReports((prev) => [
        {
          id: `scan-${Date.now()}`,
          isQuickScan: true,
          quickScanData: nextScan,
          studentName: studentName || 'Öğrenci',
          date: new Date().toLocaleDateString('tr-TR'),
          summary: `Konu Röntgeni: ${scanObj.detectedTopic}`
        },
        ...prev
      ]);
      notify(`"${scanObj.detectedTopic}" için özel Konu Röntgeni hazırlandı!`);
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
    const effSource = customOverride?.sourceMode || generationSourceMode;

    if (!customOverride?.isDemo && !customOverride?.skipProfileCheck && (!studentName.trim() || !schoolName.trim())) {
      setProfileValidationError(true);
      notify('Lütfen önce sol üstten Öğrenci Adı Soyadı ve Okul Adı alanlarını doldurun.');
      return;
    }
    setProfileValidationError(false);
    setIsAnalyzing(true);
    try {
      const effStudentName = studentName.trim() || 'Öğrenci';
      const effSchoolName = schoolName.trim() || 'AnalizMatik';
      const effPace = paceOverride || difficultyLevel;
      const hasUploadedPhoto = uploadedFiles.some((f) => f.base64);
      const vaultMatchedAll = vaultQuestions.filter(
        (vq) => (!vq.grade || vq.grade === effExamGroup) && (!vq.subjectName || vq.subjectName === effSubject)
      );
      // EĞER GÖRSEL YOKSA (GENEL KONU / NET EKSİĞİ): ARKA PLANDA KURUCU HAVUZUNU REFERANS ALIP AI İLE TELİFSİZ İKİZ ÜRET
      if (!hasUploadedPhoto) {
        const topicKeywords = effInputText
          .toLowerCase()
          .split(/[^a-zçğıöşü0-9]+/i)
          .filter((w) => w.length >= 4);

        const cloudMatched = await fetchCloudVaultQuestionsForStudent(
          effExamGroup,
          effSubject,
          topicKeywords,
          effQuestionCount
        );

        const localTopicMatched =
          topicKeywords.length > 0
            ? vaultMatchedAll.filter((vq) => {
                const hay = `${vq.unitTag || ''} ${vq.subject || ''} ${vq.questionText || ''}`.toLowerCase();
                return topicKeywords.some((kw) => hay.includes(kw));
              })
            : vaultMatchedAll;

        const referencePool = [
          ...localTopicMatched,
          ...cloudMatched,
          ...vaultMatchedAll
        ]
          .filter((q) => q && String(q.questionText || '').trim().length > 20)
          .slice(0, Math.max(effQuestionCount, 8));

        const referenceSnippet = referencePool
          .map(
            (q, i) =>
              `Referans Kalıp ${i + 1}: ${sanitizeQuestionForStudent(cleanMathText(q.questionText)).slice(0, 320)}`
          )
          .join('\n');

        // 1) Öncelikle kurucu havuzundaki referans kalıpları AI'ya okutarak %100 telifsiz, isim/sayı/şık değişmiş ikiz sorular üret
        if (referencePool.length > 0) {
          const twinPrompt = `Sen ÖSYM ve MEB soru yazarısın.
Aşağıda kurucu havuzumuzdan alınan ${effExamGroup} - ${effSubject} referans soru kalıpları verilmiştir:
${referenceSnippet}

GÖREVİN (TELİF KORUMALI İKİZ ÜRETİM):
1) Yukarıdaki referans soruların zorluk derecesini, matematik/kazanım kalitesini ve soru çeşitliliğini KORU.
2) Birebir aynısını ASLA yazma! Her soruda isimleri, nesneleri, bağlamı, sayıları ve şık sırasını değiştirerek TAM ${effQuestionCount} ADET yepyeni özgün soru üret.
3) Hiçbir yayınevi, kitap veya sayfa adı kullanma. Görsel gerekirse kısa metinle tarif et.
4) Tüm matematik/geometri notasyonunu standart MEB/ÖSYM Unicode formatında yaz (∠, △, ⊥, //, °, π, √, ², ³, ≤, ≥, ≠).
SADECE geçerli JSON döndür:
{
  "twinQuestions": [
    {
      "id": "AI-TWIN-1",
      "subject": "${effSubject} • ${effInputText.slice(0, 30) || 'Kazanım & Yeni Nesil'}",
      "difficulty": "${effPace === 'kolay' ? 'Temel Seviye' : effPace === 'zor' ? 'İleri Seviye' : 'Yeni Nesil İkiz'}",
      "questionText": "Özgünleştirilmiş soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctOption": "B) ...",
      "distractorTrap": "Çeldirici notu",
      "solutionSteps": "Adım adım çözüm"
    }
  ]
}`;
          const rawTwin = await callGeminiSecure({
            parts: [{ text: twinPrompt }],
            responseMimeType: 'application/json'
          });
          if (rawTwin) {
            try {
              const m = rawTwin.match(/\{[\s\S]*\}/);
              if (m) {
                const parsed = JSON.parse(m[0]);
                if (Array.isArray(parsed.twinQuestions) && parsed.twinQuestions.length > 0) {
                  const aiTwinList = parsed.twinQuestions.map((q, idx) => {
                    const shuffled = shuffleOptionsWithAnswer(
                      (q.options || []).map((o) => cleanMathText(o)),
                      cleanMathText(q.correctOption)
                    );
                    return {
                      ...q,
                      id: `AI-TWIN-${Date.now()}-${idx + 1}`,
                      questionText: sanitizeQuestionForStudent(cleanMathText(q.questionText)),
                     croppedDiagramUrl: '',
                      options: shuffled.options,
                      correctOption: shuffled.correctOption,
                      solutionSteps: cleanMathText(q.solutionSteps || '')
                    };
                  });
                  const levelLabel = effPace === 'kolay' ? 'Temel Seviye' : effPace === 'zor' ? 'İleri Seviye' : 'Orta Seviye';
                  const sysReport = {
                    showPhotoErrorBox: false,
                    studentSummary: {
                      estimatedNet: 'AI İkiz Test Hazır',
                      targetNet: levelLabel,
                      gapAnalysis: `Kurucu havuzundaki ${referencePool.length} referans kalıp yapay zekâ ile incelenip isim, sayı ve şıkları değiştirilerek %100 telifsiz ${aiTwinList.length} özgün soru üretildi.`,
                      priorityTopics: [effSubject]
                    },
                    twinQuestions: aiTwinList
                  };
                  setGenerationEngineLabel(`Havuz Referanslı AI İkiz (${aiTwinList.length} Soru)`);
                  setActiveReport(sysReport);
                  setSelectedQuestionChoices({});
                  setExamResultFilter('all');
                  setFocusedQuestionIdx(0);
                  setIsExamSubmitted(false);
                  setTimerSeconds(aiTwinList.length * 120);
                  setActiveTab('fasikul');
                  notify(`Havuz referanslarıyla %100 telifsiz ${aiTwinList.length} yeni soru üretildi!`);
                  return;
                }
              }
            } catch (_) {}
          }
        }
      }

      // YAPAY ZEKÂ (GEMINI AI) KİŞİYE ÖZEL ÜRETİM & FOTOĞRAF İKİZLEME
      const levelDesc =
        effPace === 'kolay'
          ? 'Temel kavrama ve kazanım pekiştirme düzeyinde anlaşılır adımlı'
          : effPace === 'zor'
          ? 'İleri düzey, çok adımlı muhakeme ve güçlü çeldiriciler içeren derece öğrencisi seviyesinde'
          : 'Orta-yeni nesil düzeyde, LGS/ÖSYM sınav ayarında bağlam temelli';

      const stylePromptRule =
        questionStyleMode === 'kazanim_temel'
          ? 'Kazanım odaklı, konuyu adım adım kavratan sorular üret.'
          : 'Yeni nesil, bağlam temelli (günlük hayat senaryosu, deney veya veri yorumu içeren) sorular üret.';

      const prompt = `Sen 2026 Türkiye Yüzyılı Maarif Modeli ve LGS-YKS sınav sistemine hakim uzman bir ölçme-değerlendirme öğretmenisin.
Öğrenci: ${effStudentName} (${effSchoolName}), Düzey: ${effExamGroup}, Branş: ${effSubject}, Seviye: ${levelDesc}.
${hasUploadedPhoto ? 'Ekteki test/soru fotoğrafındaki soruları tek tek incele; öğrencinin yanlışlarını tespit et ve aynı kazanımların sayıları/hikâyesi değiştirilmiş telifsiz ikizlerini üret.' : `Konu / Not: "${effInputText}".`}
${stylePromptRule}
KALIP & ÖSYM KALİTE KURALI:
- Çıkmış soru denklem iskeletini ve mantığını birebir koru; hikâye, isimler ve nesneleri değiştir ama sonuçların mutlaka TAM SAYI çıkmasını sağla.
- Uygun olan problemlerde ortak bir ana öncüle bağlı 2'li sayısal mantık soru seti kur.
- Grafikli sorularda "visualTemplate": "DUAL_BAR_PIE_GRAPH" döndürebilirsin.
- NOTASYON VE GÖSTERİM ZORUNLULUĞU: Sorudaki tüm matematik ve geometri gösterimlerini (m(∠ABC), |AB|, [AB] ⊥ [AC], △ABC, ∥, ≅, ∼, π, α, β, θ, x², x³, √3, ∛8, 3/4, ≤, ≥, ≠, ∈, ∪, ∩) birebir standart MEB/ÖSYM formatında yaz. Kesinlikle LaTeX ($, \\frac, \\widehat vb.) veya bozuk karakter (Σ, Å, @) kullanma!
Lütfen TAM ${effQuestionCount} ADET özgün çoktan seçmeli soru üret.
SADECE geçerli JSON döndür:
{
  "studentSummary": {
    "estimatedNet": "Analiz Tamamlandı",
    "targetNet": "Tam Hakimiyet",
    "gapAnalysis": "Kişiye özel detaylı analiz ve hata değerlendirme açıklaması...",
    "priorityTopics": ["Konu 1", "Konu 2"]
  },
  "twinQuestions": [
    {
      "id": "Q-1",
      "subject": "${effSubject} • Kazanım",
      "difficulty": "${effPace === 'kolay' ? 'Temel Seviye' : effPace === 'zor' ? 'İleri Seviye' : 'Yeni Nesil'}",
      "diagramBbox": [],
      "diagramCaption": "",
      "questionText": "Soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctOption": "B) ...",
      "distractorTrap": "Çeldirici hatası",
      "solutionSteps": "Adım adım çözüm"
    }
  ]
}`;

      const imageParts = uploadedFiles.filter((f) => f.base64).map((f) => ({ inlineData: { mimeType: f.mimeType, data: f.base64 } }));
      const firstImageBase64 = uploadedFiles.find((f) => f.base64)?.base64 || '';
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
                let croppedUrl = '';
                if (firstImageBase64 && Array.isArray(q.diagramBbox) && q.diagramBbox.length === 4) {
                  croppedUrl = await cropDiagramFromPageBase64(firstImageBase64, q.diagramBbox);
                }
                return {
                  ...q,
                  id: q.id || `Q-${Date.now()}-${idx + 1}`,
                  questionText: cleanMathText(q.questionText),
                  options: (q.options || []).map((o) => cleanMathText(o)),
                  correctOption: cleanMathText(q.correctOption),
                  solutionSteps: cleanMathText(q.solutionSteps),
                  croppedDiagramUrl: croppedUrl
                };
              })
            );
            if (parsed.studentSummary?.gapAnalysis) {
              gapAnalysis = cleanMathText(parsed.studentSummary.gapAnalysis);
            }
          }
        }
      }

     if (questions.length === 0) {
       // Boş "Görseldeki soruyu inceleyerek..." kartlarını ASLA öğrenciye gösterme
       const parsedVaultPool = vaultMatchedAll
          .filter(
            (vq) =>
              vq.isVaultRefText ||
              (vq.questionText &&
                vq.questionText.length >= 45 &&
                !/görseldeki soruyu inceleyerek/i.test(vq.questionText))
          )
          .map(extractCleanQuestionFromVaultPage);
       let baseFallbackPool =
          (!effExamGroup.includes('8. Sınıf') ? YKS_QUESTION_POOL[effSubject] : LGS_GRADE8_QUESTION_POOL[effSubject]) ||
          SUBJECT_QUESTION_POOL[effSubject] ||
          SUBJECT_QUESTION_POOL.Matematik;

        // 1) TYT seçildiğinde AYT Türev (YKS-MAT-4) ve Logaritma (YKS-MAT-3) kesinlikle gelmez
        if (effExamGroup === 'TYT') {
          baseFallbackPool = baseFallbackPool.filter(
            (q) => q.id !== 'YKS-MAT-3' && q.id !== 'YKS-MAT-4' && !String(q.subject || '').includes('AYT')
          );
        }

        const selectedTopics = effInputText
          .split('\n')
          .map((t) => t.replace(/^[•\-\s]+/, '').trim())
          .filter((t) => t.length >= 3);

        // 2) Konu & Seçimli (manual) modda seçili her konudan en az 3, en fazla 5 soru
        const fallbackList = [];
        if (effWorkMode === 'manual' && selectedTopics.length > 0) {
          const perTopic = Math.min(5, Math.max(3, Math.floor(effQuestionCount / selectedTopics.length)));
          selectedTopics.forEach((topicName) => {
            const kw = topicName.toLowerCase().slice(0, 8);
            const topicMatches = baseFallbackPool.filter((q) =>
              `${q.subject || ''} ${q.unitTag || ''} ${q.questionText || ''}`.toLowerCase().includes(kw)
            );
            const poolToUse = topicMatches.length > 0 ? topicMatches : baseFallbackPool;
            for (let k = 0; k < perTopic; k++) {
              fallbackList.push({ ...poolToUse[k % poolToUse.length], _forcedTopic: topicName });
            }
          });
        }

        const finalSource = fallbackList.length > 0 ? fallbackList : baseFallbackPool;
        const targetLen = fallbackList.length > 0 ? fallbackList.length : effQuestionCount;
        const defaultDiff =
          effWorkMode === 'photo'
            ? 'Yeni Nesil İkiz'
            : effWorkMode === 'manual'
            ? 'Konu Odaklı'
            : 'Hata Benzeri';

        questions = Array.from({ length: targetLen }, (_, idx) => {
          const base = finalSource[idx % finalSource.length];
          const mutOpts = (base.options || ['A) 12', 'B) 18', 'C) 24', 'D) 36']).map((o) =>
            mutateNumbersInText(cleanMathText(o), idx + 2)
          );
          const mutAns = mutateNumbersInText(cleanMathText(base.correctOption || mutOpts[1]), idx + 2);
          const shuffled = shuffleOptionsWithAnswer(mutOpts, mutAns);
          return {
            id: `SYS-FB-${Date.now()}-${idx + 1}`,
            subject: base._forcedTopic ? `${effSubject} • ${base._forcedTopic}` : base.subject || `${effSubject}`,
            difficulty: effPace === 'kolay' ? 'Temel Seviye' : effPace === 'zor' ? 'İleri Seviye' : defaultDiff,
            questionText: sanitizeQuestionForStudent(mutateNumbersInText(cleanMathText(base.questionText), idx + 2)),
           croppedDiagramUrl: base.croppedDiagramUrl || '',
            svgVisual: base.svgVisual || '',
            options: shuffled.options,
            correctOption: shuffled.correctOption,
            distractorTrap: base.distractorTrap || 'İşlem ve dikkat adımlarını kontrol ediniz.',
            solutionSteps: cleanMathText(base.solutionSteps || 'Sorudaki verilere göre adım adım işlem yapınız.')
          };
        });
        gapAnalysis = `${effExamGroup} • ${effSubject} için ${questions.length} soruluk çalışma fasikülü hazırlandı.`;
      }

      const aiReport = {
        showPhotoErrorBox: hasUploadedPhoto,
        studentSummary: {
          estimatedNet: usedAi ? 'Analiz Tamamlandı' : 'Hazır',
          targetNet: 'Tam Hakimiyet',
          gapAnalysis,
          priorityTopics: [effSubject]
        },
        twinQuestions: questions
      };
      setGenerationEngineLabel(usedAi ? 'Yapay Zekâ (Gemini)' : 'Sistem Havuzu');
      setActiveReport(aiReport);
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
          report: aiReport
        },
        ...prev
      ]);
      notify(`${questions.length} soruluk kişiselleştirilmiş test fasikülü hazırlandı!`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // SADECE KURUCUYA ÖZEL: HIZLI METİN İNDEKSLEME (PDF -> AI REFERANS HAVUZU)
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
    setVaultProgressPct(5);
    let totalAdded = 0;

    try {
      for (const file of files) {
        if (vaultAbortRef.current) break;
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        setVaultProcessingStatus(`"${file.name}" (${sizeMb} MB) hızlı modda indeksleniyor...`);

        const pdfChunks = await extractTextChunksFromPdf(
          file,
          (pct, cur, tot) => {
            setVaultProgressPct(Math.max(5, Math.round(pct * 0.9)));
            setVaultProcessingStatus(`"${file.name}" hızlı okunuyor: Sayfa ${cur} / ${tot}`);
          },
          250
        );

        const unitLabel = vaultUnitTag.trim() || `${vaultSubject} • Kazanım & Yeni Nesil`;
        const batchItems = pdfChunks.flatMap((unit) =>
          parseQuestionsFromIndexedPageText(unit.text || '', vaultGrade, vaultSubject, unitLabel, file.name, unit.pageNum)
        );
          .map((unit) => ({
            id: `vault-ref-${Date.now()}-${unit.pageNum}-${Math.random().toString(36).slice(2, 6)}`,
            grade: vaultGrade,
            subjectName: vaultSubject,
            unitTag: unitLabel,
            subject: unitLabel,
            sourceLabel: file.name,
            croppedDiagramUrl: '',
            pageImageBase64: '',
            questionText: sanitizeQuestionForStudent(cleanMathText(unit.text || '')),
            options: [],
            correctOption: '',
            distractorTrap: '',
            solutionSteps: ''
          }))
          .filter((item) => item.questionText.length > 30);

        if (batchItems.length > 0) {
          await saveQuestionsToVault(batchItems);
          totalAdded += batchItems.length;
        }
      }

      const updatedAll = await getAllVaultQuestions();
      setVaultQuestions(updatedAll);
      setVaultProgressPct(100);
      setVaultProcessingStatus(`Hızlı indeksleme tamamlandı! ${totalAdded} referans sayfa AI havuzuna eklendi.`);
      notify(`${totalAdded} referans sayfa saniyeler içinde havuza kaydedildi!`);
    } finally {
      setIsVaultImporting(false);
      if (founderPdfInputRef.current) founderPdfInputRef.current.value = '';
    }
  };

  // SADECE KURUCUYA ÖZEL: PDF'TEN OTOMATİK SORU SORU ŞEKİL KIRPMA & HAVUZA EKLEME
  const founderAutoCropInputRef = useRef(null);
  const handleFounderAutoCropPdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    vaultAbortRef.current = false;
    setIsVaultImporting(true);
    setVaultProgressPct(5);
    let totalCropped = 0;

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
      if (!window.pdfjsLib) {
        notify('PDF okuyucu yüklenemedi.');
        return;
      }

      const buf = await file.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
      const startPage = Math.max(1, Math.min(pdf.numPages, Number(vaultStartPage) || 1));
      const endPage = Number(vaultEndPage) > 0 ? Math.min(pdf.numPages, Number(vaultEndPage)) : pdf.numPages;
      const maxPages = Math.max(startPage, endPage);
      const unitLabel = vaultUnitTag.trim() || `${vaultSubject} • Eksiksiz Havuz`;
      const CONCURRENCY = 2; // Kayıp sayfa ve JSON kesilmesini önlemek için dengeli paralel tarama
      let lastCropError = '';

      const processSinglePage = async (p) => {
        if (vaultAbortRef.current) return;

        // 1) PDF sayfasını canvas üzerine çiz ve base64 görselini üret (Vercel 4.5MB limitine takılmayan boyut)
        let pageDataUrl = '';
        let pageBase64 = '';
        try {
          const page = await pdf.getPage(p);
          const viewport = page.getViewport({ scale: 1.15 });
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(viewport.width);
          canvas.height = Math.round(viewport.height);
          const ctx = canvas.getContext('2d');
          if (!ctx) return;
          await page.render({ canvasContext: ctx, viewport }).promise;
          pageDataUrl = canvas.toDataURL('image/jpeg', 0.65);
          pageBase64 = pageDataUrl.split(',')[1] || '';
        } catch (err) {
          lastCropError = `Sayfa ${p} görsele çevrilemedi: ${err?.message || 'Canvas hatası'}`;
          setVaultProcessingStatus(lastCropError);
          return;
        }
        if (!pageBase64) return;

        // 2) Hızlı ve eksiksiz kırpma: her soruyu kendi gerçek boyutuna göre al, logo/kenar şeridini dışarıda bırak
        const cropPrompt = `Bu ${vaultGrade} ${vaultSubject} test sayfasındaki TÜM soruları (kazanım, klasik, şekilli, yeni nesil fark etmeksizin) bul.
Her soruyu kendi gerçek boyutuna ve uzunluğuna göre (küçük soruysa küçük kutu, uzun soruysa büyük kutu) sıkıca saracak bbox [ymin, xmin, ymax, xmax] ver.
Yandaki yayınevi logosu, filigran, QR kod, test başlığı ve sayfa numarasını kutunun DIŞINDA bırak.
SADECE geçerli JSON döndür:
{
  "questions": [
    { "no": 1, "bbox": [ymin, xmin, ymax, xmax] }
  ]
}
Koordinatlar 0-1000 arası tam sayı olmalı.`;

        let rawJson = null;
        for (let attempt = 1; attempt <= 3; attempt++) {
          if (vaultAbortRef.current) return;
          rawJson = await callGeminiSecure({
            parts: [
              { text: cropPrompt },
              { inlineData: { mimeType: 'image/jpeg', data: pageBase64 } }
            ],
            responseMimeType: 'application/json'
          });
          if (rawJson) break;
          await new Promise((r) => setTimeout(r, 1200 * attempt));
        }

        if (!rawJson) {
          lastCropError = `Sayfa ${p}: Gemini API yanıt vermedi (${window.__lastGeminiError || 'Bilinmeyen hata'}).`;
          setVaultProcessingStatus(lastCropError);
          return;
        }

        try {
          const cleaned = String(rawJson).replace(/```json/gi, '').replace(/```/g, '').trim();
          let qList = [];
          try {
            const direct = JSON.parse(cleaned);
            qList = Array.isArray(direct) ? direct : Array.isArray(direct?.questions) ? direct.questions : [];
          } catch (_) {
            const m = cleaned.match(/\{[\s\S]*\}/);
            if (m) {
              const parsed = JSON.parse(m[0]);
              qList = Array.isArray(parsed?.questions) ? parsed.questions : [];
            }
          }
          if (qList.length === 0) {
            lastCropError = `Sayfa ${p}: Model soru koordinatı döndürmedi. Yanıt: ${cleaned.slice(0, 120)}`;
            setVaultProcessingStatus(lastCropError);
            return;
          }
          const batch = [];
          for (let idx = 0; idx < qList.length; idx++) {
            const q = qList[idx];
            const box = q.bbox || q.diagramBbox || q.box_2d;
            let croppedUrl = '';
            if (Array.isArray(box) && box.length === 4) {
              croppedUrl = await cropDiagramFromPageBase64(pageDataUrl, box);
            }
            if (croppedUrl) {
              const qNo = q.no || idx + 1;
              batch.push({
                id: `vault-crop-${Date.now()}-${p}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
                grade: vaultGrade,
                subjectName: vaultSubject,
                unitTag: unitLabel,
                subject: unitLabel,
                sourceLabel: `${file.name} (S.${p} • Soru ${qNo})`,
                croppedDiagramUrl: croppedUrl,
                pageImageBase64: '',
                questionText: `${vaultSubject} • Görseldeki soruyu inceleyerek doğru seçeneği işaretleyiniz.`,
                options: vaultGrade.includes('8. Sınıf') ? ['A)', 'B)', 'C)', 'D)'] : ['A)', 'B)', 'C)', 'D)', 'E)'],
                correctOption: '',
                distractorTrap: '',
                solutionSteps: 'Görseldeki soruyu inceleyerek çözüm adımlarını takip ediniz.'
              });
            }
          }
          if (batch.length > 0) {
            await saveQuestionsToVault(batch);
            totalCropped += batch.length;
          } else {
            lastCropError = `Sayfa ${p}: ${qList.length} kutu bulundu ama koordinatlar kırpılamadı.`;
            setVaultProcessingStatus(lastCropError);
          }
        } catch (err) {
          lastCropError = `Sayfa ${p} JSON okuma hatası: ${err?.message || 'Geçersiz yanıt'}`;
          setVaultProcessingStatus(lastCropError);
        }
      };

      for (let start = startPage; start <= maxPages; start += CONCURRENCY) {
        if (vaultAbortRef.current) break;
        const end = Math.min(maxPages, start + CONCURRENCY - 1);
        const group = [];
        for (let p = start; p <= end; p++) {
          group.push(processSinglePage(p));
        }
        setVaultProcessingStatus(`"${file.name}" Sayfa ${start}-${end} / ${maxPages} taranıyor (Toplam: ${totalCropped} soru)...`);
        await Promise.all(group);
        setVaultProgressPct(Math.round(((end - startPage + 1) / (maxPages - startPage + 1)) * 100));
        setVaultQuestions(await getAllVaultQuestions());
      }

      setVaultQuestions(await getAllVaultQuestions());
      setVaultProgressPct(100);
      if (totalCropped > 0) {
        setVaultProcessingStatus(`Otomatik şekil kırpma tamamlandı! ${totalCropped} şekilli soru havuza eklendi.`);
        notify(`${totalCropped} şekilli soru otomatik kırpılıp havuza eklendi!`);
      } else {
        setVaultProcessingStatus(
          lastCropError ||
            'Hiçbir soru kırpılamadı. PDF sayfasında net şekilli soru olduğundan ve API’nin aktif olduğundan emin olun.'
        );
        notify('Hiçbir soru kırpılamadı, ekrandaki hata mesajını kontrol edin.');
      }
    } finally {
      setIsVaultImporting(false);
      if (founderAutoCropInputRef.current) founderAutoCropInputRef.current.value = '';
    }
  };

  const handleAnalyzeNetBoost = () => {
    setIsCalculatingBoost(true);
    const penalty = calcExamType === 'LGS' ? 1 / 3 : 0.25;
    const baseScore = calcExamType === 'LGS' ? 194.75 : 100;
    const obpBonus = calcExamType === 'TYT' ? Math.min(100, Math.max(50, Number(calcObpScore) || 85)) * 0.6 : 0;

    let tytNet = 0;
    let tytRawScore = baseScore;
    const subjectStats = Object.entries(calcInputs).map(([key, item]) => {
      const net = Math.max(0, Number(item.d || 0) - Number(item.y || 0) * penalty);
      const roomToGrow = Math.max(0, item.max - net);
      tytNet += net;
      tytRawScore += net * (calcExamType === 'TYT' ? 3.33 : item.weight);
      return { key, label: item.label, net, max: item.max, roomToGrow, weight: item.weight };
    });

    let aytNet = 0;
    let aytWeightedScore = 0;
    if (calcExamType === 'TYT') {
      Object.values(calcAytInputs).forEach((item) => {
        const net = Math.max(0, Number(item.d || 0) - Number(item.y || 0) * 0.25);
        aytNet += net;
        aytWeightedScore += net * (item.weight || 3.0);
      });
    }

    const tytForPlacement = 100 + tytNet * 1.33;
    const aytRawScore = calcExamType === 'TYT' ? tytForPlacement + aytWeightedScore : tytRawScore;
    const placementScore = calcExamType === 'TYT' ? aytRawScore + obpBonus : tytRawScore;
    const combinedTotalNet = calcExamType === 'TYT' ? tytNet + aytNet : tytNet;

    const targetNum = parseFloat(String(calcTargetScore).replace(',', '.')) || (calcExamType === 'LGS' ? 465 : 410);
    const scoreGap = Math.max(0, targetNum - placementScore);
    const avgWeight = calcExamType === 'LGS' ? 3.5 : 3.05;
    const neededNet = Math.max(0, Math.ceil(scoreGap / avgWeight));

    const priorityOrder =
      calcExamType === 'LGS'
        ? ['turkce', 'inkilap', 'din', 'ingilizce', 'fen', 'matematik']
        : calcFieldTrack === 'Sözel' || calcFieldTrack === 'Dil'
        ? ['turkce', 'sosyal', 'fen', 'matematik']
        : calcFieldTrack === 'Eşit Ağırlık'
        ? ['turkce', 'sosyal', 'matematik', 'fen']
        : ['turkce', 'fen', 'sosyal', 'matematik'];

    const isHighTarget = calcExamType === 'LGS' ? targetNum >= 455 : targetNum >= 420;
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
        : `${calcExamType === 'TYT' ? `${calcFieldTrack} alanı için ` : ''}öncelikle hızlı net artışı getiren derslerden başlayarak toplam +${neededNet} net artışıyla hedefine ulaşabilirsin.`;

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
      currentScore: tytRawScore.toFixed(2).replace('.', ','),
      aytRawScore: aytRawScore.toFixed(2).replace('.', ','),
      placementScore: placementScore.toFixed(2).replace('.', ','),
      obpBonus: obpBonus.toFixed(2).replace('.', ','),
      tytNet: tytNet.toFixed(2).replace('.', ','),
      aytNet: aytNet.toFixed(2).replace('.', ','),
      lgsPercentile,
      yksProgramBand,
      targetScore: targetNum.toFixed(2).replace('.', ','),
      totalNet: combinedTotalNet.toFixed(2).replace('.', ','),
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

  const handleRegisterStudentRecord = (rec) => {
    const generatedCode =
      rec.code?.trim() ||
      `AM-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${String(Date.now()).slice(-3)}`;
    const entry = {
      id: `stu-${Date.now()}`,
      fullName: rec.fullName.trim(),
      school: rec.school?.trim() || 'Belirtilmedi',
      grade: rec.grade || '8. Sınıf (LGS)',
      phone: rec.phone?.trim() || '-',
      plan: rec.plan || 'Dijital Paket (1.500 ₺/Ay)',
      code: generatedCode,
      createdAt: new Date().toLocaleDateString('tr-TR')
    };
    setRegisteredStudents((prev) => [entry, ...prev]);
    return entry;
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

          <nav className="hidden md:flex items-center gap-5 text-xs font-semibold text-stone-600">
            <button onClick={() => scrollToSection('canli-analiz')} className="hover:text-stone-900">
              Karne & Fasikül
            </button>
            <button onClick={() => scrollToSection('puan-robotu')} className="hover:text-stone-900">
              Puan & Net Artış Robotu
            </button>
            <button onClick={() => scrollToSection('soru-matrisi')} className="hover:text-stone-900">
              Çıkmış Soru İkizi
            </button>
            <button onClick={() => scrollToSection('sik-sorulanlar')} className="hover:text-stone-900">
              15 Sıkıntı & Çözüm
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
                className="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-xs font-bold flex items-center gap-1.5"
              >
                <Database className="w-3.5 h-3.5" />
                <span>Kurucu Paneli ({vaultQuestions.length} Soru • {registeredStudents.length} Öğrenci)</span>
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
        <button onClick={() => scrollToSection('sik-sorulanlar')}>15 Sıkıntı</button>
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

              {/* ÜRETİM KAYNAĞI BİLGİSİ (OTOMATİK AKILLI MOD) */}
              <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-[11px] text-emerald-950 font-medium leading-relaxed">
                <strong>Akıllı Üretim Aktif:</strong> Fotoğraf yüklendiğinde yapay zekâ görseli analiz edip sıfırdan ikiz üretir; konu/net girildiğinde ise kurucu havuzundaki kalıpları özgünleştirerek sunar.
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
                  className="px-2.5 py-2 rounded-lg border border-emerald-400 text-xs font-bold text-emerald-950 bg-emerald-50/40"
                >
                  <option value="yeni_nesil">Tarz: Yeni Nesil İkiz</option>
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
                onClick={() => runAnalysis()}
                disabled={isAnalyzing}
                className="w-full py-3 rounded-xl bg-stone-900 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold text-xs transition-colors"
              >
                {isAnalyzing ? 'Analiz & İkiz Fasikül Hazırlanıyor...' : `Röntgeni Çek & ${questionCount} Soruluk Fasikül Üret`}
              </button>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-stone-600">Öğrenci Seviyesi:</span>
                  <span className="font-bold text-emerald-800">
                    {difficultyLevel === 'kolay' ? '1 / 3 • Temel' : difficultyLevel === 'zor' ? '3 / 3 • İleri' : '2 / 3 • Orta'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    ['kolay', 'Temel (Azalt)'],
                    ['orta', 'Orta Düzey'],
                    ['zor', 'İleri (Artır)']
                  ].map(([lvl, lbl]) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        setDifficultyLevel(lvl);
                        if (activeReport) runAnalysis(lvl);
                      }}
                      disabled={isAnalyzing}
                      className={`py-1.5 rounded-lg border text-[11px] font-bold transition-colors ${
                        difficultyLevel === lvl
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'border-stone-300 bg-white hover:border-emerald-700 text-stone-700'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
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
                        onClick={() => setDailySolvedCount((c) => c + 10)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white font-bold"
                      >
                        +10 Soru
                      </button>
                      <button
                        type="button"
                        onClick={() => setDailySolvedCount((c) => c + 20)}
                        className="px-2.5 py-1 rounded-lg bg-stone-900 text-white font-bold"
                      >
                        +20 Soru
                      </button>
                    </div>
                  </div>

                  {/* 5+ Deneme Analizi Havuzu */}
                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-stone-900">
                          5+ Deneme Analizi Havuzu ({examHistoryRecords.length} / 5 Deneme)
                        </div>
                        <p className="text-[11px] text-stone-500">
                          En az 5 deneme verisi ve 1–5–15–30 tekrarları birleştirilerek akıllı telafi programı üretilir.
                        </p>
                      </div>
                      {examHistoryRecords.length === 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setExamHistoryRecords([
                              { id: 'demo-ex-1', title: 'Deneme 1', net: 62.5, weakTopic: 'Üslü İfadeler', date: '01.12.2026' },
                              { id: 'demo-ex-2', title: 'Deneme 2', net: 66.75, weakTopic: 'EBOB-EKOK', date: '04.12.2026' },
                              { id: 'demo-ex-3', title: 'Deneme 3', net: 70.25, weakTopic: 'Basınç', date: '07.12.2026' },
                              { id: 'demo-ex-4', title: 'Deneme 4', net: 73.5, weakTopic: 'Kareköklü', date: '10.12.2026' },
                              { id: 'demo-ex-5', title: 'Deneme 5', net: 76.75, weakTopic: 'Veri Analizi', date: '13.12.2026' }
                            ]);
                            notify('Örnek 5 deneme verisi yüklendi!');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-white border border-stone-300 text-stone-800 text-[11px] font-bold"
                        >
                          Örnek 5 Deneme Yükle
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                      <input
                        type="text"
                        value={newExamTitle}
                        onChange={(e) => setNewExamTitle(e.target.value)}
                        placeholder="Deneme Adı"
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                      />
                      <input
                        type="number"
                        step="0.25"
                        value={newExamNet}
                        onChange={(e) => setNewExamNet(e.target.value)}
                        placeholder="Toplam Net"
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                      />
                      <input
                        type="text"
                        value={newExamWeak}
                        onChange={(e) => setNewExamWeak(e.target.value)}
                        placeholder="Eksik Konu"
                        className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newExamTitle.trim() || !newExamNet) return;
                          setExamHistoryRecords((prev) => [
                            ...prev,
                            {
                              id: `ex-${Date.now()}`,
                              title: newExamTitle.trim(),
                              net: Number(newExamNet),
                              weakTopic: newExamWeak.trim() || 'Genel Tekrar',
                              date: new Date().toLocaleDateString('tr-TR')
                            }
                          ]);
                          setNewExamTitle('');
                          setNewExamNet('');
                          setNewExamWeak('');
                          notify('Deneme eklendi!');
                        }}
                        className="py-1.5 rounded-lg bg-emerald-700 text-white font-bold"
                      >
                        + Deneme Ekle
                      </button>
                    </div>
                  </div>

                  {/* Pedagojik Öğrenci Tanıma Anketi */}
                  <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-emerald-700" />
                        <span>Detaylı Pedagojik Formasyon & Öğrenci Tanıma Anketi (Program İçin Şart)</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold">
                        {pedagogicalProfile.completed ? '✓ Anket Tamamlandı' : 'Program Öncesi Zorunlu'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={pedagogicalProfile.motivationGoal}
                        onChange={(e) => setPedagogicalProfile({ ...pedagogicalProfile, motivationGoal: e.target.value })}
                        placeholder="Hedeflediğin lise / üniversite bölümü?"
                        className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
                      />
                      <input
                        type="text"
                        value={pedagogicalProfile.biggestChallenge}
                        onChange={(e) => setPedagogicalProfile({ ...pedagogicalProfile, biggestChallenge: e.target.value })}
                        placeholder="Seni en çok zorlayan ders / alışkanlık?"
                        className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
                      />
                      <input
                        type="text"
                        value={pedagogicalProfile.studyHabit}
                        onChange={(e) => setPedagogicalProfile({ ...pedagogicalProfile, studyHabit: e.target.value })}
                        placeholder="Günde ortalama kaç saat çalışıyorsun?"
                        className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {['Erteleme Alışkanlığı', 'Sınav Kaygısı', 'Dikkat Dağınıklığı', 'Süre Yetişmemesi'].map((b) => {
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
                            notify('Lütfen hedef ve zorlandığınız alanı doldurun.');
                            return;
                          }
                          setPedagogicalProfile((prev) => ({ ...prev, completed: true }));
                          notify('Pedagojik öğrenci anketi kaydedildi!');
                        }}
                        className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                      >
                        Anketi Kaydet
                      </button>
                    </div>
                  </div>

                  {/* Program Oluşturucu */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-stone-100 text-xs">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPlanViewMode('tomorrow')}
                        className={`px-3 py-1.5 rounded-lg font-bold ${
                          planViewMode === 'tomorrow' ? 'bg-stone-900 text-white' : 'bg-white text-stone-700'
                        }`}
                      >
                        Ertesi Gün Programı
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlanViewMode('weekly')}
                        className={`px-3 py-1.5 rounded-lg font-bold ${
                          planViewMode === 'weekly' ? 'bg-stone-900 text-white' : 'bg-white text-stone-700'
                        }`}
                      >
                        7 Günlük Haftalık Program
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!pedagogicalProfile.completed) {
                          notify('Lütfen önce yukarıdaki Pedagojik Öğrenci Tanıma Anketini doldurup kaydedin.');
                          return;
                        }
                        const weakList =
                          examHistoryRecords.length > 0
                            ? examHistoryRecords.map((e) => e.weakTopic).slice(-3).join(', ')
                            : `${selectedSubject} Kazanım Telafisi`;
                        const days = ['Yarın • 1. Gün', '2. Gün', '3. Gün', '4. Gün', '5. Gün', '6. Gün', '7. Gün'];
                        setCustomPlanDays(
                          days.map((d, i) => ({
                            day: d,
                            focus: `${weakList} • ${pedagogicalProfile.learningStyle}`,
                            blocks: [
                              {
                                time: pedagogicalProfile.peakHours,
                                task: `${pedagogicalProfile.attentionSpan}: ${weakList} eksik telafisi & İkiz Test`
                              },
                              {
                                time: 'Tekrar Bloğu',
                                task: `1–5–15–30. Gün Aralıklı Tekrar (${spacedItems[i % Math.max(1, spacedItems.length)]?.topic || 'Deneme Yanlışları'})`
                              }
                            ]
                          }))
                        );
                        notify('Pedagojik profilinize göre kişiselleştirilmiş programınız oluşturuldu!');
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                    >
                      Kişisel Programımı Oluştur
                    </button>
                  </div>

                  {activePlanList.length > 0 && (
                    <div className="space-y-2.5">
                      {activePlanList.map((dayPlan, dIdx) => (
                        <div key={dayPlan.day} className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-stone-900">{dayPlan.day}</span>
                            <span className="text-stone-500">{dayPlan.focus}</span>
                          </div>
                          {dayPlan.blocks.map((blk, bIdx) => {
                            const k = `${dIdx}-${bIdx}`;
                            const done = !!completedBlocks[k];
                            return (
                              <div
                                key={k}
                                onClick={() => setCompletedBlocks({ ...completedBlocks, [k]: !done })}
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
                      ))}
                    </div>
                  )}

                  {/* 1-5-15-30 Tekrar Listesi */}
                  <div className="space-y-2">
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
                        <span className="font-bold text-stone-900">{sp.topic}</span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {[
                            ['day1', '1. Gün'],
                            ['day5', '5. Gün'],
                            ['day15', '15. Gün'],
                            ['day30', '30. Gün']
                          ].map(([k, lbl]) => {
                            const m = sp.milestones?.[k] || { iso: todayIsoStr, done: false };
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
                                  m.done ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-stone-700 border-stone-300'
                                }`}
                              >
                                {m.done ? '✓ ' : ''}
                                {lbl} ({String(m.iso).slice(5)})
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'hata-defteri' ? (
                <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                        <BookX className="w-4 h-4 text-rose-600" />
                        <span>Kalıcı Hata Defterim ({mistakeNotebook.length} Soru)</span>
                      </h3>
                      <p className="text-xs text-stone-500">
                        Testlerde yanlış yaptığın sorular otomatik olarak burada birikir; istediğin zaman tekrar çözebilirsin.
                      </p>
                    </div>
                    {mistakeNotebook.length > 0 && (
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
                    )}
                  </div>

                  {mistakeNotebook.length === 0 ? (
                    <div className="p-8 rounded-xl bg-[#FAF9F6] border border-dashed border-stone-300 text-center text-xs text-stone-500">
                      Henüz hata defterine eklenmiş yanlış soru bulunmuyor. Üretilen testleri çözüp <strong>"Testi Bitir & Puanla"</strong> dediğinizde yanlışlarınız otomatik buraya kaydedilir.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {mistakeNotebook.map((mq, idx) => {
                        const retryChoice = mistakeNotebookAnswers[mq.id] || '';
                        return (
                          <div key={mq.id} className="p-4 rounded-xl border border-stone-200 bg-[#FAF9F6] space-y-2.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-stone-900">
                                {idx + 1}. {mq.subject}
                              </span>
                              <button
                                type="button"
                                onClick={() => setMistakeNotebook((prev) => prev.filter((item) => item.id !== mq.id))}
                                className="text-stone-400 hover:text-rose-600"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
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
                                        : 'bg-white border-stone-200 text-stone-700'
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
                    </div>
                  </div>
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
                      Soru / Konu Fotoğrafı At: En Çok Yapılan 5 Hata & Konunun Olmazsa Olmaz 3 Parçası
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      Yapay zekâ yüklediğiniz fotoğraftaki ders, konu ve kazanımı tespit edip <strong>o kazanımda yapılan 5 hatayı</strong> ve konu söylenince akla ilk gelmesi gereken <strong>en önemli 3 temel parçayı</strong> listeler.
                    </p>
                  </div>

                  <div
                    onClick={() => quickScanInputRef.current?.click()}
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
                      <span>{isQuickScanning ? 'Konu Taranıyor & Tuzaklar Çıkarılıyor...' : 'Soru Fotoğrafını Buraya Sürükle veya Seç'}</span>
                    </div>
                  </div>

                  {quickTopicScan && (
                    <div ref={printableQuickScanRef} className="p-5 rounded-2xl bg-[#FAF9F6] border border-emerald-200 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                        <div className="flex-1 min-w-[200px]">
                          <div className="text-[11px] font-bold uppercase text-emerald-800">{quickTopicScan.detectedSubject}</div>
                          <div className="text-base font-bold text-stone-900">{quickTopicScan.detectedTopic}</div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 no-print">
                          <button
                            type="button"
                            disabled={isDownloadingPdf}
                            onClick={() => handleDownloadDirectPdf(printableQuickScanRef, 'Konu_Rontgeni_5Hata_3Nokta')}
                            className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Hızlı PDF İndir</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setScoreInputText(quickTopicScan.detectedTopic);
                              runAnalysis('orta', {
                                skipProfileCheck: true,
                                workMode: 'manual',
                                selectedSubject: SUBJECT_OPTIONS.includes(quickTopicScan.detectedSubject)
                                  ? quickTopicScan.detectedSubject
                                  : selectedSubject,
                                scoreInputText: quickTopicScan.detectedTopic,
                                questionCount: 10
                              });
                            }}
                            className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Bu Konudan 10 İkiz Soru Üret →</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-white border border-rose-200 space-y-2">
                          <div className="text-xs font-bold text-rose-800 flex items-center gap-1.5">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Bu Konu / Kazanımda En Çok Yapılan 5 Hata</span>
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
                            <span>Konunun Olmazsa Olmaz 3 Parçası (Çıkmış / Çıkabilecek)</span>
                          </div>
                          <ul className="space-y-2 text-xs text-stone-700 leading-relaxed">
                            {quickTopicScan.criticalExamPoints.map((pt, idx) => (
                              <li key={idx} className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100">
                                <strong>Temel Parça {idx + 1}:</strong> {pt}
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
                        <div className="text-sm font-bold text-stone-900">
                          Kişiye Özel İkiz Soru Fasikülü ({totalQ} Soru •{' '}
                          {difficultyLevel === 'kolay' ? 'Temel Seviye' : difficultyLevel === 'zor' ? 'İleri Seviye' : 'Orta Seviye'})
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="inline-flex items-center gap-1 bg-stone-100 p-1 rounded-lg border border-stone-200 text-[11px] font-bold">
                          <button
                            type="button"
                            disabled={isAnalyzing || difficultyLevel === 'kolay'}
                            onClick={() => runAnalysis(difficultyLevel === 'zor' ? 'orta' : 'kolay')}
                            className="px-2 py-1 rounded bg-white hover:bg-stone-200 disabled:opacity-40 text-stone-800"
                          >
                            − Seviyeyi Azalt
                          </button>
                          <button
                            type="button"
                            disabled={isAnalyzing || difficultyLevel === 'zor'}
                            onClick={() => runAnalysis(difficultyLevel === 'kolay' ? 'orta' : 'zor')}
                            className="px-2 py-1 rounded bg-white hover:bg-emerald-50 disabled:opacity-40 text-emerald-800"
                          >
                            + Seviyeyi Artır
                          </button>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-xs font-mono font-bold">
                          <Clock className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{formattedTimer}</span>
                          {!isUntimedMode && (
                            <>
                              <button type="button" onClick={() => setIsTimerRunning(!isTimerRunning)}>
                                {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setIsTimerRunning(false);
                                  setTimerSeconds(totalQ * 120);
                                }}
                              >
                                <RotateCcw className="w-3 h-3" />
                              </button>
                            </>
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
                        {isExamSubmitted && (
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                            {correctCount}D • {wrongCount}Y → {calculatedNet} Net (%{successPercent} Başarı)
                          </span>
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
                              notify('Test değerlendirildi!');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white font-semibold flex items-center gap-1.5"
                          >
                            <Award className="w-3.5 h-3.5" />
                            <span>Testi Bitir & Puanla</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedQuestionChoices({});
                              setIsExamSubmitted(false);
                              setShowAnswerKey(false);
                            }}
                            className="px-3 py-1.5 rounded-lg border border-stone-300 text-stone-700 font-semibold flex items-center gap-1"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Tekrar Çöz</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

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
                    </div>

                    {activeReport.studentSummary?.gapAnalysis && (
                      <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-stone-800 leading-relaxed space-y-1">
                        <div className="font-bold text-amber-950">
                          Kişiye Özel Yapay Zekâ Değerlendirme & Hata Analiz Raporu
                        </div>
                        <p>{activeReport.studentSummary.gapAnalysis}</p>
                      </div>
                    )}

                    <div className={`grid gap-5 ${a4TwoColumnMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                      {activeReport.twinQuestions.map((q, idx) => {
                        const pickedOption = selectedQuestionChoices[q.id] || '';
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
                              isWrongCard ? 'border-rose-400 ring-1 ring-rose-300' : 'border-stone-200'
                            }`}
                          >
                            <div className="flex items-center justify-between text-[11px] gap-2">
                              <span className="font-bold text-stone-900">Soru {idx + 1}</span>
                              <div className="flex items-center gap-1.5">
                                <span className="px-1.5 py-0.5 rounded bg-stone-200/70 text-stone-700 text-[10px] font-bold">
                                 {q.difficulty || (workMode === 'photo' ? 'Yeni Nesil İkiz' : workMode === 'manual' ? 'Konu Odaklı' : 'Hata Benzeri')}
                                </span>
                                <span className="text-stone-500 font-medium">{q.subject}</span>
                              </div>
                            </div>

                            {q.croppedDiagramUrl && (
                              <div className="p-2 rounded-lg bg-white border border-stone-200 text-center space-y-1">
                                <img
                                  src={q.croppedDiagramUrl}
                                  alt={`Soru ${idx + 1} Şekli`}
                                  className="max-h-44 mx-auto rounded object-contain"
                                />
                                {q.diagramCaption && (
                                  <div className="text-[11px] font-bold text-emerald-900 bg-emerald-50/80 px-2 py-0.5 rounded">
                                    {q.diagramCaption}
                                  </div>
                                )}
                              </div>
                            )}

                            {!q.croppedDiagramUrl && q.svgVisual && (
                              <div
                                className="p-2 rounded-lg bg-white border border-stone-200 flex items-center justify-center"
                                dangerouslySetInnerHTML={{ __html: q.svgVisual }}
                              />
                            )}

                            <p className="text-stone-800 text-xs sm:text-sm leading-relaxed">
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

                            {/* A4 Çıktı & Öğrenci İçin Noktalı Çözüm & Not Alanı */}
                            <div
                              className="mt-2 p-2.5 rounded-xl border border-dashed border-stone-300 bg-white min-h-[78px]"
                              style={{
                                backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                                backgroundSize: '14px 14px'
                              }}
                            >
                              <div className="text-[10px] font-bold text-stone-400">✎ Çözüm &amp; Not Alanı</div>
                            </div>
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
                                <p className="text-stone-700">
                                  <strong>Çözüm:</strong> {q.solutionSteps}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. ÜCRETSİZ PUAN & HEDEF NET ARTIŞ ROBOTU (LGS + YKS TYT & AYT/YDT)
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
                YKS (TYT + AYT / YDT)
              </button>
            </div>
          </div>

          {calcExamType === 'TYT' && (
            <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-bold text-stone-700 mr-1">Alan Seçimi:</span>
                  {['Sayısal', 'Eşit Ağırlık', 'Sözel', 'Dil'].map((track) => (
                    <button
                      key={track}
                      type="button"
                      onClick={() => {
                        setCalcFieldTrack(track);
                        setCalcAytInputs(AYT_TRACK_PRESETS[track] || AYT_TRACK_PRESETS.Sayısal);
                        setNetBoostReport(null);
                      }}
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

              <div className="pt-2 border-t border-stone-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-emerald-900">
                    {calcFieldTrack === 'Dil' ? 'YDT Yabancı Dil Testi (80 Soru)' : `${calcFieldTrack} Alanı AYT Dersleri`}
                  </span>
                  <span className="font-bold text-stone-700">
                    Girilen AYT Toplam Neti:{' '}
                    <strong className="text-emerald-700">
                      {Object.values(calcAytInputs)
                        .reduce((acc, it) => acc + Math.max(0, Number(it.d || 0) - Number(it.y || 0) * 0.25), 0)
                        .toFixed(2)
                        .replace('.', ',')}{' '}
                      Net
                    </strong>
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {Object.entries(calcAytInputs).map(([k, item]) => {
                    const rowNet = Math.max(0, Number(item.d || 0) - Number(item.y || 0) * 0.25);
                    return (
                      <div key={k} className="p-2.5 rounded-xl bg-white border border-stone-200 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-stone-800">{item.label}</span>
                          <span className="text-[11px] font-bold text-emerald-700">{rowNet.toFixed(2)} Net</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 flex-1">
                            <span className="text-[10px] font-bold text-emerald-700">D:</span>
                            <input
                              type="number"
                              min={0}
                              max={item.max}
                              value={item.d}
                              onChange={(e) => {
                                const nextD = Math.min(item.max, Math.max(0, Number(e.target.value) || 0));
                                const cappedY = Math.min(item.y, item.max - nextD);
                                setCalcAytInputs((prev) => ({ ...prev, [k]: { ...prev[k], d: nextD, y: cappedY } }));
                              }}
                              className="w-full px-1.5 py-1 rounded border border-stone-300 text-center font-bold"
                            />
                          </div>
                          <div className="flex items-center gap-1 flex-1">
                            <span className="text-[10px] font-bold text-rose-700">Y:</span>
                            <input
                              type="number"
                              min={0}
                              max={item.max - item.d}
                              value={item.y}
                              onChange={(e) => {
                                const nextY = Math.min(item.max - item.d, Math.max(0, Number(e.target.value) || 0));
                                setCalcAytInputs((prev) => ({ ...prev, [k]: { ...prev[k], y: nextY } }));
                              }}
                              className="w-full px-1.5 py-1 rounded border border-stone-300 text-center font-bold"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-4">
              <div className="space-y-2">
                {Object.entries(calcInputs).map(([key, item]) => {
                  const pen = calcExamType === 'LGS' ? 1 / 3 : 0.25;
                  const subNet = Math.max(0, Number(item.d || 0) - Number(item.y || 0) * pen);
                  return (
                    <div key={key} className="grid grid-cols-12 items-center gap-2 text-xs bg-white p-2.5 rounded-xl border border-stone-200">
                      <span className="col-span-4 font-bold text-stone-800">{item.label}</span>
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
                      <span className="col-span-2 text-right text-[11px] font-bold text-emerald-700">
                        {subNet.toFixed(1)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-stone-700">Hedef Puan:</label>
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
                  Sol taraftan doğru-yanlış sayılarınızı girip <strong>"Net Artış Reçetesi Çıkar"</strong> butonuna basın; hangi dersten kaç net artırmanız gerektiğini çıkarsın.
                </div>
              ) : (
                <div ref={printableBoostRef} className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200 pb-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase text-emerald-800">
                        {calcExamType === 'TYT' ? `${calcFieldTrack} Yerleştirme Puanı (TYT + AYT + OBP)` : 'Hesaplanan Tahmini LGS Puanı'}
                      </div>
                      <div className="text-2xl font-extrabold text-stone-900">
                        {calcExamType === 'TYT' ? netBoostReport.placementScore : netBoostReport.currentScore} Puan{' '}
                        <span className="text-xs font-semibold text-stone-500">
                          {calcExamType === 'TYT'
                            ? `(TYT: ${netBoostReport.tytNet} Net • AYT: ${netBoostReport.aytNet} Net • Toplam: ${netBoostReport.totalNet} Net | Ham TYT Puanı: ${netBoostReport.currentScore} • Ham AYT Puanı: ${netBoostReport.aytRawScore} + OBP: ${netBoostReport.obpBonus})`
                            : `(${netBoostReport.totalNet} Net)`}
                        </span>
                      </div>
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
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ÇIKMIŞ SORU İKİZ TEST ÜRETİCİSİ (KENDİ ALANINDA ÜRETİR & PDF İNDİRİR)
      ===================================================================== */}
      <section id="soru-matrisi" className="py-14 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-stone-900">MEB / ÖSYM & 2026 Maarif Çıkmış Soru İkiz Test Üreticisi</h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                Konu seçin, ikiz testinizi doğrudan bu alanda üretin ve tek tıkla A4 PDF olarak indirin.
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
                    disabled={isGeneratingMatrix}
                    onClick={() => handleGenerateMatrixInPlace(selectedMatrixTopics, 15, true)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
                  >
                    {isGeneratingMatrix ? 'Hazırlanıyor...' : `Seçili ${selectedMatrixTopics.length} Konudan 15 Soru Üret & PDF İndir`}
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

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={isGeneratingMatrix}
                      onClick={() => handleGenerateMatrixInPlace([item.topic], 10, false)}
                      className="py-2 rounded-lg border border-stone-300 hover:bg-stone-900 hover:text-white text-stone-800 text-xs font-semibold transition-colors"
                    >
                      {isGeneratingMatrix ? 'Üretiliyor...' : '10 İkiz Soru Üret'}
                    </button>
                    <button
                      type="button"
                      disabled={isGeneratingMatrix}
                      onClick={() => handleGenerateMatrixInPlace([item.topic], 10, true)}
                      className="py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Üret & PDF İndir</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ÇIKMIŞ SORU İKİZİ KENDİ ALANINDA ÜRETİLEN TEST & DOĞRUDAN A4 PDF ALANI */}
          {matrixGeneratedReport && (
            <div ref={printableMatrixRef} className="bg-white p-6 rounded-2xl border-2 border-emerald-700 space-y-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-3">
                <div>
                  <div className="text-[11px] font-bold uppercase text-emerald-800">Çıkmış Soru İkiz Çalışma Fasikülü</div>
                  <h3 className="text-base font-bold text-stone-900">{matrixGeneratedReport.title}</h3>
                  <p className="text-xs text-stone-500">{matrixGeneratedReport.subtitle}</p>
                </div>
                <div className="flex items-center gap-2 no-print">
                  <button
                    type="button"
                    disabled={isDownloadingPdf}
                    onClick={() => handleDownloadDirectPdf(printableMatrixRef, 'Cikmis_Soru_Ikiz_Testi')}
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isDownloadingPdf ? 'PDF Hazırlanıyor...' : 'Bu İkiz Testi A4 PDF İndir'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMatrixGeneratedReport(null)}
                    className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:text-stone-900"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matrixGeneratedReport.questions.map((mq, idx) => {
                  const picked = matrixUserChoices[mq.id] || '';
                  const showSol = !!matrixOpenSolutions[mq.id];
                  return (
                    <div key={mq.id} className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2 text-xs break-inside-avoid">
                      <div className="flex items-center justify-between font-bold text-stone-900">
                        <span>Soru {idx + 1}</span>
                        <span className="text-emerald-800 text-[11px]">{mq.topic}</span>
                      </div>
                      <p className="text-stone-800 leading-relaxed">{mq.questionText}</p>
                      <div className="grid grid-cols-1 gap-1">
                        {mq.options.map((opt) => {
                          const isSel = picked === opt;
                          const isRight = picked && opt === mq.correctOption;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setMatrixUserChoices((prev) => ({ ...prev, [mq.id]: opt }))}
                              className={`px-2.5 py-1.5 rounded border text-left transition ${
                                isRight
                                  ? 'bg-emerald-700 text-white border-emerald-700 font-bold'
                                  : isSel
                                  ? 'bg-rose-600 text-white border-rose-600 font-bold'
                                  : 'bg-white border-stone-200 text-stone-700'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      <div className="pt-1 flex justify-between items-center no-print">
                        <button
                          type="button"
                          onClick={() => setMatrixOpenSolutions((prev) => ({ ...prev, [mq.id]: !prev[mq.id] }))}
                          className="text-emerald-700 font-bold hover:underline"
                        >
                          {showSol ? 'Çözümü Gizle' : 'Çözümü Gör'}
                        </button>
                      </div>
                      {(showSol || picked) && (
                        <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-950">
                          <strong>Doğru Cevap:</strong> {mq.correctOption} — {mq.solutionSteps}
                        </div>
                      )}

                      {/* Çıkmış Soru İkizi Noktalı Çözüm & Not Alanı */}
                      <div
                        className="mt-2 p-2.5 rounded-xl border border-dashed border-stone-300 bg-white min-h-[74px]"
                        style={{
                          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                          backgroundSize: '14px 14px'
                        }}
                      >
                        <div className="text-[10px] font-bold text-stone-400">✎ Çözüm &amp; Not Alanı</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          3.5 SINAV ÖĞRENCİSİNİN EN ÇOK KARŞILAŞTIĞI 15 SIKINTI & ÇÖZÜM REHBERİ
      ===================================================================== */}
      <section id="sik-sorulanlar" className="py-14 bg-[#FAF9F6] border-t border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              Veli & Öğrenci Rehberlik Köşesi
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mt-0.5">
              Sınav Öğrencisinin En Çok Karşılaştığı 15 Sıkıntı & Çözüm Rehberi
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              LGS ve YKS hazırlık sürecinde öğrencilerin ve velilerin en sık yaşadığı 15 temel problemi ve uygulanabilir çözüm adımlarını inceleyin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {STUDENT_15_PROBLEMS_GUIDE.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border bg-white p-4 transition ${
                    isOpen ? 'border-emerald-600 shadow-xs' : 'border-stone-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full text-left flex items-start justify-between gap-3 text-xs sm:text-sm font-bold text-stone-900"
                  >
                    <span>{item.q}</span>
                    <span className="text-emerald-700 font-extrabold shrink-0">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 pt-2.5 border-t border-stone-100 text-xs text-stone-700 leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. ÜYELİK PAKETLERİ (4 PAKET) & VELİ GÜVEN ROZETLERİ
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1. PAKET: 3 GÜNLÜK ÜCRETSİZ PAKET */}
            <div className="p-5 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-emerald-700">1. Deneme Paketi</div>
                <div className="text-xl font-bold text-stone-900">
                  3 Gün Ücretsiz <span className="text-xs font-normal text-stone-500">/ 0 ₺</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-600 pt-3">
                  <li>• 3 Gün Boyunca Tüm Dijital Özellikler Açık</li>
                  <li>• Hızlı Konu Röntgeni (5 Hata + 3 Nokta)</li>
                  <li>• Puan & Hedef Net Artış Robotu</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setIsProMember(true);
                  localStorage.setItem('am_is_pro', 'true');
                  scrollToSection('canli-analiz');
                  notify('3 Günlük Ücretsiz Deneme Paketi aktif edildi!');
                }}
                className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-xs font-semibold"
              >
                3 Gün Ücretsiz Başlat
              </button>
            </div>

            {/* 2. PAKET: 1.500 TL DİJİTAL PAKET */}
            <div className="p-5 rounded-2xl border-2 border-stone-900 bg-[#FAF9F6] flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-emerald-700">2. Dijital Paket</div>
                <div className="text-2xl font-bold text-stone-900">
                  1.500 ₺ <span className="text-xs font-normal text-stone-500">/ Ay</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-700 pt-3">
                  <li>• Sınırsız Kişiye Özel A4 İkiz Soru Fasikülü</li>
                  <li>• Pedagojik Envanter + 5 Deneme & 1–5–15–30 AI Program</li>
                  <li>• Kalıcı Hata Defteri & Haftalık Veli Raporu</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanName('Dijital Paket (1.500 ₺/Ay)');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-semibold"
              >
                Dijital Paketi Başlat
              </button>
            </div>

            {/* 3. PAKET: 3.500 TL DİJİTAL + BİREBİR KOÇLUK (HAFTADA 1 GÜN 30 DK) */}
            <div className="p-5 rounded-2xl border-2 border-emerald-700 bg-emerald-50/30 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-emerald-800">3. Dijital + Birebir Koçluk</div>
                <div className="text-2xl font-bold text-stone-900">
                  3.500 ₺ <span className="text-xs font-normal text-stone-500">/ Ay</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-700 pt-3">
                  <li>• <strong>Haftada 1 Gün 30 Dk</strong> Birebir Canlı Koçluk Görüşmesi</li>
                  <li>• Tüm 1.500 ₺ Dijital Paket Özellikleri Dahil</li>
                  <li>• Haftalık Karne Analizi & Veli Bilgilendirme</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanName('Dijital + Birebir Koçluk (3.500 ₺/Ay • Haftada 1 Gün 30 Dk)');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
              >
                Koçluk Paketini Seç
              </button>
            </div>

            {/* 4. PAKET: ONLINE BİREBİR VEYA GRUP DERS PAKETİ */}
            <div className="p-5 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-amber-800">4. Canlı Ders Paketi</div>
                <div className="text-xl font-bold text-stone-900">
                  1.250 ₺ <span className="text-xs font-normal text-stone-500">/ 40 Dk Tek Ders</span>
                </div>
                <div className="text-xs font-bold text-emerald-800">Aylık 8 Ders Paketi: 8.000 ₺</div>
                <ul className="space-y-2 text-xs text-stone-600 pt-2">
                  <li>• Tek Ders (40 Dk): <strong>1.250 ₺</strong></li>
                  <li>• Aylık 8 Ders Paketi: <strong>8.000 ₺</strong> (Ders başı 1.000 ₺)</li>
                  <li>• Dijital Platform Üyeliği & Ödev Takibi Dahil</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanName('Online Ders Paketi (Tek Ders 1.250 ₺ / Aylık 8 Ders 8.000 ₺)');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-xs font-semibold"
              >
                Ders Programı & Başvuru
              </button>
            </div>
          </div>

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

      {/* KURUMSAL FOOTER */}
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

      {/* ÜYELİK BAŞVURU & IBAN / OTOMATİK KAYIT MODALI */}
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
                  const created = handleRegisterStudentRecord({
                    fullName: orderForm.parentOrStudentName,
                    school: schoolName || 'Online Başvuru',
                    grade: examGroup,
                    phone: orderForm.phone,
                    plan: selectedPlanName
                  });
                  setOrderForm((prev) => ({ ...prev, assignedCode: created.code }));
                  setOrderSubmitted(true);
                  notify('Başvurunuz alındı ve öğrenci kaydınız sisteme otomatik eklendi!');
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
                {selectedPlanName.includes('Online Ders') && (
                  <select
                    value={orderForm.lessonOption}
                    onChange={(e) => setOrderForm({ ...orderForm, lessonOption: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                  >
                    <option value="Aylık 8 Ders Paketi (8.000 ₺)">Aylık 8 Ders Paketi — 8.000 ₺ (40 Dk x 8)</option>
                    <option value="Tekli Canlı Ders (1.250 ₺ / 40 Dk)">Tekli Canlı Ders — 1.250 ₺ (40 Dk)</option>
                  </select>
                )}
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-600 space-y-1">
                  <div className="font-bold text-stone-800 flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Taahhütsüz Aylık Üyelik • 7 Gün Koşulsuz İade</span>
                  </div>
                  <p>Başvuru sonrası öğrenci kaydınız otomatik oluşturulur, IBAN bilgisi ve WhatsApp aktivasyon bağlantısı açılır.</p>
                </div>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white font-bold">
                  Kaydı Oluştur & Ödeme Bilgilerini Göster
                </button>
              </form>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                  <div className="font-bold text-emerald-950">✓ Ön Kaydınız Oluşturuldu • Havale / EFT Hesap Bilgisi</div>
                  {orderForm.assignedCode && (
                    <div className="p-2 rounded-lg bg-white border border-emerald-300 text-[11px] font-bold text-emerald-900">
                      Otomatik Öğrenci Giriş Kodunuz: <span className="font-mono">{orderForm.assignedCode}</span>
                    </div>
                  )}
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
                  <p className="text-[11px] text-emerald-900">
                    Açıklama kısmına <strong>{orderForm.parentOrStudentName}</strong> yazarak dekontu WhatsApp hattımıza ilettiğinizde üyeliğiniz anında aktif olur.
                  </p>
                </div>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Merhaba, AnalizMatik ${selectedPlanName} için aktivasyon talep ediyorum.\nAd Soyad: ${orderForm.parentOrStudentName}\nTelefon: ${orderForm.phone}\nKod: ${orderForm.assignedCode || ''}`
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

      {/* ÜYELİK & KURUCU GİRİŞ MODALI */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-stone-900">Üyelik Aktivasyon & Kurucu Girişi</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Üyelik Aktivasyon Kodu veya Kurucu Şifresi</label>
                <input
                  type="password"
                  value={activationCodeInput}
                  onChange={(e) => setActivationCodeInput(e.target.value)}
                  placeholder="Üyelik kodunuzu veya kurucu şifrenizi girin..."
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Kişisel Gemini API Anahtarı (İsteğe Bağlı Yedek)</label>
                <input
                  type="password"
                  value={customApiKey}
                  onChange={(e) => {
                    setCustomApiKey(e.target.value);
                    sessionStorage.setItem('am_gemini_key', e.target.value);
                  }}
                  placeholder="AIzaSy... (Sunucu kotası dolarsa kullanılır)"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  const entered = activationCodeInput.trim();
                  const matchedStudent = registeredStudents.find(
                    (st) => st.code && st.code.toUpperCase() === entered.toUpperCase()
                  );
                  if (entered === FOUNDER_PASSCODE) {
                    setIsFounderMode(true);
                    setIsProMember(true);
                    sessionStorage.setItem('am_is_founder', 'true');
                    localStorage.setItem('am_is_pro', 'true');
                    setAuthModalOpen(false);
                    setFounderModalOpen(true);
                    setActivationCodeInput('');
                    notify('Kurucu modu açıldı! Gizli Soru Havuzu ve Öğrenci Kayıt Paneli aktif.');
                  } else if (matchedStudent) {
                    setIsProMember(true);
                    setStudentName(matchedStudent.fullName);
                    if (matchedStudent.school) setSchoolName(matchedStudent.school);
                    if (matchedStudent.grade) setExamGroup(matchedStudent.grade);
                    localStorage.setItem('am_is_pro', 'true');
                    setAuthModalOpen(false);
                    setActivationCodeInput('');
                    notify(`Hoş geldin ${matchedStudent.fullName}! (${matchedStudent.plan}) aktif edildi.`);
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

      {/* KURUCU YÖNETİM PANELİ (SADECE KURUCUYA GÖRÜNÜR) */}
      {isFounderMode && founderModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-stone-200 relative space-y-4">
            <button
              type="button"
              onClick={() => setFounderModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-3 pr-8">
              <div>
                <h3 className="text-lg font-bold text-stone-900">Kurucu Yönetim Paneli</h3>
                <p className="text-xs text-stone-500">
                  Havuz: <strong>{vaultQuestions.length} soru</strong> • Kayıtlı Öğrenci: <strong>{registeredStudents.length}</strong>
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setFounderTab('havuz')}
                  className={`px-3 py-1.5 rounded-lg ${founderTab === 'havuz' ? 'bg-stone-900 text-white' : 'text-stone-600'}`}
                >
                  Soru Havuzu ({vaultQuestions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFounderTab('ogrenciler')}
                  className={`px-3 py-1.5 rounded-lg ${founderTab === 'ogrenciler' ? 'bg-stone-900 text-white' : 'text-stone-600'}`}
                >
                  Öğrenciler ({registeredStudents.length})
                </button>
              </div>
            </div>

            {founderTab === 'havuz' ? (
              <div className="space-y-4 text-xs">
                {/* SINIF, BRANŞ VE KONU ETİKETİ SEÇİMİ */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-xl bg-stone-50 border border-stone-200">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Sınıf / Sınav Düzeyi</label>
                    <select
                      value={vaultGrade}
                      onChange={(e) => setVaultGrade(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                    >
                      {GRADE_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Branş (Ders)</label>
                    <select
                      value={vaultSubject}
                      onChange={(e) => setVaultSubject(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                    >
                      {SUBJECT_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Konu / Ünite Etiketi (İsteğe Bağlı)</label>
                    <input
                      type="text"
                      value={vaultUnitTag}
                      onChange={(e) => setVaultUnitTag(e.target.value)}
                      placeholder="Örn: Üçgenler, Basınç, Logaritma"
                      className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
                    />
                  </div>
                </div>

                {/* HIZLI PARÇALI YÜKLEME İÇİN SAYFA ARALIĞI */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-xl bg-white border border-stone-200 items-end">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Başlangıç Sayfası</label>
                    <input
                      type="number"
                      min={1}
                      value={vaultStartPage}
                      onChange={(e) => setVaultStartPage(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 font-bold text-center"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Bitiş (0 = Tümü)</label>
                    <input
                      type="number"
                      min={0}
                      value={vaultEndPage}
                      onChange={(e) => setVaultEndPage(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 font-bold text-center"
                    />
                  </div>
                  <div className="col-span-2 text-[11px] text-stone-500 leading-snug">
                    Örn: 200 sayfalık kitapta önce <strong>1–50</strong>, sonra <strong>51–100</strong> girerek sıfır kayıpla ve daha hızlı yükleyebilirsiniz.
                  </div>
                </div>

                {/* TEK VE TEMİZ: PDF'TEN SORU SORU EKSİKSİZ TARAMA */}
                <div className="p-4 rounded-2xl border-2 border-emerald-500 bg-emerald-50/70 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs space-y-0.5">
                    <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-emerald-700" />
                      <span>PDF’i Eksiksiz Tara (Soru Soru Kırp &amp; Kaydet)</span>
                    </div>
                    <p className="text-[11px] text-emerald-900/80">
                      PDF’teki tüm sayfalar sırayla taranır; logo ve sayfa numarası dışarıda bırakılarak her soru (şekilli/şekilsiz) ayrı ayrı havuza kaydedilir.
                    </p>
                  </div>
                  <input
                    ref={founderAutoCropInputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    className="hidden"
                    onChange={handleFounderAutoCropPdfUpload}
                  />
                  <button
                    type="button"
                    disabled={isVaultImporting}
                    onClick={() => founderAutoCropInputRef.current?.click()}
                    className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-bold shrink-0"
                  >
                    {isVaultImporting ? `Taranıyor... (%${vaultProgressPct})` : 'PDF Seç ve Soru Soru Yükle'}
                  </button>
                </div>

                {/* HIZLI METİN İNDEKSLEME (SIFIR API KOTASI • 200 SAYFA / 5 SN) */}
                <div className="p-4 rounded-2xl border border-stone-300 bg-stone-50 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs space-y-0.5">
                    <div className="font-bold text-stone-900 flex items-center gap-1.5">
                      <Upload className="w-4 h-4 text-stone-700" />
                      <span>Hızlı Kitap İndeksle (0 Kota • 192 Sayfa / 5 Sn)</span>
                    </div>
                    <p className="text-[11px] text-stone-600">
                      API kotası harcamadan PDF’in tüm sayfalarını saniyeler içinde havuza kaydeder. Yapay zekâ bu kalıplardan telifsiz ikiz soru üretir.
                    </p>
                  </div>
                  <input
                    ref={founderPdfInputRef}
                    type="file"
                    multiple
                    accept=".pdf,application/pdf"
                    className="hidden"
                    onChange={handleFounderBulkPdfUpload}
                  />
                  <button
                    type="button"
                    disabled={isVaultImporting}
                    onClick={() => founderPdfInputRef.current?.click()}
                    className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white text-xs font-bold shrink-0"
                  >
                    {isVaultImporting ? `İndeksleniyor... (%${vaultProgressPct})` : 'Tüm Kitabı Hızlı Yükle'}
                  </button>
                </div>

                {/* DİREKT METİN OLARAK YAPIŞTIR & HAVUZA EKLE (0 KOTA • HATASIZ) */}
                <div className="p-4 rounded-2xl border border-emerald-300 bg-white space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-stone-900 flex items-center gap-1.5">
                      <PenTool className="w-4 h-4 text-emerald-700" />
                      <span>Metin Olarak Direkt Yapıştır &amp; Havuza Ekle (0 Kota • Hatasız)</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Sınıf/Ders: {vaultGrade} • {vaultSubject}
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={vaultPasteText}
                    onChange={(e) => setVaultPasteText(e.target.value)}
                    placeholder="Kitaptan veya Word/PDF dosyasından kopyaladığınız soru/konu metnini buraya direkt yapıştırın..."
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs outline-none focus:border-emerald-700 bg-stone-50"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setVaultPasteText('')}
                      className="px-3 py-1.5 rounded-lg border border-stone-300 text-stone-600 font-semibold"
                    >
                      Temizle
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const raw = vaultPasteText.trim();
                        if (raw.length < 15) {
                          notify('Lütfen en az 15 karakterlik geçerli bir metin yapıştırın.');
                          return;
                        }
                        const unitLabel = vaultUnitTag.trim() || `${vaultSubject} • Metin Havuzu`;
                        // Uzun metinleri 2500 karakterlik temiz parçalara bölerek kaydet
                        const chunks = [];
                        for (let i = 0; i < raw.length; i += 2500) {
                          const part = sanitizeQuestionForStudent(cleanMathText(raw.slice(i, i + 2500)));
                          if (part.length > 20) chunks.push(part);
                        }
                        const newItems = chunks.map((text, idx) => ({
                          id: `vault-paste-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
                          grade: vaultGrade,
                          subjectName: vaultSubject,
                          unitTag: unitLabel,
                          subject: unitLabel,
                          sourceLabel: `Metin Yapıştır (${idx + 1}/${chunks.length})`,
                          croppedDiagramUrl: '',
                          pageImageBase64: '',
                          questionText: text,
                          options: [],
                          correctOption: '',
                          distractorTrap: '',
                          solutionSteps: ''
                        }));
                        await saveQuestionsToVault(newItems);
                        setVaultQuestions(await getAllVaultQuestions());
                        setVaultPasteText('');
                        setVaultProcessingStatus(`${newItems.length} temiz metin bloğu havuza başarıyla eklendi!`);
                        notify(`${newItems.length} metin bloğu hatasız kaydedildi!`);
                      }}
                      className="px-4 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                    >
                      + Metni Havuza Kaydet
                    </button>
                  </div>
                </div>

                {isVaultImporting && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold text-amber-900">
                      İşlem devam ediyor... (% {vaultProgressPct})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        vaultAbortRef.current = true;
                      }}
                      className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold"
                    >
                      Durdur
                    </button>
                  </div>
                )}

                {vaultProcessingStatus && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900">
                    {vaultProcessingStatus}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-200 text-xs">
                  <div className="font-bold text-stone-800">
                    Gizli Veritabanındaki Toplam Kayıt: <span className="text-emerald-700">{vaultQuestions.length} Sayfa / Soru</span>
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
                          const arr = JSON.parse(await jf.text());
                          if (Array.isArray(arr) && arr.length > 0) {
                            await saveQuestionsToVault(arr);
                            setVaultQuestions(await getAllVaultQuestions());
                            notify(`${arr.length} kayıt JSON yedeğinden yüklendi!`);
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
                        a.download = `AnalizMatik_Gizli_Havuz_${new Date().toISOString().slice(0, 10)}.json`;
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
                        onClick={() => setShowVaultPreviewList((prev) => !prev)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold flex items-center gap-1"
                      >
                        {showVaultPreviewList ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{showVaultPreviewList ? 'Listeyi Gizle' : `Soruları Gör (${vaultQuestions.length})`}</span>
                      </button>
                    )}
                    {vaultQuestions.length > 0 && (
                      <button
                        type="button"
                        onClick={async () => {
                          await clearVaultQuestions();
                          setVaultQuestions([]);
                          setShowVaultPreviewList(false);
                          notify('Kurucu soru havuzu temizlendi.');
                        }}
                        className="px-3 py-1.5 rounded-lg border border-rose-300 text-rose-700 font-semibold"
                      >
                        Havuzu Sıfırla
                      </button>
                    )}
                  </div>
                </div>

                {/* HAVUZDAKİ SORULARI GÖRME & KONTROL LİSTESİ */}
                {showVaultPreviewList && vaultQuestions.length > 0 && (
                  <div className="space-y-3 pt-3 border-t border-stone-200">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={vaultSearchFilter}
                        onChange={(e) => setVaultSearchFilter(e.target.value)}
                        placeholder="Soru metni, ünite veya dosya adında ara..."
                        <button
     type="button"
     onClick={() => setVaultSearchFilter((prev) => (prev === '__BROKEN__' ? '' : '__BROKEN__'))}
     className={`px-3 py-2 rounded-lg border text-xs font-bold ${
       vaultSearchFilter === '__BROKEN__'
         ? 'bg-rose-600 text-white border-rose-600'
         : 'bg-white text-rose-700 border-rose-300'
     }`}
   >
     {vaultSearchFilter === '__BROKEN__' ? '✓ Bozuklar Gösteriliyor' : 'Bozuk / Eksikleri Ayıkla'}
   </button>
                        className="flex-1 px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                      />
                      <select
                        value={vaultGradeFilter}
                        onChange={(e) => setVaultGradeFilter(e.target.value)}
                        className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white text-xs font-semibold"
                      >
                        <option value="Tümü">Tüm Sınıflar</option>
                        {GRADE_OPTIONS.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="max-h-96 overflow-y-auto space-y-2.5 pr-1">
                      {vaultQuestions
                        .filter((q) => {
                          const matchGrade = vaultGradeFilter === 'Tümü' || q.grade === vaultGradeFilter;
                          const hay = `${q.subject || ''} ${q.unitTag || ''} ${q.sourceLabel || ''} ${q.questionText || ''}`.toLowerCase();
                         const isBroken =
     !q.croppedDiagramUrl &&
     (!q.questionText ||
       q.questionText.length < 40 ||
       /@|PEKİŞTİRME|BUNLARI ÖĞREN|Æ/i.test(q.questionText));
   const matchSearch =
     vaultSearchFilter === '__BROKEN__'
       ? isBroken
       : !vaultSearchFilter.trim() || hay.includes(vaultSearchFilter.trim().toLowerCase());
                          return matchGrade && matchSearch;
                        })
                        .map((q, idx) => (
                          <div
                            key={q.id || idx}
                            className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row items-start justify-between gap-3"
                          >
                            <div className="space-y-1.5 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                                <span className="px-2 py-0.5 rounded bg-stone-900 text-white font-bold">#{idx + 1}</span>
                                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold">
                                  {q.grade || 'Belirtilmedi'} • {q.subjectName || q.subject || 'Ders'}
                                </span>
                                {q.sourceLabel && (
                                  <span className="px-2 py-0.5 rounded bg-stone-200 text-stone-700 font-semibold">
                                    {q.sourceLabel}
                                  </span>
                                )}
                              </div>
                              {q.croppedDiagramUrl && (
                                <img
                                  src={q.croppedDiagramUrl}
                                  alt={`Havuz Soru ${idx + 1}`}
                                  onClick={() => setZoomedImageUrl(q.croppedDiagramUrl)}
                                  className="max-h-36 rounded-lg border border-stone-200 bg-white object-contain cursor-zoom-in"
                                />
                              )}
                              <p className="text-xs text-stone-800 leading-relaxed whitespace-pre-line">
                                {q.questionText || 'Görseldeki soru'}
                              </p>
                              {Array.isArray(q.options) && q.options.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] text-stone-600">
                                  {q.options.map((opt, oi) => (
                                    <span
                                      key={oi}
                                      className={`px-2 py-0.5 rounded border ${
                                        opt === q.correctOption
                                          ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold'
                                          : 'bg-white border-stone-200'
                                      }`}
                                    >
                                      {opt}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteVaultQuestionById(q.id);
                                setVaultQuestions(await getAllVaultQuestions());
                                notify('Soru havuzdan silindi.');
                              }}
                              className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 shrink-0"
                              title="Bu soruyu sil"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            ) : founderTab === 'ogrenciler' ? (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-3">
                  <div className="font-bold text-emerald-950 text-sm">Manuel Öğrenci Ekle & Paket Tanımla</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      value={newStudentReg.fullName}
                      onChange={(e) => setNewStudentReg({ ...newStudentReg, fullName: e.target.value })}
                      placeholder="Öğrenci Adı Soyadı *"
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white"
                    />
                    <input
                      type="text"
                      value={newStudentReg.school}
                      onChange={(e) => setNewStudentReg({ ...newStudentReg, school: e.target.value })}
                      placeholder="Okul / Kurum Adı"
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white"
                    />
                    <input
                      type="tel"
                      value={newStudentReg.phone}
                      onChange={(e) => setNewStudentReg({ ...newStudentReg, phone: e.target.value })}
                      placeholder="Veli / Öğrenci Telefonu"
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <select
                      value={newStudentReg.grade}
                      onChange={(e) => setNewStudentReg({ ...newStudentReg, grade: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                    >
                      {GRADE_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                    <select
                      value={newStudentReg.plan}
                      onChange={(e) => setNewStudentReg({ ...newStudentReg, plan: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                    >
                      <option>3 Günlük Ücretsiz Paket (0 ₺)</option>
                      <option>Dijital Paket (1.500 ₺/Ay)</option>
                      <option>Dijital + Birebir Koçluk (3.500 ₺/Ay)</option>
                      <option>Online Tek Ders (1.250 ₺ / 40 Dk)</option>
                      <option>Online Aylık 8 Ders Paketi (8.000 ₺)</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        if (!newStudentReg.fullName.trim()) {
                          notify('Lütfen öğrenci adı soyadı girin.');
                          return;
                        }
                        const created = handleRegisterStudentRecord(newStudentReg);
                        setNewStudentReg({
                          fullName: '',
                          school: '',
                          grade: '8. Sınıf (LGS)',
                          phone: '',
                          plan: 'Dijital Paket (1.500 ₺/Ay)',
                          code: ''
                        });
                        notify(`${created.fullName} sisteme kaydedildi! Giriş Kodu: ${created.code}`);
                      }}
                      className="py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                    >
                      + Öğrenciyi Sisteme Kaydet
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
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
