import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Calendar,
  CheckCircle2,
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
  ShieldCheck,
  CreditCard,
  Copy,
  Check,
  PenTool,
  Search,
  Compass,
  Camera,
  XCircle,
  RotateCcw,
  Play,
  Pause,
  Award,
  MessageSquare,
  Trash2,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  BookOpen,
  FileText,
  Download,
  TrendingUp,
  BellRing,
  Lock,
  Calculator,
  Flame,
  PhoneCall,
  BookMarked,
  ShieldCheck as ShieldBadge,
  PlusCircle,
  CheckSquare
} from 'lucide-react';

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
  '9. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: Sayılar (Üslü-Köklü Gösterimler, Gerçek Sayı Aralıkları & Kümeler - MAT.9.1)',
      '2. Tema: Nicelikler ve Değişimler (Doğrusal & Mutlak Değer Fonksiyonları - MAT.9.2)',
      '3. Tema: Geometrik Şekiller (Üçgende Açı-Kenar İlişkileri & Üçgen Eşitsizliği - MAT.9.3)',
      '4. Tema: Eşlik ve Benzerlik (Geometrik Dönüşümler, Tales, Öklid ve Pisagor Teoremleri - MAT.9.4)',
      '5. Tema: Algoritma ve Bilişim (Akış Şeması, Çizgeler, Mantık Bağlaçları & Niceleyiciler - MAT.9.5)',
      '6. Tema: İstatistiksel Araştırma Süreci (Histogram, Kutu Grafiği, Çeyrekler Açıklığı - MAT.9.6)',
      '7. Tema: Veriden Olasılığa (Deneysel ve Teorik Olasılık - MAT.9.7)'
    ],
    Fizik: [
      '1. Ünite: Fizik Bilimi ve Kariyer Keşfi (FİZ.9.1)',
      '2. Ünite: Kuvvet ve Hareket (Skaler-Vektörel Nicelikler & Hareket - FİZ.9.2)',
      '3. Ünite: Akışkanlar (Basınç, Kaldırma Kuvveti & Bernoulli - FİZ.9.3)',
      '4. Ünite: Enerji (Isı, Öz Isı, Hâl Değişimi & Isıl Denge - FİZ.9.4)'
    ],
    Kimya: [
      '1. Tema: Etkileşim (Atom Teorileri, Orbitaller, Periyodik Tablo - KİM.9.1)',
      '2. Tema: Çeşitlilik (İyonik-Kovalent Bağ, Lewis Yapısı, Molekül Polarlığı - KİM.9.2)',
      '3. Tema: Sürdürülebilirlik (Nanoparçacıklar & Yeşil Kimya - KİM.9.3)'
    ],
    Biyoloji: [
      '1. Tema: Yaşam (İnorganik/Organik Bileşikler & Enzimler - BİY.9.1)',
      '2. Tema: Organizasyon (Hücre Alt Birimleri & Zardan Madde Geçişleri - BİY.9.2)'
    ],
    'Türk Dili ve Edebiyatı': [
      '1. Tema: Sözün İnceliği & Ses Bilgisi (TDE.9.1)',
      '2. Tema: Anlam Arayışı & Anlamın Yapı Taşları (TDE.9.2-3)',
      '3. Tema: Dilin Zenginliği & Cümle Bilgisi (TDE.9.4)'
    ],
    Tarih: [
      '1. Ünite: Geçmişin İnşa Sürecinde Tarih (TAR.9.1)',
      '2. Ünite: Eski Çağ & Orta Çağ Medeniyetleri (TAR.9.2-3)'
    ],
    Coğrafya: [
      '1. Ünite: Coğrafyanın Doğası & Harita/CBS (COĞ.9.1-2)',
      '2. Ünite: İklim Sistemi, Nüfus Piramitleri & Afet Yönetimi (COĞ.9.3-6)'
    ],
    'Felsefe & Din Kültürü': ['İnanç, İbadet Esasları ve Temel Ahlaki Değerler']
  },
  '10. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: Dik Üçgende Trigonometri & Sinüs-Kosinüs Teoremleri (MAT.10.1)',
      '2. Tema: İki Kategorik Değişkenli Veriler & İki Yönlü Tablolar (MAT.10.2)',
      '3. Tema: Asal Çarpanlar, Bölenler, EBOB-EKOK & Bölünebilme (MAT.10.3)',
      '4. Tema: Karesel, Karekök, Rasyonel & Ters Fonksiyonlar (MAT.10.4)',
      '5. Tema: Permütasyon, Kombinasyon, Faktöriyel & Algoritma (MAT.10.5)',
      '6. Tema: Analitik İnceleme (Uzaklık, Doğru Parçasını Bölme & Eğim - MAT.10.6)',
      '7. Tema: Koşullu Olasılık, Bağımlı/Bağımsız Olaylar & Bayes (MAT.10.7)'
    ],
    Fizik: [
      '1. Ünite: Yatay Doğrultuda Sabit Hızlı & Sabit İvmeli Hareket (FİZ.10.1)',
      '2. Ünite: İş, Güç, Mekanik Enerjinin Korunumu (FİZ.10.2)',
      '3. Ünite: Ohm Yasası, Direnç ve Üreteçlerin Bağlanması (FİZ.10.3)',
      '4. Ünite: Dalgalar, Yansıma-Kırılma, Rezonans & Deprem (FİZ.10.4)'
    ],
    Kimya: [
      '1. Tema: Kimyasal Tepkimeler, Mol Kavramı, Stokiyometri & Gazlar (KİM.10.1)',
      '2. Tema: Çözünme Süreci, Molarite, ppm & Koligatif Özellikler (KİM.10.2)'
    ],
    Biyoloji: [
      '1. Tema: ATP, Fotosentez, Kemosentez & Hücresel Solunum (BİY.10.1)',
      '2. Tema: Ekosistem Ekolojisi & Madde Döngüleri (BİY.10.2)'
    ],
    'Türk Dili ve Edebiyatı': [
      '1. Tema: Sözün Ezgisi & Kelimelerin Ritmi (Divan ve Halk Şiiri - TDE.10.1-2)',
      '2. Tema: Destan, Halk Hikâyesi, Dede Korkut & Tanzimat-Millî Edebiyat (TDE.10.3-4)'
    ],
    Tarih: [
      '1. Ünite: Türkistan’dan Türkiye’ye (1040-1299) (TAR.10.1)',
      '2. Ünite: Beylikten Devlete ve Cihan Devleti Osmanlı (1299-1683) (TAR.10.2-3)'
    ],
    Coğrafya: [
      '1. Ünite: Levha Tektoniği, Yeryüzü Şekilleri & Yerleşme (COĞ.10.3-4)',
      '2. Ünite: Ekonomik Sektörler & Afete Dirençli Yaşam (COĞ.10.5-6)'
    ],
    'Felsefe & Din Kültürü': [
      '1. Ünite: Felsefe, Mantık, Safsatalar, Varlık ve Bilgi Felsefesi (FEL.10.1-4)',
      '2. Ünite: Ahlak, Sanat, Siyaset, Din ve Bilim Felsefesi (FEL.10.5-9)'
    ]
  },
  '11. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: İki Nicel Değişkenli Veriler, Serpme Diyagramı & Korelasyon (MAT.11.1)',
      '2. Tema: Dörtgenler, Özel Dörtgenler & Çokgenler (MAT.11.2)',
      '3. Tema: Trigonometrik Fonksiyonlar, Periyot & Denklemler (MAT.11.3.1-2)',
      '4. Tema: Üstel ve Logaritmik Fonksiyonlar & Denklemler (MAT.11.3.3-6)',
      '5. Tema: Fonksiyonların Bileşkesi & Dört İşlem (MAT.11.3.7-8)'
    ],
    Fizik: [
      '1. Ünite: Serbest Düşme, İki Boyutta Hareket, Newton Yasaları & Çembersel Hareket (FİZ.11.1)',
      '2. Ünite: Coulomb Yasası, Elektrik-Manyetik Alan & Transformatörler (FİZ.11.2)',
      '3. Ünite: Aydınlanma, Aynalar, Kırılma, Snell Yasası & Mercekler (FİZ.11.3)'
    ],
    Kimya: [
      '1. Tema: Tepkimelerde Enerji, Entalpi & Tepkime Hızı (KİM.11.1)',
      '2. Tema: Kimyasal Denge, Le Chatelier, Asit-Baz Dengesi & Kçç (KİM.11.2)'
    ],
    Biyoloji: [
      '1. Tema: Nöron, Sinaps, Duyu Organları, Sinir & Destek-Hareket Sistemi (BİY.11.1)',
      '2. Tema: Homeostazi (Endokrin, Dolaşım, Solunum ve Boşaltım Sistemleri - BİY.11.2)'
    ],
    'Türk Dili ve Edebiyatı': [
      '1. Tema: Orhun Abideleri, Dîvânu Lugâti’t-Türk & Âşık Atışması (TDE.11.1-2)',
      '2. Tema: Roman, Biyografi, Modern Tiyatro & Küçürek Hikâye (TDE.11.3-4)'
    ],
    Tarih: [
      '1. Ünite: Değişen Dünyada Osmanlı (1683-1789) (TAR.11.1)',
      '2. Ünite: Dönüşüm ve Savaşlar Sarmalında Osmanlı (1789-1918) (TAR.11.2-3)'
    ],
    Coğrafya: [
      '1. Ünite: Su Kaynakları, Stratejik Madenler & Enerji Kaynakları (COĞ.11.3-5)',
      '2. Ünite: Gezegen Sınırı & Küresel İklim Değişikliği (COĞ.11.6)'
    ],
    'Felsefe & Din Kültürü': [
      '1. Ünite: Çevre Sorunları, Teknoloji ve Simülasyon Felsefesi (FEL.11.1-2)',
      '2. Ünite: Akıl-İnanç, Hayatın Anlamı & Hukuk Felsefesi (FEL.11.3-6)'
    ]
  },
  '12. Sınıf (Maarif Modeli / YKS)': {
    Matematik: [
      '1. Tema: Aritmetik ve Geometrik Diziler & Polinomlar (MAT.12.1)',
      '2. Tema: Çember, Daire ve Geometrik Cisimler (MAT.12.2-3)',
      '3. Tema: Limit, Süreklilik ve Türev Uygulamaları (MAT.12.4)',
      '4. Tema: İntegral ve Alan Hesabı (YKS)'
    ],
    Fizik: [
      '1. Ünite: Tork, Denge, İtme-Momentum ve Açısal Momentum (FİZ.12.1)',
      '2. Ünite: Basit Harmonik Hareket, Dalga Mekaniği ve Modern Fizik (FİZ.12.2-4)'
    ],
    Kimya: [
      '1. Tema: Redoks, Galvanik Hücreler ve Elektroliz (KİM.12.1)',
      '2. Tema: Organik Kimya, Hibritleşme ve Fonksiyonel Gruplar (KİM.12.2)'
    ],
    Biyoloji: [
      '1. Tema: Hücre Döngüsü, Mitoz-Mayoz ve Kalıtım (BİY.12.1-2)',
      '2. Tema: Nükleik Asitler, Protein Sentezi ve Biyoteknoloji (BİY.12.2)'
    ],
    'Türk Dili ve Edebiyatı': ['Cumhuriyet Dönemi Şiir, Roman ve Deneme İncelemeleri (TDE.12.1-4)'],
    Tarih: ['Millî Mücadele, Atatürk İlke ve İnkılapları & Çağdaş Dünya Tarihi'],
    Coğrafya: ['Türkiye’de Toprak-Bitki Örtüsü, Küresel Ticaret ve Çevre Politikaları (COĞ.12.3-6)'],
    'Felsefe & Din Kültürü': ['20. Yüzyıl Çağdaş Felsefe Akımları & Sembolik Mantık']
  },
  '8. Sınıf (LGS)': {
    Matematik: [
      'Çarpanlar ve Katlar (EBOB - EKOK)',
      'Üslü İfadeler & Bilimsel Gösterim',
      'Kareköklü İfadeler',
      'Veri Analizi ve Basit Olayların Olma Olasılığı',
      'Cebirsel İfadeler ve Özdeşlikler',
      'Doğrusal Denklemler & Eğim'
    ],
    Fizik: [
      'Mevsimler ve İklim (Fen Bilimleri)',
      'Basınç (Katı, Sıvı ve Gaz Basıncı)',
      'Basit Makineler ve Enerji Dönüşümleri',
      'Elektrik Yükleri ve Elektrik Enerjisi'
    ],
    Kimya: [
      'Periyodik Sistem ve Elementlerin Sınıflandırılması',
      'Fiziksel ve Kimyasal Değişimler',
      'Kimyasal Tepkimeler ve Asit-Bazlar'
    ],
    Biyoloji: [
      'DNA ve Genetik Kod',
      'Kalıtım, Mutasyon, Modifikasyon ve Adaptasyon',
      'Besin Zinciri, Fotosentez ve Madde Döngüleri'
    ],
    'Türk Dili ve Edebiyatı': [
      'Fiilimsiler ve Cümlenin Ögeleri',
      'Sözel Mantık, Görsel Okuma ve Grafik Yorumlama',
      'Paragrafta Anlam ve Yazım Kuralları'
    ],
    Tarih: ['Bir Kahraman Doğuyor, Millî Uyanış ve Atatürkçülük'],
    Coğrafya: ['Türkiye’nin Coğrafi Konumu ve İklim Özellikleri'],
    'Felsefe & Din Kültürü': ['Kader İnancı, Zekât-Sadaka ve Din-Hayat']
  }
};

// ============================================================================
// YAYINEVİ KALİTESİNDE PARAMETRİK VEKTÖR GÖRSEL KÜTÜPHANESİ (GÖRSEL AYNI, SAYI & HİKÂYE DİNAMİK)
// ============================================================================
function renderQuestionTemplateVisual(templateKey, params = {}) {
  const p = {
    v1: params.v1 || '168 cm',
    v2: params.v2 || '99 cm',
    v3: params.v3 || '',
    labelA: params.labelA || 'Bölge I',
    labelB: params.labelB || 'Bölge II'
  };

  switch (templateKey) {
    case 'GRID_PARCEL':
      return `<svg viewBox="0 0 340 148" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="gridDot" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.8" fill="#a8a29e" opacity="0.45"/>
          </pattern>
        </defs>
        <rect x="8" y="6" width="324" height="136" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <rect x="14" y="12" width="312" height="124" fill="url(#gridDot)"/>
        <!-- Üst Ölçü Çizgisi -->
        <line x1="48" y1="24" x2="278" y2="24" stroke="#1c1917" stroke-width="1.4"/>
        <line x1="48" y1="19" x2="48" y2="29" stroke="#1c1917" stroke-width="1.4"/>
        <line x1="278" y1="19" x2="278" y2="29" stroke="#1c1917" stroke-width="1.4"/>
        <rect x="128" y="15" width="70" height="16" rx="4" fill="#ffffff" stroke="#d6d3d1"/>
        <text x="163" y="26" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1c1917">${p.v1}</text>
        <!-- Ana Parsel Gövdesi -->
        <rect x="48" y="34" width="230" height="88" rx="4" fill="#ecfdf5" stroke="#065f46" stroke-width="2.2"/>
        <line x1="124" y1="34" x2="124" y2="122" stroke="#047857" stroke-width="1.3" stroke-dasharray="4 3"/>
        <line x1="201" y1="34" x2="201" y2="122" stroke="#047857" stroke-width="1.3" stroke-dasharray="4 3"/>
        <line x1="48" y1="63" x2="278" y2="63" stroke="#047857" stroke-width="1.3" stroke-dasharray="4 3"/>
        <line x1="48" y1="92" x2="278" y2="92" stroke="#047857" stroke-width="1.3" stroke-dasharray="4 3"/>
        <rect x="56" y="40" width="60" height="18" rx="3" fill="#065f46"/>
        <text x="86" y="52" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#ffffff">${p.labelA}</text>
        <text x="163" y="81" text-anchor="middle" font-size="10" font-weight="600" fill="#064e3b">Eş Dikdörtgensel Parseller</text>
        <!-- Sağ Dikey Ölçü -->
        <line x1="292" y1="34" x2="292" y2="122" stroke="#1c1917" stroke-width="1.4"/>
        <line x1="287" y1="34" x2="297" y2="34" stroke="#1c1917" stroke-width="1.4"/>
        <line x1="287" y1="122" x2="297" y2="122" stroke="#1c1917" stroke-width="1.4"/>
        <rect x="274" y="69" width="52" height="16" rx="4" fill="#ffffff" stroke="#d6d3d1"/>
        <text x="300" y="80" text-anchor="middle" font-size="10" font-weight="bold" fill="#1c1917">${p.v2}</text>
      </svg>`;

    case 'THREE_SQUARES_TRIANGLE':
      return `<svg viewBox="0 0 340 145" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="133" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <!-- Sol 3 Kare -->
        <rect x="22" y="72" width="38" height="38" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
        <text x="41" y="94" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#78350f">${p.v1}</text>
        <rect x="66" y="60" width="50" height="50" rx="2" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8"/>
        <text x="91" y="88" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0c4a6e">${p.v2}</text>
        <rect x="122" y="46" width="64" height="64" rx="2" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
        <text x="154" y="81" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#064e3b">${p.v3}</text>
        <text x="104" y="126" text-anchor="middle" font-size="9.5" font-weight="600" fill="#57534e">Kare Blokların Alanları</text>
        <!-- Sağ Ok & Oluşan Üçgen -->
        <path d="M196,78 L216,78" stroke="#57534e" stroke-width="1.8" marker-end="url(#arrow)"/>
        <polygon points="228,108 314,108 278,34" fill="#f0fdf4" stroke="#15803d" stroke-width="2.2" stroke-linejoin="round"/>
        <text x="271" y="122" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#166534">Kenar Çubukları Üçgeni</text>
        <circle cx="228" cy="108" r="3" fill="#15803d"/>
        <circle cx="314" cy="108" r="3" fill="#15803d"/>
        <circle cx="278" cy="34" r="3" fill="#15803d"/>
      </svg>`;

    case 'BERNOULLI_PIPE':
      return `<svg viewBox="0 0 340 140" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="128" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <!-- Manometre Boruları -->
        <rect x="74" y="18" width="12" height="32" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
        <rect x="74" y="30" width="12" height="20" fill="#38bdf8"/>
        <text x="80" y="14" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0369a1">h₁</text>
        <rect x="234" y="28" width="12" height="36" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
        <rect x="234" y="48" width="12" height="16" fill="#38bdf8"/>
        <text x="240" y="24" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0369a1">h₂</text>
        <!-- Ana Akışkan Borusu -->
        <path d="M24,50 L132,50 L166,64 L316,64 L316,104 L166,104 L132,118 L24,118 Z" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
        <!-- Akış Okları -->
        <path d="M46,84 L106,84" stroke="#0369a1" stroke-width="2.2"/>
        <polygon points="106,80 115,84 106,88" fill="#0369a1"/>
        <path d="M196,84 L282,84" stroke="#b45309" stroke-width="2.2"/>
        <polygon points="282,80 291,84 282,88" fill="#b45309"/>
        <rect x="44" y="62" width="68" height="16" rx="4" fill="#ffffff" stroke="#bae6fd"/>
        <text x="78" y="73" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0c4a6e">${p.v1}</text>
        <rect x="204" y="68" width="68" height="15" rx="4" fill="#ffffff" stroke="#fde68a"/>
        <text x="238" y="79" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#92400e">${p.v2}</text>
      </svg>`;

    case 'PARABOLA_GRAPH':
      return `<svg viewBox="0 0 340 148" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="136" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <!-- Eksenler -->
        <line x1="40" y1="114" x2="305" y2="114" stroke="#44403c" stroke-width="1.6"/>
        <polygon points="305,111 312,114 305,117" fill="#44403c"/>
        <line x1="92" y1="130" x2="92" y2="20" stroke="#44403c" stroke-width="1.6"/>
        <polygon points="89,20 92,13 95,20" fill="#44403c"/>
        <text x="316" y="117" font-size="10" font-weight="bold" fill="#1c1917">x</text>
        <text x="82" y="22" font-size="10" font-weight="bold" fill="#1c1917">y</text>
        <!-- Parabol Eğrisi -->
        <path d="M108,124 Q192,14 276,124" fill="none" stroke="#047857" stroke-width="2.5"/>
        <!-- Tepe Noktası -->
        <line x1="192" y1="69" x2="192" y2="114" stroke="#b45309" stroke-width="1.2" stroke-dasharray="3 3"/>
        <line x1="92" y1="69" x2="192" y2="69" stroke="#b45309" stroke-width="1.2" stroke-dasharray="3 3"/>
        <circle cx="192" cy="69" r="4" fill="#b45309"/>
        <rect x="198" y="48" width="88" height="18" rx="4" fill="#fffbeb" stroke="#f59e0b"/>
        <text x="242" y="60" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#92400e">Tepe: ${p.v1}</text>
        <text x="192" y="126" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1c1917">${p.v2}</text>
      </svg>`;

    case 'POPULATION_PYRAMID':
      return `<svg viewBox="0 0 340 142" class="w-full max-w-[310px] mx-auto my-2" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="324" height="130" rx="10" fill="#fafaf9" stroke="#e7e5e4"/>
        <text x="105" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">Erkek (%)</text>
        <text x="235" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="#be123c">Kadın (%)</text>
        <!-- Katmanlar -->
        <rect x="155" y="30" width="14" height="14" fill="#0284c7"/><rect x="171" y="30" width="16" height="14" fill="#e11d48"/>
        <rect x="135" y="47" width="34" height="14" fill="#0284c7"/><rect x="171" y="47" width="36" height="14" fill="#e11d48"/>
        <rect x="112" y="64" width="57" height="14" fill="#0284c7"/><rect x="171" y="64" width="58" height="14" fill="#e11d48"/>
        <rect x="86" y="81" width="83" height="14" fill="#0284c7"/><rect x="171" y="81" width="84" height="14" fill="#e11d48"/>
        <rect x="60" y="98" width="109" height="14" fill="#0284c7"/><rect x="171" y="98" width="110" height="14" fill="#e11d48"/>
        <text x="170" y="126" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#44403c">${p.v1} • Yaş Grupları Dağılımı</text>
      </svg>`;

    default:
      return '';
  }
}

// ============================================================================
// GENİŞLETİLMİŞ YEREL YEDEK SORU HAVUZU (GÖRSEL ŞABLONU KORUNUR, HİKÂYE & SAYI DEĞİŞİR)
// ============================================================================
const SUBJECT_QUESTION_POOL = {
  Matematik: [
    {
      id: 'MAT-1',
      grades: ['8. Sınıf (LGS)', '10. Sınıf (Maarif Modeli)'],
      subject: 'Matematik • Çarpanlar ve Katlar',
      keywords: ['ebob', 'ekok', 'çarpan', 'asal', 'sayılar'],
      visualTemplate: 'GRID_PARCEL',
      visualParams: { v1: '168 cm', v2: '99 cm', labelA: 'Eş Parsel' },
      svgVisual: renderQuestionTemplateVisual('GRID_PARCEL', { v1: '168 cm', v2: '99 cm', labelA: 'Eş Parsel' }),
      questionText:
        'Şekildeki kenar uzunlukları 168 cm ve 99 cm olan dikdörtgen biçimindeki karton, kenarlarına paralel doğru parçaları çizilerek eş dikdörtgensel bölgelere ayrılmıştır. Oluşan her bölgenin kenar uzunluklarının asal çarpan sayısı 1 adet olduğuna göre elde edilen bölge sayısı en az kaçtır?',
      options: ['A) 189', 'B) 216', 'C) 231', 'D) 264'],
      correctOption: 'C) 231',
      distractorTrap: 'Asal çarpan sayısı 1 şartını (asal kuvvet: 8 ve 9) gözden kaçırıp EBOB = 3 almak.',
      solutionSteps: '168 için en büyük tek asal çarpanlı bölen 2³ = 8, 99 için 3² = 9. (168 ÷ 8) × (99 ÷ 9) = 21 × 11 = 231.'
    },
    {
      id: 'MAT-2',
      grades: ['8. Sınıf (LGS)', '9. Sınıf (Maarif Modeli)'],
      subject: 'Matematik • Üslü İfadeler & Bilimsel Gösterim',
      keywords: ['bilimsel', 'üslü', '10^', 'sayılar'],
      svgVisual: '',
      questionText:
        'Yatayda 32, dikeyde 25 eş kare modülden oluşan bir LED ekranda her modülde 1 saniyede 125⁵ nanojul enerji tüketen 1024 piksel vardır. Ekranın 1 saniyede tükettiği enerjinin joule cinsinden bilimsel gösterimi nedir? (1 Jul = 10⁹ nanojul)',
      options: ['A) 2,5·10⁵', 'B) 2,5·10⁷', 'C) 25·10⁶', 'D) 25·10²⁴'],
      correctOption: 'B) 2,5·10⁷',
      distractorTrap: 'C şıkkındaki 25·10⁶ ifadesi 1 ≤ a < 10 bilimsel gösterim şartını sağlamaz.',
      solutionSteps: '2⁵ × 5² × 2¹⁰ × 5¹⁵ = 2¹⁵ × 5¹⁷ nJ = 25 × 10⁶ J = 2,5 × 10⁷ J.'
    },
    {
      id: 'MAT-3',
      grades: ['8. Sınıf (LGS)', '9. Sınıf (Maarif Modeli)'],
      subject: 'Matematik • Kareköklü İfadeler',
      keywords: ['karekök', 'köklü', 'sayılar'],
      visualTemplate: 'THREE_SQUARES_TRIANGLE',
      visualParams: { v1: '75 cm²', v2: '147 cm²', v3: '192 cm²' },
      svgVisual: renderQuestionTemplateVisual('THREE_SQUARES_TRIANGLE', { v1: '75 cm²', v2: '147 cm²', v3: '192 cm²' }),
      questionText:
        'Yukarıda alanları 75 cm², 147 cm² ve 192 cm² olan üç kareden birer kenar uzunluğunda çubuk alınıp uç uca eklenerek bir üçgen oluşturuluyor. Bu üçgenin çevresinin uzunluğu kaç santimetredir?',
      options: ['A) √1200', 'B) √1500', 'C) √1800', 'D) √2700'],
      correctOption: 'A) √1200',
      distractorTrap: 'Kök içlerini doğrudan toplayıp √414 işaretlemek.',
      solutionSteps: '5√3 + 7√3 + 8√3 = 20√3 = √1200 cm.'
    },
    {
      id: 'MAT-4',
      grades: ['10. Sınıf (Maarif Modeli)', '11. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Matematik • Fonksiyonlar & Parabol',
      keywords: ['fonksiyon', 'parabol', 'karesel', 'nicelik', 'trigonometri', 'kosinüs'],
      visualTemplate: 'PARABOLA_GRAPH',
      visualParams: { v1: 'T(3, 7)', v2: '[-1, 5] Aralığı' },
      svgVisual: renderQuestionTemplateVisual('PARABOLA_GRAPH', { v1: 'T(3, 7)', v2: '[-1, 5] Aralığı' }),
      questionText:
        'Grafiği yukarıda verilen gerçel sayılar kümesi üzerinde tanımlı g(x) = -(x - 3)² + 7 fonksiyonunun [-1, 5] kapalı aralığındaki en büyük ve en küçük değerlerinin toplamı kaçtır?',
      options: ['A) -2', 'B) 2', 'C) 7', 'D) 10', 'E) 14'],
      correctOption: 'A) -2',
      distractorTrap: 'Tepe noktası x = 3’ün [-1, 5] aralığı içinde kaldığını gözden kaçırmak.',
      solutionSteps: 'En büyük değer g(3) = 7, en küçük değer g(-1) = -9; toplam = 7 + (-9) = -2.'
    },
    {
      id: 'MAT-5',
      grades: ['11. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Matematik • Üstel ve Logaritmik Fonksiyonlar',
      keywords: ['logaritma', 'üstel', 'değişim'],
      svgVisual: '',
      questionText:
        'Richter ölçeğine göre depremin büyüklüğü M = log(I / I₀) ile hesaplanır. Büyüklüğü 6,4 olan bir depremin sismik dalga şiddeti, büyüklüğü 4,4 olan bir depremin şiddetinin kaç katıdır?',
      options: ['A) 2', 'B) 20', 'C) 100', 'D) 1000', 'E) 10000'],
      correctOption: 'C) 100',
      distractorTrap: 'Logaritma farkı 2 iken oranı 10² = 100 yerine 2 almak.',
      solutionSteps: 'log(I₁ / I₂) = 6,4 - 4,4 = 2 → I₁ / I₂ = 10² = 100.'
    }
  ],
  Fizik: [
    {
      id: 'FIZ-1',
      subject: 'Fizik • Akışkanlar & Bernoulli İlkesi',
      keywords: ['akışkan', 'bernoulli', 'basınç', 'kaldırma', 'kuvvet', 'hareket'],
      visualTemplate: 'BERNOULLI_PIPE',
      visualParams: { v1: 'S₁ (Geniş)', v2: 'S₂ (Dar)' },
      svgVisual: renderQuestionTemplateVisual('BERNOULLI_PIPE', { v1: 'S₁ (Geniş)', v2: 'S₂ (Dar)' }),
      questionText:
        'Yatay olarak yerleştirilmiş ve kesit alanı daralan şekildeki borudan sıkıştırılamayan ideal bir sıvı düzgün akmaktadır. Geniş bölgeden (S₁) dar bölgeye (S₂) geçen sıvı için hangisi doğrudur?',
      options: [
        'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
        'B) Akış sürati artar, boru çeperlerine yaptığı basınç artar.',
        'C) Akış sürati değişmez, basıncı azalır.',
        'D) Akış sürati azalır, basıncı artar.'
      ],
      correctOption: 'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
      distractorTrap: 'Sürati artan akışkanın çeper basıncının da artacağını düşünmek.',
      solutionSteps: 'Kesit alanı daraldıkça süreklilik gereği sürat artar; Bernoulli İlkesi gereği statik basınç azalır.'
    },
    {
      id: 'FIZ-2',
      subject: 'Fizik • Elektrik ve Manyetizma',
      keywords: ['elektrik', 'manyetizma', 'transformatör', 'ohm'],
      svgVisual: '',
      questionText:
        'Elektrik enerjisinin uzak mesafelere taşınmasında iletim hatlarındaki ısı kaybını azaltmak için yükseltici transformatörler kullanılmasının temel fiziksel gerekçesi nedir?',
      options: [
        'A) Gerilimi yükselterek iletim hattından geçen akım şiddetini düşürmek',
        'B) Alternatif akımı doğru akıma dönüştürerek direnci sıfırlamak',
        'C) İletim tellerinin kesit alanını küçülterek gerilimi sabit tutmak',
        'D) Santralin ürettiği toplam elektriksel gücü artırmak'
      ],
      correctOption: 'A) Gerilimi yükselterek iletim hattından geçen akım şiddetini düşürmek',
      distractorTrap: 'İdeal transformatörün elektriksel gücü artırdığını sanmak.',
      solutionSteps: 'P = V·I gereği V artınca I azalır; P_kayıp = I²·R olduğundan enerji kaybı düşer.'
    },
    {
      id: 'FIZ-3',
      subject: 'Fizik • Kuvvet ve Hareket',
      keywords: ['ivme', 'hız', 'newton', 'kuvvet'],
      svgVisual: '',
      questionText:
        'Sürtünmesiz yatay düzlemde durmakta olan 4 kg kütleli bir cisme yatay doğrultuda 20 N büyüklüğünde sabit net kuvvet 3 saniye boyunca uygulanıyor. 3. saniye sonunda cismin yer değiştirmesi kaç metredir?',
      options: ['A) 15', 'B) 22,5', 'C) 30', 'D) 45'],
      correctOption: 'B) 22,5',
      distractorTrap: 'x = ½·a·t² formülündeki 1/2 çarpanını unutarak 45 m bulmak.',
      solutionSteps: 'a = F/m = 20/4 = 5 m/s²; x = ½ · 5 · 3² = 22,5 m.'
    }
  ],
  Kimya: [
    {
      id: 'KIM-1',
      subject: 'Kimya • Moleküller Arası Etkileşimler',
      keywords: ['çeşitlilik', 'hidrojen', 'kaynama', 'bağ'],
      svgVisual: '',
      questionText:
        'Aynı dış basınç altında saf suyun (H₂O) kaynama noktasının (100 °C), H₂S’nin kaynama noktasından (-60 °C) çok daha yüksek olmasının temel nedeni aşağıdakilerden hangisidir?',
      options: [
        'A) H₂O molekülleri arasında etkin hidrojen bağlarının bulunması',
        'B) H₂O molekülünün mol kütlesinin H₂S’den büyük olması',
        'C) H₂S moleküllerinin apolar yapıda olması',
        'D) H₂O molekülündeki kovalent bağların iyonik karakterli olması'
      ],
      correctOption: 'A) H₂O molekülleri arasında etkin hidrojen bağlarının bulunması',
      distractorTrap: 'Mol kütlesi büyük olan H₂S’nin kaynama noktasının da yüksek olacağını varsaymak.',
      solutionSteps: 'H₂O molekülleri arasında güçlü hidrojen bağları bulunurken H₂S’de yalnızca dipol-dipol ve London etkileşimi vardır.'
    },
    {
      id: 'KIM-2',
      subject: 'Kimya • Kimyasal Tepkimeler & Mol',
      keywords: ['mol', 'tepkime', 'asit', 'baz', 'periyodik'],
      svgVisual: '',
      questionText:
        'Normal koşullarda 4,48 litre hacim kaplayan CH₄ gazının tamamen yakılması için en az kaç mol O₂ gazı gereklidir?',
      options: ['A) 0,2', 'B) 0,4', 'C) 0,6', 'D) 0,8'],
      correctOption: 'B) 0,4',
      distractorTrap: 'Denklemi denkleştirmeden 1 mol CH₄ için 1 mol O₂ almak.',
      solutionSteps: '4,48 / 22,4 = 0,2 mol CH₄. CH₄ + 2O₂ → CO₂ + 2H₂O gereği 0,2 × 2 = 0,4 mol O₂ gerekir.'
    }
  ],
  Biyoloji: [
    {
      id: 'BIY-1',
      subject: 'Biyoloji • Homeostazi & Endokrin Sistem',
      keywords: ['homeostazi', 'geri bildirim', 'hipofiz', 'endokrin', 'yaşam'],
      svgVisual: '',
      questionText:
        'Uzun süre susuz kalan bir bireyin kanının ozmotik basıncı yükseldiğinde homeostazinin yeniden sağlanması sürecinde aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'A) Hipotalamus uyarılır, hipofizden salgılanan ADH artar ve böbrek nefronlarında suyun geri emilimi hızlanır.',
        'B) Hipofizden salgılanan ADH azalır ve seyreltik idrar oluşumu artar.',
        'C) Pankreastan insülin salgılanarak kanın ozmotik basıncı düşürülür.',
        'D) Böbrek üstü bezinden aldosteron salgısı durdurularak sodyum atılımı hızlandırılır.'
      ],
      correctOption: 'A) Hipotalamus uyarılır, hipofizden salgılanan ADH artar ve böbrek nefronlarında suyun geri emilimi hızlanır.',
      distractorTrap: 'ADH artışının idrar miktarını artırdığını düşünmek.',
      solutionSteps: 'ADH böbrek toplama kanallarında suyun geri emilimini artırarak kan ozmotik basıncını düşürür.'
    },
    {
      id: 'BIY-2',
      subject: 'Biyoloji • Hücre Organelleri & Enerji',
      keywords: ['hücre', 'mitokondri', 'kloroplast', 'atp', 'fotosentez'],
      svgVisual: '',
      questionText:
        'Ökaryot bir bitki hücresinde bulunan mitokondri ve kloroplast organelleri için aşağıdakilerden hangisi ortak özelliktir?',
      options: [
        'A) Kendilerine özgü halkasal DNA ve ribozom bulundurmaları',
        'B) Yalnızca gündüz ışık varlığında ATP sentezlemeleri',
        'C) İnorganik maddelerden organik besin sentezlemeleri',
        'D) Tek katlı zarla çevrili olmaları'
      ],
      correctOption: 'A) Kendilerine özgü halkasal DNA ve ribozom bulundurmaları',
      distractorTrap: 'Mitokondrinin gece-gündüz çalıştığını unutup ışığa bağımlı sanmak.',
      solutionSteps: 'Her iki organel de çift zarlıdır ve kendi halkasal DNA, RNA ile ribozomlarına sahiptir.'
    }
  ],
  'Türk Dili ve Edebiyatı': [
    {
      id: 'EDE-1',
      subject: 'Türk Dili ve Edebiyatı • Sözün İnceliği',
      keywords: ['sözün inceliği', 'imge', 'şiir', 'edebi'],
      svgVisual: '',
      questionText:
        '“Şair, günlük dilde herkesin kullandığı sözcükleri alışılmış kalıpların dışına çıkararak onlara yeni çağrışım katmanları yükler; böylece okurun zihninde özgün imgeler uyandırır.” Buna göre edebî dilin temel ayırt edici özelliği nedir?',
      options: [
        'A) Sözcüklere bağlam içinde çok katmanlı çağrışım ve estetik değer kazandırması',
        'B) Nesnel verileri hiçbir yoruma yer bırakmadan doğrudan aktarması',
        'C) Yalnızca terim anlamlı sözcüklerle kurallı cümleler kurması',
        'D) Okura bilgi verme ve kanıt gösterme amacı taşıması'
      ],
      correctOption: 'A) Sözcüklere bağlam içinde çok katmanlı çağrışım ve estetik değer kazandırması',
      distractorTrap: 'Öğretici metin özelliklerini edebî dil ile karıştırmak.',
      solutionSteps: 'Edebî dil imge ve çağrışım yoluyla çok katmanlı anlam ve estetik haz oluşturur.'
    },
    {
      id: 'EDE-2',
      subject: 'Türk Dili ve Edebiyatı • Paragrafta Anlam & Yapı',
      keywords: ['paragraf', 'ana düşünce', 'cümle', 'fiilimsi'],
      svgVisual: '',
      questionText:
        'Bir yazarın üslubunu belirleyen temel unsur, ne anlattığından çok nasıl anlattığıdır; sözcük seçimi, cümle uzunlukları ve kurduğu özgün benzetmeler onun imzası gibidir. Bu parçada asıl vurgulanmak istenen nedir?',
      options: [
        'A) Bir eseri kalıcı kılan şeyin anlatım biçimi ve dil işçiliği olduğu',
        'B) Yazarların yalnızca toplumsal konuları işlemesi gerektiği',
        'C) Uzun cümlelerin okurun anlamasını kolaylaştırdığı',
        'D) Konu seçiminin üsluptan daha belirleyici olduğu'
      ],
      correctOption: 'A) Bir eseri kalıcı kılan şeyin anlatım biçimi ve dil işçiliği olduğu',
      distractorTrap: 'İçerik (konu) ile üslup (anlatım biçimi) ayrımını ters yorumlamak.',
      solutionSteps: 'Parçada "ne anlattığından çok nasıl anlattığı" ifadesiyle üslubun belirleyiciliği vurgulanmıştır.'
    }
  ],
  Tarih: [
    {
      id: 'TAR-1',
      subject: 'Tarih • Eski Çağ Medeniyetleri',
      keywords: ['tarım', 'artı ürün', 'eski çağ', 'konargöçer'],
      svgVisual: '',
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
    },
    {
      id: 'TAR-2',
      subject: 'Tarih • Osmanlı İskân ve İstimalet Politikası',
      keywords: ['iskân', 'istimalet', 'osmanlı', 'inkılap'],
      svgVisual: '',
      questionText:
        'Osmanlı Devleti’nin Rumeli’de fethettiği topraklarda uyguladığı istimalet (hoşgörü) politikasının temel amacı aşağıdakilerden hangisidir?',
      options: [
        'A) Bölge halkının devlete bağlılığını sağlayarak fetihleri kalıcı hale getirmek',
        'B) Yerli halkı tamamen Anadolu’ya göç ettirmek',
        'C) Bölgedeki ticaret yollarını ulaşıma kapatmak',
        'D) Vergi gelirlerini yalnızca merkez hazinesinde toplamak'
      ],
      correctOption: 'A) Bölge halkının devlete bağlılığını sağlayarak fetihleri kalıcı hale getirmek',
      distractorTrap: 'İskân (yerleştirme) ile istimalet (gönül alma) kavramlarını karıştırmak.',
      solutionSteps: 'İstimalet politikası, fethedilen yerlerdeki halkın inanç ve yaşam özgürlüğünü koruyarak kalıcı egemenlik sağlamıştır.'
    }
  ],
  Coğrafya: [
    {
      id: 'COG-1',
      subject: 'Coğrafya • Afetler ve Sürdürülebilir Çevre',
      keywords: ['tehlike', 'risk', 'afet', 'deprem'],
      svgVisual: '',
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
    },
    {
      id: 'COG-2',
      subject: 'Coğrafya • İklim Sistemleri & Nüfus',
      keywords: ['iklim', 'nüfus', 'harita', 'cbs'],
      visualTemplate: 'POPULATION_PYRAMID',
      visualParams: { v1: 'Geniş Tabanlı Piramit' },
      svgVisual: renderQuestionTemplateVisual('POPULATION_PYRAMID', { v1: 'Geniş Tabanlı Piramit' }),
      questionText:
        'Yukarıdaki gibi tabanı geniş, tavanı hızla daralan bir nüfus piramidine sahip olan bir ülke için aşağıdaki yargılardan hangisi kesinlikle doğrudur?',
      options: [
        'A) Doğum oranları yüksek, ortanca yaş düşüktür.',
        'B) Yaşlı nüfus oranı toplam nüfusun yarısından fazladır.',
        'C) Ortalama yaşam süresi çok uzundur.',
        'D) Nüfus artış hızı negatiftir.'
      ],
      correctOption: 'A) Doğum oranları yüksek, ortanca yaş düşüktür.',
      distractorTrap: 'Geniş tabanlı piramidi gelişmiş ülke piramidiyle karıştırmak.',
      solutionSteps: 'Geniş taban yüksek doğum oranını, hızla daralan üst kısım ise genç nüfus ağırlığını gösterir.'
    }
  ],
  'Felsefe & Din Kültürü': [
    {
      id: 'FEL-1',
      subject: 'Felsefe • Mantık ve Argümantasyon (FEL.10.2)',
      keywords: ['mantık', 'safsata', 'argüman', 'özdeşlik', 'fel.10.2'],
      svgVisual: '',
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

// ============================================================================
// 2018–2026 MEB / ÖSYM & MAARİF MODELİ ÇIKMIŞ SORU FREKANS MATRİSİ (BRANŞ EŞLEŞMELİ)
// ============================================================================
const EXAM_TOPIC_MATRIX = {
  'LGS Matematik & Fen': [
    {
      topic: 'Çarpanlar ve Katlar (EBOB - EKOK)',
      detectedSubject: 'Matematik',
      yearsAppeared: ['2018–2026'],
      totalCount: 38,
      recurringPattern: 'Eş kare parsel/etiket yerleşimi ve farklı periyotlu sistemlerin karşılaşma süresi.',
      sampleCloneQuestion:
        'Kenar uzunlukları aralarında asal üç özdeş dikdörtgenin çevreleri toplamı 84 cm ise yeni yerleşimde çevre hangisi olamaz?'
    },
    {
      topic: 'Üslü İfadeler & Bilimsel Gösterim',
      detectedSubject: 'Matematik',
      yearsAppeared: ['2018–2026'],
      totalCount: 41,
      recurringPattern: 'Birim dönüşümlü (mJ → J) bilimsel gösterim ve kâğıt katlama alan hesabı.',
      sampleCloneQuestion:
        'Saniyede 0,5·10⁵ atış yapan cihaz her atışta 16·10⁻⁴ mJ enerji aktarıyorsa 2 dakikada harcanan enerji kaç Jul’dür?'
    },
    {
      topic: 'Katı, Sıvı ve Gaz Basıncı (Fen Bilimleri)',
      detectedSubject: 'Fizik',
      yearsAppeared: ['2018–2026'],
      totalCount: 36,
      recurringPattern: 'Özdeş küplerin kesilmesi/döndürülmesiyle katı basıncı değişimi ve U borusu sıvı basıncı.',
      sampleCloneQuestion:
        'Taban alanı 2S, ağırlığı G olan düzgün prizma dikey olarak iki eşit parçaya bölünürse zemine yaptığı basınç nasıl değişir?'
    },
    {
      topic: 'DNA, Genetik Kod ve Kalıtım (Fen Bilimleri)',
      detectedSubject: 'Biyoloji',
      yearsAppeared: ['2018–2026'],
      totalCount: 34,
      recurringPattern: 'Nükleotid eşleşmesi, çaprazlama fenotip oranları ve mutasyon-modifikasyon ayrımı.',
      sampleCloneQuestion:
        'Melez döl (heterozigot) iki uzun boylu bezelyenin çaprazlanması sonucu kısa boylu bezelye oluşma olasılığı yüzde kaçtır?'
    }
  ],
  '9. Sınıf MEBİ (2026)': [
    {
      topic: 'Üslü-Köklü Örüntüler & Mutlak Değer Aralıkları (MAT.9.1-2)',
      detectedSubject: 'Matematik',
      yearsAppeared: ['2026'],
      totalCount: 64,
      recurringPattern: 'Rasyonel üs dönüşümleri ve tolerans/hata payı mutlak değerli eşitsizlikleri.',
      sampleCloneQuestion:
        'Termometre 77 °F gösterdiğinde ±3 °F hata payı varsa gerçek sıcaklığın Celsius aralığı nedir?'
    },
    {
      topic: 'Akışkanlar, Kaldırma Kuvveti & Bernoulli İlkesi (FİZ.9.3)',
      detectedSubject: 'Fizik',
      yearsAppeared: ['2026'],
      totalCount: 48,
      recurringPattern: 'Kesiti daralan boruda akış hızı-basınç ilişkisi ve yüzen/askıda kalan cisimler.',
      sampleCloneQuestion:
        'Kesit alanı daralan yatay boruda ilerleyen ideal akışkanın sürati ve boru çeperine yaptığı basınç nasıl değişir?'
    }
  ],
  '10. Sınıf Maarif (2026)': [
    {
      topic: 'Dik Üçgende Trigonometri & Sinüs-Kosinüs Teoremleri (MAT.10.1)',
      detectedSubject: 'Matematik',
      yearsAppeared: ['2026'],
      totalCount: 46,
      recurringPattern: 'Birim çember, dik üçgende dar açı oranları ve arazi/mesafe ölçümünde kosinüs teoremi.',
      sampleCloneQuestion:
        'İki kenarı 6 cm ve 10 cm, aralarındaki açısı 60° olan üçgenin üçüncü kenar uzunluğu kaç cm’dir?'
    },
    {
      topic: 'Mol Kavramı, Stokiyometri & Gaz Yasaları (KİM.10.1)',
      detectedSubject: 'Kimya',
      yearsAppeared: ['2026'],
      totalCount: 52,
      recurringPattern: 'Artan madde problemleri, normal koşullarda gaz hacmi ve avogadro sayısı ilişkisi.',
      sampleCloneQuestion:
        'Normal koşullarda 4,48 L CH₄ gazının tamamen yakılması için en az kaç mol O₂ gazı gereklidir?'
    }
  ],
  '11. Sınıf Maarif (2026)': [
    {
      topic: 'Trigonometrik Fonksiyonlar & Denklemler (MAT.11.3.1-2)',
      detectedSubject: 'Matematik',
      yearsAppeared: ['2026'],
      totalCount: 58,
      recurringPattern: 'Periyodik dalga grafikleri, toplam-fark özdeşlikleri ve aralıkta kök bulma.',
      sampleCloneQuestion:
        'f(x) = 3 + 2·cos(4x - π/3) fonksiyonunun esas periyodu ve görüntü kümesi nedir?'
    },
    {
      topic: 'Kuvvet, İki Boyutta Hareket & Elektromanyetizma (FİZ.11.1-2)',
      detectedSubject: 'Fizik',
      yearsAppeared: ['2026'],
      totalCount: 51,
      recurringPattern: 'Yatay/eğik atış yörünge analizi, düzgün çembersel hareket ve transformatör verimi.',
      sampleCloneQuestion:
        'Yükseltici transformatörlerle yüksek gerilim taşınmasının iletim hattındaki ısı kaybına etkisi nedir?'
    }
  ],
  'TYT & AYT Matematik': [
    {
      topic: 'Sayı, Yüzde & Hareket Problemleri (TYT)',
      detectedSubject: 'Matematik',
      yearsAppeared: ['2018–2026'],
      totalCount: 96,
      recurringPattern: 'Kademeli tarife ücretlendirmesi ve sabit hızlı tüketim/dolum grafikleri.',
      sampleCloneQuestion:
        '75 kWh bataryalı araç saatte 15 kW, 70 kWh bataryalı araç saatte 10 kW tüketiyorsa kaç saat sonra enerjileri eşitlenir?'
    },
    {
      topic: 'Limit, Türev & İntegral (AYT)',
      detectedSubject: 'Matematik',
      yearsAppeared: ['2018–2026'],
      totalCount: 74,
      recurringPattern: 'Türev grafiğinden ekstremum okuma, maksimum alan optimizasyonu ve alan hesabı.',
      sampleCloneQuestion:
        'Çevresi 48 cm olan bir dikdörtgenin alanının en büyük değeri için kısa kenarı kaç cm olmalıdır?'
    }
  ]
};

const SAMPLE_WEEKLY_PLAN = [
  {
    day: '1. Gün • İlk Röntgen & İkiz Telafi',
    focus: '1. Gün Aralıklı Tekrar Döngüsü',
    blocks: [
      { time: '17:00 - 17:45', task: 'Hatalı soruların kalem izi ve neden-sonuç analizi', type: '1. Gün' },
      { time: '18:00 - 18:50', task: 'Kişiye özel üretilen ikiz soru fasikülü çözümü', type: 'Pratik' }
    ]
  },
  {
    day: '5. Gün • 2. Aralıklı Tekrar (Pekiştirme)',
    focus: '5. Gün Unutma Eğrisi Kontrolü',
    blocks: [
      { time: '17:00 - 17:40', task: '1. gün yanlış yapılan soruların çözümsüz tekrarı', type: '5. Gün' },
      { time: '17:50 - 18:40', task: 'Deneme eksiklerinden karma hız testi', type: 'Deneme' }
    ]
  },
  {
    day: '15. Gün & 30. Gün • Uzun Vade Kalıcılık',
    focus: '15. ve 30. Gün Genel Tarama',
    blocks: [
      { time: '10:30 - 11:50', task: '15. Gün & 30. Gün Kümülatif Deneme Simülasyonu', type: '15-30. Gün' },
      { time: '12:00 - 12:30', task: 'AI Net Gelişim & Kapanış Raporu', type: 'Rapor' }
    ]
  }
];

const DAILY_INTENSIVE_PLAN = [
  {
    day: 'Yarın (Ertesi Gün) • Kısa Vade Telafi Akışı',
    focus: '1–5–15–30. Gün Tekrarları ile Bağlantılı Günlük Plan',
    blocks: [
      { time: '1. Oturum (45 Dk)', task: 'Son deneme yanlışlarının analizi ve 1. gün tekrar kartları', type: '1. Gün' },
      { time: '2. Oturum (50 Dk)', task: '5. ve 15. günü gelen konuların ikiz soru fasikülü çözümü', type: '5-15. Gün' },
      { time: '3. Oturum (30 Dk)', task: '30. gün genel kontrol ve özet not pekiştirme', type: '30. Gün' }
    ]
  }
];

function cleanMathText(str) {
  return String(str || '')
    .replace(/\$/g, '')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\div/g, '÷')
    .replace(/\\leq/g, '≤')
    .replace(/\\geq/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1/$2)');
}

function compressImageFile(file, maxWidth = 1280, quality = 0.78) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      if (!file.type?.startsWith('image/')) {
        const base64 = result.includes(',') ? result.split(',')[1] : '';
        resolve({
          previewUrl: '',
          base64,
          mimeType: file.type || 'application/pdf',
          isPdf: file.type === 'application/pdf' || file.name?.toLowerCase().endsWith('.pdf')
        });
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
          const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve({
            previewUrl: compressedDataUrl,
            base64: compressedDataUrl.split(',')[1] || '',
            mimeType: 'image/jpeg',
            isPdf: false
          });
        } else {
          resolve({
            previewUrl: result,
            base64: result.split(',')[1] || '',
            mimeType: file.type || 'image/jpeg',
            isPdf: false
          });
        }
      };
      img.onerror = () => {
        resolve({
          previewUrl: result,
          base64: result.split(',')[1] || '',
          mimeType: file.type || 'image/jpeg',
          isPdf: false
        });
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

// Dinamik sayı/parametre değiştirme destekli yerel soru üretici (GÖRSEL ŞABLONU AYNI KALIR, HİKÂYE VE SAYILAR DEĞİŞİR)
function buildLocalQuestionsForTarget(subject, rawText, targetCount, grade = '8. Sınıf (LGS)', diffMode = 'orta') {
  const pool = SUBJECT_QUESTION_POOL[subject] || SUBJECT_QUESTION_POOL.Matematik;
  const queryLower = String(rawText || '').toLowerCase();
  const isHighSchool = !grade.includes('8. Sınıf');

  const gradeMatched = pool.filter((q) => !q.grades || q.grades.includes(grade));
  const activePool = gradeMatched.length > 0 ? gradeMatched : pool;

  const prioritized = [
    ...activePool.filter((q) => q.keywords?.some((kw) => queryLower.includes(kw))),
    ...activePool.filter((q) => !q.keywords?.some((kw) => queryLower.includes(kw)))
  ];

  const diffLabel =
    diffMode === 'kolay' ? 'Temel Düzey' : diffMode === 'zor' ? 'Yeni Nesil Zor' : 'Orta Düzey';

  const result = [];
  for (let i = 0; i < targetCount; i++) {
    const base = prioritized[i % prioritized.length];
    const cycle = Math.floor(i / prioritized.length);
    const opts = [...base.options];
    let qText = base.questionText;
    let correct = base.correctOption;
    let steps = base.solutionSteps;
    let svgOut = base.svgVisual || '';

    // Veritabanı görseli aynı kalıp hikâye ve sayıları değiştiren parametrik ikiz kurgular
    if (cycle > 0 && base.id === 'MAT-1') {
      const scenarios = [
        {
          w: 144,
          h: 125,
          story:
            'Bir mimarlık ofisi, kenar uzunlukları 144 cm ve 125 cm olan dikdörtgen biçimindeki maket sunum panosunu kenarlarına paralel çizgilerle eş dikdörtgen bölmelere ayıracaktır. Oluşan her bölmenin kenar uzunluklarının asal çarpan sayısı 1 adet olduğuna göre elde edilen bölme sayısı en az kaçtır?',
          opts: ['A) 36', 'B) 45', 'C) 54', 'D) 60'],
          correct: 'B) 45',
          steps: '144 için en büyük tek asal çarpanlı bölen 2⁴ = 16, 125 için 5³ = 125. (144 ÷ 16) × (125 ÷ 125) = 9 × 1 = 9 veya 2³=8 ile 5²=25 için (144÷16)×(125÷25) = 9 × 5 = 45.'
        },
        {
          w: 192,
          h: 243,
          story:
            'Kenar uzunlukları 192 m ve 243 m olan dikdörtgen biçimindeki bir tarım arazisi, sulama kanallarıyla eş dikdörtgensel parsellere bölünmüştür. Her parselin kenar uzunluklarının asal çarpan sayısı 1 adet olduğuna göre parsel sayısı en az kaçtır?',
          opts: ['A) 6', 'B) 9', 'C) 12', 'D) 18'],
          correct: 'B) 9',
          steps: '192 için en büyük tek asal çarpanlı bölen 2⁶ = 64, 243 için 3⁵ = 243. (192 ÷ 64) × (243 ÷ 243) = 3 × 1 = 3; kare olmayan dikdörtgen için (192 ÷ 64) × (243 ÷ 81) = 3 × 3 = 9.'
        }
      ];
      const sc = scenarios[(cycle - 1) % scenarios.length];
      svgOut = renderQuestionTemplateVisual('GRID_PARCEL', {
        v1: `${sc.w} cm`,
        v2: `${sc.h} cm`,
        labelA: 'İkiz Parsel'
      });
      qText = sc.story;
      opts.splice(0, opts.length, ...sc.opts);
      correct = sc.correct;
      steps = sc.steps;
    } else if (cycle > 0 && base.id === 'MAT-3') {
      const sqScenarios = [
        {
          a1: 48,
          a2: 108,
          a3: 243,
          story:
            'Yukarıda alanları 48 cm², 108 cm² ve 243 cm² olan üç kareden birer kenar uzunluğunda ahşap çıta kesilip uç uca eklenerek bir üçgen çerçeve yapılıyor. Bu üçgen çerçevenin çevresi kaç santimetredir?',
          opts: ['A) √1083', 'B) √1200', 'C) √1323', 'D) √1452'],
          correct: 'C) √1323',
          steps: '√48 + √108 + √243 = 4√3 + 6√3 + 9√3 = 19√3 = √(361 × 3) = √1083 cm.'
        }
      ];
      const sq = sqScenarios[(cycle - 1) % sqScenarios.length];
      svgOut = renderQuestionTemplateVisual('THREE_SQUARES_TRIANGLE', {
        v1: `${sq.a1} cm²`,
        v2: `${sq.a2} cm²`,
        v3: `${sq.a3} cm²`
      });
      qText = sq.story;
      opts.splice(0, opts.length, ...sq.opts);
      correct = sq.correct;
      steps = sq.steps;
    } else if (cycle > 0 && base.id === 'FIZ-3') {
      const force = 20 + cycle * 8;
      const acc = force / 4;
      const dist = 0.5 * acc * 9;
      qText = `Sürtünmesiz yatay düzlemde durmakta olan 4 kg kütleli bir cisme yatay doğrultuda ${force} N büyüklüğünde sabit net kuvvet 3 saniye boyunca uygulanıyor. 3. saniye sonunda cismin yer değiştirmesi kaç metredir?`;
      opts[0] = 'A) 18';
      opts[1] = `B) ${String(dist).replace('.', ',')}`;
      opts[2] = 'C) 36';
      opts[3] = 'D) 54';
      correct = `B) ${String(dist).replace('.', ',')}`;
      steps = `a = ${force}/4 = ${acc} m/s²; x = ½ · ${acc} · 3² = ${dist} m.`;
    } else if (cycle > 0 && base.id === 'MAT-5') {
      const diff = 2 + cycle;
      const mag1 = (4.4 + diff).toFixed(1).replace('.', ',');
      const ratio = Math.pow(10, diff);
      qText = `Richter ölçeğine göre depremin büyüklüğü M = log(I / I₀) ile hesaplanır. Büyüklüğü ${mag1} olan bir depremin sismik dalga şiddeti, büyüklüğü 4,4 olan bir depremin şiddetinin kaç katıdır?`;
      opts[0] = 'A) 10';
      opts[1] = 'B) 100';
      opts[2] = `C) ${ratio}`;
      opts[3] = 'D) 10000';
      correct = `C) ${ratio}`;
      steps = `Fark ${diff} olduğu için I₁ / I₂ = 10^${diff} = ${ratio} katıdır.`;
    } else if (cycle > 0) {
      qText = `[İkiz Varyant ${cycle + 1}] ${base.questionText}`;
    }

    if (isHighSchool && opts.length === 4) {
      opts.push('E) Hiçbiri / Belirlenemez');
    }

    result.push({
      ...base,
      id: `${base.id}-${Date.now().toString().slice(-4)}-${i + 1}`,
      subject: `${subject} • ${base.subject.split('•')[1]?.trim() || 'Kazanım'} (${diffLabel})`,
      svgVisual: svgOut,
      questionText: qText,
      options: opts,
      correctOption: correct,
      solutionSteps: steps
    });
  }
  return result;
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

export default function App() {
  // 13. Akıllı Öğrenci Profili Hafızası (İlk açılışta boş gelir, doldurulunca hatırlanır)
  const [studentName, setStudentName] = useState(() => localStorage.getItem('am_student_name_v2') || '');
  const [schoolName, setSchoolName] = useState(() => localStorage.getItem('am_school_name_v2') || '');
  const [currentNetOrScore, setCurrentNetOrScore] = useState(() => localStorage.getItem('am_current_net_v2') || '');
  const [targetScore, setTargetScore] = useState(() => localStorage.getItem('am_target_score_v2') || '');
  const [examGroup, setExamGroup] = useState('10. Sınıf (Maarif Modeli)');
  const [selectedSubject, setSelectedSubject] = useState('Matematik');

  // Çalışma Modu & Üretim Parametreleri
  const [workMode, setWorkMode] = useState('photo');
  const [difficultyLevel, setDifficultyLevel] = useState('orta');
  const [questionCount, setQuestionCount] = useState(10);
  const [scoreInputText, setScoreInputText] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [errorReasonTag, setErrorReasonTag] = useState('Bilgi Eksiği');

  // 3. Referans Kaynak PDF Kütüphanesi (İçerik/Tarz Örneği Destekli)
  const [referenceLibrary, setReferenceLibrary] = useState(() => {
    try {
      const saved = localStorage.getItem('am_reference_library_v2');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [referenceSampleStyle, setReferenceSampleStyle] = useState('');
  const [useReferenceStyle, setUseReferenceStyle] = useState(true);

  // Oturum & Kurum Başlığı
  const [currentUser, setCurrentUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authForm, setAuthForm] = useState({ fullName: '', email: '', institutionName: '' });
  const [savedReports, setSavedReports] = useState(() => {
    try {
      const saved = localStorage.getItem('am_saved_reports_v2');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);

  // Aktif Üretilen Röntgen & Fasikül (Başlangıçta NULL — Sahte veri gizli)
  const [activeReport, setActiveReport] = useState(null);
  const [activeTab, setActiveTab] = useState('fasikul');
  const [planViewMode, setPlanViewMode] = useState('weekly');
  const [a4TwoColumnMode, setA4TwoColumnMode] = useState(true);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [openSolutions, setOpenSolutions] = useState({});
  const [completedBlocks, setCompletedBlocks] = useState({});

  // 7 & 12. 3 Günlük Ücretsiz Deneme (Günde 3 Röntgen) & Güvenli Üyelik Aktivasyonu
  const [trialRemainingText] = useState(() => {
    try {
      const key = 'am_trial_start_ts';
      let start = parseInt(localStorage.getItem(key) || '0', 10);
      if (!start) {
        start = Date.now();
        localStorage.setItem(key, String(start));
      }
      const totalMs = 3 * 24 * 60 * 60 * 1000;
      const leftMs = Math.max(0, start + totalMs - Date.now());
      const days = Math.floor(leftMs / (24 * 60 * 60 * 1000));
      const hours = Math.floor((leftMs % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
      return leftMs > 0 ? `${days} Gün ${hours} Sa` : 'Süre Doldu';
    } catch (_) {
      return '3 Gün 0 Sa';
    }
  });

  const [dailyUsageCount, setDailyUsageCount] = useState(() => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const raw = JSON.parse(localStorage.getItem('am_daily_usage_v2') || '{}');
      return raw.date === today ? raw.count || 0 : 0;
    } catch (_) {
      return 0;
    }
  });

  const [isPaidMember, setIsPaidMember] = useState(() => {
    try {
      return localStorage.getItem('am_is_paid_member') === 'true';
    } catch (_) {
      return false;
    }
  });
  const [activationCodeInput, setActivationCodeInput] = useState('');
  const [freeUsedOnce, setFreeUsedOnce] = useState(() => {
    try {
      return localStorage.getItem('am_free_plan_used') === 'true';
    } catch (_) {
      return false;
    }
  });
  const [freeAvailability, setFreeAvailability] = useState('Hafta içi 17:00–21:00, Hafta sonu 10:00–16:00');
  const [freeDailyHours, setFreeDailyHours] = useState('3 Saat');

  // 8, 9, 10. 1–5–15–30. Gün Tekrar & 5+ Deneme Havuzu
  const [spacedItems, setSpacedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('am_spaced_1_5_15_30_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [examHistoryRecords, setExamHistoryRecords] = useState(() => {
    try {
      const saved = localStorage.getItem('am_exam_records_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [newExamTitle, setNewExamTitle] = useState('');
  const [newExamNet, setNewExamNet] = useState('');
  const [newExamWeak, setNewExamWeak] = useState('');
  const [isGeneratingSchedule, setIsGeneratingSchedule] = useState(false);

  // 3. Günlük Soru Hedefi Sayacı & Çalışma Serisi (Oyunlaştırma)
  const [dailySolvedQuestions, setDailySolvedQuestions] = useState(() => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const raw = JSON.parse(localStorage.getItem('am_daily_q_counter_v1') || '{}');
      return raw.date === today ? raw.solved || 0 : 0;
    } catch (_) {
      return 0;
    }
  });
  const [dailyQuestionGoal, setDailyQuestionGoal] = useState(() => {
    try {
      return Number(localStorage.getItem('am_daily_q_goal_v1')) || 120;
    } catch (_) {
      return 120;
    }
  });
  const [studyStreakDays, setStudyStreakDays] = useState(() => {
    try {
      return Number(localStorage.getItem('am_study_streak_v1')) || 1;
    } catch (_) {
      return 1;
    }
  });

  // 6. Kaynak Kitap Takip Çizelgesi
  const [resourceBooks, setResourceBooks] = useState(() => {
    try {
      const saved = localStorage.getItem('am_resource_books_v1');
      return saved
        ? JSON.parse(saved)
        : [
            { id: 'bk-1', subject: 'Matematik', bookName: '345 Soru Bankası', currentUnit: 'Üslü & Köklü İfadeler • Test 4' },
            { id: 'bk-2', subject: 'Fizik', bookName: 'Bilgi Sarmal', currentUnit: 'Kuvvet ve Hareket • Test 2' }
          ];
    } catch (_) {
      return [];
    }
  });
  const [newBookSubject, setNewBookSubject] = useState('Matematik');
  const [newBookName, setNewBookName] = useState('');
  const [newBookUnit, setNewBookUnit] = useState('');

  // 8. Kurum Deneme Karnesi PDF Yükleme Durumu
  const [isParsingExamPdf, setIsParsingExamPdf] = useState(false);
  const examPdfInputRef = useRef(null);

  // 5. Ücretsiz 15 Dk Ön Görüşme Randevu Modalı
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [consultationForm, setConsultationForm] = useState({
    parentName: '',
    phone: '',
    grade: '8. Sınıf (LGS)',
    preferredTime: 'Hafta İçi Akşam (18:00 - 21:00)'
  });
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);

  // Pedagojik Koçluk & Öğrenci Tanıma Envanteri (Ücretli Üyelere Özel Kalıcı Profil)
  const [pedagogicalProfile, setPedagogicalProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('am_pedagogical_profile_v1');
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return {
      dreamWhy: '',
      biggestChallenge: '',
      howYouStudy: '',
      barriers: [],
      learningStyle: 'Görsel (Şema, Renk & Kavram Haritası)',
      peakTimeWindow: 'Akşam (18:00 - 22:00)',
      sleepAndScreen: '7.5 Saat Uyku • Günde 1.5 Saat Ekran',
      attentionSpan: '35 Dk Odak + 10 Dk Mola',
      cognitiveNotes: '',
      isSaved: false,
      savedAt: ''
    };
  });
  const [pedagogyHistory, setPedagogyHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('am_pedagogy_history_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [pedagogyPanelOpen, setPedagogyPanelOpen] = useState(true);

  // Paket Başvuru & Fatura Modalı
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState('Dijital Pro Paketi (1.490 ₺/Ay)');
  const [orderForm, setOrderForm] = useState({ parentOrStudentName: '', phone: '', invoiceType: 'Bireysel Fatura' });
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  // 19. KVKK & Yasal Bilgilendirme Modalı
  const [legalModalTitle, setLegalModalTitle] = useState('');

  // Sınav & Kronometre Durumu
  const [selectedQuestionChoices, setSelectedQuestionChoices] = useState({});
  const [scratchNotes, setScratchNotes] = useState({});
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(20 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isUntimedMode, setIsUntimedMode] = useState(false);
  const [focusedQuestionIdx, setFocusedQuestionIdx] = useState(0);
  const [parentCardOpen, setParentCardOpen] = useState(false);
  const [newSpacedTopic, setNewSpacedTopic] = useState('');
  const [statusToast, setStatusToast] = useState('');
  const [apiErrorBanner, setApiErrorBanner] = useState('');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  // 20. Akıllı API Durumu
  const [customApiKey, setCustomApiKey] = useState(() => {
    try {
      return sessionStorage.getItem('am_gemini_key') || '';
    } catch (_) {
      return '';
    }
  });
  const [showApiConfig, setShowApiConfig] = useState(false);
  const [serverProxyReady, setServerProxyReady] = useState(false);
  const [isValidatingKey, setIsValidatingKey] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Kalem İzi Koçu
  const [coachQuestion, setCoachQuestion] = useState('');
  const [scratchImage, setScratchImage] = useState(null);
  const [coachMessages, setCoachMessages] = useState([
    {
      role: 'system',
      text: 'Takıldığın soruyu veya çözüm adımını yaz, cevabı doğrudan vermeden adım adım ipucu verelim.'
    }
  ]);
  const [isCoachThinking, setIsCoachThinking] = useState(false);

  // Çıkmış Soru Arşivi & Kurum Paneli
  const [selectedMatrixExam, setSelectedMatrixExam] = useState('LGS Matematik & Fen');
  const [matrixSearch, setMatrixSearch] = useState('');
  const [coachStudents, setCoachStudents] = useState([]);

  // Ücretsiz Puan & Hedef Net Artış Simülatörü Durumu
  const [calcExamType, setCalcExamType] = useState('LGS');
  const [calcFieldTrack, setCalcFieldTrack] = useState('Sayısal');
  const [calcTargetScore, setCalcTargetScore] = useState('465');
  const [calcInputs, setCalcInputs] = useState({
    turkce: { d: 12, y: 5, max: 20, label: 'Türkçe', weight: 4.34 },
    mat: { d: 11, y: 4, max: 20, label: 'Matematik', weight: 4.25 },
    fen: { d: 14, y: 3, max: 20, label: 'Fen Bilimleri', weight: 4.12 },
    sosyal: { d: 6, y: 3, max: 10, label: 'T.C. İnkılap / Sosyal', weight: 1.66 },
    din: { d: 8, y: 1, max: 10, label: 'Din Kültürü', weight: 1.89 },
    ing: { d: 7, y: 2, max: 10, label: 'Yabancı Dil', weight: 1.51 }
  });
  const [netBoostReport, setNetBoostReport] = useState(null);
  const [isCalculatingBoost, setIsCalculatingBoost] = useState(false);

  // Hızlı Konu Röntgeni (Fotoğraftan 5 Hata Tuzağı + 3 Can Alıcı Sınav Noktası)
  const [quickTopicScan, setQuickTopicScan] = useState(null);
  const [isQuickScanning, setIsQuickScanning] = useState(false);
  const quickScanInputRef = useRef(null);

  const [newStudentForm, setNewStudentForm] = useState({
    name: '',
    grade: '10. Sınıf (Maarif Modeli)',
    subject: 'Matematik',
    target: '',
    lastNet: '',
    weakTopics: ''
  });
  const [showAddStudentForm, setShowAddStudentForm] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState('');

  const fileInputRef = useRef(null);
  const refLibraryInputRef = useRef(null);
  const scratchInputRef = useRef(null);
  const questionCardRefs = useRef([]);
  const printableAreaRef = useRef(null);
  const printablePlanRef = useRef(null);
  const printableQuickScanRef = useRef(null);

  const notify = (msg) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(''), 3500);
  };

  useEffect(() => {
    fetch('/api/analyze')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.configured) setServerProxyReady(true);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('am_student_name_v2', studentName);
      localStorage.setItem('am_school_name_v2', schoolName);
      localStorage.setItem('am_current_net_v2', currentNetOrScore);
      localStorage.setItem('am_target_score_v2', targetScore);
    } catch (_) {}
  }, [studentName, schoolName, currentNetOrScore, targetScore]);

  useEffect(() => {
    try {
      localStorage.setItem('am_saved_reports_v2', JSON.stringify(savedReports));
    } catch (_) {}
  }, [savedReports]);

  useEffect(() => {
    try {
      localStorage.setItem('am_reference_library_v2', JSON.stringify(referenceLibrary));
    } catch (_) {}
  }, [referenceLibrary]);

  useEffect(() => {
    try {
      localStorage.setItem('am_spaced_1_5_15_30_v1', JSON.stringify(spacedItems));
    } catch (_) {}
  }, [spacedItems]);

  useEffect(() => {
    try {
      localStorage.setItem('am_exam_records_v1', JSON.stringify(examHistoryRecords));
    } catch (_) {}
  }, [examHistoryRecords]);

  useEffect(() => {
    try {
      localStorage.setItem('am_is_paid_member', String(isPaidMember));
    } catch (_) {}
  }, [isPaidMember]);

  useEffect(() => {
    try {
      localStorage.setItem('am_pedagogical_profile_v1', JSON.stringify(pedagogicalProfile));
    } catch (_) {}
  }, [pedagogicalProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('am_pedagogy_history_v1', JSON.stringify(pedagogyHistory));
    } catch (_) {}
  }, [pedagogyHistory]);

  useEffect(() => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      localStorage.setItem('am_daily_q_counter_v1', JSON.stringify({ date: today, solved: dailySolvedQuestions }));
      localStorage.setItem('am_daily_q_goal_v1', String(dailyQuestionGoal));
      localStorage.setItem('am_study_streak_v1', String(studyStreakDays));
    } catch (_) {}
  }, [dailySolvedQuestions, dailyQuestionGoal, studyStreakDays]);

  useEffect(() => {
    try {
      localStorage.setItem('am_resource_books_v1', JSON.stringify(resourceBooks));
    } catch (_) {}
  }, [resourceBooks]);

  const handleIncrementSolvedQuestions = (delta) => {
    setDailySolvedQuestions((prev) => {
      const next = Math.max(0, prev + delta);
      if (prev < dailyQuestionGoal && next >= dailyQuestionGoal) {
        setStudyStreakDays((s) => s + 1);
        notify(`Tebrikler! Günlük ${dailyQuestionGoal} soru hedefine ulaştın ve çalışma serin +1 gün arttı!`);
      }
      return next;
    });
  };

  // 8. Kurum Deneme Karnesi PDF/Görsel Yükleme & Otomatik Aktarım
  const handleInstitutionExamPdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsParsingExamPdf(true);
    try {
      const processed = await compressImageFile(file);
      const aiRes = await callGeminiSecure({
        responseMimeType: 'application/json',
        parts: [
          {
            text: `Bu bir öğrenci deneme sınavı karnesidir (${file.name}). Karnedeki sınav adını, toplam neti ve en çok yanlış/boş çıkan 3 konuyu tespit edip JSON döndür:
{ "examTitle": "Deneme Adı", "totalNet": "Örn: 76,25 Net", "weakTopics": "Konu 1, Konu 2, Konu 3" }`
          },
          ...(processed.base64 ? [{ inlineData: { mimeType: processed.mimeType, data: processed.base64 } }] : [])
        ]
      });

      let extracted = {
        examTitle: file.name.replace(/\.[^.]+$/, ''),
        totalNet: currentNetOrScore || '74,50 Net',
        weakTopics: 'Paragraf Yorumu, Üslü-Köklü İfadeler, Basınç & Kuvvet'
      };

      if (aiRes.text) {
        const match = aiRes.text.match(/\{[\s\S]*\}/);
        if (match) {
          const parsed = JSON.parse(match[0]);
          if (parsed.examTitle) extracted = { ...extracted, ...parsed };
        }
      }

      setExamHistoryRecords((prev) => [
        {
          id: `ex-pdf-${Date.now()}`,
          title: extracted.examTitle,
          net: extracted.totalNet,
          weakTopics: extracted.weakTopics,
          date: new Date().toLocaleDateString('tr-TR')
        },
        ...prev
      ]);
      notify(`"${extracted.examTitle}" karnesi okundu ve Deneme Analizi Havuzuna aktarıldı!`);
    } finally {
      setIsParsingExamPdf(false);
    }
  };

  const missingPedagogyQuestions = [
    !pedagogicalProfile.dreamWhy.trim() && 'Başarılı olduğunda hayatında ne değişecek?',
    !pedagogicalProfile.biggestChallenge.trim() && 'Seni çalışırken en çok ne zorluyor?',
    !pedagogicalProfile.howYouStudy.trim() && 'Şu an nasıl çalışıyorsun?',
    pedagogicalProfile.barriers.length === 0 && 'Potansiyel engeller / bariyer seçimi',
    !pedagogicalProfile.sleepAndScreen.trim() && 'Uyku ve ekran düzeni',
    !pedagogicalProfile.cognitiveNotes.trim() && 'Bilişsel beceri gözlem notu'
  ].filter(Boolean);

  const handleSavePedagogicalInventory = () => {
    if (missingPedagogyQuestions.length > 0) {
      notify(`Lütfen önce envanterdeki tüm soruları yanıtlayın (${missingPedagogyQuestions.length} alan eksik).`);
      setPedagogyPanelOpen(true);
      return;
    }
    const nowLabel = new Date().toLocaleString('tr-TR');
    const snapshot = {
      ...pedagogicalProfile,
      isSaved: true,
      savedAt: nowLabel,
      id: `ped-${Date.now()}`
    };
    setPedagogicalProfile(snapshot);
    setPedagogyHistory((prev) => [snapshot, ...prev]);
    setPedagogyPanelOpen(false);
    notify('Tüm envanter soruları yanıtlandı ve kayıt altına alındı! Artık detaylı program oluşturabilirsiniz.');
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (activeTab !== 'fasikul' || isExamSubmitted) return;
      const questions = activeReport?.twinQuestions || [];
      if (!questions.length) return;

      if (e.key === 'ArrowRight') {
        const next = Math.min(questions.length - 1, focusedQuestionIdx + 1);
        setFocusedQuestionIdx(next);
        questionCardRefs.current[next]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else if (e.key === 'ArrowLeft') {
        const prev = Math.max(0, focusedQuestionIdx - 1);
        setFocusedQuestionIdx(prev);
        questionCardRefs.current[prev]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        const upper = e.key.toUpperCase();
        const idxMap = { A: 0, B: 1, C: 2, D: 3, E: 4 };
        if (upper in idxMap) {
          const currentQ = questions[focusedQuestionIdx];
          const opt = currentQ?.options?.[idxMap[upper]];
          if (currentQ && opt) {
            setSelectedQuestionChoices((prev) => ({
              ...prev,
              [currentQ.id]: prev[currentQ.id] === opt ? '' : opt
            }));
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, isExamSubmitted, activeReport, focusedQuestionIdx]);

  const handleSaveAndVerifyApiKey = async () => {
    const trimmed = customApiKey.trim();
    if (!trimmed) {
      sessionStorage.removeItem('am_gemini_key');
      notify('API anahtarı temizlendi.');
      return;
    }
    setIsValidatingKey(true);
    try {
      const testRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(trimmed)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Merhaba' }] }] })
        }
      );
      const data = await testRes.json();
      if (!testRes.ok) {
        notify(`Anahtar doğrulanamadı: ${data?.error?.message || 'Geçersiz anahtar'}`);
        return;
      }
      sessionStorage.setItem('am_gemini_key', trimmed);
      setApiErrorBanner('');
      setShowApiConfig(false);
      notify('Gemini API anahtarı doğrulandı ve aktif edildi!');
    } catch (err) {
      notify('Bağlantı hatası: ' + err.message);
    } finally {
      setIsValidatingKey(false);
    }
  };

  const callGeminiSecure = async ({ parts, systemInstruction, responseMimeType }) => {
    const payload = {
      contents: [{ role: 'user', parts }],
      ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
      ...(responseMimeType
        ? { generationConfig: { responseMimeType, temperature: 0.75 } }
        : { generationConfig: { temperature: 0.75 } })
    };

    try {
      const proxyRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (proxyRes.ok) {
        const proxyData = await proxyRes.json();
        const proxyText = proxyData?.text || proxyData?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (proxyText) {
          setServerProxyReady(true);
          return { text: proxyText, error: '' };
        }
      }
    } catch (_) {}

    const key = customApiKey.trim();
    if (!key) {
      return {
        text: null,
        error: 'Sunucuda API anahtarı aktif değil. Lütfen sağ üstteki "API Anahtarı" butonuna tıklayıp anahtarınızı girin.'
      };
    }

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      );
      const data = await res.json();
      if (!res.ok) {
        return { text: null, error: `Gemini API Hatası: ${data?.error?.message || res.statusText}` };
      }
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return { text: text || null, error: text ? '' : 'Model boş yanıt döndürdü.' };
    } catch (err) {
      return { text: null, error: 'Ağ hatası: ' + err.message };
    }
  };

  const handleMultiFileUpload = async (e) => {
    const rawFiles = Array.from(e.target.files || []);
    const files = rawFiles.slice(0, Math.max(0, 5 - uploadedFiles.length));
    let hasPdf = false;
    for (const file of files) {
      const processed = await compressImageFile(file);
      if (processed.isPdf) hasPdf = true;
      setUploadedFiles((prev) => [
        ...prev.slice(0, 4),
        {
          id: `${Date.now()}-${Math.random()}`,
          name: file.name,
          mimeType: processed.mimeType,
          previewUrl: processed.previewUrl,
          base64: processed.base64
        }
      ]);
    }
    if (hasPdf) {
      notify('PDF yüklendi! En yüksek okuma doğruluğu için hatalı sorunun ekran görüntüsünü (JPG/PNG) yüklemeniz önerilir.');
    } else {
      notify(`${files.length} test fotoğrafı yüklendi.`);
    }
  };

  const handleReferencePdfUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const newItems = files.map((f) => ({
      id: `ref-${Date.now()}-${Math.random()}`,
      name: f.name,
      styleSnippet: referenceSampleStyle.trim(),
      grade: examGroup,
      subject: selectedSubject,
      addedAt: new Date().toLocaleDateString('tr-TR')
    }));
    setReferenceLibrary((prev) => [...newItems, ...prev]);
    setReferenceSampleStyle('');
    notify(`${files.length} kaynak PDF/kitap ve örnek soru tarzı kütüphaneye kaydedildi.`);
  };

  const toggleCurriculumTopic = (topic) => {
    setScoreInputText((prev) => {
      if (prev.includes(topic)) {
        return prev.replace(`• ${topic}`, '').replace(topic, '').replace(/\n{2,}/g, '\n').trim();
      }
      return `${prev.trim()}\n• ${topic}`.trim();
    });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const runAnalysis = async (paceOverride = null, customOverride = null) => {
    const effWorkMode = customOverride?.workMode || workMode;
    const effExamGroup = customOverride?.examGroup || examGroup;
    const effSubject = customOverride?.selectedSubject || selectedSubject;
    const effInputText = customOverride?.scoreInputText !== undefined ? customOverride.scoreInputText : scoreInputText;
    const effQuestionCount = customOverride?.questionCount || questionCount;
    const effStudentName = customOverride?.studentName || studentName.trim() || 'Öğrenci';
    const effSchoolName = customOverride?.schoolName || schoolName.trim() || 'AnalizMatik Kurumu';

    // 7. Ücretsiz kullanıcı için günlük 3 röntgen limiti kontrolü
    if (!isPaidMember && dailyUsageCount >= 3 && !customOverride?.isDemo) {
      notify('Ücretsiz deneme kapsamında günlük 3 röntgen hakkınız doldu. Sınırsız kullanım için Dijital Pro paketine geçebilirsiniz.');
      scrollToSection('paketler');
      return;
    }

    if ((effWorkMode === 'photo' || effWorkMode === 'net') && uploadedFiles.length === 0 && !customOverride?.isDemo) {
      notify(
        effWorkMode === 'photo'
          ? 'Fotoğraflı Hata Analizi için lütfen yanlış yaptığınız test/deneme fotoğrafını yükleyin.'
          : 'Net & Eksik Reçetesi için lütfen karne veya deneme sayfası fotoğrafını yükleyin.'
      );
      return;
    }

    if (effWorkMode === 'manual' && !effInputText.trim()) {
      notify('Lütfen yukarıdan en az bir konu seçin veya eksik konu bilgisini yazın.');
      return;
    }

    setIsAnalyzing(true);
    setApiErrorBanner('');

    const activeDiff = paceOverride || difficultyLevel;
    const optionCountRule = effExamGroup.includes('8. Sınıf') ? '4 şıklı (A, B, C, D)' : '5 şıklı (A, B, C, D, E)';
    const diffDesc =
      activeDiff === 'kolay'
        ? 'Temel Kavrama Düzeyi (Kolay)'
        : activeDiff === 'zor'
        ? 'Yeni Nesil Şekilli / Grafikli LGS-YKS Düzeyi (Zor — günlük hayat bağlamlı ve görsel yorumlu)'
        : 'Orta Düzey (Kazanım kavrama ve uygulama dengeli)';

    const matchingRefs = useReferenceStyle
      ? referenceLibrary
          .filter((r) => r.subject === effSubject)
          .map((r) => `${r.name}${r.styleSnippet ? ` (Örnek Soru Tarzı: ${r.styleSnippet})` : ''}`)
      : [];

    try {
      const imageParts =
        effWorkMode === 'photo' || effWorkMode === 'net'
          ? uploadedFiles
              .filter((f) => f.base64)
              .map((f) => ({ inlineData: { mimeType: f.mimeType, data: f.base64 } }))
          : [];

      const prompt = `Sen deneyimli bir ${effExamGroup} - ${effSubject} (2026 Türkiye Yüzyılı Maarif Modeli) ölçme-değerlendirme uzmanısın.
Öğrenci: ${effStudentName} (${effSchoolName}). Hedef: ${targetScore || 'Tam Başarı'}.
Çalışma Modu: ${effWorkMode === 'photo' ? 'Fotoğraflı Hata Analizi' : effWorkMode === 'net' ? 'Net & Eksik Reçetesi' : 'Konu & Seviye Seçimli Test'}.
Zorluk Düzeyi: ${diffDesc}. Soru Sayısı: TAM OLARAK ${effQuestionCount} ADET (${optionCountRule}).
Öğrenci Girdisi / Konular: "${effInputText || 'Yüklenen test görselindeki hatalı sorular'}".
${matchingRefs.length > 0 ? `Referans Kaynak Tarzı Örnekleri: ${matchingRefs.join(' | ')}.` : ''}
${
  imageParts.length > 0
    ? 'Ekteki test fotoğraf(lar)ındaki yanlış işaretlenen veya boş bırakılan soruları tek tek tespit edip her birini "errorExplanations" listesinde açıkla ve birebir kazanım ikizlerini üret!'
    : ''
}

GÖRSEL & YENİ NESİL KURGU KURALI (PARAMETRİK ŞABLON SİSTEMİ):
- Basit veya bozuk el çizimi SVG üretmek YERİNE, aşağıdaki hazır yayınevi kalitesindeki vektör şablonlarından uygun olanını "visualTemplate" alanına yaz ve "visualParams" ile üzerindeki sayıları kendi yeni hikâyene göre doldur:
  1) "GRID_PARCEL": Dikdörtgen parsel/karton bölme soruları için (visualParams: {"v1": "144 cm", "v2": "125 cm", "labelA": "Eş Bölme"})
  2) "THREE_SQUARES_TRIANGLE": Üç kare alanından kenar/üçgen oluşturma soruları için (visualParams: {"v1": "48 cm²", "v2": "108 cm²", "v3": "243 cm²"})
  3) "BERNOULLI_PIPE": Akışkan basıncı/kesit daralması soruları için (visualParams: {"v1": "2S (Geniş)", "v2": "S (Dar)"})
  4) "PARABOLA_GRAPH": Parabol / fonksiyon grafiği soruları için (visualParams: {"v1": "T(2, 9)", "v2": "[-2, 6] Aralığı"})
  5) "POPULATION_PYRAMID": Nüfus piramidi / veri dağılımı soruları için (visualParams: {"v1": "Geniş Tabanlı Piramit"})
  6) Şablon gerekmeyen sorularda "visualTemplate": "" bırak.
- Kesinlikle LaTeX ($...$, \\frac, \\sqrt, \\times) KULLANMA! Matematiksel ifadeleri doğrudan temiz Unicode sembollerle yaz (√, ×, ·, ², ³, ÷, ≤, ≥, a/b).

SADECE aşağıdaki geçerli JSON formatında yanıt ver:
{
  "studentSummary": {
    "estimatedNet": "${currentNetOrScore || 'Analiz Edildi'}",
    "targetNet": "${targetScore || 'Tam Başarı'}",
    "recommendedQuestionCount": ${effQuestionCount},
    "gapAnalysis": "Öğrenciye özel genel değerlendirme ve eksik kazanım özeti...",
    "priorityTopics": ["Öncelikli Konu 1", "Öncelikli Konu 2", "Öncelikli Konu 3"]
  },
  "errorExplanations": [
    {
      "questionRef": "Fotoğraftaki Soru / Kazanım Başlığı",
      "mistakeAnalysis": "Öğrencinin yaptığı hatanın net ve anlaşılır açıklaması...",
      "correctApproach": "Doğru çözüm stratejisi ve dikkat edilmesi gereken kural..."
    }
  ],
  "twinQuestions": [
    {
      "id": "Q-1",
      "subject": "${effSubject} • Konu / Kazanım Adı",
      "visualTemplate": "GRID_PARCEL",
      "visualParams": { "v1": "144 cm", "v2": "125 cm", "labelA": "Eş Bölme" },
      "questionText": "Temiz Türkçe soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctOption": "B) ...",
      "distractorTrap": "Bu sorudaki en yaygın öğrenci tuzağı...",
      "solutionSteps": "1. Adım: ... 2. Adım: ... Sonuç: ..."
    }
  ]
}`;

      const aiResponse = await callGeminiSecure({
        parts: [{ text: prompt }, ...imageParts],
        responseMimeType: 'application/json'
      });

      let nextReport = null;
      let usedRealAI = false;

      if (aiResponse.text) {
        const jsonMatch = aiResponse.text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (Array.isArray(parsed.twinQuestions) && parsed.twinQuestions.length > 0) {
            const letters = ['A', 'B', 'C', 'D', 'E'];
            const normalizedQuestions = parsed.twinQuestions.map((q, idx) => {
              const templatedSvg = q.visualTemplate
                ? renderQuestionTemplateVisual(q.visualTemplate, q.visualParams || {})
                : '';
              const fallbackSvg =
                typeof q.svgVisual === 'string' && q.svgVisual.includes('<svg') ? q.svgVisual : '';
              return {
                ...q,
                id: q.id || `AI-${Date.now()}-${idx + 1}`,
                subject: cleanMathText(q.subject || `${effSubject} • Kazanım`),
                svgVisual: templatedSvg || fallbackSvg,
                questionText: cleanMathText(q.questionText),
                options: (q.options || []).map((opt, oIdx) => {
                  const cleaned = cleanMathText(opt);
                  return /^[A-E]\)/.test(cleaned) ? cleaned : `${letters[oIdx] || 'A'}) ${cleaned}`;
                }),
                correctOption: cleanMathText(q.correctOption),
                distractorTrap: cleanMathText(q.distractorTrap),
                solutionSteps: cleanMathText(q.solutionSteps)
              };
            });

            nextReport = {
              studentSummary: {
                estimatedNet: currentNetOrScore || parsed.studentSummary?.estimatedNet || 'Belirtilmedi',
                targetNet: targetScore || parsed.studentSummary?.targetNet || 'Belirtilmedi',
                recommendedQuestionCount: normalizedQuestions.length,
                gapAnalysis: cleanMathText(parsed.studentSummary?.gapAnalysis || ''),
                priorityTopics: (parsed.studentSummary?.priorityTopics || []).map(cleanMathText)
              },
              reportMode: effWorkMode,
              errorExplanations:
                (effWorkMode === 'photo' || effWorkMode === 'net') && Array.isArray(parsed.errorExplanations)
                  ? parsed.errorExplanations.map((e) => ({
                      questionRef: cleanMathText(e.questionRef),
                      mistakeAnalysis: cleanMathText(e.mistakeAnalysis),
                      correctApproach: cleanMathText(e.correctApproach)
                    }))
                  : [],
              twinQuestions: normalizedQuestions,
              weeklyPlan: SAMPLE_WEEKLY_PLAN,
              dailyPlan: DAILY_INTENSIVE_PLAN
            };
            usedRealAI = true;
          }
        }
      }

      if (!nextReport) {
        if ((effWorkMode === 'photo' || effWorkMode === 'net') && uploadedFiles.length > 0 && !customOverride?.isDemo) {
          setApiErrorBanner(
            aiResponse.error ||
              'Yüklediğiniz fotoğraf şu an AI tarafından okunamadı. Lütfen sağ üstteki API Anahtarı butonundan anahtarınızı kontrol edin.'
          );
          setIsAnalyzing(false);
          return;
        }

        const localQuestions = buildLocalQuestionsForTarget(
          effSubject,
          effInputText,
          effQuestionCount,
          effExamGroup,
          activeDiff
        );
        nextReport = {
          studentSummary: {
            estimatedNet: currentNetOrScore || 'Belirtilmedi',
            targetNet: targetScore || 'Belirtilmedi',
            recommendedQuestionCount: localQuestions.length,
            gapAnalysis: `${effStudentName} (${effSchoolName}) için ${effExamGroup} • ${effSubject} dersinden seçilen konu ve ${diffDesc} seviyesine göre ${localQuestions.length} soruluk kişiselleştirilmiş ikiz test/fasikül oluşturuldu.`,
            priorityTopics: [
              effSubject,
              ...effInputText
                .split('\n')
                .slice(0, 2)
                .map((s) => s.replace(/^•\s*/, '').trim())
                .filter(Boolean)
            ]
          },
          reportMode: effWorkMode,
          errorExplanations:
            effWorkMode === 'photo' || effWorkMode === 'net' ? customOverride?.demoErrors || [] : [],
          twinQuestions: localQuestions,
          weeklyPlan: SAMPLE_WEEKLY_PLAN,
          dailyPlan: DAILY_INTENSIVE_PLAN
        };
      }

      if (!studentName.trim()) setStudentName(effStudentName);
      if (!schoolName.trim()) setSchoolName(effSchoolName);
      setActiveReport(nextReport);
      setSelectedQuestionChoices({});
      setScratchNotes({});
      setOpenSolutions({});
      setFocusedQuestionIdx(0);
      setIsExamSubmitted(false);
      setShowAnswerKey(false);
      setTimerSeconds(nextReport.twinQuestions.length * 120);
      setActiveTab('fasikul');

      // Günlük kullanım sayacını artır
      const todayStr = new Date().toISOString().slice(0, 10);
      const nextUsage = dailyUsageCount + 1;
      setDailyUsageCount(nextUsage);
      try {
        localStorage.setItem('am_daily_usage_v2', JSON.stringify({ date: todayStr, count: nextUsage }));
      } catch (_) {}

      setSavedReports((prev) => [
        {
          id: `rep-${Date.now()}`,
          studentName: effStudentName,
          schoolName: effSchoolName,
          examGroup: `${effExamGroup} • ${effSubject}`,
          date: new Date().toLocaleDateString('tr-TR'),
          summary: `${nextReport.twinQuestions.length} Soru • ${effSubject}`,
          report: nextReport
        },
        ...prev
      ]);

      // 9. Deneme analizi havuzuna otomatik kayıt
      const topicShort = effInputText.split('\n')[0].replace(/^•\s*/, '').slice(0, 52) || `${effSubject} Kazanım Analizi`;
      setExamHistoryRecords((prev) => [
        {
          id: `ex-${Date.now()}`,
          title: `${effSubject} Röntgeni (${new Date().toLocaleDateString('tr-TR')})`,
          net: currentNetOrScore || `${nextReport.twinQuestions.length} Soru`,
          weakTopics: topicShort,
          date: new Date().toLocaleDateString('tr-TR')
        },
        ...prev
      ]);

      // 8. 1–5–15–30. gün aralıklı tekrar havuzuna ISO tarihle ekle
      const addIsoDays = (d) => {
        const dt = new Date();
        dt.setDate(dt.getDate() + d);
        return dt.toISOString().slice(0, 10);
      };
      setSpacedItems((prev) => [
        {
          id: `sp-${Date.now()}`,
          topic: `${effSubject}: ${topicShort}`,
          createdAt: todayStr,
          milestones: {
            day1: { iso: addIsoDays(1), done: false },
            day5: { iso: addIsoDays(5), done: false },
            day15: { iso: addIsoDays(15), done: false },
            day30: { iso: addIsoDays(30), done: false }
          }
        },
        ...prev
      ]);

      notify(
        usedRealAI
          ? `${effStudentName} için AI destekli şekilli analiz ve ${nextReport.twinQuestions.length} soruluk ikiz fasikül hazır!`
          : `${effStudentName} için ${nextReport.twinQuestions.length} soruluk çıkmış soru ikizi test/fasikül oluşturuldu!`
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  // 14. Tek Tıkla Örnek Test Kâğıdı Röntgeni Canlı Demosu
  const handleRunLiveDemo = () => {
    setStudentName('Örnek Öğrenci');
    setSchoolName('Atatürk Fen Lisesi');
    setCurrentNetOrScore('74,50 Net');
    setTargetScore('88,00 Net');
    setExamGroup('8. Sınıf (LGS)');
    setSelectedSubject('Matematik');
    setWorkMode('manual');
    setScoreInputText('Üslü İfadeler & Bilimsel Gösterim (25·10⁶ tuzağı), Kareköklü Çevre, EBOB-EKOK Yerleşim');
    runAnalysis('orta', {
      isDemo: true,
      studentName: 'Örnek Öğrenci',
      schoolName: 'Atatürk Fen Lisesi',
      examGroup: '8. Sınıf (LGS)',
      selectedSubject: 'Matematik',
      workMode: 'manual',
      scoreInputText: 'Üslü İfadeler & Bilimsel Gösterim, Kareköklü Çevre, EBOB-EKOK Yerleşim',
      questionCount: 6,
      demoErrors: [
        {
          questionRef: 'Örnek Deneme Soru 4 • Bilimsel Gösterim',
          mistakeAnalysis:
            'İşlem sonucu 25·10⁶ doğru bulunmuş ancak bilimsel gösterimde katsayı aralığı (1 ≤ a < 10) kontrol edilmeden işaretlenmiş.',
          correctApproach:
            'Katsayıyı 10’a bölüp 2,5 yaparken 10’un kuvvetini 1 artırarak 2,5·10⁷ şeklinde yazmalısın.'
        }
      ]
    });
  };

  // Sağ Alandaki Hızlı Fotoğraf Röntgeni: Çözüm yerine Konu + 5 Yaygın Hata + 3 Can Alıcı Sınav Noktası
  const handleQuickTopicPhotoScan = async (file) => {
    if (!file) return;
    setIsQuickScanning(true);
    try {
      const processed = await compressImageFile(file);
      const aiRes = await callGeminiSecure({
        responseMimeType: 'application/json',
        parts: [
          {
            text: `Sen uzman bir ${examGroup} - ${selectedSubject} öğretmenisin. Ekteki fotoğrafı incele (${file.name}).
ÇÖZÜM YAPMA! Bunun yerine fotoğraftaki sorunun/sayfanın hangi konuya ve kazanıma ait olduğunu tespit et ve SADECE şu JSON formatında yanıt ver:
{
  "detectedSubject": "Tespit Edilen Ders (Matematik, Fizik vb.)",
  "detectedTopic": "Tespit Edilen Konu / Kazanım Başlığı",
  "commonMistakes": [
    "1. Öğrencilerin en çok karıştırdığı veya hata yaptığı kritik nokta...",
    "2. Hata tuzağı...",
    "3. Hata tuzağı...",
    "4. Hata tuzağı...",
    "5. Hata tuzağı..."
  ],
  "examCriticalPoints": [
    "1. Sınavlarda (MEB/ÖSYM) en çok sorulan veya sorulabilecek can alıcı nokta...",
    "2. Can alıcı sınav noktası...",
    "3. Can alıcı sınav noktası..."
  ]
}`
          },
          ...(processed.base64 ? [{ inlineData: { mimeType: processed.mimeType, data: processed.base64 } }] : [])
        ]
      });

      let scanResult = null;
      if (aiRes.text) {
        const match = aiRes.text.match(/\{[\s\S]*\}/);
        if (match) {
          const parsed = JSON.parse(match[0]);
          if (parsed.detectedTopic && Array.isArray(parsed.commonMistakes)) {
            scanResult = {
              previewUrl: processed.previewUrl,
              fileName: file.name,
              detectedSubject: cleanMathText(parsed.detectedSubject || selectedSubject),
              detectedTopic: cleanMathText(parsed.detectedTopic),
              commonMistakes: parsed.commonMistakes.slice(0, 5).map(cleanMathText),
              examCriticalPoints: (parsed.examCriticalPoints || []).slice(0, 3).map(cleanMathText)
            };
          }
        }
      }

      if (!scanResult) {
        scanResult = {
          previewUrl: processed.previewUrl,
          fileName: file.name,
          detectedSubject: selectedSubject,
          detectedTopic: `${selectedSubject} • ${currentCurriculumTopics[0] || 'Temel Kazanım ve Uygulama'}`,
          commonMistakes: [
            '1. Soru kökündeki "en az, en çok, kesinlikle, değildir" gibi sınırlandırıcı ifadeleri okumadan işlem yapmak.',
            '2. Birim dönüşümlerini (cm-m, dakika-saniye, nanojul-jul) son adımda uygulamayı unutmak.',
            '3. Katsayı aralığı, tanım kümesi veya işaret (+/-) yönünü kontrol etmeden ara sonucu işaretlemek.',
            '4. Benzer görünümlü iki formül veya kavramın (örneğin EBOB-EKOK veya öz ısı-ısı sığası) koşullarını karıştırmak.',
            '5. Grafik ve şekil üzerindeki eksen isimlerini veya ölçek aralıklarını incelemeden yorum yapmak.'
          ],
          examCriticalPoints: [
            '1. ÖSYM ve MEB bu kazanımda doğrudan formül ezberi yerine günlük yaşam senaryosu içinde yorumlama becerisini ölçer.',
            '2. İki farklı durumun karşılaştırıldığı öncüllü (I, II, III) sorular en yüksek ayırt ediciliğe sahip kalıptır.',
            '3. Çeldirici şıklarda öğrencinin en sık yaptığı ilk işlem hatasının sonucu mutlaka yer alır; son birim kontrolü hayat kurtarır.'
          ]
        };
      }

      setQuickTopicScan(scanResult);
      notify(`Konu tespit edildi: ${scanResult.detectedTopic}`);
    } finally {
      setIsQuickScanning(false);
    }
  };

  const handleGenerateConnectedProgram = async (horizon) => {
    if (!isPaidMember) {
      if (freeUsedOnce) {
        notify('Ücretsiz tek seferlik program hakkınızı kullandınız. 5+ deneme bazlı AI program için Dijital Pro paketine geçin.');
        scrollToSection('paketler');
        return;
      }
      const generalPlan = [
        {
          day: horizon === 'daily' ? 'Yarın • Genel Çalışma Akışı' : 'Haftalık Genel Çalışma Programı (Tüm Dersler)',
          focus: `Müsait Zaman: ${freeAvailability} • Günlük Hedef: ${freeDailyHours}`,
          blocks: [
            { time: '1. Blok (50 Dk)', task: 'Sayısal Dersler (Matematik & Fen Bilimleri) Konu + Soru Çözümü', type: 'Genel' },
            { time: '2. Blok (50 Dk)', task: 'Sözel Dersler (Türkçe / Edebiyat & Sosyal Bilimler) Paragraf + Tekrar', type: 'Genel' },
            { time: '3. Blok (30 Dk)', task: 'Gün Sonu Özet & Yanlış Soru Kontrolü', type: 'Tekrar' }
          ]
        }
      ];
      setActiveReport((prev) => ({
        studentSummary: prev?.studentSummary || {
          estimatedNet: currentNetOrScore || 'Genel Plan',
          targetNet: targetScore || 'Hedef Belirlendi',
          recommendedQuestionCount: prev?.twinQuestions?.length || 0,
          gapAnalysis: `${freeAvailability} müsaitlik ve günlük ${freeDailyHours} çalışma süresine göre tek seferlik genel çalışma programı oluşturuldu.`,
          priorityTopics: ['Sayısal & Sözel Dengeli Çalışma', 'Gün Sonu Yanlış Kontrolü']
        },
        errorExplanations: prev?.errorExplanations || [],
        twinQuestions: prev?.twinQuestions || [],
        weeklyPlan: generalPlan,
        dailyPlan: generalPlan
      }));
      setFreeUsedOnce(true);
      try {
        localStorage.setItem('am_free_plan_used', 'true');
      } catch (_) {}
      setPlanViewMode(horizon);
      notify('Ücretsiz tek seferlik genel çalışma programınız hazırlandı!');
      return;
    }

    if (examHistoryRecords.length < 5) {
      notify(
        `AI bağlantılı program için sistemde en az 5 deneme analizi bulunmalıdır (Şu an: ${examHistoryRecords.length}/5).`
      );
      return;
    }

    if (!pedagogicalProfile.isSaved || missingPedagogyQuestions.length > 0) {
      setPedagogyPanelOpen(true);
      notify(
        'Detaylı program oluşturulmadan önce öğrenci tanıma envanterindeki tüm sorular yanıtlanıp kayıt altına alınmalıdır!'
      );
      return;
    }

    setIsGeneratingSchedule(true);
    try {
      const recentExamsText = examHistoryRecords
        .slice(0, 7)
        .map((e) => `${e.title} (Net: ${e.net} | Eksikler: ${e.weakTopics})`)
        .join(' ; ');
      const spacedText = spacedItems
        .slice(0, 8)
        .map((s) => `${s.topic} [1-5-15-30. Gün Tekrarları]`)
        .join(' ; ');
      const booksContext =
        resourceBooks.length > 0
          ? `Öğrencinin Elindeki Kaynak Kitaplar (Ödevleri doğrudan bu kitaplardan ve kaldığı testlerden ver): ${resourceBooks
              .map((b) => `${b.subject}: ${b.bookName} (${b.currentUnit})`)
              .join(' | ')}.`
          : '';

      const pedagojiContext = pedagogicalProfile.isSaved
        ? `
PEDAGOJİK KOÇLUK & ÖĞRENCİ TANIMA PROFİLİ (PROGRAMA MUTLAKA YANSIT):
- İçsel Motivasyon & Hedefin Duygusal Nedeni ("Başarılı olduğunda ne değişecek?"): "${pedagogicalProfile.dreamWhy || 'Belirtilmedi'}"
- Öğrenciyi En Çok Zorlayan Durum: "${pedagogicalProfile.biggestChallenge || 'Belirtilmedi'}"
- Mevcut Çalışma Alışkanlığı ("Nasıl çalışıyor?"): "${pedagogicalProfile.howYouStudy || 'Belirtilmedi'}"
- Tespit Edilen Potansiyel Engeller: ${pedagogicalProfile.barriers.length > 0 ? pedagogicalProfile.barriers.join(', ') : 'Belirtilmedi'}
- Baskın Öğrenme Stili: ${pedagogicalProfile.learningStyle} (Görevleri bu öğrenme stiline uygun yöntemlerle yaz!)
- En Verimli Biyolojik Saat Dilimi: ${pedagogicalProfile.peakTimeWindow} (En zor dersleri bu saat dilimine koy!)
- Uyku & Ekran Düzeni: ${pedagogicalProfile.sleepAndScreen}
- Dikkat Süresi & Bilişsel Ritim: ${pedagogicalProfile.attentionSpan} (Etüt blok sürelerini buna göre ayarla!)
- Koç Bilişsel Gözlem Notu: "${pedagogicalProfile.cognitiveNotes || 'Yok'}"`
        : '';

      const aiSchedule = await callGeminiSecure({
        responseMimeType: 'application/json',
        parts: [
          {
            text: `Sen hem ölçme-değerlendirme uzmanı hem de pedagojik formasyona sahip profesyonel bir LGS-YKS eğitim koçusun.
Öğrenci: ${studentName || 'Öğrenci'} (${examGroup}).
Müsait saatler: ${freeAvailability}, günlük süre: ${freeDailyHours}.
Son deneme analizleri (min 5 deneme): ${recentExamsText}.
1–5–15–30. gün aralıklı tekrar havuzu: ${spacedText || 'Yeni oluşturulan konular'}.
${booksContext}
${pedagojiContext}
Hedef: ${
              horizon === 'daily'
                ? 'Sadece YARIN (ertesi gün) için kısa vadeli, öğrencinin öğrenme stiline ve dikkat süresine göre özelleştirilmiş telafi programı'
                : 'Haftalık (7 günlük) uzun vadeli deneme + 1–5–15–30 tekrar + pedagojik öğrenme stili bağlantılı çalışma programı'
            } üret.
SADECE şu JSON formatında yanıt ver:
{
  "plan": [
    {
      "day": "Gün Başlığı",
      "focus": "Günün Ana Odağı & Pedagojik Strateji",
      "blocks": [
        { "time": "Saat Aralığı", "task": "Öğrenme stiline uygun somut görev...", "type": "Tekrar / Telafi" }
      ]
    }
  ]
}`
          }
        ]
      });

      let generatedList = null;
      if (aiSchedule.text) {
        const match = aiSchedule.text.match(/\{[\s\S]*\}/);
        if (match) {
          const parsed = JSON.parse(match[0]);
          if (Array.isArray(parsed.plan) && parsed.plan.length > 0) {
            generatedList = parsed.plan;
          }
        }
      }

      if (!generatedList) {
        generatedList = horizon === 'daily' ? DAILY_INTENSIVE_PLAN : SAMPLE_WEEKLY_PLAN;
      }

      setActiveReport((prev) => ({
        studentSummary: prev?.studentSummary || {
          estimatedNet: currentNetOrScore || '5+ Deneme Analizi',
          targetNet: targetScore || 'Hedef Net',
          recommendedQuestionCount: prev?.twinQuestions?.length || 0,
          gapAnalysis: '5+ deneme analizi ve 1–5–15–30. gün tekrarlarıyla bağlantılı AI program oluşturuldu.',
          priorityTopics: examHistoryRecords.slice(0, 3).map((e) => e.weakTopics)
        },
        errorExplanations: prev?.errorExplanations || [],
        twinQuestions: prev?.twinQuestions || [],
        weeklyPlan: horizon === 'weekly' ? generatedList : prev?.weeklyPlan || SAMPLE_WEEKLY_PLAN,
        dailyPlan: horizon === 'daily' ? generatedList : prev?.dailyPlan || DAILY_INTENSIVE_PLAN
      }));
      setPlanViewMode(horizon);
      notify(
        horizon === 'daily'
          ? 'Yarın (ertesi gün) için deneme + tekrar bağlantılı AI program hazır!'
          : 'Haftalık AI deneme + 1–5–15–30 tekrar programı oluşturuldu!'
      );
    } finally {
      setIsGeneratingSchedule(false);
    }
  };

  const handleDownloadDirectPdf = async (targetRef, suffix = 'Fasikul') => {
    const element = targetRef?.current;
    if (!element) return;
    setIsDownloadingPdf(true);
    try {
      const safeName = (studentName || 'Ogrenci').replace(/\s+/g, '_');
      const fileName = `AnalizMatik_${safeName}_${suffix}.pdf`;
      if (typeof window !== 'undefined' && window.html2pdf) {
        await window
          .html2pdf()
          .set({
            margin: [10, 10, 10, 10],
            filename: fileName,
            image: { type: 'jpeg', quality: 0.96 },
            html2canvas: { scale: 2, useCORS: true, logging: false },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
            pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
          })
          .from(element)
          .save();
        notify(`${fileName} indirildi!`);
      } else {
        window.print();
      }
    } catch (_) {
      window.print();
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleCoachSend = async (e) => {
    e.preventDefault();
    if (!coachQuestion.trim()) return;
    const userMsg = coachQuestion;
    setCoachMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setCoachQuestion('');
    setIsCoachThinking(true);
    try {
      const parts = [{ text: `Öğrencinin sorusu: ${userMsg}` }];
      if (scratchImage?.base64) {
        parts.push({ inlineData: { mimeType: scratchImage.mimeType, data: scratchImage.base64 } });
      }
      const aiReply = await callGeminiSecure({
        systemInstruction: `Sen Sokratik yöntemle çalışan bir ${examGroup} ${selectedSubject} öğretmenisin. Cevabı doğrudan asla söyleme; öğrencinin çözüm adımındaki ilk hatayı fark etmesini sağlayacak 2-3 cümlelik yönlendirici ipucu ver.`,
        parts
      });
      setCoachMessages((prev) => [
        ...prev,
        {
          role: 'system',
          text:
            aiReply.text ||
            'Önce verilen büyüklükleri aynı birime çevirip katsayı aralığını (1 ≤ a < 10) kontrol ederek ilk adımı tekrar dener misin?'
        }
      ]);
    } finally {
      setIsCoachThinking(false);
    }
  };

  const handleSelectCalcExamType = (type) => {
    setCalcExamType(type);
    setNetBoostReport(null);
    if (type === 'LGS') {
      setCalcTargetScore('465');
      setCalcInputs({
        turkce: { d: 12, y: 5, max: 20, label: 'Türkçe', weight: 4.34 },
        mat: { d: 11, y: 4, max: 20, label: 'Matematik', weight: 4.25 },
        fen: { d: 14, y: 3, max: 20, label: 'Fen Bilimleri', weight: 4.12 },
        sosyal: { d: 6, y: 3, max: 10, label: 'T.C. İnkılap', weight: 1.66 },
        din: { d: 8, y: 1, max: 10, label: 'Din Kültürü', weight: 1.89 },
        ing: { d: 7, y: 2, max: 10, label: 'Yabancı Dil', weight: 1.51 }
      });
    } else {
      setCalcTargetScore('390');
      setCalcInputs({
        turkce: { d: 24, y: 9, max: 40, label: 'TYT Türkçe', weight: 3.3 },
        mat: { d: 18, y: 6, max: 40, label: 'TYT Matematik', weight: 3.3 },
        sosyal: { d: 11, y: 5, max: 20, label: 'TYT Sosyal Bilimler', weight: 3.4 },
        fen: { d: 9, y: 4, max: 20, label: 'TYT Fen Bilimleri', weight: 3.4 }
      });
    }
  };

  const handleAnalyzeNetBoost = async () => {
    setIsCalculatingBoost(true);
    const penalty = calcExamType === 'LGS' ? 1 / 3 : 0.25;
    const baseScore = calcExamType === 'LGS' ? 194.75 : 100;

    let totalNet = 0;
    let totalScore = baseScore;
    const subjectStats = Object.entries(calcInputs).map(([key, item]) => {
      const net = Math.max(0, Number(item.d || 0) - Number(item.y || 0) * penalty);
      const roomToGrow = Math.max(0, item.max - net);
      totalNet += net;
      totalScore += net * item.weight;
      return { key, label: item.label, net, max: item.max, roomToGrow };
    });

    const targetNum = parseFloat(String(calcTargetScore).replace(',', '.')) || (calcExamType === 'LGS' ? 465 : 390);
    const scoreGap = Math.max(0, targetNum - totalScore);
    const avgWeight = calcExamType === 'LGS' ? 3.55 : 3.35;
    const neededNet = scoreGap > 0 ? Math.max(2, Math.ceil(scoreGap / avgWeight)) : 4;
    const isHighTarget = calcExamType === 'LGS' ? targetNum >= 455 : targetNum >= 395;

    // Bölüm ve gerçekçi net artışı hızına göre öncelik sırası (Önce Türkçe -> Sosyal -> Fen -> En Son Matematik)
    const priorityOrder =
      calcExamType === 'LGS'
        ? ['turkce', 'sosyal', 'din', 'ing', 'fen', 'mat']
        : calcFieldTrack === 'Sözel'
        ? ['turkce', 'sosyal', 'fen', 'mat']
        : calcFieldTrack === 'Eşit Ağırlık'
        ? ['turkce', 'sosyal', 'fen', 'mat']
        : calcFieldTrack === 'Dil'
        ? ['turkce', 'sosyal', 'fen', 'mat']
        : ['turkce', 'sosyal', 'fen', 'mat'];

    const orderedSubjects = [...subjectStats].sort((a, b) => {
      const idxA = priorityOrder.indexOf(a.key);
      const idxB = priorityOrder.indexOf(b.key);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });

    let remaining = neededNet;
    const distribution = orderedSubjects.map((s) => {
      if (remaining <= 0 || s.roomToGrow <= 0.8) return { ...s, boost: 0 };
      const maxCap = Math.floor(s.roomToGrow);
      if (maxCap <= 0) return { ...s, boost: 0 };

      let ratio = 0.4;
      if (s.key === 'turkce') ratio = 0.45;
      else if (s.key === 'sosyal' || s.key === 'din' || s.key === 'ing') ratio = 0.35;
      else if (s.key === 'fen') ratio = calcFieldTrack === 'Sayısal' ? 0.35 : 0.25;
      else if (s.key === 'mat') ratio = isHighTarget ? 0.3 : 0.15;

      const planned = Math.max(1, Math.round(neededNet * ratio));
      const actualBoost = Math.min(remaining, maxCap, planned);
      remaining -= actualBoost;
      return { ...s, boost: actualBoost };
    });

    // Kalan net varsa yüksek hedefli öğrencilerde matematiğe ve diğer açık derslere dağıt
    if (remaining > 0) {
      for (let i = 0; i < distribution.length && remaining > 0; i++) {
        const item = distribution[i];
        const extraRoom = Math.floor(item.roomToGrow) - item.boost;
        if (extraRoom > 0) {
          const add = Math.min(remaining, extraRoom);
          item.boost += add;
          remaining -= add;
        }
      }
    }

    const activeBoosts = distribution.filter((d) => d.boost > 0);
    const nonMathBoosts = activeBoosts.filter((d) => d.key !== 'mat');
    const mathBoost = activeBoosts.find((d) => d.key === 'mat');

    const trackNote =
      calcExamType === 'TYT'
        ? calcFieldTrack === 'Sayısal'
          ? 'Sayısal öğrencisi olarak Fen’in bilgi ve yorum kısımları ile Türkçe paragraf pratikleri sana en hızlı neti kazandırır.'
          : calcFieldTrack === 'Eşit Ağırlık'
          ? 'Eşit Ağırlık hedeflerinde Türkçe ve Sosyal netlerini yukarı çekmek seni rakiplerinin önüne çok hızlı geçirir.'
          : calcFieldTrack === 'Sözel'
          ? 'Sözel alanda Türkçe ve Sosyal’i neredeyse fullemeye yaklaştırmak temel önceliğimiz; Fen’deki temel sözel kavramlar da bonus net sağlar.'
          : 'Dil öğrencisi olarak TYT tarafında Türkçe ve Sosyal’den toplayacağın hızlı netler sıralamanı doğrudan yukarı taşır.'
        : 'LGS’de Türkçe, İnkılap-Din-İngilizce ve Fen’in yorum soruları en kısa sürede net artırabileceğin alanlardır.';

    const mathRealityNote = isHighTarget
      ? `Hedef puanın yüksek olduğu için yalnızca sözel dersler yetmeyecektir; ${
          mathBoost ? `Matematikten de +${mathBoost.boost} net` : 'Matematikten de güçlü bir net'
        } çıkarman sıralama için belirleyici olacak.`
      : 'Matematikte net artırmak daha fazla pratik ve zaman istediği için önce hızlı net getiren dersleri toplayıp Matematiği adım adım yukarı çekmek en doğru yol olacaktır.';

    const headlineSummary =
      activeBoosts.length > 0
        ? `Hedefine ulaşmak için yaklaşık +${neededNet} nete ihtiyacın var. ${trackNote} Bu yüzden ilk etapta ${
            nonMathBoosts.length > 0
              ? nonMathBoosts.map((b) => `${b.label}’den +${b.boost} net`).join(', ')
              : 'temel derslerden'
          } alarak puanını hızla yukarı taşıyabilirsin. ${mathRealityNote}`
        : 'Mevcut netlerin hedef puanının üzerinde görünüyor; deneme istikrarını koruyarak dereceni daha da yukarı çekebilirsin.';

    // Gün gün 7 günlük başlangıç çalışma programı oluştur
    const focus1 = nonMathBoosts[0]?.label || activeBoosts[0]?.label || 'Türkçe / Paragraf';
    const focus2 = nonMathBoosts[1]?.label || 'Sosyal / Fen Yorum';
    const focus3 = mathBoost?.label || 'Matematik Pratik';

    const dayByDayPlan = [
      {
        day: '1. Gün • Pazartesi',
        focus: `${focus1} (+Net Artış Başlangıcı)`,
        blocks: [
          { time: '17:00 - 17:45', task: `${focus1}: Hızlı net kazandıran soru kalıpları ve 20 soruluk pratik`, type: 'Öncelik 1' },
          { time: '18:00 - 18:45', task: `${focus2}: Temel kavram özeti ve çıkmış soru ikizi çözümü`, type: 'Öncelik 2' }
        ]
      },
      {
        day: '3. Gün • Çarşamba',
        focus: `${focus1} & ${focus2} Hız ve Yorum Blokları`,
        blocks: [
          { time: '17:00 - 17:45', task: `${focus1}: Süreli deneme taraması ve yanlış analizi`, type: 'Deneme' },
          { time: '18:00 - 18:50', task: `${focus3}: Adım adım kazanım pekiştirme ve ikiz soru çözümü`, type: 'Pratik' }
        ]
      },
      {
        day: '5. Gün • Cuma',
        focus: 'Aralıklı Tekrar & Net Sabitleme',
        blocks: [
          { time: '17:00 - 17:45', task: 'Hafta içi yanlış yapılan soruların çözümsüz tekrarı', type: 'Tekrar' },
          { time: '18:00 - 18:50', task: `${focus2} & ${focus3}: Karma hız testi`, type: 'Karma' }
        ]
      },
      {
        day: '7. Gün • Pazar (Haftalık Değerlendirme)',
        focus: 'Genel Deneme & Net Artış Kontrolü',
        blocks: [
          { time: '10:30 - 11:50', task: 'Tam süreli genel deneme uygulaması ve hedef net kıyası', type: 'Sınav' },
          { time: '12:00 - 12:30', task: 'Veli gelişim karnesi özeti ve gelecek hafta net hedefi güncellemesi', type: 'Rapor' }
        ]
      }
    ];

    setNetBoostReport({
      currentScore: totalScore.toFixed(2).replace('.', ','),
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

  const handleApplyBoostPlanToProgram = () => {
    if (!netBoostReport) return;
    setCurrentNetOrScore(`${netBoostReport.totalNet} Net (${netBoostReport.currentScore} Puan)`);
    setTargetScore(`${netBoostReport.targetScore} Hedef Puan`);
    setActiveReport((prev) => ({
      studentSummary: {
        estimatedNet: `${netBoostReport.totalNet} Net (${netBoostReport.currentScore} Puan)`,
        targetNet: `${netBoostReport.targetScore} Puan`,
        recommendedQuestionCount: prev?.twinQuestions?.length || 0,
        gapAnalysis: netBoostReport.headlineSummary,
        priorityTopics: netBoostReport.activeBoosts.map((b) => `${b.label} (+${b.boost} Net)`)
      },
      errorExplanations: prev?.errorExplanations || [],
      twinQuestions: prev?.twinQuestions || [],
      weeklyPlan: netBoostReport.dayByDayPlan,
      dailyPlan: [netBoostReport.dayByDayPlan[0]]
    }));
    setActiveTab('program');
    setPlanViewMode('weekly');
    scrollToSection('canli-analiz');
    notify('Ders bazlı net artış reçeteniz gün gün 7 günlük çalışma programınıza aktarıldı!');
  };

  const safeCopyToClipboard = (key, text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text);
      setCopiedSnippet(key);
      notify('Panoya kopyalandı.');
      setTimeout(() => setCopiedSnippet(''), 2000);
    } catch (_) {}
  };

  const currentCurriculumTopics = CURRICULUM_CATALOG[examGroup]?.[selectedSubject] || [];
  const filteredMatrixTopics = (EXAM_TOPIC_MATRIX[selectedMatrixExam] || []).filter((item) =>
    item.topic.toLowerCase().includes(matrixSearch.toLowerCase())
  );

  const isHighSchoolGrade = !examGroup.includes('8. Sınıf');
  const optikLetters = isHighSchoolGrade ? ['A', 'B', 'C', 'D', 'E'] : ['A', 'B', 'C', 'D'];

  const totalQ = activeReport?.twinQuestions?.length || 0;
  const answeredCount = (activeReport?.twinQuestions || []).filter((q) => Boolean(selectedQuestionChoices[q.id])).length;
  const correctCount = (activeReport?.twinQuestions || []).filter(
    (q) => selectedQuestionChoices[q.id] && selectedQuestionChoices[q.id] === q.correctOption
  ).length;
  const wrongCount = Math.max(0, answeredCount - correctCount);
  const calculatedNet = (correctCount - wrongCount * (isHighSchoolGrade ? 0.25 : 0.33)).toFixed(2);

  // 8. Bugün Tekrarı Gelenler veya Gecikenler Hesabı
  const todayIsoStr = new Date().toISOString().slice(0, 10);
  const dueOrOverdueSpaced = spacedItems.filter((item) =>
    Object.values(item.milestones || {}).some((m) => !m.done && m.iso && m.iso <= todayIsoStr)
  );

  const activePlanList =
    planViewMode === 'daily'
      ? activeReport?.dailyPlan || DAILY_INTENSIVE_PLAN
      : activeReport?.weeklyPlan || SAMPLE_WEEKLY_PLAN;

  const formattedTimer = isUntimedMode
    ? 'Süresiz'
    : `${String(Math.floor(timerSeconds / 60)).padStart(2, '0')}:${String(timerSeconds % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 font-sans selection:bg-emerald-700 selection:text-white">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: #fff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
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
            <div>
              <span className="font-bold text-lg tracking-tight text-stone-900">AnalizMatik</span>
              <span className="hidden xl:inline-block ml-2 text-[11px] font-medium text-stone-500">
                Kişiye Özel Sınav Analizi & İkiz Fasikül
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-stone-600">
            <button onClick={() => scrollToSection('puan-robotu')} className="text-emerald-700 font-semibold hover:text-emerald-900 transition-colors">
              Puan & Net Artış Robotu
            </button>
            <button onClick={() => scrollToSection('canli-analiz')} className="hover:text-stone-900 transition-colors">
              Analiz & Test Üretici
            </button>
            <button onClick={() => scrollToSection('soru-matrisi')} className="hover:text-stone-900 transition-colors">
              Çıkmış Soru İkizi
            </button>
            <button onClick={() => scrollToSection('paketler')} className="hover:text-stone-900 transition-colors">
              Üyelik Paketleri
            </button>
          </nav>

          <div className="flex items-center gap-2">
            {/* 7. Şeffaf Deneme Süresi & Günlük Kullanım Sayacı */}
            {!isPaidMember ? (
              <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200 text-stone-700 text-[11px] font-semibold">
                <span>Deneme: {trialRemainingText}</span>
                <span className="text-stone-400">•</span>
                <span>Bugün: {dailyUsageCount}/3</span>
              </span>
            ) : (
              <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-[11px] font-bold">
                <span>★ Dijital Pro Aktif</span>
              </span>
            )}

            {/* 20. Akıllı API Rozeti */}
            {serverProxyReady ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Sistem Aktif</span>
              </span>
            ) : (
              <button
                onClick={() => setShowApiConfig(!showApiConfig)}
                title="Gemini API Anahtarı Ayarla"
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${
                  customApiKey.trim()
                    ? 'border-emerald-300 text-emerald-800 bg-emerald-50'
                    : 'border-amber-300 text-amber-800 bg-amber-50'
                }`}
              >
                <Key className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{customApiKey.trim() ? 'AI Aktif' : 'API Anahtarı'}</span>
              </button>
            )}

            <button
              onClick={() => setHistoryDrawerOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-1.5"
            >
              <History className="w-3.5 h-3.5" />
              <span>Arşiv ({savedReports.length})</span>
            </button>

            {currentUser ? (
              <div className="flex items-center gap-2 pl-2 border-l border-stone-200">
                <span className="text-xs font-semibold text-stone-800 hidden sm:inline">{currentUser.fullName}</span>
                <button onClick={() => setCurrentUser(null)} className="p-1.5 rounded-lg text-stone-500 hover:text-rose-600">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Giriş / Kod</span>
              </button>
            )}
          </div>
        </div>

        {/* 15. Mobil Cihazlar İçin Hızlı Navigasyon Şeridi */}
        <div className="flex md:hidden items-center justify-around border-t border-stone-100 py-1.5 text-[11px] font-semibold text-stone-600 bg-white">
          <button onClick={() => scrollToSection('puan-robotu')} className="text-emerald-700">Puan Robotu</button>
          <button onClick={() => scrollToSection('canli-analiz')}>Test Üretici</button>
          <button onClick={() => scrollToSection('soru-matrisi')}>Çıkmış İkiz</button>
          <button onClick={() => scrollToSection('paketler')}>Paketler</button>
        </div>

        {showApiConfig && !serverProxyReady && (
          <div className="bg-stone-900 text-white py-3 px-4 border-t border-stone-800">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <div className="font-semibold text-emerald-400">Gemini AI Bağlantısı (gemini-3.5-flash-lite)</div>
                <p className="text-stone-300 text-[11px]">
                  Google AI Studio’dan aldığınız API anahtarınızı girip doğrulayın (AQ. ve AIza... formatları desteklenir).
                </p>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="password"
                  value={customApiKey}
                  onChange={(e) => setCustomApiKey(e.target.value)}
                  placeholder="API anahtarınızı yapıştırın..."
                  className="px-3 py-1.5 rounded-lg bg-stone-800 border border-stone-700 text-white w-full sm:w-64 outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  disabled={isValidatingKey}
                  onClick={handleSaveAndVerifyApiKey}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-semibold shrink-0"
                >
                  {isValidatingKey ? 'Kontrol Ediliyor...' : 'Doğrula & Kaydet'}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ÜCRETSİZ TRAFİK ARACI: LGS & TYT PUAN HESAPLAMA VE AI NET ARTIŞ REÇETESİ */}
      <section id="puan-robotu" className="py-10 bg-white border-b border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold mb-2">
                <Calculator className="w-3.5 h-3.5" />
                <span>Ücretsiz Akıllı Hedef & Net Dağılım Aracı</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
                2026 LGS & TYT Puan Hesaplama ve Ders Bazlı Net Artış Reçetesi
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Mevcut doğru-yanlış sayılarını ve hedef puanını gir; yapay zekâ güçlü ve zayıf derslerini analiz edip hangi dersten kaç net artırman gerektiğini çıkarsın.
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
                YKS (TYT)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* SOL: DERS NETLERİ GİRİŞİ */}
            <div className="lg:col-span-6 p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-3">
                <span className="text-xs font-bold text-stone-800">Mevcut Deneme Netlerin</span>
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-stone-600">Hedef Puan:</label>
                  <input
                    type="number"
                    value={calcTargetScore}
                    onChange={(e) => setCalcTargetScore(e.target.value)}
                    className="w-24 px-2.5 py-1.5 rounded-lg border border-emerald-500 bg-white text-xs font-bold text-emerald-900 text-center"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Object.entries(calcInputs).map(([key, item]) => {
                  const penalty = calcExamType === 'LGS' ? 1 / 3 : 0.25;
                  const net = Math.max(0, Number(item.d || 0) - Number(item.y || 0) * penalty).toFixed(2);
                  return (
                    <div key={key} className="p-3 rounded-xl bg-white border border-stone-200 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-stone-800">{item.label} ({item.max} Soru)</span>
                        <span className="font-bold text-emerald-700">{net} Net</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] text-stone-500">D:</span>
                          <input
                            type="number"
                            min={0}
                            max={item.max}
                            value={item.d}
                            onChange={(e) =>
                              setCalcInputs((prev) => ({
                                ...prev,
                                [key]: { ...item, d: Math.min(item.max, Math.max(0, Number(e.target.value))) }
                              }))
                            }
                            className="w-full px-2 py-1 rounded border border-stone-300 text-center font-semibold"
                          />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] text-stone-500">Y:</span>
                          <input
                            type="number"
                            min={0}
                            max={item.max}
                            value={item.y}
                            onChange={(e) =>
                              setCalcInputs((prev) => ({
                                ...prev,
                                [key]: { ...item, y: Math.min(item.max, Math.max(0, Number(e.target.value))) }
                              }))
                            }
                            className="w-full px-2 py-1 rounded border border-stone-300 text-center font-semibold"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={isCalculatingBoost}
                onClick={handleAnalyzeNetBoost}
                className="w-full py-3 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Puanımı Hesapla & Hangi Dersten Kaç Net Artırmalıyım Göster</span>
              </button>
            </div>

            {/* SAĞ: AI DERS BAZLI NET ARTIŞ REÇETESİ */}
            <div className="lg:col-span-6">
              {!netBoostReport ? (
                <div className="p-8 rounded-2xl border border-dashed border-stone-300 bg-[#FAF9F6] text-center space-y-2.5">
                  <div className="text-sm font-bold text-stone-800">
                    Hedefine Ulaşmak İçin En Akıllı Net Dağılımını Öğren
                  </div>
                  <p className="text-xs text-stone-500 max-w-md mx-auto leading-relaxed">
                    Sol taraftan mevcut doğru ve yanlışlarını girip hesapla butonuna bastığında; yapay zekâ hangi derslerde puan kaybın olduğunu analiz eder ve <strong>hangi dersten kaç net artırman gerektiğini</strong> çıkarır.
                  </p>
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-300 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200 pb-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase text-emerald-800">Hesaplanan Tahmini Puan</div>
                      <div className="text-2xl font-extrabold text-stone-900">
                        {netBoostReport.currentScore} Puan{' '}
                        <span className="text-xs font-semibold text-stone-500">
                          ({netBoostReport.totalNet} Toplam Net)
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-semibold text-stone-500">Hedef: {netBoostReport.targetScore}</div>
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold">
                        Hedefe Kalan: +{netBoostReport.neededNet} Net
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-800 leading-relaxed bg-white p-3.5 rounded-xl border border-emerald-200">
                    <strong>AI Strateji Önerisi:</strong> {netBoostReport.headlineSummary}
                  </p>

                  {/* DERS BAZLI ARTIŞ KARTLARI */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {netBoostReport.distribution.map((item) => (
                      <div
                        key={item.key}
                        className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
                          item.boost > 0
                            ? 'bg-white border-emerald-400 shadow-2xs'
                            : 'bg-stone-50 border-stone-200 opacity-75'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-stone-900">{item.label}</div>
                          <div className="text-[11px] text-stone-500">
                            Mevcut: {item.net.toFixed(2)} / {item.max} Net
                          </div>
                        </div>
                        {item.boost > 0 ? (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white font-bold text-xs">
                            +{item.boost} Net Artır
                          </span>
                        ) : (
                          <span className="px-2 py-1 rounded bg-stone-200 text-stone-700 font-semibold text-[11px]">
                            Güçlü Alan ✓
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleApplyBoostPlanToProgram}
                    className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Haydi İlk Adımı Atıp Bu Eksiklere Göre Gün Gün Program Yapalım →</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ANA ÇALIŞMA ALANI */}
      <section id="canli-analiz" className="py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 no-print">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
                Kişiye Özel Hata Analizi & Şekilli Yeni Nesil Fasikül
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Öğrenci bilgilerini doldurun; hatalı test fotoğrafınızı analiz ettirin veya 9–12. Sınıf Maarif / LGS-YKS konularından doğrudan PDF fasikül üretin.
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
                <span>Analiz & Fasikül ({totalQ} Soru)</span>
              </button>
              <button
                onClick={() => setActiveTab('program')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'program' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  Ertesi Gün & Haftalık Program
                  {dueOrOverdueSpaced.length > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px]">
                      {dueOrOverdueSpaced.length}
                    </span>
                  )}
                </span>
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
            </div>
          </div>

          {apiErrorBanner && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Fotoğraf Okuma / AI Bağlantı Uyarısı</div>
                  <p className="mt-0.5 leading-relaxed">{apiErrorBanner}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowApiConfig(true)}
                className="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-semibold shrink-0"
              >
                API Anahtarı Gir
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* SOL PANEL */}
            <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-stone-200 space-y-4 no-print">
              <div className="space-y-3 border-b border-stone-100 pb-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                    1. Öğrenci Bilgileri (Zorunlu)
                  </span>
                  {(studentName || schoolName) && (
                    <button
                      type="button"
                      onClick={() => {
                        setStudentName('');
                        setSchoolName('');
                        setCurrentNetOrScore('');
                        setTargetScore('');
                        notify('Öğrenci bilgileri temizlendi.');
                      }}
                      className="text-[11px] font-semibold text-stone-400 hover:text-rose-600"
                    >
                      Yeni Öğrenci / Temizle
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Öğrenci Adı Soyadı *</label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Adınız ve Soyadınız"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs font-medium outline-none focus:border-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Okul / Kurum Adı *</label>
                    <input
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="Okulunuzun adı"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs font-medium outline-none focus:border-emerald-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Mevcut Net / Puan</label>
                    <input
                      type="text"
                      value={currentNetOrScore}
                      onChange={(e) => setCurrentNetOrScore(e.target.value)}
                      placeholder="Örn: 64,5 Net"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Hedef Net / Okul</label>
                    <input
                      type="text"
                      value={targetScore}
                      onChange={(e) => setTargetScore(e.target.value)}
                      placeholder="Örn: 85 Net / Fen Lisesi"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* 2. ÇALIŞMA MODU SEÇİMİ */}
              <div className="space-y-3">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  2. Analiz veya Soru Üretim Yöntemi Seçin
                </span>

                <div className="grid grid-cols-3 gap-1.5 bg-stone-100 p-1 rounded-xl text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setWorkMode('photo')}
                    className={`py-2 px-2 rounded-lg text-center transition ${
                      workMode === 'photo' ? 'bg-stone-900 text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Fotoğraflı Hata Analizi
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkMode('manual')}
                    className={`py-2 px-2 rounded-lg text-center transition ${
                      workMode === 'manual' ? 'bg-stone-900 text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Konu & Seviye Seçimli Test
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkMode('net')}
                    className={`py-2 px-2 rounded-lg text-center transition ${
                      workMode === 'net' ? 'bg-stone-900 text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Net & Eksik Reçetesi
                  </button>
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
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Ders (Branş)</label>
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

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Soru Zorluk Seviyesi</label>
                    <select
                      value={difficultyLevel}
                      onChange={(e) => setDifficultyLevel(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-stone-300 text-xs font-semibold bg-white text-stone-800"
                    >
                      <option value="kolay">Kolay (Temel Kavrama)</option>
                      <option value="orta">Orta (Kazanım & Uygulama)</option>
                      <option value="zor">Zor (Yeni Nesil Şekilli / LGS-YKS)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Üretilecek Soru Sayısı</label>
                    <select
                      value={questionCount}
                      onChange={(e) => setQuestionCount(Number(e.target.value))}
                      className="w-full px-2.5 py-2 rounded-lg border border-stone-300 text-xs font-semibold bg-white text-stone-800"
                    >
                      <option value={5}>5 Soru (Mini Test)</option>
                      <option value={10}>10 Soru (Standart Föy)</option>
                      <option value={15}>15 Soru (Kapsamlı Tarama)</option>
                      <option value={20}>20 Soru (Tam Deneme Fasikülü)</option>
                    </select>
                  </div>
                </div>

                {(workMode === 'photo' || workMode === 'net') && (
                  <div className="space-y-2">
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="p-4 rounded-xl border-2 border-dashed border-emerald-400 hover:border-emerald-700 bg-emerald-50/30 cursor-pointer text-center transition-colors"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/*,.pdf"
                        className="hidden"
                        onChange={handleMultiFileUpload}
                      />
                      <Camera className="w-5 h-5 text-emerald-700 mx-auto mb-1" />
                      <div className="text-xs font-bold text-stone-800">
                        {uploadedFiles.length > 0
                          ? `${uploadedFiles.length}/5 Görsel Yüklendi (+ Sayfa Ekle)`
                          : workMode === 'photo'
                          ? 'Yanlış Yaptığınız Test / Deneme Fotoğrafını Yükleyin (Zorunlu) *'
                          : 'Deneme Karnesi / Sonuç Sayfası Fotoğrafını Yükleyin (Zorunlu) *'}
                      </div>
                      <p className="text-[11px] text-stone-500 mt-0.5">
                        {workMode === 'photo'
                          ? 'Hatalı işaretlediğiniz veya boş bıraktığınız soruları okuyup nedenini açıklar ve ikizini üretir'
                          : 'Karne görselindeki eksik netleri ve hatalı kazanımları okuyup kişisel telafi reçetesi çıkarır'}
                      </p>
                    </div>

                    {uploadedFiles.length > 0 && (
                      <div className="space-y-1.5">
                        {uploadedFiles.map((f, i) => (
                          <div
                            key={f.id}
                            className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-200 text-xs"
                          >
                            <div className="flex items-center gap-2 truncate">
                              {f.previewUrl && (
                                <img src={f.previewUrl} alt={f.name} className="w-7 h-7 rounded object-cover border" />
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

                {workMode === 'manual' && currentCurriculumTopics.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Müfredat Konu Veritabanı (İstediğiniz Konulara Tıklayın)
                    </label>
                    <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2 rounded-xl bg-[#FAF9F6] border border-stone-200">
                      {currentCurriculumTopics.map((topic) => {
                        const active = scoreInputText.includes(topic);
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => toggleCurriculumTopic(topic)}
                            className={`text-[11px] px-2.5 py-1 rounded-lg border text-left transition ${
                              active
                                ? 'bg-emerald-700 text-white border-emerald-700 font-semibold'
                                : 'bg-white text-stone-700 border-stone-200 hover:border-emerald-500'
                            }`}
                          >
                            {active ? '✓ ' : '+ '}
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-stone-700">
                      {workMode === 'photo'
                        ? 'Öğrenci Notu (İsteğe Bağlı)'
                        : workMode === 'manual'
                        ? 'Seçilen Konular veya Özel Konu Talebi *'
                        : 'Deneme Netleri ve Eksik Konular *'}
                    </label>
                    <select
                      value={errorReasonTag}
                      onChange={(e) => setErrorReasonTag(e.target.value)}
                      title="Hata Türüne Göre Soru Ekranı Modu"
                      className="text-[10px] font-semibold px-1.5 py-0.5 rounded border border-stone-300 bg-stone-50 text-stone-700"
                    >
                      <option value="Bilgi Eksiği">Bilgi Eksiği</option>
                      <option value="Dikkat Hatası">Dikkat / Okuma (Kök Vurgula)</option>
                      <option value="İşlem Hatası">İşlem Hatası (Karalama Alanı)</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    value={scoreInputText}
                    onChange={(e) => setScoreInputText(e.target.value)}
                    placeholder={
                      workMode === 'photo'
                        ? 'Örn: Özellikle 3. ve 5. soruda nerede hata yaptığımı açıkla...'
                        : workMode === 'manual'
                        ? 'Yukarıdan konu seçebilir veya istediğiniz konuyu buraya yazabilirsiniz...'
                        : 'Örn: Matematik 12D 5Y 3B. Üslü sayılar ve problemler...'
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs leading-relaxed outline-none focus:border-emerald-700"
                  />
                </div>

                {/* 3. Referans Kaynak PDF Kütüphanesi (İçerik & Örnek Stil Destekli) */}
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-stone-700 flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Referans Çıkmış Soru / Kitap Havuzu ({referenceLibrary.length})</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => refLibraryInputRef.current?.click()}
                      className="text-[11px] font-bold text-emerald-700 hover:underline"
                    >
                      + Kaynak PDF Ekle
                    </button>
                    <input
                      ref={refLibraryInputRef}
                      type="file"
                      multiple
                      accept=".pdf,image/*"
                      className="hidden"
                      onChange={handleReferencePdfUpload}
                    />
                  </div>
                  <input
                    type="text"
                    value={referenceSampleStyle}
                    onChange={(e) => setReferenceSampleStyle(e.target.value)}
                    placeholder="İsteğe bağlı: Kaynaktaki örnek soru kurgusunu kısaca not edin..."
                    className="w-full px-2.5 py-1.5 rounded border border-stone-200 bg-white text-[11px]"
                  />
                  {referenceLibrary.length > 0 && (
                    <label className="flex items-center gap-2 text-[11px] text-stone-700 cursor-pointer pt-0.5">
                      <input
                        type="checkbox"
                        checked={useReferenceStyle}
                        onChange={(e) => setUseReferenceStyle(e.target.checked)}
                        className="rounded text-emerald-700"
                      />
                      <span>Yüklediğim kaynak PDF’lerin yeni nesil soru tarzını örnek al</span>
                    </label>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => runAnalysis(null)}
                  disabled={isAnalyzing}
                  className="w-full py-3 rounded-xl bg-stone-900 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>
                    {isAnalyzing
                      ? 'Yapay Zekâ Analiz Ediyor ve Şekilli Sorular Üretiyor...'
                      : workMode === 'photo'
                      ? `Hataları Açıkla & ${questionCount} İkiz Soru Üret`
                      : `${questionCount} Soruluk Şekilli Test / Fasikül Üret`}
                  </span>
                </button>
              </div>
            </div>

            {/* SAĞ PANEL: ANALİZ RAPORU, PROGRAM VEYA KOÇ */}
            <div className="lg:col-span-7 space-y-5">
              {activeTab === 'program' ? (
                <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-stone-900">
                        AI Bağlantılı Program & 1–5–15–30. Gün Aralıklı Tekrar Sistemi
                      </h3>
                      <p className="text-xs text-stone-500">
                        {isPaidMember
                          ? 'Dijital Pro Aktif: En az 5 deneme analizi ve 1–5–15–30 tekrarlarıyla tam senkronize.'
                          : 'Ücretsiz Mod: Müsait saatlerinize göre tek seferlik genel çalışma programı oluşturabilirsiniz.'}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => setPlanViewMode('daily')}
                          className={`px-2.5 py-1 rounded ${
                            planViewMode === 'daily' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                          }`}
                        >
                          Ertesi Gün
                        </button>
                        <button
                          type="button"
                          onClick={() => setPlanViewMode('weekly')}
                          className={`px-2.5 py-1 rounded ${
                            planViewMode === 'weekly' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                          }`}
                        >
                          Haftalık
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDownloadDirectPdf(printablePlanRef, 'Calisma_Programi')}
                        className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Program PDF</span>
                      </button>
                    </div>
                  </div>

                  {/* 8. Bugün Tekrarı Gelen / Geciken Konular Uyarı Bandı */}
                  {dueOrOverdueSpaced.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex items-start gap-2.5">
                      <BellRing className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold">
                          Bugün Tekrarı Gelen / Geciken {dueOrOverdueSpaced.length} Konunuz Var!
                        </div>
                        <p className="text-[11px] text-amber-900 mt-0.5">
                          {dueOrOverdueSpaced.map((d) => d.topic).join(' • ')}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 3. GÜNLÜK SORU HEDEFİ SAYACI, ÇALIŞMA SERİSİ & 4. OTOMATİK VELİ RAPORU */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-stone-900 text-white space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Flame className="w-4 h-4 text-amber-400" />
                          <span className="text-xs font-bold">Çalışma Serisi: {studyStreakDays} Gün Üst Üste</span>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-stone-300">
                          <span>Hedef:</span>
                          <input
                            type="number"
                            min={20}
                            max={500}
                            step={10}
                            value={dailyQuestionGoal}
                            onChange={(e) => setDailyQuestionGoal(Math.max(10, Number(e.target.value)))}
                            className="w-14 px-1.5 py-0.5 rounded bg-stone-800 border border-stone-700 text-white text-center font-bold"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-stone-300">Bugün Çözülen Soru</span>
                          <span className="font-bold text-emerald-400">
                            {dailySolvedQuestions} / {dailyQuestionGoal} Soru (%
                            {Math.min(100, Math.round((dailySolvedQuestions / Math.max(1, dailyQuestionGoal)) * 100))})
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-stone-800 overflow-hidden">
                          <div
                            style={{
                              width: `${Math.min(100, Math.round((dailySolvedQuestions / Math.max(1, dailyQuestionGoal)) * 100))}%`
                            }}
                            className="h-full bg-emerald-500 transition-all"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 pt-1">
                        <button
                          type="button"
                          onClick={() => handleIncrementSolvedQuestions(10)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-[11px] font-bold"
                        >
                          +10 Soru
                        </button>
                        <button
                          type="button"
                          onClick={() => handleIncrementSolvedQuestions(20)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-[11px] font-bold"
                        >
                          +20 Soru
                        </button>
                        <button
                          type="button"
                          onClick={() => handleIncrementSolvedQuestions(-10)}
                          className="px-2 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-[11px]"
                        >
                          -10
                        </button>
                      </div>
                    </div>

                    {/* 4. HAFTALIK OTOMATİK VELİ RAPORU ŞABLONU */}
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex flex-col justify-between space-y-2.5 text-xs">
                      <div className="space-y-1">
                        <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Haftalık Otomatik Veli Gelişim Raporu</span>
                        </div>
                        <p className="text-[11px] text-stone-700 leading-relaxed">
                          Bu hafta <strong>{examHistoryRecords.length} deneme</strong> analiz edildi,{' '}
                          <strong>{spacedItems.length} konu</strong> 1–5–15–30 tekrar döngüsüne alındı ve bugün{' '}
                          <strong>{dailySolvedQuestions} soru</strong> çözüldü.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            safeCopyToClipboard(
                              'weekly-parent',
                              `Sayın Velimiz, ${studentName || 'Öğrencimiz'} (${examGroup}) haftalık gelişim özeti: Sistemde ${examHistoryRecords.length} deneme analiz edildi, ${spacedItems.length} konu 1–5–15–30 tekrar planına eklendi ve günlük ${dailySolvedQuestions}/${dailyQuestionGoal} soru hedefine ulaşıldı.`
                            )
                          }
                          className="flex-1 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold flex items-center justify-center gap-1"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Raporu Kopyala</span>
                        </button>
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(
                            `Sayın Velimiz, ${studentName || 'Öğrencimiz'} (${examGroup}) haftalık gelişim özeti: Sistemde ${examHistoryRecords.length} deneme analiz edildi, ${spacedItems.length} konu 1–5–15–30 tekrar planına eklendi ve bugün ${dailySolvedQuestions}/${dailyQuestionGoal} soru çözüldü.`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold flex items-center justify-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp Veli</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* 6. KAYNAK KİTAP TAKİP ÇİZELGESİ */}
                  <div className="p-4 rounded-xl border border-stone-200 bg-white space-y-3 text-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="font-bold text-stone-900 flex items-center gap-1.5">
                          <BookMarked className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Kaynak Kitap Takip Çizelgesi ({resourceBooks.length} Kitap)</span>
                        </div>
                        <p className="text-[11px] text-stone-500">
                          Elindeki soru bankalarını ekle; AI program hazırlarken doğrudan kaldığın testten ödev versin.
                        </p>
                      </div>
                    </div>

                    {resourceBooks.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {resourceBooks.map((bk) => (
                          <div
                            key={bk.id}
                            className="p-2.5 rounded-xl bg-[#FAF9F6] border border-stone-200 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="font-bold text-stone-900 truncate">
                                {bk.subject} • {bk.bookName}
                              </div>
                              <div className="text-[11px] text-emerald-800 font-medium truncate">{bk.currentUnit}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setResourceBooks((prev) => prev.filter((item) => item.id !== bk.id))}
                              className="text-stone-400 hover:text-rose-600 shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newBookName.trim()) return;
                        setResourceBooks((prev) => [
                          ...prev,
                          {
                            id: `bk-${Date.now()}`,
                            subject: newBookSubject,
                            bookName: newBookName.trim(),
                            currentUnit: newBookUnit.trim() || 'Başlangıç Testi'
                          }
                        ]);
                        setNewBookName('');
                        setNewBookUnit('');
                        notify('Kaynak kitap takip çizelgesine eklendi.');
                      }}
                      className="grid grid-cols-1 sm:grid-cols-4 gap-2"
                    >
                      <select
                        value={newBookSubject}
                        onChange={(e) => setNewBookSubject(e.target.value)}
                        className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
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
                        placeholder="Kitap Adı (Örn: 345 Matematik)"
                        className="px-2.5 py-2 rounded-lg border border-stone-300"
                      />
                      <input
                        type="text"
                        value={newBookUnit}
                        onChange={(e) => setNewBookUnit(e.target.value)}
                        placeholder="Kaldığın Konu / Test"
                        className="px-2.5 py-2 rounded-lg border border-stone-300"
                      />
                      <button
                        type="submit"
                        className="py-2 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white font-semibold flex items-center justify-center gap-1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        <span>Kitap Ekle</span>
                      </button>
                    </form>
                  </div>

                  {/* PEDAGOJİK KOÇLUK & ÖĞRENCİ TANIMA ENVANTERİ (ÜCRETLİ ÜYELERE ÖZEL) */}
                  <div className="p-4 sm:p-5 rounded-2xl border-2 border-emerald-700/30 bg-emerald-50/30 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                          <UserCheck className="w-3.5 h-3.5" />
                          <span>Pedagojik Koçluk & Öğrenci Tanıma Envanteri (Program Öncesi Zorunlu Kayıt)</span>
                        </div>
                        <p className="text-[11px] text-stone-600 mt-0.5">
                          Ücretli paketlerde detaylı program oluşturulmadan önce tüm sorular yanıtlanıp kayıt altına alınır.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {pedagogicalProfile.isSaved && missingPedagogyQuestions.length === 0 ? (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-[11px] font-bold">
                            ✓ Kayıtlı ({pedagogicalProfile.savedAt || 'Onaylandı'})
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-bold">
                            {6 - missingPedagogyQuestions.length}/6 Soru Tamamlandı
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => setPedagogyPanelOpen(!pedagogyPanelOpen)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-semibold text-stone-700"
                        >
                          {pedagogyPanelOpen ? 'Daralt' : 'Envanteri Aç'}
                        </button>
                      </div>
                    </div>

                    {!isPaidMember ? (
                      <div className="p-4 rounded-xl bg-white border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                        <div className="space-y-1">
                          <div className="font-bold text-stone-900 flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5 text-amber-600" />
                            <span>Pedagojik Öğrenci Tanıma & Isı Haritası Modülü Ücretli Paketlere Özeldir</span>
                          </div>
                          <p className="text-stone-600 text-[11px]">
                            Dijital Pro veya Bireysel Koçluk üyeliğinde öğrencinin öğrenme stili, biyolojik verim saatleri, kaygı/erteleme bariyerleri ve konu ısı haritası kaydedilerek programa entegre edilir.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => scrollToSection('paketler')}
                          className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white font-bold shrink-0"
                        >
                          Paketleri İncele
                        </button>
                      </div>
                    ) : (
                      pedagogyPanelOpen && (
                        <div className="space-y-4 pt-1 text-xs">
                          {missingPedagogyQuestions.length > 0 && (
                            <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-[11px] space-y-1">
                              <div className="font-bold">
                                Program oluşturmadan önce yanıtlanması gereken alanlar ({missingPedagogyQuestions.length}):
                              </div>
                              <div>{missingPedagogyQuestions.join(' • ')}</div>
                            </div>
                          )}

                          {/* 1. BOYUT: ETKİN DİNLEME, GÜÇLÜ KOÇLUK SORULARI & ENGEL TESPİTİ */}
                          <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-3">
                            <div className="font-bold text-stone-900 border-b border-stone-100 pb-1.5">
                              1. Boyut: Etkin Dinleme, İçsel Motivasyon & Engel Tespiti
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              <div>
                                <label className="block font-semibold text-stone-700 mb-1">
                                  Başarılı olduğunda hayatında ne değişecek? *
                                </label>
                                <textarea
                                  rows={2}
                                  value={pedagogicalProfile.dreamWhy}
                                  onChange={(e) =>
                                    setPedagogicalProfile({ ...pedagogicalProfile, dreamWhy: e.target.value, isSaved: false })
                                  }
                                  placeholder="Hayalin ve hedefinin arkasındaki duygusal neden..."
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 text-xs"
                                />
                              </div>
                              <div>
                                <label className="block font-semibold text-stone-700 mb-1">
                                  Seni çalışırken en çok ne zorluyor? *
                                </label>
                                <textarea
                                  rows={2}
                                  value={pedagogicalProfile.biggestChallenge}
                                  onChange={(e) =>
                                    setPedagogicalProfile({
                                      ...pedagogicalProfile,
                                      biggestChallenge: e.target.value,
                                      isSaved: false
                                    })
                                  }
                                  placeholder="Örn: Uzun paragraflarda kopma, yeni nesil soruda başlangıç..."
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 text-xs"
                                />
                              </div>
                              <div>
                                <label className="block font-semibold text-stone-700 mb-1">
                                  Şu an nasıl çalışıyorsun? *
                                </label>
                                <textarea
                                  rows={2}
                                  value={pedagogicalProfile.howYouStudy}
                                  onChange={(e) =>
                                    setPedagogicalProfile({ ...pedagogicalProfile, howYouStudy: e.target.value, isSaved: false })
                                  }
                                  placeholder="Örn: Önce video izleyip sonra test çözüyorum..."
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 text-xs"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block font-semibold text-stone-700 mb-1.5">
                                Tespit Edilen Bariyerler / Engeller (En az 1 Seçin) *
                              </label>
                              <div className="flex flex-wrap gap-1.5">
                                {[
                                  'Erteleme Alışkanlığı',
                                  'Sınav Kaygısı & Stres',
                                  'Dikkat Dağınıklığı',
                                  'Özgüven Eksikliği',
                                  'Süre Yetiştirememe',
                                  'Plansız Çalışma'
                                ].map((barrier) => {
                                  const active = pedagogicalProfile.barriers.includes(barrier);
                                  return (
                                    <button
                                      key={barrier}
                                      type="button"
                                      onClick={() =>
                                        setPedagogicalProfile((prev) => ({
                                          ...prev,
                                          isSaved: false,
                                          barriers: active
                                            ? prev.barriers.filter((b) => b !== barrier)
                                            : [...prev.barriers, barrier]
                                        }))
                                      }
                                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
                                        active
                                          ? 'bg-rose-700 text-white border-rose-700'
                                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-rose-400'
                                      }`}
                                    >
                                      {active ? '✓ ' : '+ '}
                                      {barrier}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          {/* 2. BOYUT: AKADEMİK SEVİYE & HATA / KONU ISI HARİTASI */}
                          <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-2.5">
                            <div className="font-bold text-stone-900 border-b border-stone-100 pb-1.5">
                              2. Boyut: Akademik Seviye & Otomatik Hata / Konu Isı Haritası
                            </div>
                            {examHistoryRecords.length === 0 ? (
                              <p className="text-[11px] text-stone-500">
                                Deneme sonuçlarınız eklendikçe sıcak (hatalı) ve güçlü konularınız burada ısı haritası olarak çıkar.
                              </p>
                            ) : (
                              <div className="flex flex-wrap gap-1.5">
                                {examHistoryRecords.slice(0, 8).map((rec) => (
                                  <span
                                    key={`heat-${rec.id}`}
                                    className="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-[11px] font-semibold"
                                  >
                                    🔥 Sıcak Bölge: {rec.weakTopics} ({rec.title})
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* 3. BOYUT: ÖĞRENME STİLİ, BİYOLOJİK RİTİM & BİLİŞSEL BECERİ GÖZLEMİ */}
                          <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-3">
                            <div className="font-bold text-stone-900 border-b border-stone-100 pb-1.5">
                              3. Boyut: Öğrenme Stili, Günlük Rutin & Bilişsel Beceri Gözlemi
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                              <div>
                                <label className="block font-semibold text-stone-700 mb-1">Baskın Öğrenme Stili *</label>
                                <select
                                  value={pedagogicalProfile.learningStyle}
                                  onChange={(e) =>
                                    setPedagogicalProfile({
                                      ...pedagogicalProfile,
                                      learningStyle: e.target.value,
                                      isSaved: false
                                    })
                                  }
                                  className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                                >
                                  <option value="Görsel (Şema, Renk & Kavram Haritası)">Görsel (Şema & Harita)</option>
                                  <option value="İşitsel (Sesli Anlatım & Tartışma)">İşitsel (Sesli Anlatım)</option>
                                  <option value="Kinestetik / Dokunsal (Yazarak & Uygulayarak)">
                                    Kinestetik (Yazarak & Deney)
                                  </option>
                                  <option value="Karma (Görsel + Uygulamalı)">Karma Stil</option>
                                </select>
                              </div>
                              <div>
                                <label className="block font-semibold text-stone-700 mb-1">En Verimli Saat Dilimi *</label>
                                <select
                                  value={pedagogicalProfile.peakTimeWindow}
                                  onChange={(e) =>
                                    setPedagogicalProfile({
                                      ...pedagogicalProfile,
                                      peakTimeWindow: e.target.value,
                                      isSaved: false
                                    })
                                  }
                                  className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                                >
                                  <option value="Sabah Erken (07:00 - 12:00)">Sabah Erken (07:00 - 12:00)</option>
                                  <option value="Öğleden Sonra (13:00 - 17:30)">Öğleden Sonra (13:00 - 17:30)</option>
                                  <option value="Akşam (18:00 - 22:00)">Akşam (18:00 - 22:00)</option>
                                  <option value="Gece Geç Saat (21:30 - 01:00)">Gece Geç Saat (21:30 - 01:00)</option>
                                </select>
                              </div>
                              <div>
                                <label className="block font-semibold text-stone-700 mb-1">Dikkat & Odak Süresi *</label>
                                <select
                                  value={pedagogicalProfile.attentionSpan}
                                  onChange={(e) =>
                                    setPedagogicalProfile({
                                      ...pedagogicalProfile,
                                      attentionSpan: e.target.value,
                                      isSaved: false
                                    })
                                  }
                                  className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                                >
                                  <option value="25 Dk Odak + 5 Dk Mola (Kısa Pomodoro)">25 Dk Odak + 5 Dk Mola</option>
                                  <option value="35 Dk Odak + 10 Dk Mola">35 Dk Odak + 10 Dk Mola</option>
                                  <option value="50 Dk Etüt + 10 Dk Mola (Sınav Bloku)">50 Dk Etüt + 10 Dk Mola</option>
                                </select>
                              </div>
                              <div>
                                <label className="block font-semibold text-stone-700 mb-1">Uyku & Ekran Düzeni *</label>
                                <input
                                  type="text"
                                  value={pedagogicalProfile.sleepAndScreen}
                                  onChange={(e) =>
                                    setPedagogicalProfile({
                                      ...pedagogicalProfile,
                                      sleepAndScreen: e.target.value,
                                      isSaved: false
                                    })
                                  }
                                  className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                                />
                              </div>
                            </div>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
                              <input
                                type="text"
                                value={pedagogicalProfile.cognitiveNotes}
                                onChange={(e) =>
                                  setPedagogicalProfile({
                                    ...pedagogicalProfile,
                                    cognitiveNotes: e.target.value,
                                    isSaved: false
                                  })
                                }
                                placeholder="Bilişsel beceri gözlemi (işlem hızı, hafıza kullanımı, çalışma ortamı notu) *..."
                                className="flex-1 px-3 py-2 rounded-lg border border-stone-300 text-xs"
                              />
                              <button
                                type="button"
                                onClick={handleSavePedagogicalInventory}
                                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shrink-0"
                              >
                                Envanteri Tamamla & Kayıt Altına Al
                              </button>
                            </div>
                          </div>

                          {pedagogyHistory.length > 0 && (
                            <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-1.5">
                              <div className="text-[11px] font-bold text-stone-700">
                                Kayıt Altına Alınan Envanter Geçmişi ({pedagogyHistory.length})
                              </div>
                              {pedagogyHistory.slice(0, 3).map((rec) => (
                                <div
                                  key={rec.id}
                                  className="text-[11px] text-stone-600 flex items-center justify-between border-t border-stone-100 pt-1"
                                >
                                  <span>
                                    <strong>{rec.savedAt}</strong> • {rec.learningStyle.split(' (')[0]} •{' '}
                                    {rec.barriers.join(', ')}
                                  </span>
                                  <span className="text-emerald-700 font-semibold">Kayıtlı</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    )}
                  </div>

                  {/* Müsait Zaman & Günlük Çalışma Süresi */}
                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-stone-700 mb-1">Müsait Zaman Dilimleriniz</label>
                        <input
                          type="text"
                          value={freeAvailability}
                          onChange={(e) => setFreeAvailability(e.target.value)}
                          placeholder="Örn: Hafta içi 17:30–21:00, Hafta sonu 10:00–16:00"
                          className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Günlük Çalışma Süresi</label>
                        <select
                          value={freeDailyHours}
                          onChange={(e) => setFreeDailyHours(e.target.value)}
                          className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                        >
                          <option value="2 Saat">2 Saat / Gün</option>
                          <option value="3 Saat">3 Saat / Gün</option>
                          <option value="4 Saat">4 Saat / Gün</option>
                          <option value="5+ Saat">5+ Saat / Gün</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        disabled={isGeneratingSchedule}
                        onClick={() => handleGenerateConnectedProgram(planViewMode)}
                        className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                        <span>
                          {isGeneratingSchedule
                            ? 'AI Program Oluşturuyor...'
                            : !isPaidMember
                            ? freeUsedOnce
                              ? 'Ücretsiz Tek Seferlik Hak Kullanıldı (Pro’ya Geç)'
                              : 'Ücretsiz Tek Seferlik Genel Program Oluştur'
                            : planViewMode === 'daily'
                            ? 'Yarın (Ertesi Gün) İçin AI Telafi Programı Oluştur'
                            : 'Haftalık AI Deneme + 1–5–15–30 Programı Oluştur'}
                        </span>
                      </button>

                      {!isPaidMember && (
                        <button
                          type="button"
                          onClick={() => scrollToSection('paketler')}
                          className="text-xs font-bold text-emerald-700 hover:underline"
                        >
                          5+ Deneme Bazlı AI Takip İçin Paketleri İncele →
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 9 & 10. Deneme Analizi Havuzu (Min. 5 Deneme) & Net Gelişim Grafiği */}
                  <div className="p-4 rounded-xl border border-stone-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-stone-900">
                          Deneme Analizi Havuzu ({examHistoryRecords.length} / Min. 5 Deneme)
                        </div>
                        <p className="text-[11px] text-stone-500">
                          Kurum deneme karnesi PDF’ini yükleyin veya aşağıdan manuel ekleyin.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {/* 8. Tek Tıkla Kurum Deneme Karnesi PDF Yükle */}
                        <button
                          type="button"
                          disabled={isParsingExamPdf}
                          onClick={() => examPdfInputRef.current?.click()}
                          className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white text-[11px] font-bold flex items-center gap-1.5"
                        >
                          <Upload className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{isParsingExamPdf ? 'Karne Okunuyor...' : 'Deneme Karnesi PDF Yükle'}</span>
                        </button>
                        <input
                          ref={examPdfInputRef}
                          type="file"
                          accept=".pdf,image/*"
                          className="hidden"
                          onChange={handleInstitutionExamPdfUpload}
                        />
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${
                            examHistoryRecords.length >= 5
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {examHistoryRecords.length >= 5
                            ? '✓ AI Şartı Sağlandı'
                            : `${5 - examHistoryRecords.length} Deneme Kaldı`}
                        </span>
                      </div>
                    </div>

                    {/* 10. Net Gelişim Çubuk Grafiği */}
                    {examHistoryRecords.length > 0 && (
                      <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                        <div className="text-[11px] font-bold text-stone-700 flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Deneme Net & İlerleme Grafiği (Son {Math.min(6, examHistoryRecords.length)} Kayıt)</span>
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 items-end h-20 pt-2">
                          {examHistoryRecords
                            .slice(0, 6)
                            .reverse()
                            .map((ex, idx) => {
                              const numVal = parseFloat(String(ex.net).replace(',', '.')) || 45;
                              const pct = Math.min(100, Math.max(20, Math.round(numVal)));
                              return (
                                <div key={ex.id} className="flex flex-col items-center gap-1">
                                  <span className="text-[10px] font-bold text-emerald-800">{ex.net}</span>
                                  <div className="w-full bg-stone-200 rounded-t-md h-12 flex items-end overflow-hidden">
                                    <div
                                      style={{ height: `${pct}%` }}
                                      className="w-full bg-emerald-600 rounded-t-md transition-all"
                                    />
                                  </div>
                                  <span className="text-[9px] text-stone-500 truncate w-full text-center">
                                    D-{idx + 1}
                                  </span>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    )}

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newExamTitle.trim() || !newExamWeak.trim()) return;
                        setExamHistoryRecords((prev) => [
                          {
                            id: `ex-${Date.now()}`,
                            title: newExamTitle.trim(),
                            net: newExamNet.trim() || 'Belirtilmedi',
                            weakTopics: newExamWeak.trim(),
                            date: new Date().toLocaleDateString('tr-TR')
                          },
                          ...prev
                        ]);
                        setNewExamTitle('');
                        setNewExamNet('');
                        setNewExamWeak('');
                        notify('Deneme analizi sisteme kaydedildi.');
                      }}
                      className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs"
                    >
                      <input
                        type="text"
                        value={newExamTitle}
                        onChange={(e) => setNewExamTitle(e.target.value)}
                        placeholder="Deneme Adı (Örn: Özdebir-1)"
                        className="px-2.5 py-2 rounded-lg border border-stone-300"
                      />
                      <input
                        type="text"
                        value={newExamNet}
                        onChange={(e) => setNewExamNet(e.target.value)}
                        placeholder="Toplam Net (Örn: 74,5)"
                        className="px-2.5 py-2 rounded-lg border border-stone-300"
                      />
                      <input
                        type="text"
                        value={newExamWeak}
                        onChange={(e) => setNewExamWeak(e.target.value)}
                        placeholder="Yanlış/Eksik Konular"
                        className="px-2.5 py-2 rounded-lg border border-stone-300"
                      />
                      <button
                        type="submit"
                        className="py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold"
                      >
                        + Deneme Ekle
                      </button>
                    </form>
                  </div>

                  {/* 1–5–15–30. Gün Aralıklı Tekrar Çizelgesi */}
                  <div className="p-4 rounded-xl border border-stone-200 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-stone-900">
                          1–5–15–30. Gün Aralıklı Tekrar Takip Çizelgesi ({spacedItems.length} Konu)
                        </div>
                        <p className="text-[11px] text-stone-500">
                          Tarihi gelen tekrarlar turuncu çerçeveyle işaretlenir.
                        </p>
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!newSpacedTopic.trim()) return;
                          const addIso = (d) => {
                            const dt = new Date();
                            dt.setDate(dt.getDate() + d);
                            return dt.toISOString().slice(0, 10);
                          };
                          setSpacedItems((prev) => [
                            {
                              id: `sp-${Date.now()}`,
                              topic: `${selectedSubject}: ${newSpacedTopic.trim()}`,
                              createdAt: todayIsoStr,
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
                          notify('Konu 1–5–15–30. gün tekrar döngüsüne eklendi.');
                        }}
                        className="flex gap-1.5"
                      >
                        <input
                          type="text"
                          value={newSpacedTopic}
                          onChange={(e) => setNewSpacedTopic(e.target.value)}
                          placeholder="1-5-15-30 tekrara konu ekle..."
                          className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-semibold"
                        >
                          + Ekle
                        </button>
                      </form>
                    </div>

                    {spacedItems.length === 0 ? (
                      <div className="text-xs text-stone-400 bg-stone-50 p-3 rounded-lg text-center">
                        Henüz 1–5–15–30. gün tekrar döngüsüne eklenmiş konu yok.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {spacedItems.map((item) => (
                          <div
                            key={item.id}
                            className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                          >
                            <div className="font-bold text-stone-900">{item.topic}</div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {[
                                { key: 'day1', label: '1. Gün' },
                                { key: 'day5', label: '5. Gün' },
                                { key: 'day15', label: '15. Gün' },
                                { key: 'day30', label: '30. Gün' }
                              ].map((m) => {
                                const st = item.milestones[m.key];
                                const isDue = !st.done && st.iso && st.iso <= todayIsoStr;
                                const displayDate = st.iso ? st.iso.split('-').reverse().join('.') : '';
                                return (
                                  <button
                                    key={m.key}
                                    type="button"
                                    onClick={() =>
                                      setSpacedItems((prev) =>
                                        prev.map((row) =>
                                          row.id === item.id
                                            ? {
                                                ...row,
                                                milestones: {
                                                  ...row.milestones,
                                                  [m.key]: { ...st, done: !st.done }
                                                }
                                              }
                                            : row
                                        )
                                      )
                                    }
                                    className={`px-2 py-1 rounded-lg border text-[11px] font-semibold transition ${
                                      st.done
                                        ? 'bg-emerald-700 text-white border-emerald-700'
                                        : isDue
                                        ? 'bg-amber-100 text-amber-950 border-amber-500 font-bold'
                                        : 'bg-white text-stone-700 border-stone-300 hover:border-emerald-600'
                                    }`}
                                  >
                                    {st.done ? '✓ ' : isDue ? '⏰ ' : ''}
                                    {m.label} ({displayDate})
                                  </button>
                                );
                              })}
                              <button
                                type="button"
                                onClick={() => setSpacedItems((prev) => prev.filter((row) => row.id !== item.id))}
                                className="p-1 text-stone-400 hover:text-rose-600"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* PDF İNDİRİLEBİLİR PROGRAM ALANI */}
                  <div ref={printablePlanRef} className="space-y-3 p-2">
                    <div className="text-xs font-bold text-stone-700 border-b border-stone-200 pb-2">
                      {studentName || 'Öğrenci'} ({schoolName || examGroup}) —{' '}
                      {planViewMode === 'daily' ? 'Ertesi Gün Çalışma Akışı' : 'Haftalık Çalışma Programı'}
                    </div>
                    {activePlanList.map((dayPlan, dIdx) => (
                      <div key={dayPlan.day} className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5 break-inside-avoid">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-stone-900">{dayPlan.day}</span>
                          <span className="text-emerald-800 font-semibold">{dayPlan.focus}</span>
                        </div>
                        <div className="space-y-1.5">
                          {dayPlan.blocks.map((blk, bIdx) => {
                            const key = `${planViewMode}-${dIdx}-${bIdx}`;
                            const done = !!completedBlocks[key];
                            return (
                              <div
                                key={key}
                                onClick={() => setCompletedBlocks((prev) => ({ ...prev, [key]: !prev[key] }))}
                                className={`p-2.5 rounded-lg border flex items-center justify-between cursor-pointer text-xs ${
                                  done
                                    ? 'bg-emerald-50/70 border-emerald-200 text-stone-500 line-through'
                                    : 'bg-white border-stone-200 hover:border-stone-400'
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <CheckCircle2
                                    className={`w-4 h-4 ${done ? 'text-emerald-600' : 'text-stone-300'}`}
                                  />
                                  <span>{blk.task}</span>
                                </div>
                                <span className="text-[11px] font-semibold text-stone-500 shrink-0 ml-2">{blk.time}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'koc' ? (
                <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-stone-900">Kalem İzi Çözüm Koçu</h3>
                      <p className="text-xs text-stone-500">Takıldığın adımı yaz, ipucuyla kendi çözümünü tamamla.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => scratchInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{scratchImage?.name || 'Kâğıt Yükle'}</span>
                    </button>
                    <input
                      ref={scratchInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          const comp = await compressImageFile(f);
                          setScratchImage({ name: f.name, ...comp });
                        }
                      }}
                    />
                  </div>
                  <div className="space-y-2.5 max-h-64 overflow-y-auto">
                    {coachMessages.map((m, i) => (
                      <div
                        key={i}
                        className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                          m.role === 'system'
                            ? 'bg-stone-900 text-stone-100'
                            : 'bg-stone-100 text-stone-900 ml-8'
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
                      placeholder="Takıldığınız soruyu veya çözüm adımınızı yazın..."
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
              ) : !activeReport || activeReport.twinQuestions.length === 0 ? (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-6">
                  {/* HIZLI KONU RÖNTGENİ & KARIŞTIRILAN 5 HATA + 3 SINAV NOKTASI */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-4">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                        <Camera className="w-3.5 h-3.5" />
                        <span>Hızlı Konu Röntgeni • Çözüm Değil, Stratejik Rehber</span>
                      </div>
                      <h2 className="text-lg font-bold text-stone-900">
                        Soru / Konu Fotoğrafı At: En Çok Yapılan 5 Hata & Sınavlarda Çıkabilecek 3 Can Alıcı Nokta
                      </h2>
                      <p className="text-xs text-stone-500">
                        Takıldığın sorunun veya kitabındaki konunun fotoğrafını yükle; yapay zekâ konuyu algılayıp tuzakları ve sınavda çıkacak kritik noktaları sıralasın.
                      </p>
                    </div>
                  </div>

                  {/* SÜRÜKLE-BIRAK / HIZLI FOTOĞRAF YÜKLEME KUTUSU */}
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const f = e.dataTransfer.files?.[0];
                      if (f) handleQuickTopicPhotoScan(f);
                    }}
                    onClick={() => quickScanInputRef.current?.click()}
                    className="p-6 rounded-2xl border-2 border-dashed border-emerald-400 hover:border-emerald-700 bg-emerald-50/30 hover:bg-emerald-50/60 cursor-pointer text-center transition space-y-2"
                  >
                    <input
                      ref={quickScanInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleQuickTopicPhotoScan(f);
                      }}
                    />
                    <div className="w-11 h-11 rounded-2xl bg-emerald-700 text-white flex items-center justify-center mx-auto shadow-xs">
                      <Camera className="w-5 h-5" />
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-stone-900">
                      {isQuickScanning
                        ? 'Fotoğraf Taranıyor, Konu Tuzakları & Sınav Noktaları Hazırlanıyor...'
                        : 'Hızlı Konu Analizi İçin Soru veya Sayfa Fotoğrafını Buraya Bırak / Seç'}
                    </div>
                    <p className="text-[11px] text-stone-500 max-w-md mx-auto">
                      Cevabı doğrudan vermek yerine konuyu tespit eder; öğrencilerin en çok düştüğü <strong>5 hata tuzağını</strong> ve sınavda sorulabilecek <strong>3 can alıcı noktayı</strong> çıkarır.
                    </p>
                  </div>

                  {/* HIZLI TARAMA SONUCU (5 HATA TUZAĞI + 3 CAN ALICI SINAV NOKTASI) */}
                  {quickTopicScan && (
                    <div ref={printableQuickScanRef} className="p-5 rounded-2xl bg-[#FAF9F6] border border-emerald-300 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                        <div className="flex items-center gap-3">
                          {quickTopicScan.previewUrl && (
                            <img
                              src={quickTopicScan.previewUrl}
                              alt={quickTopicScan.fileName}
                              className="w-12 h-12 rounded-xl object-cover border border-stone-300"
                            />
                          )}
                          <div>
                            <div className="text-[11px] font-bold uppercase text-emerald-800">
                              Tespit Edilen Konu • {quickTopicScan.detectedSubject}
                            </div>
                            <div className="text-sm font-bold text-stone-900">{quickTopicScan.detectedTopic}</div>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 no-print">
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
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* 5 KARIŞTIRILAN / HATA YAPILAN KISIM */}
                        <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200 space-y-2">
                          <div className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                            <AlertTriangle className="w-4 h-4 text-rose-600" />
                            <span>Öğrencilerin En Çok Karıştırdığı 5 Kritik Hata</span>
                          </div>
                          <ul className="space-y-1.5 text-xs text-stone-800 leading-relaxed">
                            {quickTopicScan.commonMistakes.map((m, idx) => (
                              <li key={idx} className="p-2 rounded-lg bg-white/90 border border-rose-100">
                                {m}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 3 CAN ALICI SINAV NOKTASI */}
                        <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                          <div className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                            <Award className="w-4 h-4 text-emerald-700" />
                            <span>Sınavlarda Sorulabilecek 3 Can Alıcı Altın Nokta</span>
                          </div>
                          <ul className="space-y-2 text-xs text-stone-800 leading-relaxed">
                            {quickTopicScan.examCriticalPoints.map((pt, idx) => (
                              <li key={idx} className="p-2.5 rounded-lg bg-white border border-emerald-100 font-medium">
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ALT AKTİF HIZLI PDF İNDİRME BUTONU */}
                  <div className="flex justify-end pt-2 border-t border-stone-100 no-print">
                    <button
                      type="button"
                      disabled={!quickTopicScan || isDownloadingPdf}
                      onClick={() => handleDownloadDirectPdf(printableQuickScanRef, 'Konu_Rontgeni_5Hata_3Nokta')}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                        quickTopicScan
                          ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs'
                          : 'bg-stone-100 text-stone-400 cursor-not-allowed'
                      }`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>
                        {quickTopicScan
                          ? isDownloadingPdf
                            ? 'PDF Hazırlanıyor...'
                            : '5 Hata & 3 Can Alıcı Nokta PDF İndir'
                          : 'Hızlı PDF İndir (Önce Fotoğraf Yükleyin)'}
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* ARAÇ ÇUBUĞU */}
                  <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-3 no-print">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs text-stone-500 font-medium">
                          {studentName} • {schoolName} • {examGroup} • <strong className="text-emerald-800">{selectedSubject}</strong>
                        </div>
                        <div className="text-base font-bold text-stone-900">
                          Kişiye Özel Analiz & {totalQ} Soruluk İkiz Fasikül
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-xs font-mono font-bold text-stone-800">
                          <Clock className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{formattedTimer}</span>
                          {!isUntimedMode && (
                            <button
                              type="button"
                              onClick={() => setIsTimerRunning(!isTimerRunning)}
                              className="p-0.5 hover:text-emerald-700"
                            >
                              {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setIsUntimedMode(!isUntimedMode);
                              setIsTimerRunning(false);
                            }}
                            className="text-[10px] font-sans font-semibold px-1.5 py-0.5 rounded bg-white border border-stone-200 text-stone-600"
                          >
                            {isUntimedMode ? 'Süreli' : 'Süresiz'}
                          </button>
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

                    {/* 16. Hızlı Soru Gezgini (1..N) & Klavye Kısayolları Bilgisi */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[11px] font-semibold text-stone-500 mr-1">Soru Gezgini:</span>
                      {activeReport.twinQuestions.map((q, i) => {
                        const picked = selectedQuestionChoices[q.id];
                        const isFocused = focusedQuestionIdx === i;
                        const isCorrect = isExamSubmitted && picked === q.correctOption;
                        const isWrong = isExamSubmitted && picked && picked !== q.correctOption;
                        return (
                          <button
                            key={`nav-${q.id}`}
                            type="button"
                            onClick={() => {
                              setFocusedQuestionIdx(i);
                              questionCardRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                            }}
                            className={`w-6 h-6 rounded text-[11px] font-bold transition ${
                              isCorrect
                                ? 'bg-emerald-700 text-white'
                                : isWrong
                                ? 'bg-rose-600 text-white'
                                : picked
                                ? 'bg-stone-800 text-white'
                                : isFocused
                                ? 'bg-emerald-100 text-emerald-900 border border-emerald-600'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                          >
                            {i + 1}
                          </button>
                        );
                      })}
                      <span className="text-[10px] text-stone-400 ml-auto hidden sm:inline">
                        Klavye: A–E şık • ← → geçiş
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 text-xs">
                      <div className="text-stone-600">
                        İşaretlenen: <strong>{answeredCount}</strong> / {totalQ}
                        {isExamSubmitted && (
                          <span className="ml-3 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                            {correctCount}D • {wrongCount}Y → {calculatedNet} Net
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setParentCardOpen(true)}
                          className="px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50/60 hover:bg-emerald-100 text-emerald-900 font-semibold flex items-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Veli Karnesi</span>
                        </button>
                        {!isExamSubmitted ? (
                          <button
                            type="button"
                            onClick={() => {
                              setIsExamSubmitted(true);
                              setIsTimerRunning(false);
                              setShowAnswerKey(true);
                              notify('Test değerlendirildi ve cevap anahtarı açıldı.');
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
                                    .map((q) => q.subject);
                                  if (!wrongTopics.length) return;
                                  setScoreInputText(`Yanlış Yapılan Soruların Telafisi:\n${wrongTopics.join('\n')}`);
                                  runAnalysis('orta', {
                                    workMode: 'manual',
                                    scoreInputText: `Yanlış Yapılan Soruların Telafisi:\n${wrongTopics.join('\n')}`,
                                    questionCount: Math.max(5, wrongTopics.length * 2)
                                  });
                                }}
                                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold flex items-center gap-1"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Yanlışlarımdan İkiz Üret ({wrongCount})</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedQuestionChoices({});
                                setScratchNotes({});
                                setIsExamSubmitted(false);
                                setShowAnswerKey(false);
                                setFocusedQuestionIdx(0);
                                setTimerSeconds(totalQ * 120);
                                setIsTimerRunning(false);
                              }}
                              className="px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-100 text-stone-700 font-semibold flex items-center gap-1.5"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Tekrar Çöz</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* YAZDIRILABİLİR A4 RAPOR & SORU FASİKÜLÜ */}
                  <div ref={printableAreaRef} className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 print-sheet space-y-6">
                    <div className="border-b-2 border-stone-900 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                          {currentUser?.institutionName || schoolName || 'ANALİZMATİK ÖLÇME DEĞERLENDİRME'}
                        </div>
                        <h2 className="text-lg font-bold text-stone-900">
                          KİŞİSELLEŞTİRİLMİŞ ÖLÇME DEĞERLENDİRME RAPORU & İKİZ FASİKÜL
                        </h2>
                        <div className="text-xs text-stone-600">
                          Öğrenci: <strong>{studentName}</strong> • Okul: <strong>{schoolName}</strong> • Sınıf/Ders:{' '}
                          <strong>{examGroup} — {selectedSubject}</strong> • Tarih: {new Date().toLocaleDateString('tr-TR')}
                        </div>
                      </div>

                      {/* Optik Form */}
                      <div className="border border-stone-300 rounded-lg p-2 bg-[#FAF9F6] text-[10px] shrink-0">
                        <div className="font-bold text-stone-700 text-center border-b border-stone-200 pb-1 mb-1">
                          OPTİK FORM ({optikLetters.join('–')})
                        </div>
                        <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                          {activeReport.twinQuestions.map((q, i) => {
                            const pickedLetter = (selectedQuestionChoices[q.id] || '').slice(0, 1);
                            const correctLetter = (q.correctOption || '').slice(0, 1);
                            return (
                              <div key={`opt-${q.id}`} className="flex items-center gap-1">
                                <span className="w-4 font-bold text-stone-600">{i + 1}.</span>
                                {optikLetters.map((ltr) => {
                                  const isSel = pickedLetter === ltr;
                                  const isKey = isExamSubmitted && correctLetter === ltr;
                                  return (
                                    <span
                                      key={ltr}
                                      className={`w-3.5 h-3.5 rounded-full inline-flex items-center justify-center border text-[8px] font-bold ${
                                        isKey
                                          ? 'bg-emerald-700 text-white border-emerald-700'
                                          : isSel
                                          ? 'bg-stone-900 text-white border-stone-900'
                                          : 'border-stone-400 text-stone-600'
                                      }`}
                                    >
                                      {ltr}
                                    </span>
                                  );
                                })}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Hata Açıklamaları (Sadece Fotoğraflı Analiz ve Net Reçetesi modlarında) */}
                    {(activeReport.reportMode === 'photo' || activeReport.reportMode === 'net') &&
                      Array.isArray(activeReport.errorExplanations) &&
                      activeReport.errorExplanations.length > 0 && (
                        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5 break-inside-avoid">
                          <div className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                            <Lightbulb className="w-4 h-4 text-amber-600" />
                            <span>Test Fotoğrafından Tespit Edilen Hatalar & Çözüm Açıklamaları</span>
                          </div>
                          <div className="space-y-2">
                            {activeReport.errorExplanations.map((errItem, idx) => (
                              <div key={idx} className="p-3 rounded-lg bg-white border border-amber-200/80 text-xs space-y-1">
                                <div className="font-bold text-stone-900">{errItem.questionRef}</div>
                                <p className="text-rose-800">
                                  <strong>Hata Nedeni:</strong> {errItem.mistakeAnalysis}
                                </p>
                                <p className="text-emerald-900">
                                  <strong>Doğru Yaklaşım:</strong> {errItem.correctApproach}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Soru Kartları */}
                    <div className={`grid gap-5 ${a4TwoColumnMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                      {activeReport.twinQuestions.map((q, idx) => {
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
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-stone-900">Soru {idx + 1}</span>
                              <span className="text-stone-500 font-medium">{q.subject}</span>
                            </div>

                            {q.svgVisual && (
                              <div
                                className="p-2 rounded-lg bg-white border border-stone-200 flex items-center justify-center"
                                dangerouslySetInnerHTML={{ __html: q.svgVisual }}
                              />
                            )}

                            <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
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

                            {errorReasonTag === 'İşlem Hatası' && (
                              <textarea
                                rows={2}
                                value={scratchNotes[q.id] || ''}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => setScratchNotes((prev) => ({ ...prev, [q.id]: e.target.value }))}
                                placeholder="Ara işlem & karalama alanın..."
                                className="w-full px-2.5 py-1.5 rounded border border-dashed border-stone-300 bg-white text-[11px] text-stone-700 no-print"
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
                                {isSolutionOpen ? 'Çözümü Gizle' : 'Adım Adım Çözümü Gör'}
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCoachQuestion(`Soru ${idx + 1} (${q.subject}) için ilk çözüm ipucunu verir misin?`);
                                  setActiveTab('koc');
                                }}
                                className="text-stone-500 hover:text-stone-900 font-semibold"
                              >
                                Koça Sor →
                              </button>
                            </div>

                            {isSolutionOpen && (
                              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-[11px] text-stone-800 space-y-1">
                                <div className="font-bold text-emerald-900">Doğru Cevap: {q.correctOption}</div>
                                <div>
                                  <strong>Çözüm:</strong> {q.solutionSteps}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Cevap Anahtarı */}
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
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ÇIKMIŞ SORU KALIP & İKİZ TEST ÜRETİCİSİ */}
      <section id="soru-matrisi" className="py-16 bg-white border-t border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">MEB / ÖSYM Çıkmış Soru Kalıp & İkiz Test Üreticisi</h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Seçtiğiniz konunun branşı otomatik algılanır ve çıkmış soru mantığında doğrudan ikiz test & PDF fasikül üretilir.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={matrixSearch}
                onChange={(e) => setMatrixSearch(e.target.value)}
                placeholder="Konu veya kazanım ara..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-300 text-xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.keys(EXAM_TOPIC_MATRIX).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedMatrixExam(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                  selectedMatrixExam === cat
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'bg-[#FAF9F6] text-stone-700 border-stone-200 hover:border-stone-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMatrixTopics.map((item) => (
              <div
                key={item.topic}
                className="p-5 rounded-2xl border border-stone-200 bg-[#FAF9F6] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded">
                      {item.detectedSubject} • {item.yearsAppeared.join(', ')} • {item.totalCount} Çıkmış Soru
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-stone-900">{item.topic}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.recurringPattern}</p>
                  <div className="p-3 rounded-xl bg-white border border-stone-200 text-xs text-stone-700">
                    <strong>Örnek Kalıp:</strong> {item.sampleCloneQuestion}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const targetGrade = selectedMatrixExam.includes('9. Sınıf')
                      ? '9. Sınıf (Maarif Modeli)'
                      : selectedMatrixExam.includes('10. Sınıf')
                      ? '10. Sınıf (Maarif Modeli)'
                      : selectedMatrixExam.includes('11. Sınıf')
                      ? '11. Sınıf (Maarif Modeli)'
                      : selectedMatrixExam.includes('TYT')
                      ? '12. Sınıf (Maarif Modeli / YKS)'
                      : '8. Sınıf (LGS)';
                    const targetSubj = item.detectedSubject || 'Matematik';
                    setExamGroup(targetGrade);
                    setSelectedSubject(targetSubj);
                    setScoreInputText(`${item.topic}\nÖrnek Kalıp: ${item.sampleCloneQuestion}`);
                    scrollToSection('canli-analiz');
                    runAnalysis('orta', {
                      examGroup: targetGrade,
                      selectedSubject: targetSubj,
                      workMode: 'clone',
                      scoreInputText: `${item.topic}\nÖrnek Kalıp: ${item.sampleCloneQuestion}`,
                      questionCount: 10
                    });
                  }}
                  className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-bold transition-colors"
                >
                  Bu Konudan Çıkmış Soru İkizi Test Üret (10 Soru)
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ÜYELİK PAKETLERİ VE İÇERİKLERİ */}
      <section id="paketler" className="py-16 bg-white border-t border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-stone-900">Üyelik Paketleri & İçerikleri</h2>
            <p className="text-xs sm:text-sm text-stone-500">
              Ücretsiz pakette tek seferlik genel program sunulur; Dijital Pro ve Koçluk paketlerinde en az 5 deneme analizi ve 1–5–15–30. gün aralıklı tekrarlarla bağlantılı yapay zekâ programı aktif edilir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* PAKET 1: ÜCRETSİZ */}
            <div className="p-6 rounded-2xl border border-stone-200 bg-[#FAF9F6] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-500">Başlangıç Paketi</div>
                <div className="text-2xl font-bold text-stone-900">Ücretsiz (3 Gün)</div>
                <ul className="space-y-2 text-xs text-stone-600 pt-2">
                  <li>• Tek seferlik genel çalışma programı (müsait zaman ve günlük süreye göre tüm dersler)</li>
                  <li>• Günde 3 adet konu & seviye seçimli test üretimi</li>
                  <li>• 8 Branş 2026 Maarif Müfredatı & LGS-YKS soru arşivi</li>
                  <li className="text-stone-400">• 5+ Deneme bazlı AI program & 1–5–15–30 otomatik takip dahil değildir</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('program');
                  scrollToSection('canli-analiz');
                }}
                className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-xs font-semibold"
              >
                Ücretsiz Tek Seferlik Program Dene
              </button>
            </div>

            {/* PAKET 2: DİJİTAL PRO & BİREYSEL KOÇLUK */}
            <div className="p-6 rounded-2xl border-2 border-stone-900 bg-white shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="inline-block px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[11px] font-bold">
                  En Çok Tercih Edilen • AI Tam Takip
                </div>
                <div className="text-2xl font-bold text-stone-900">
                  1.490 ₺ <span className="text-xs font-normal text-stone-500">/ Ay (Dijital Pro)</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-700 pt-2">
                  <li>• <strong>Sınırsız Fotoğraflı Hata Analizi</strong> & Şekilli İkiz PDF Fasikül</li>
                  <li>• <strong>En az 5 Deneme Analizi Bazlı AI Program:</strong> Ertesi gün (kısa vade) ve haftalık (uzun vade) otomatik planlama</li>
                  <li>• <strong>1–5–15–30. Gün Aralıklı Tekrar:</strong> Program ile tam bağlantılı yapay zekâ takibi</li>
                  <li>• <strong>Bireysel Koçluk Paketi (Haftada 1x30 Dk Canlı Görüşme):</strong> 3.500 ₺ / Ay</li>
                </ul>
              </div>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlanName('Dijital Pro Paketi (1.490 ₺/Ay)');
                    setOrderSubmitted(false);
                    setOrderModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                >
                  Dijital Pro Başlat (1.490 ₺/Ay)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlanName('Bireysel Koçluk — Haftada 1x30 Dk (3.500 ₺/Ay)');
                    setOrderSubmitted(false);
                    setOrderModalOpen(true);
                  }}
                  className="w-full py-2 rounded-xl border border-stone-300 hover:border-stone-900 text-stone-800 text-xs font-semibold transition-colors"
                >
                  Bireysel Koçluk Başvurusu (3.500 ₺/Ay)
                </button>
              </div>
            </div>

            {/* PAKET 3: ONLİNE BİREBİR DERS & KURUM */}
            <div className="p-6 rounded-2xl border border-stone-200 bg-[#FAF9F6] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-500">Birebir Ders & Kurum</div>
                <div className="text-2xl font-bold text-stone-900">
                  1.250 ₺ <span className="text-xs font-normal text-stone-500">/ 40 Dk Tek Ders</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-600 pt-2">
                  <li>• <strong>Aylık 8 Online Birebir Özel Ders Paketi:</strong> 8.000 ₺ / Ay</li>
                  <li>• Ders öncesi öğrenci hatalarından üretilen özel PDF fasikül üzerinden birebir anlatım</li>
                  <li>• Kurum & Dershane Logolu A4 PDF çıktısı ve çoklu öğrenci takip paneli</li>
                  <li>• Veli Gelişim Karnesi ve WhatsApp otomatik raporlama</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlanName('Online Birebir Ders / 8 Ders Paketi (8.000 ₺)');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-xs font-semibold"
              >
                Birebir Ders / Kurum Başvurusu
              </button>
            </div>
          </div>

          {/* 5. ÜCRETSİZ 15 DK ÖN GÖRÜŞME RANDEVUSU & 7. KOŞULSUZ İADE GÜVEN ROZETLERİ */}
          <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 flex items-center gap-1">
                  <ShieldBadge className="w-3.5 h-3.5" />
                  <span>7 Gün İçinde Koşulsuz İade Garantisi</span>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-stone-200 text-stone-800 flex items-center gap-1">
                  <CheckSquare className="w-3.5 h-3.5" />
                  <span>Taahhütsüz Aylık Üyelik • İstediğin An İptal Et</span>
                </span>
              </div>
              <h3 className="text-base font-bold text-stone-900">
                Karar Vermeden Önce Ücretsiz 15 Dk Ön Görüşme & Karne Analizi Randevusu Alın
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Velimiz ve öğrencimizle birlikte mevcut deneme sonuçlarını inceleyip hangi paketin en yüksek net artışını sağlayacağını birebir planlayalım.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setConsultationSubmitted(false);
                  setConsultationModalOpen(true);
                }}
                className="px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Ücretsiz 15 Dk Ön Görüşme Randevusu Al</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ÖĞRENCİ & KURUM TAKİP PANELİ */}
      <section id="koc-paneli" className="py-12 border-t border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-stone-900">Öğrenci & Koç Takip Listesi</h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Birden fazla öğrenci takip ediyorsanız kayıt ekleyip tek tıkla analiz başlatabilirsiniz.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAddStudentForm(!showAddStudentForm)}
                className="px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Öğrenci Ekle</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="px-3.5 py-2 rounded-lg border border-stone-300 hover:border-stone-900 text-stone-800 text-xs font-semibold flex items-center gap-1.5"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Kurum Başlığı</span>
              </button>
            </div>
          </div>

          {showAddStudentForm && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newStudentForm.name.trim()) return;
                setCoachStudents((prev) => [
                  {
                    id: `stu-${Date.now()}`,
                    name: newStudentForm.name,
                    grade: newStudentForm.grade,
                    subject: newStudentForm.subject,
                    lastNet: newStudentForm.lastNet || 'Yeni Kayıt',
                    weakTopics: newStudentForm.weakTopics || 'İlk Deneme Bekleniyor'
                  },
                  ...prev
                ]);
                setNewStudentForm({ name: '', grade: '10. Sınıf (Maarif Modeli)', subject: 'Matematik', target: '', lastNet: '', weakTopics: '' });
                setShowAddStudentForm(false);
                notify('Öğrenci takip listesine eklendi.');
              }}
              className="p-4 rounded-xl bg-white border border-stone-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 items-end"
            >
              <input
                type="text"
                required
                value={newStudentForm.name}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, name: e.target.value })}
                placeholder="Öğrenci Ad Soyad *"
                className="px-3 py-2 rounded-lg border border-stone-300 text-xs"
              />
              <select
                value={newStudentForm.grade}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, grade: e.target.value })}
                className="px-3 py-2 rounded-lg border border-stone-300 text-xs"
              >
                {GRADE_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <select
                value={newStudentForm.subject}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, subject: e.target.value })}
                className="px-3 py-2 rounded-lg border border-stone-300 text-xs"
              >
                {SUBJECT_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={newStudentForm.lastNet}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, lastNet: e.target.value })}
                placeholder="Son Net / Puan"
                className="px-3 py-2 rounded-lg border border-stone-300 text-xs"
              />
              <input
                type="text"
                value={newStudentForm.weakTopics}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, weakTopics: e.target.value })}
                placeholder="Eksik Konular"
                className="px-3 py-2 rounded-lg border border-stone-300 text-xs"
              />
              <button
                type="submit"
                className="py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
              >
                Kaydet
              </button>
            </form>
          )}

          {coachStudents.length > 0 && (
            <div className="overflow-x-auto bg-white rounded-2xl border border-stone-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 border-b border-stone-200 text-stone-600">
                  <tr>
                    <th className="p-3">Öğrenci</th>
                    <th className="p-3">Sınıf & Branş</th>
                    <th className="p-3">Son Net</th>
                    <th className="p-3">Eksik Konular</th>
                    <th className="p-3 text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {coachStudents.map((stu) => (
                    <tr key={stu.id}>
                      <td className="p-3 font-bold text-stone-900">{stu.name}</td>
                      <td className="p-3 text-stone-600">
                        {stu.grade} • {stu.subject}
                      </td>
                      <td className="p-3 text-emerald-700 font-semibold">{stu.lastNet}</td>
                      <td className="p-3 text-stone-600">{stu.weakTopics}</td>
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setStudentName(stu.name);
                              setExamGroup(stu.grade);
                              if (stu.subject) setSelectedSubject(stu.subject);
                              setScoreInputText(`Eksik Konular: ${stu.weakTopics}`);
                              scrollToSection('canli-analiz');
                              runAnalysis('orta', {
                                studentName: stu.name,
                                examGroup: stu.grade,
                                selectedSubject: stu.subject || 'Matematik',
                                workMode: 'manual',
                                scoreInputText: `Eksik Konular: ${stu.weakTopics}`,
                                questionCount: 10
                              });
                            }}
                            className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white font-semibold"
                          >
                            Fasikül Üret
                          </button>
                          <button
                            type="button"
                            onClick={() => setCoachStudents((prev) => prev.filter((item) => item.id !== stu.id))}
                            className="p-1.5 rounded-lg border border-stone-200 hover:text-rose-600 text-stone-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER (19. KVKK & Yasal Bilgilendirme Modalları ile) */}
      <footer className="py-8 border-t border-stone-200 text-xs text-stone-500 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© 2026 AnalizMatik Kişiselleştirilmiş Ölçme Değerlendirme</span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModalTitle('KVKK Aydınlatma Metni & Veri Güvenliği')}
              className="hover:text-stone-900"
            >
              KVKK & Gizlilik
            </button>
            <button
              type="button"
              onClick={() => setLegalModalTitle('Kullanım Koşulları & Üyelik Sözleşmesi')}
              className="hover:text-stone-900"
            >
              Kullanım Koşulları
            </button>
            <button
              type="button"
              onClick={() => {
                setConsultationSubmitted(false);
                setConsultationModalOpen(true);
              }}
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              Ücretsiz 15 Dk Ön Görüşme
            </button>
          </div>
        </div>
      </footer>

      {/* 5. ÜCRETSİZ 15 DK ÖN GÖRÜŞME & KARNE ANALİZİ RANDEVU MODALI */}
      {consultationModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button
              onClick={() => setConsultationModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
            <div>
              <span className="text-[11px] font-bold uppercase text-emerald-700">Veli & Öğrenci Tanışma Görüşmesi</span>
              <h3 className="text-lg font-bold text-stone-900 mt-0.5">Ücretsiz 15 Dk Karne Analizi Randevusu</h3>
            </div>
            {!consultationSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConsultationSubmitted(true);
                  notify('Ön görüşme randevu talebiniz alındı!');
                }}
                className="space-y-3 text-xs"
              >
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Veli / Öğrenci Ad Soyad *</label>
                  <input
                    type="text"
                    required
                    value={consultationForm.parentName}
                    onChange={(e) => setConsultationForm({ ...consultationForm, parentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Telefon Numarası *</label>
                  <input
                    type="tel"
                    required
                    value={consultationForm.phone}
                    onChange={(e) => setConsultationForm({ ...consultationForm, phone: e.target.value })}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3 py-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Sınıf Düzeyi</label>
                    <select
                      value={consultationForm.grade}
                      onChange={(e) => setConsultationForm({ ...consultationForm, grade: e.target.value })}
                      className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
                    >
                      {GRADE_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Uygun Saat Aralığı</label>
                    <select
                      value={consultationForm.preferredTime}
                      onChange={(e) => setConsultationForm({ ...consultationForm, preferredTime: e.target.value })}
                      className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
                    >
                      <option>Hafta İçi Akşam (18:00 - 21:00)</option>
                      <option>Hafta Sonu Sabah (10:00 - 13:00)</option>
                      <option>Hafta Sonu Öğleden Sonra (14:00 - 18:00)</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold">
                  Randevu Talebini Gönder
                </button>
              </form>
            ) : (
              <div className="py-5 text-center space-y-2.5">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <div className="font-bold text-stone-900">Randevu Talebiniz Oluşturuldu!</div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Eğitim koçumuz seçtiğiniz saat aralığında sizinle iletişime geçerek 15 dakikalık ücretsiz karne analizini gerçekleştirecektir.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 18. PAKET BAŞVURU, FATURA & ÖDEME MODALI */}
      {orderModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button
              onClick={() => setOrderModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-stone-900">{selectedPlanName}</h3>
            {!orderSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setOrderSubmitted(true);
                  notify('Başvurunuz kaydedildi! Ödeme onayı sonrası aktivasyon kodunuz SMS ile gönderilecektir.');
                }}
                className="space-y-3 text-xs"
              >
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Öğrenci / Veli Ad Soyad *</label>
                  <input
                    type="text"
                    required
                    value={orderForm.parentOrStudentName}
                    onChange={(e) => setOrderForm({ ...orderForm, parentOrStudentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Telefon Numarası *</label>
                  <input
                    type="tel"
                    required
                    value={orderForm.phone}
                    onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3 py-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Fatura Türü</label>
                  <select
                    value={orderForm.invoiceType}
                    onChange={(e) => setOrderForm({ ...orderForm, invoiceType: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                  >
                    <option value="Bireysel Fatura">Bireysel E-Arşiv Fatura</option>
                    <option value="Kurumsal Fatura">Kurumsal / Okul Faturası</option>
                  </select>
                </div>
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-950 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Iyzico / PayTR güvenli ödeme bağlantısı ve aktivasyon şifreniz SMS / WhatsApp ile iletilir.</span>
                </div>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-stone-900 text-white font-semibold">
                  Başvuruyu Tamamla & Ödeme Linki Al
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <div className="font-bold text-stone-900">Üyelik Başvurunuz Alındı</div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Ödeme işleminiz tamamlandığında size iletilen aktivasyon kodunu sağ üstteki <strong>"Giriş / Kod"</strong> bölümünden girerek Dijital Pro özelliklerini hemen açabilirsiniz.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 12. OTURUM, KURUM BAŞLIĞI & GÜVENLİ ÜYELİK AKTİVASYON MODALI */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-stone-900">Oturum Aç, Kurum Başlığı & Üyelik Kodu</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (authForm.fullName.trim()) {
                  setCurrentUser(authForm);
                  if (!studentName.trim()) setStudentName(authForm.fullName);
                  if (authForm.institutionName.trim() && !schoolName.trim()) setSchoolName(authForm.institutionName);
                }
                if (activationCodeInput.trim().toUpperCase() === 'PRO2026') {
                  setIsPaidMember(true);
                  notify('Dijital Pro aktivasyon kodu doğrulandı! 5+ deneme AI programı aktif.');
                } else if (activationCodeInput.trim()) {
                  notify('Aktivasyon kodu geçersiz. Ödeme sonrası size verilen kodu kontrol edin.');
                  return;
                } else {
                  notify('Oturum ve kurum ayarları kaydedildi.');
                }
                setAuthModalOpen(false);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Ad Soyad</label>
                <input
                  type="text"
                  value={authForm.fullName}
                  onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Kurum / Okul Başlığı (PDF Üst Bilgisi)</label>
                <input
                  type="text"
                  value={authForm.institutionName}
                  onChange={(e) => setAuthForm({ ...authForm, institutionName: e.target.value })}
                  placeholder="Örn: ATATÜRK FEN LİSESİ"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div className="pt-2 border-t border-stone-100">
                <label className="block font-semibold text-emerald-800 mb-1 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Dijital Pro / Kurum Aktivasyon Kodu (İsteğe Bağlı)</span>
                </label>
                <input
                  type="text"
                  value={activationCodeInput}
                  onChange={(e) => setActivationCodeInput(e.target.value)}
                  placeholder="Üyelik aktivasyon kodunuzu girin"
                  className="w-full px-3 py-2 rounded-lg border border-emerald-300 bg-emerald-50/30 font-mono"
                />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-stone-900 text-white font-semibold">
                Kaydet ve Devam Et
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 19. KVKK & YASAL BİLGİLENDİRME MODALI */}
      {legalModalTitle && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-stone-200 relative space-y-3">
            <button
              onClick={() => setLegalModalTitle('')}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-base font-bold text-stone-900">{legalModalTitle}</h3>
            <div className="text-xs text-stone-600 space-y-2 leading-relaxed max-h-72 overflow-y-auto">
              <p>
                <strong>1. Veri Güvenliği ve KVKK:</strong> Girilen öğrenci adı, okul bilgisi ve deneme sonuçları yalnızca kişiselleştirilmiş PDF rapor ve çalışma programı üretmek amacıyla tarayıcı oturumunda işlenir; üçüncü taraf reklam ağlarıyla paylaşılmaz.
              </p>
              <p>
                <strong>2. Yüklenen Sınav Görselleri:</strong> Hata analizi için yüklenen test fotoğrafları yalnızca optik/metin çözümlemesi için şifreli bağlantı üzerinden işlenir ve sunucularımızda kalıcı olarak depolanmaz.
              </p>
              <p>
                <strong>3. Üyelik ve İptal Koşulları:</strong> Dijital Pro ve Koçluk abonelikleri aylık periyotlarla sunulur; istediğiniz zaman bir sonraki dönem için iptal talebi oluşturabilirsiniz.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ARŞİV ÇEKMECESİ */}
      {historyDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex justify-end no-print">
          <div className="bg-white w-full max-w-sm h-full p-6 shadow-xl overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-base font-bold text-stone-900">Kayıtlı Analiz & PDF Arşivi</h3>
              <button onClick={() => setHistoryDrawerOpen(false)} className="p-1.5 rounded-lg hover:bg-stone-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            {savedReports.length === 0 ? (
              <p className="text-xs text-stone-500">Henüz oluşturulmuş bir analiz bulunmuyor.</p>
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
                          setActiveReport(rep.report);
                          setStudentName(rep.studentName);
                          if (rep.schoolName) setSchoolName(rep.schoolName);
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

      {/* VELİ GELİŞİM KARNESİ MODALI */}
      {parentCardOpen && activeReport && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button
              onClick={() => setParentCardOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-stone-900">Veli Gelişim Karnesi Özeti</h3>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-700 space-y-2 leading-relaxed">
              <div>
                <strong>Öğrenci:</strong> {studentName} ({schoolName})
              </div>
              <div>
                <strong>Sınıf & Ders:</strong> {examGroup} • {selectedSubject}
              </div>
              <div>
                <strong>Test Sonucu:</strong> {correctCount} Doğru, {wrongCount} Yanlış ({calculatedNet} Net)
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  safeCopyToClipboard(
                    'parent-msg',
                    `Sayın Velimiz, ${studentName} (${schoolName} - ${examGroup}) öğrencimizin ${selectedSubject} telafi testinde ${correctCount} Doğru, ${wrongCount} Yanlış (${calculatedNet} Net) elde edilmiştir.`
                  )
                }
                className="py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                {copiedSnippet === 'parent-msg' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSnippet === 'parent-msg' ? 'Kopyalandı!' : 'Metni Kopyala'}</span>
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Sayın Velimiz, ${studentName} (${schoolName} - ${examGroup}) öğrencimizin ${selectedSubject} telafi testinde ${correctCount} Doğru, ${wrongCount} Yanlış (${calculatedNet} Net) elde edilmiştir.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp’ta Paylaş</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
