import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Calendar,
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
  RotateCcw,
  Play,
  Pause,
  Award,
  MessageSquare,
  Trash2,
  Sparkles,
  AlertTriangle,
  SlidersHorizontal,
  Lightbulb,
  BookOpen,
  GraduationCap,
  FileText,
  Eye,
  EyeOff
} from 'lucide-react';

// ============================================================================
// HAM LATEX / SİMGE TEMİZLEYİCİ (OKUNAKLI MATEMATİK & FEN GÖSTERİMİ)
// ============================================================================
function cleanMathFormatting(raw) {
  if (!raw) return '';
  let text = String(raw);

  text = text.replace(/\$\$/g, '').replace(/\$/g, '');
  text = text.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2');
  text = text.replace(/\\sqrt\{([^{}]+)\}/g, '√$1');
  text = text.replace(/\\sqrt\s*([a-zA-Z0-9]+)/g, '√$1');

  const supMap = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '-': '⁻', '+': '⁺', 'n': 'ⁿ'
  };
  text = text.replace(/\^\{([0-9\-+n]+)\}/g, (_, exp) =>
    exp.split('').map((c) => supMap[c] || c).join('')
  );
  text = text.replace(/\^([0-9])/g, (_, d) => supMap[d] || `^${d}`);

  const subMap = {
    '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
    '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉'
  };
  text = text.replace(/_\{([0-9]+)\}/g, (_, sub) =>
    sub.split('').map((c) => subMap[c] || c).join('')
  );
  text = text.replace(/_([0-9])/g, (_, d) => subMap[d] || `_${d}`);

  const replacements = [
    [/\\cdot/g, '·'],
    [/\\times/g, '×'],
    [/\\div/g, '÷'],
    [/\\pm/g, '±'],
    [/\\leq|\\le/g, '≤'],
    [/\\geq|\\ge/g, '≥'],
    [/\\neq|\\ne/g, '≠'],
    [/\\approx/g, '≈'],
    [/\\infty/g, '∞'],
    [/\\pi/g, 'π'],
    [/\\alpha/g, 'α'],
    [/\\beta/g, 'β'],
    [/\\theta/g, 'θ'],
    [/\\Delta/g, 'Δ'],
    [/\\perp/g, '⊥'],
    [/\\parallel/g, '∥'],
    [/\\angle/g, '∠'],
    [/\\degree|\^\\circ/g, '°'],
    [/\\rightarrow|\\to/g, '→'],
    [/\\Leftarrow/g, '⇐'],
    [/\\Rightarrow/g, '⇒'],
    [/\\in/g, '∈'],
    [/\\notin/g, '∉'],
    [/\\subset/g, '⊂'],
    [/\\cup/g, '∪'],
    [/\\cap/g, '∩'],
    [/\\emptyset/g, '∅'],
    [/\\text\{([^{}]+)\}/g, '$1'],
    [/\\mathrm\{([^{}]+)\}/g, '$1'],
    [/\\left|\\right/g, ''],
    [/[{}]/g, '']
  ];

  for (const [pattern, replacement] of replacements) {
    text = text.replace(pattern, replacement);
  }

  return text.replace(/\s{2,}/g, ' ').trim();
}

// ============================================================================
// MÜFREDAT & DERS VERİTABANI
// ============================================================================
const GRADE_OPTIONS = [
  '8. Sınıf (LGS)',
  '9. Sınıf (Maarif Modeli)',
  '10. Sınıf (Maarif Modeli)',
  '11. Sınıf (Maarif Modeli)',
  '12. Sınıf (Maarif Modeli / YKS)',
  'Mezun (TYT / AYT)'
];

const SUBJECT_OPTIONS = [
  'Matematik',
  'Fizik',
  'Kimya',
  'Biyoloji',
  'Türk Dili ve Edebiyatı',
  'Tarih',
  'Coğrafya',
  'Felsefe & Din Kültürü',
  'İngilizce'
];

const DIFFICULTY_OPTIONS = [
  { id: 'easy', label: 'Kolay (Temel Kavrama)' },
  { id: 'medium', label: 'Orta (Kazanım & Uygulama)' },
  { id: 'hard', label: 'Zor (Yeni Nesil & Analiz)' },
  { id: 'mixed', label: 'Karma (Kolay + Orta + Zor)' }
];

const CURRICULUM_CATALOG = {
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
      'Kimyasal Tepkimeler ve Asit-Bazlar',
      'Maddenin Isı ile Etkileşimi'
    ],
    Biyoloji: [
      'DNA ve Genetik Kod',
      'Kalıtım, Mutasyon, Modifikasyon ve Adaptasyon',
      'Besin Zinciri, Fotosentez ve Madde Döngüleri'
    ],
    'Türk Dili ve Edebiyatı': [
      'Fiilimsiler ve Cümlenin Ögeleri',
      'Sözel Mantık, Görsel Okuma ve Grafik Yorumlama',
      'Paragrafta Anlam ve Metin Türleri',
      'Yazım Kuralları ve Noktalama İşaretleri'
    ],
    Tarih: [
      'Bir Kahraman Doğuyor (T.C. İnkılap Tarihi)',
      'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
      'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
      'Atatürkçülük ve Çağdaşlaşan Türkiye'
    ],
    Coğrafya: ['Türkiye’nin Coğrafi Konumu ve İklim Özellikleri'],
    'Felsefe & Din Kültürü': [
      'Kader İnancı ve İnsanın İradesi',
      'Zekât ve Sadaka İbadeti',
      'Din ve Hayat & Hz. Muhammed’in Örnekliği'
    ],
    İngilizce: [
      'Friendship & Teen Life',
      'In the Kitchen & On the Phone',
      'The Internet & Adventures',
      'Tourism, Chores & Science'
    ]
  },
  '9. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: Sayılar (Üslü-Köklü Gösterimler, Gerçek Sayı Aralıkları & Kümeler)',
      '2. Tema: Nicelikler ve Değişimler (Doğrusal & Mutlak Değer Fonksiyonları)',
      '3. Tema: Geometrik Şekiller (Üçgende Açı-Kenar & Üçgen Eşitsizliği)',
      '4. Tema: Eşlik ve Benzerlik (Tales, Öklid ve Pisagor Teoremleri)',
      '5. Tema: Algoritma ve Bilişim (Mantık Bağlaçları & Niceleyiciler)',
      '6. Tema: İstatistiksel Araştırma Süreci & Olasılık'
    ],
    Fizik: [
      'Fizik Bilimi ve Kariyer Keşfi',
      'Kuvvet ve Hareket (Skaler-Vektörel Nicelikler)',
      'Akışkanlar (Basınç, Kaldırma Kuvveti & Bernoulli)',
      'Enerji (Isı, Öz Isı, Hâl Değişimi & Isıl Denge)'
    ],
    Kimya: [
      'Etkileşim (Atom Teorileri, Orbitaller & Periyodik Tablo)',
      'Çeşitlilik (İyonik, Kovalent, Metalik Bağ & Molekül Polarlığı)',
      'Sürdürülebilirlik & Yeşil Kimya'
    ],
    Biyoloji: [
      'Yaşam (Canlıların Ortak Özellikleri, Organik Bileşikler & Enzimler)',
      'Organizasyon (Hücre Organelleri & Zardan Madde Geçişleri)'
    ],
    'Türk Dili ve Edebiyatı': [
      'Sözün İnceliği (Şiir & Ses Bilgisi)',
      'Anlam Arayışı (Hikâye & Tema)',
      'Dilin Zenginliği (Roman & Cümle Bilgisi)'
    ],
    Tarih: [
      'Geçmişin İnşa Sürecinde Tarih',
      'Eski Çağ Medeniyetleri',
      'Orta Çağ Medeniyetleri'
    ],
    Coğrafya: [
      'Coğrafyanın Doğası & Mekânsal Bilgi Teknolojileri',
      'Doğal Sistemler (Hava Olayları ve İklim)',
      'Beşerî Sistemler (Nüfus ve Yerleşme)',
      'Afetler ve Sürdürülebilir Çevre'
    ],
    'Felsefe & Din Kültürü': ['İnanç ve İbadet Esasları', 'Temel Ahlaki Değerler'],
    İngilizce: ['Studying Abroad & My Environment', 'Movies, Human in Nature & Celebrities']
  },
  '10. Sınıf (Maarif Modeli)': {
    Matematik: [
      'Dik Üçgende Trigonometri & Sinüs-Kosinüs Teoremleri',
      'Sayılar (Asal Çarpanlar, EBOB-EKOK & Bölünebilme)',
      'Karesel, Karekök, Rasyonel & Ters Fonksiyonlar',
      'Sayma (Permütasyon, Kombinasyon & Olasılık)',
      'Analitik İnceleme (Doğrunun Eğimi & Uzaklık)'
    ],
    Fizik: [
      'Sabit Hızlı ve Sabit İvmeli Hareket',
      'İş, Güç ve Mekanik Enerjinin Korunumu',
      'Elektrik Devreleri ve Ohm Yasası',
      'Dalgalar ve Deprem'
    ],
    Kimya: [
      'Kimyasal Tepkimeler, Mol Kavramı & Gaz Yasaları',
      'Çözeltiler, Derişim (Molarite) & Koligatif Özellikler'
    ],
    Biyoloji: [
      'ATP, Fotosentez, Kemosentez & Hücresel Solunum',
      'Ekoloji ve Madde Döngüleri'
    ],
    'Türk Dili ve Edebiyatı': [
      'Halk ve Divan Şiiri Gelenekleri',
      'Destan, Halk Hikâyesi ve Mesnevi',
      'Tanzimat’tan Millî Edebiyata Hikâye ve Roman'
    ],
    Tarih: [
      'Türkistan’dan Türkiye’ye (1040-1299)',
      'Beylikten Devlete Osmanlı (1299-1453)',
      'Cihan Devleti Osmanlı (1453-1683)'
    ],
    Coğrafya: [
      'Levha Tektoniği ve Yeryüzü Şekilleri',
      'Yerleşmeler ve Ekonomik Faaliyetler',
      'Afete Dirençli Yaşam Alanları'
    ],
    'Felsefe & Din Kültürü': [
      'Felsefenin Doğası, Mantık ve Safsatalar',
      'Varlık ve Bilgi Felsefesi',
      'Ahlak, Sanat, Siyaset, Din ve Bilim Felsefesi'
    ],
    İngilizce: ['School Life, Plans & Legendary Figures', 'Travel, Helpful Tips & Modern Heroes']
  },
  '11. Sınıf (Maarif Modeli)': {
    Matematik: [
      'Trigonometrik Fonksiyonlar ve Denklemler',
      'Üstel ve Logaritmik Fonksiyonlar',
      'Fonksiyonlarda Bileşke ve Dönüşümler',
      'Dörtgenler ve Özel Dörtgenler'
    ],
    Fizik: [
      'Newton Hareket Yasaları, Atışlar & Çembersel Hareket',
      'Elektrik Alan, Manyetizma ve Alternatif Akım',
      'Optik (Aynalar, Kırılma ve Mercekler)'
    ],
    Kimya: [
      'Kimyasal Tepkimelerde Enerji ve Hız',
      'Kimyasal Denge, Asit-Baz Dengesi ve Kçç'
    ],
    Biyoloji: [
      'Sinir Sistemi, Duyu Organları ve Endokrin Sistem',
      'Destek-Hareket, Dolaşım, Solunum ve Boşaltım Sistemleri'
    ],
    'Türk Dili ve Edebiyatı': [
      'Cumhuriyet Dönemi Hikâye ve Romanı',
      'Modern Tiyatro ve Eleştiri'
    ],
    Tarih: [
      'Değişen Dünyada Osmanlı (1683-1789)',
      'Dönüşüm Sürecinde Osmanlı (Tanzimat - Meşrutiyet)',
      'I. Dünya Savaşı ve Osmanlı Devleti'
    ],
    Coğrafya: [
      'Su Kaynakları ve Ekosistem',
      'Stratejik Madenler, Enerji ve Küresel Ticaret'
    ],
    'Felsefe & Din Kültürü': [
      'Çevre Sorunları ve Felsefe',
      'Teknoloji, Hayatın Anlamı ve Hukuk Felsefesi'
    ],
    İngilizce: ['Future Jobs, Hobbies & Hard Times', 'Facts about Turkey & Sports']
  },
  '12. Sınıf (Maarif Modeli / YKS)': {
    Matematik: [
      'Aritmetik ve Geometrik Diziler',
      'Polinomlar, Denklem ve Eşitsizlikler',
      'Çember, Daire ve Katı Cisimler',
      'Limit ve Süreklilik',
      'Türev ve Uygulamaları',
      'İntegral ve Alan Hesabı'
    ],
    Fizik: [
      'Tork, Denge, İtme ve Momentum',
      'Açısal Momentum ve Basit Harmonik Hareket',
      'Dalga Mekaniği ve Elektromanyetik Dalgalar',
      'Modern Fizik, Fotoelektrik Etki ve Nükleer Enerji'
    ],
    Kimya: [
      'Kimya ve Elektrik (Redoks, Piller & Elektroliz)',
      'Karbon Kimyasına Giriş ve Organik Bileşikler'
    ],
    Biyoloji: [
      'Hücre Bölünmeleri, Üreme ve Kalıtım',
      'Nükleik Asitler, Protein Sentezi ve Biyoteknoloji'
    ],
    'Türk Dili ve Edebiyatı': [
      'Paragraf ve Anlam Bilgisi (TYT)',
      'Cumhuriyet Dönemi Şiir ve Romanı (AYT)'
    ],
    Tarih: [
      'Millî Mücadele Hazırlık ve Cepheler Dönemi',
      'Atatürk İlkeleri ve İnkılapları',
      'Çağdaş Türk ve Dünya Tarihi'
    ],
    Coğrafya: [
      'Türkiye’de Toprak ve Bitki Örtüsü',
      'Küresel Ticaret, Turizm ve Çevre Politikaları'
    ],
    'Felsefe & Din Kültürü': [
      '20. Yüzyıl Çağdaş Felsefe Akımları',
      'Klasik ve Sembolik Mantık'
    ],
    İngilizce: ['Music, Friendship & Human Rights', 'Alternative Energy & Technology']
  },
  'Mezun (TYT / AYT)': {
    Matematik: [
      'TYT Temel Kavramlar & Sayı Problemleri',
      'TYT Yüzde, Karışım ve Hareket Problemleri',
      'TYT-AYT Fonksiyonlar, Polinomlar ve Parabol',
      'AYT Trigonometri, Logaritma ve Diziler',
      'AYT Limit, Türev ve İntegral'
    ],
    Fizik: [
      'TYT Madde, Isı-Sıcaklık, Optik ve Elektrik',
      'AYT Kuvvet-Hareket, Momentum ve Çembersel Hareket',
      'AYT Elektrik-Manyetizma ve Modern Fizik'
    ],
    Kimya: [
      'TYT Atom, Periyodik Sistem, Mol ve Karışımlar',
      'AYT Gazlar, Çözeltiler, Enerji-Hız-Denge',
      'AYT Elektrokimya ve Organik Kimya'
    ],
    Biyoloji: [
      'TYT Hücre, Sınıflandırma, Mitoz-Mayoz ve Kalıtım',
      'AYT İnsan Fizyolojisi (Sistemler)',
      'AYT Genden Proteine ve Fotosentez-Solunum'
    ],
    'Türk Dili ve Edebiyatı': [
      'TYT Paragraf ve Dil Bilgisi Karma',
      'AYT Divan ve Halk Edebiyatı',
      'AYT Tanzimat’tan Cumhuriyete Edebiyat'
    ],
    Tarih: [
      'TYT-AYT İslamiyet Öncesi ve Türk-İslam Tarihi',
      'TYT-AYT Osmanlı Kültür-Medeniyet ve Siyasi Tarihi',
      'TYT-AYT İnkılap Tarihi ve Atatürkçülük'
    ],
    Coğrafya: [
      'TYT Doğa-İnsan, Harita, İklim ve Nüfus',
      'AYT Türkiye Ekonomisi ve Küresel Ortam'
    ],
    'Felsefe & Din Kültürü': ['TYT-AYT Felsefe ve Mantık Karma', 'TYT-AYT Din Kültürü Karma'],
    İngilizce: ['YDT Grammar, Cloze Test & Reading Comprehension']
  }
};

// ============================================================================
// ZENGİN BRANŞ VE ZORLUK SEVİYESİ DESTEKLİ YEREL SORU VERİTABANI
// ============================================================================
const SUBJECT_QUESTION_POOL = {
  Matematik: [
    {
      id: 'MAT-1',
      difficulty: 'medium',
      subject: 'Matematik • Çarpanlar ve Katlar (EBOB - EKOK)',
      keywords: ['ebob', 'ekok', 'çarpan', 'asal', 'sayılar'],
      questionText:
        'Kenar uzunlukları 168 cm ve 99 cm olan dikdörtgen biçimindeki bir karton, kenarlarına paralel doğru parçaları çizilerek eş bölgelere ayrılmıştır. Oluşan her bölgenin kenar uzunluklarının asal çarpan sayısı 1 adet olduğuna göre elde edilen bölge sayısı en az kaçtır?',
      options: ['A) 189', 'B) 216', 'C) 231', 'D) 264'],
      correctOption: 'C) 231',
      svgVisual: `<svg viewBox="0 0 260 120" class="w-full max-w-[250px] h-auto mx-auto"><rect x="20" y="15" width="220" height="80" fill="#ecfdf5" stroke="#065f46" stroke-width="2" rx="4"/><line x1="64" y1="15" x2="64" y2="95" stroke="#059669" stroke-dasharray="4 3"/><line x1="108" y1="15" x2="108" y2="95" stroke="#059669" stroke-dasharray="4 3"/><line x1="152" y1="15" x2="152" y2="95" stroke="#059669" stroke-dasharray="4 3"/><line x1="196" y1="15" x2="196" y2="95" stroke="#059669" stroke-dasharray="4 3"/><line x1="20" y1="55" x2="240" y2="55" stroke="#059669" stroke-dasharray="4 3"/><text x="130" y="112" font-size="11" text-anchor="middle" fill="#1c1917" font-weight="bold">168 cm</text><text x="10" y="58" font-size="10" text-anchor="middle" fill="#1c1917" font-weight="bold" transform="rotate(-90 10 58)">99 cm</text></svg>`,
      distractorTrap: 'Asal çarpan sayısı 1 şartını (asal kuvvet: 8 ve 9) gözden kaçırıp klasik EBOB = 3 almak.',
      solutionSteps: '168 için tek asal çarpanlı en büyük bölen 2³ = 8, 99 için 3² = 9 seçilir. Bölge sayısı = (168/8) × (99/9) = 21 × 11 = 231 bulunur.'
    },
    {
      id: 'MAT-2',
      difficulty: 'hard',
      subject: 'Matematik • Üslü İfadeler & Bilimsel Gösterim',
      keywords: ['bilimsel', 'üslü', 'sayılar'],
      questionText:
        'Yatayda 32, dikeyde 25 eş kare modülden oluşan bir ekranda her modülde 1 saniyede 125⁵ nanojul enerji tüketen 1024 piksel vardır. Ekranın 1 saniyede tükettiği enerjinin joule cinsinden bilimsel gösterimi nedir? (1 Jul = 10⁹ nanojul)',
      options: ['A) 2,5·10⁵', 'B) 2,5·10⁷', 'C) 25·10⁶', 'D) 25·10²⁴'],
      correctOption: 'B) 2,5·10⁷',
      distractorTrap: 'C şıkkındaki 25·10⁶ ifadesi 1 ≤ a < 10 bilimsel gösterim şartını sağlamaz.',
      solutionSteps: 'Toplam enerji = 2⁵ × 5² × 2¹⁰ × 5¹⁵ = 2¹⁵ × 5¹⁷ nJ. 10⁹’a bölünce 25 × 10⁶ J = 2,5 × 10⁷ J elde edilir.'
    },
    {
      id: 'MAT-3',
      difficulty: 'easy',
      subject: 'Matematik • Kareköklü İfadeler',
      keywords: ['karekök', 'köklü', 'sayılar'],
      questionText:
        'Alanları 75 cm², 147 cm² ve 192 cm² olan üç kareden birer kenar çubuğu alınarak uç uca ekleniyor ve bir üçgen oluşturuluyor. Bu üçgenin çevresinin uzunluğu kaç santimetredir?',
      options: ['A) √1200', 'B) √1500', 'C) √1800', 'D) √2700'],
      correctOption: 'A) √1200',
      svgVisual: `<svg viewBox="0 0 280 115" class="w-full max-w-[260px] h-auto mx-auto"><rect x="15" y="45" width="38" height="38" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/><text x="34" y="68" font-size="9" text-anchor="middle" fill="#78350f" font-weight="bold">75 cm²</text><rect x="65" y="32" width="51" height="51" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/><text x="90" y="61" font-size="9" text-anchor="middle" fill="#064e3b" font-weight="bold">147 cm²</text><rect x="128" y="20" width="63" height="63" fill="#e0e7ff" stroke="#3730a3" stroke-width="1.8"/><text x="159" y="55" font-size="9" text-anchor="middle" fill="#1e1b4b" font-weight="bold">192 cm²</text><polygon points="210,83 265,83 242,30" fill="#f5f5f4" stroke="#1c1917" stroke-width="2"/><text x="238" y="102" font-size="10" text-anchor="middle" fill="#1c1917" font-weight="bold">Çevre = ?</text></svg>`,
      distractorTrap: 'Kök içlerini doğrudan toplayıp √414 işaretlemek.',
      solutionSteps: 'Kenarlar: √75 = 5√3, √147 = 7√3, √192 = 8√3. Çevre = 5√3 + 7√3 + 8√3 = 20√3 = √1200 cm.'
    },
    {
      id: 'MAT-4',
      difficulty: 'easy',
      subject: 'Matematik • Olasılık & Veri Analizi',
      keywords: ['olasılık', 'veri', 'istatistik'],
      questionText:
        '1’den 12’ye kadar numaralandırılmış özdeş kartların bulunduğu bir torbadan rastgele çekilen kartın pozitif tam sayı çarpan sayısının tek sayı olma olasılığı kaçtır?',
      options: ['A) 1/6', 'B) 1/4', 'C) 1/3', 'D) 1/2'],
      correctOption: 'B) 1/4',
      distractorTrap: 'Pozitif çarpan sayısı tek olan sayıların tam kare sayılar (1, 4, 9) olduğunu unutmak.',
      solutionSteps: 'Tam kare sayılar {1, 4, 9} toplam 3 tanedir. Olasılık = 3/12 = 1/4.'
    },
    {
      id: 'MAT-5',
      difficulty: 'medium',
      subject: 'Matematik • Mutlak Değer & Aralıklar',
      keywords: ['aralık', 'mutlak', 'nicelik', 'sayılar'],
      questionText:
        'Bir hassas üretim bandında üretilen metal çubukların boyu x cm olmak üzere, kalite kontrol onay aralığı sayı doğrusunda (2, 8) açık aralığı ile tanımlanmıştır. Bu aralığın mutlak değer eşitsizliği ile gösterimi hangisidir?',
      options: ['A) |x - 5| < 3', 'B) |x - 3| < 5', 'C) |x - 5| ≤ 3', 'D) |x + 5| < 3'],
      correctOption: 'A) |x - 5| < 3',
      distractorTrap: 'Orta nokta (5) ile yarıçapın (3) yerini karıştırmak veya açık aralıkta ≤ kullanmak.',
      solutionSteps: 'Orta nokta = (2+8)/2 = 5, yarıçap = (8-2)/2 = 3 olduğundan |x - 5| < 3 elde edilir.'
    },
    {
      id: 'MAT-6',
      difficulty: 'medium',
      subject: 'Matematik • Fonksiyonlar & Parabol',
      keywords: ['fonksiyon', 'parabol', 'karesel', 'nicelik'],
      questionText:
        'Gerçel sayılar kümesi üzerinde tanımlı g(x) = -(x - 3)² + 7 fonksiyonunun [-1, 5] kapalı aralığındaki en büyük ve en küçük değerlerinin toplamı kaçtır?',
      options: ['A) -2', 'B) 2', 'C) 7', 'D) 10'],
      correctOption: 'A) -2',
      distractorTrap: 'Tepe noktası x = 3’ün [-1, 5] aralığı içinde kaldığını gözden kaçırmak.',
      solutionSteps: 'En büyük değer tepe noktasında g(3) = 7, en küçük değer uç noktada g(-1) = -9; toplam = 7 + (-9) = -2.'
    },
    {
      id: 'MAT-7',
      difficulty: 'medium',
      subject: 'Matematik • Logaritma & Üstel Fonksiyonlar',
      keywords: ['logaritma', 'üstel', 'değişim'],
      questionText:
        'Richter ölçeğine göre depremin büyüklüğü M = log(I / I₀) ile hesaplanır. Büyüklüğü 6,4 olan bir depremin sismik dalga şiddeti, büyüklüğü 4,4 olan bir depremin şiddetinin kaç katıdır?',
      options: ['A) 2', 'B) 20', 'C) 100', 'D) 1000'],
      correctOption: 'C) 100',
      distractorTrap: 'Logaritma farkı 2 iken oranı 10² = 100 yerine 2 almak.',
      solutionSteps: 'log(I₁ / I₂) = 6,4 - 4,4 = 2 → I₁ / I₂ = 10² = 100.'
    },
    {
      id: 'MAT-8',
      difficulty: 'hard',
      subject: 'Matematik • Limit, Türev ve Süreklilik',
      keywords: ['limit', 'süreklilik', 'türev', 'integral'],
      questionText:
        'Gerçel sayılar kümesi üzerinde tanımlı f(x) = (x² - 9) / (x - 3) (x ≠ 3) fonksiyonunun x = 3 noktasında sürekli olabilmesi için f(3) kaç olmalıdır?',
      options: ['A) 0', 'B) 3', 'C) 6', 'D) 9'],
      correctOption: 'C) 6',
      distractorTrap: '0/0 belirsizliğinde çarpanlara ayırma yapmadan doğrudan tanımsızdır demek.',
      solutionSteps: 'lim(x→3) [(x-3)(x+3)/(x-3)] = lim(x→3)(x+3) = 6.'
    }
  ],
  Fizik: [
    {
      id: 'FIZ-1',
      difficulty: 'medium',
      subject: 'Fizik • Akışkanlar & Basınç',
      keywords: ['akışkan', 'bernoulli', 'basınç', 'kaldırma'],
      questionText:
        'Yatay olarak yerleştirilmiş ve kesit alanı daralan bir borudan sıkıştırılamayan ideal bir sıvı düzgün akmaktadır. Geniş bölgeden dar bölgeye geçen sıvı için hangisi doğrudur?',
      options: [
        'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
        'B) Akış sürati artar, boru çeperlerine yaptığı basınç artar.',
        'C) Akış sürati değişmez, basıncı azalır.',
        'D) Akış sürati azalır, basıncı artar.'
      ],
      correctOption: 'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
      svgVisual: `<svg viewBox="0 0 280 105" class="w-full max-w-[260px] h-auto mx-auto"><path d="M20,20 L110,20 L155,38 L255,38 L255,68 L155,68 L110,86 L20,86 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/><line x1="45" y1="53" x2="95" y2="53" stroke="#0284c7" stroke-width="2"/><polygon points="95,49 104,53 95,57" fill="#0284c7"/><line x1="175" y1="53" x2="235" y2="53" stroke="#0284c7" stroke-width="2.5"/><polygon points="235,49 244,53 235,57" fill="#0284c7"/><text x="65" y="14" font-size="10" text-anchor="middle" fill="#1c1917" font-weight="bold">Geniş Kesit (P₁)</text><text x="205" y="31" font-size="10" text-anchor="middle" fill="#1c1917" font-weight="bold">Dar Kesit (P₂)</text></svg>`,
      distractorTrap: 'Sürati artan akışkanın çeper basıncının da artacağını düşünmek.',
      solutionSteps: 'Kesit alanı daraldıkça sürat artar; Bernoulli İlkesi gereği statik basınç azalır.'
    },
    {
      id: 'FIZ-2',
      difficulty: 'hard',
      subject: 'Fizik • Elektrik ve Manyetizma',
      keywords: ['elektrik', 'manyetizma', 'transformatör', 'ohm'],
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
      difficulty: 'easy',
      subject: 'Fizik • Kuvvet ve Hareket',
      keywords: ['kuvvet', 'hareket', 'ivme', 'hız', 'newton'],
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
      difficulty: 'medium',
      subject: 'Kimya • Moleküller Arası Etkileşimler',
      keywords: ['çeşitlilik', 'hidrojen', 'kaynama', 'bağ'],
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
      difficulty: 'hard',
      subject: 'Kimya • Elektrokimya & Piller',
      keywords: ['redoks', 'galvanik', 'elektroliz', 'etkileşim'],
      questionText:
        'Standart koşullarda çalışan bir Zn-Cu galvanik pilinde Zn metalinin elektron verme eğilimi Cu metalinden büyüktür. Bu hücre çalışırken aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'A) Dış devrede elektronlar Zn elektrottan Cu elektroda doğru akar.',
        'B) Tuz köprüsündeki anyonlar Cu²⁺ iyonlarının bulunduğu kaba göç eder.',
        'C) Cu elektrodun kütlesi zamanla azalır.',
        'D) Zn elektrot katot olarak görev yapar.'
      ],
      correctOption: 'A) Dış devrede elektronlar Zn elektrottan Cu elektroda doğru akar.',
      distractorTrap: 'Anyonların katoda göç ettiğini sanmak.',
      solutionSteps: 'Aktif olan Zn anot, Cu katottur; elektronlar dış devrede anottan katoda akar.'
    }
  ],
  Biyoloji: [
    {
      id: 'BIY-1',
      difficulty: 'easy',
      subject: 'Biyoloji • Yaşam & İnorganik Bileşikler',
      keywords: ['yaşam', 'su', 'enzim', 'organik'],
      questionText:
        'Suyun öz ısısının yüksek olması ve buharlaşma ısısının fazla olması, canlılar ve ekosistemler açısından aşağıdaki sonuçlardan hangisini doğrudan sağlar?',
      options: [
        'A) Su kütlelerinin yavaş ısınıp yavaş soğuyarak canlılar için kararlı bir yaşam ortamı sunması',
        'B) Su moleküllerinin bitki ksilem borularında yer çekimine zıt yönde kesintisiz yükselmesi',
        'C) Bazı böceklerin su yüzeyinde batmadan yürüyebilmesi',
        'D) Hücre içindeki metabolik atıkların çözünerek boşaltım organlarına taşınması'
      ],
      correctOption: 'A) Su kütlelerinin yavaş ısınıp yavaş soğuyarak canlılar için kararlı bir yaşam ortamı sunması',
      distractorTrap: 'Kohezyon-adezyon ve yüzey gerilimi ile öz ısı sonuçlarını karıştırmak.',
      solutionSteps: 'Yüksek öz ısı su sıcaklığındaki ani dalgalanmaları önleyerek kararlı habitat oluşturur.'
    },
    {
      id: 'BIY-2',
      difficulty: 'medium',
      subject: 'Biyoloji • Homeostazi & Endokrin Sistem',
      keywords: ['homeostazi', 'geri bildirim', 'hipofiz', 'endokrin'],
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
    }
  ],
  'Türk Dili ve Edebiyatı': [
    {
      id: 'EDE-1',
      difficulty: 'medium',
      subject: 'Türk Dili ve Edebiyatı • Edebî Dil ve Şiir',
      keywords: ['sözün inceliği', 'imge', 'şiir', 'paragraf'],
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
      difficulty: 'easy',
      subject: 'Türk Dili ve Edebiyatı • Dede Korkut & Hikâye',
      keywords: ['dede korkut', 'destan', 'hikâye'],
      questionText:
        'Dede Korkut Hikâyeleri ile ilgili aşağıdakilerden hangisi bu eserlerin Türk edebiyatı tarihindeki yerini en doğru biçimde açıklar?',
      options: [
        'A) Destan geleneğinden halk hikâyeciliğine geçiş döneminin en önemli ürünüdür.',
        'B) Tamamı aruz ölçüsüyle ve ağır bir divan nesriyle kaleme alınmıştır.',
        'C) Tanzimat Dönemi’nde Batılı anlamda yazılan ilk yerli hikâye örnekleridir.',
        'D) Olayların tamamı Anadolu’daki yerleşik şehir yaşamını konu alır.'
      ],
      correctOption: 'A) Destan geleneğinden halk hikâyeciliğine geçiş döneminin en önemli ürünüdür.',
      distractorTrap: 'Eserin yalnızca manzum ya da yalnızca mensur olduğunu varsaymak.',
      solutionSteps: 'Nazım-nesir karışık olan Dede Korkut Hikâyeleri destandan halk hikâyesine geçiş ürünüdür.'
    }
  ],
  Tarih: [
    {
      id: 'TAR-1',
      difficulty: 'medium',
      subject: 'Tarih • Eski Çağ Medeniyetleri',
      keywords: ['tarım', 'artı ürün', 'eski çağ'],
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
      difficulty: 'easy',
      subject: 'Tarih • Osmanlı İskân ve İstimalet Politikası',
      keywords: ['iskân', 'istimalet', 'osmanlı'],
      questionText:
        'Osmanlı Devleti’nin Rumeli’de fethettiği bölgelerde uyguladığı “istimalet” (hoşgörü ve gönül alma) politikasının temel amacı nedir?',
      options: [
        'A) Bölge halkının devlete bağlılığını kazanarak fetihlerin kalıcı olmasını sağlamak',
        'B) Yerli halkın tamamını Anadolu’daki boş arazilere göç ettirmek',
        'C) Gayrimüslim tebaanın kendi inanç ve hukuk kurumlarını kapatmak',
        'D) Tımar sistemini kaldırarak tüm toprakları iltizama vermek'
      ],
      correctOption: 'A) Bölge halkının devlete bağlılığını kazanarak fetihlerin kalıcı olmasını sağlamak',
      distractorTrap: 'İskân ve istimalet politikalarının amaçlarını karıştırmak.',
      solutionSteps: 'İstimalet ile bölge halkının inanç ve can güvenliği korunarak kalıcı egemenlik sağlanmıştır.'
    }
  ],
  Coğrafya: [
    {
      id: 'COG-1',
      difficulty: 'medium',
      subject: 'Coğrafya • Afetler ve Risk Yönetimi',
      keywords: ['tehlike', 'risk', 'afet', 'deprem'],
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
      difficulty: 'medium',
      subject: 'Felsefe • Mantık ve Safsatalar',
      keywords: ['mantık', 'safsata', 'argüman'],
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
  ],
  İngilizce: [
    {
      id: 'ING-1',
      difficulty: 'medium',
      subject: 'İngilizce • Reading & Inference',
      keywords: ['reading', 'friendship', 'teen', 'grammar'],
      questionText:
        'Read the statement: "Even though Leo and Sam have completely different hobbies, they always back each other up when things get tough." Which of the following best describes their relationship?',
      options: [
        'A) They are supportive and reliable friends despite their differences.',
        'B) They argue frequently because they never share the same interests.',
        'C) They only spend time together when they have free time at school.',
        'D) They refuse to help each other in difficult situations.'
      ],
      correctOption: 'A) They are supportive and reliable friends despite their differences.',
      distractorTrap: '"Back each other up" deyiminin destek olmak anlamına geldiğini gözden kaçırmak.',
      solutionSteps: '"Back up" desteklemek anlamındadır; farklı hobilerine rağmen zor zamanlarda birbirlerine destek olurlar.'
    }
  ]
};

// ============================================================================
// ÇIKMIŞ SORU FREKANS MATRİSİ VERİTABANI
// ============================================================================
const EXAM_TOPIC_MATRIX = {
  'LGS Matematik & Fen': [
    {
      topic: 'Çarpanlar ve Katlar (EBOB - EKOK)',
      yearsAppeared: ['2018–2026'],
      totalCount: 38,
      recurringPattern: 'Eş kare parsel/etiket yerleşimi ve farklı periyotlu sistemlerin karşılaşma süresi.',
      sampleCloneQuestion:
        'Kenar uzunlukları aralarında asal üç özdeş dikdörtgenin çevreleri toplamı 84 cm ise yeni yerleşimde çevre hangisi olamaz?'
    },
    {
      topic: 'Üslü İfadeler & Bilimsel Gösterim',
      yearsAppeared: ['2018–2026'],
      totalCount: 41,
      recurringPattern: 'Birim dönüşümlü (mJ → J) bilimsel gösterim ve kâğıt katlama alan hesabı.',
      sampleCloneQuestion:
        'Saniyede 0,5·10⁵ atış yapan cihaz her atışta 16·10⁻⁴ mJ enerji aktarıyorsa 2 dakikada harcanan enerji kaç Jul’dür?'
    },
    {
      topic: 'Kareköklü İfadeler & Gerçek Sayılar',
      yearsAppeared: ['2018–2026'],
      totalCount: 44,
      recurringPattern: 'Alanı verilen karelerin birleştirilmesiyle çevre hesabı ve ardışık tam sayı aralığı.',
      sampleCloneQuestion:
        'Alanları 75 cm², 147 cm² ve 192 cm² olan üç kareden alınan birer kenar çubuğuyla oluşan üçgenin çevresi kaç cm’dir?'
    }
  ],
  'TYT Matematik': [
    {
      topic: 'Temel Kavramlar & Basamak Analizi',
      yearsAppeared: ['2018–2026'],
      totalCount: 52,
      recurringPattern: 'Günlük yaşam nesnelerinde tek-çift analizi ve basamak değeri farkı.',
      sampleCloneQuestion:
        'İki basamaklı AB sayısının sağına 3 yazılarak elde edilen sayı ilk sayıdan 408 fazla ise A + B kaçtır?'
    },
    {
      topic: 'Sayı, Yüzde & Hareket Problemleri',
      yearsAppeared: ['2018–2026'],
      totalCount: 96,
      recurringPattern: 'Kademeli tarife ücretlendirmesi ve sabit hızlı tüketim/dolum grafikleri.',
      sampleCloneQuestion:
        '75 kWh bataryalı araç saatte 15 kW, 70 kWh bataryalı araç saatte 10 kW tüketiyorsa kaç saat sonra enerjileri eşitlenir?'
    }
  ],
  'AYT Matematik': [
    {
      topic: 'Limit, Türev & İntegral',
      yearsAppeared: ['2018–2026'],
      totalCount: 74,
      recurringPattern: 'Türev grafiğinden ekstremum okuma, maksimum alan optimizasyonu ve alan hesabı.',
      sampleCloneQuestion:
        'Çevresi 48 cm olan bir dikdörtgenin alanının en büyük değeri için kısa kenarı kaç cm olmalıdır?'
    },
    {
      topic: 'Trigonometri, Logaritma & Diziler',
      yearsAppeared: ['2018–2026'],
      totalCount: 68,
      recurringPattern: 'Birim çember dönüşümleri, logaritmik ölçekli pH/deprem ve dizi ortak terimleri.',
      sampleCloneQuestion:
        'pH = -log[H⁺] formülüne göre hidrojen iyonu derişimi 100 katına çıkarılırsa pH değeri nasıl değişir?'
    }
  ]
};

function compressImageFile(file, maxWidth = 1280, quality = 0.78) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      if (!file.type?.startsWith('image/')) {
        const base64 = result.includes(',') ? result.split(',')[1] : '';
        resolve({ previewUrl: '', base64, mimeType: file.type || 'application/pdf' });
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
            mimeType: 'image/jpeg'
          });
        } else {
          resolve({
            previewUrl: result,
            base64: result.split(',')[1] || '',
            mimeType: file.type || 'image/jpeg'
          });
        }
      };
      img.onerror = () => {
        resolve({
          previewUrl: result,
          base64: result.split(',')[1] || '',
          mimeType: file.type || 'image/jpeg'
        });
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

function buildLocalQuestionsForTarget(subject, rawText, targetCount, grade, difficultyId) {
  const pool = SUBJECT_QUESTION_POOL[subject] || SUBJECT_QUESTION_POOL.Matematik;
  const queryLower = String(rawText || '').toLowerCase();
  const isHighSchool = !grade.includes('8. Sınıf');

  const diffFiltered =
    difficultyId === 'mixed'
      ? pool
      : pool.filter((q) => q.difficulty === difficultyId).length > 0
      ? pool.filter((q) => q.difficulty === difficultyId)
      : pool;

  const prioritized = [
    ...diffFiltered.filter((q) => q.keywords?.some((kw) => queryLower.includes(kw))),
    ...diffFiltered.filter((q) => !q.keywords?.some((kw) => queryLower.includes(kw)))
  ];

  const diffLabel = DIFFICULTY_OPTIONS.find((d) => d.id === difficultyId)?.label.split(' ')[0] || 'Orta';

  const result = [];
  for (let i = 0; i < targetCount; i++) {
    const base = prioritized[i % prioritized.length];
    const cycle = Math.floor(i / prioritized.length);

    let qText = base.questionText;
    let opts = [...base.options];
    let correct = base.correctOption;
    let steps = base.solutionSteps;

    if (cycle > 0 && base.id === 'MAT-4') {
      const limitN = 12 + cycle * 4;
      qText = `1’den ${limitN}’ye kadar numaralandırılmış özdeş kartların bulunduğu bir torbadan rastgele çekilen kartın pozitif tam sayı çarpan sayısının tek sayı olma olasılığı kaçtır?`;
      opts = ['A) 1/8', `B) 4/${limitN}`, 'C) 3/10', 'D) 1/2'];
      correct = `B) 4/${limitN}`;
      steps = `1–${limitN} arası tam kare sayılar (4 adet) pozitif çarpan sayısı tek olan sayılardır → 4/${limitN}.`;
    } else if (cycle > 0 && base.id === 'MAT-7') {
      const diff = 2 + cycle;
      const mag1 = (4.4 + diff).toFixed(1).replace('.', ',');
      const ratio = Math.pow(10, diff);
      qText = `Richter ölçeğine göre depremin büyüklüğü M = log(I / I₀) ile hesaplanır. Büyüklüğü ${mag1} olan bir depremin sismik dalga şiddeti, büyüklüğü 4,4 olan bir depremin şiddetinin kaç katıdır?`;
      opts = ['A) 10', 'B) 100', `C) ${ratio}`, 'D) 10000'];
      correct = `C) ${ratio}`;
      steps = `Fark ${diff} olduğu için I₁ / I₂ = 10^${diff} = ${ratio} katıdır.`;
    } else if (cycle > 0 && base.id === 'FIZ-3') {
      const force = 20 + cycle * 8;
      const acc = force / 4;
      const dist = 0.5 * acc * 9;
      qText = `Sürtünmesiz yatay düzlemde durmakta olan 4 kg kütleli bir cisme yatay doğrultuda ${force} N büyüklüğünde sabit net kuvvet 3 saniye boyunca uygulanıyor. 3. saniye sonunda cismin yer değiştirmesi kaç metredir?`;
      opts = ['A) 18', `B) ${String(dist).replace('.', ',')}`, 'C) 36', 'D) 54'];
      correct = `B) ${String(dist).replace('.', ',')}`;
      steps = `a = ${force}/4 = ${acc} m/s²; x = ½ · ${acc} · 3² = ${dist} m.`;
    } else if (cycle > 0) {
      qText = `[Soru Varyantı ${cycle + 1}] ${qText}`;
    }

    if (isHighSchool && opts.length === 4) {
      opts.push('E) Hiçbiri / Belirlenemez');
    }

    result.push({
      ...base,
      id: `${base.id}-${Date.now().toString().slice(-4)}-${i + 1}`,
      subject: `${subject} • ${base.subject.split('•')[1]?.trim() || 'Kazanım'} (${diffLabel})`,
      questionText: qText,
      options: opts,
      correctOption: correct,
      solutionSteps: steps
    });
  }
  return result;
}

export default function App() {
  // 1. ÖĞRENCİ BİLGİLERİ — TAMAMEN BOŞ BAŞLAR (MANUEL GİRİŞ ZORUNLU)
  const [studentName, setStudentName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [examGroup, setExamGroup] = useState('8. Sınıf (LGS)');
  const [selectedSubject, setSelectedSubject] = useState('Matematik');
  const [currentNetOrScore, setCurrentNetOrScore] = useState('');
  const [targetScore, setTargetScore] = useState('');

  // 2. ÇALIŞMA MODU SEÇİMİ: 'photo' | 'topic_bank' | 'net_analysis'
  const [workMode, setWorkMode] = useState('photo');
  const [difficultyLevel, setDifficultyLevel] = useState('medium');
  const [questionCount, setQuestionCount] = useState(10);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [customNotes, setCustomNotes] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);

  // KALICI ÇIKMIŞ SORU & KAYNAK PDF REFERANS HAVUZU
  const [referenceLibrary, setReferenceLibrary] = useState(() => {
    try {
      const saved = localStorage.getItem('am_ref_library_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [useReferenceBank, setUseReferenceBank] = useState(true);
  const [requireVisualQuestions, setRequireVisualQuestions] = useState(true);
  const refLibInputRef = useRef(null);

  // 3. AKTİF RAPOR & FASİKÜL — BAŞLANGIÇTA NULL (OTOMATİK SAHTE FASİKÜL GÖZÜKMEZ)
  const [activeReport, setActiveReport] = useState(null);
  const [activeTab, setActiveTab] = useState('fasikul');
  const [a4TwoColumnMode, setA4TwoColumnMode] = useState(true);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [openSolutions, setOpenSolutions] = useState({});
  const [completedBlocks, setCompletedBlocks] = useState({});

  // Etkileşimli Test Çözme & Kronometre
  const [selectedQuestionChoices, setSelectedQuestionChoices] = useState({});
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(20 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isUntimedMode, setIsUntimedMode] = useState(false);
  const [focusedQuestionIdx, setFocusedQuestionIdx] = useState(0);

  // API & Oturum
  const [customApiKey, setCustomApiKey] = useState(() => {
    try {
      return sessionStorage.getItem('am_gemini_key') || '';
    } catch (_) {
      return '';
    }
  });
  const [showApiConfig, setShowApiConfig] = useState(false);
  const [engineStatus, setEngineStatus] = useState('Hazır');
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [statusToast, setStatusToast] = useState('');
  const [profileWarning, setProfileWarning] = useState('');

  // Kayıtlı Raporlar Arşivi
  const [savedReports, setSavedReports] = useState(() => {
    try {
      const saved = localStorage.getItem('am_saved_reports_clean_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);

  // Kalem İzi Bilişsel Koçu
  const [coachQuestion, setCoachQuestion] = useState('');
  const [scratchImage, setScratchImage] = useState(null);
  const [coachMessages, setCoachMessages] = useState([
    {
      role: 'system',
      text: 'Çözemediğin soruyu veya takıldığın işlem adımını yaz ya da çözüm kâğıdının fotoğrafını yükle; nerede hata yaptığını adım adım açıklayayım.'
    }
  ]);
  const [isCoachThinking, setIsCoachThinking] = useState(false);

  // Konu Frekans Arşivi
  const [selectedMatrixExam, setSelectedMatrixExam] = useState('LGS Matematik & Fen');
  const [matrixSearch, setMatrixSearch] = useState('');

  // Kurum & Koç Paneli (Boş Başlar)
  const [coachStudents, setCoachStudents] = useState([]);
  const [newStudentForm, setNewStudentForm] = useState({
    name: '',
    school: '',
    grade: '8. Sınıf (LGS)',
    subject: 'Matematik',
    lastNet: '',
    weakTopics: ''
  });
  const [showAddStudentForm, setShowAddStudentForm] = useState(false);

  const fileInputRef = useRef(null);
  const scratchInputRef = useRef(null);
  const questionCardRefs = useRef([]);
  const pdfSheetRef = useRef(null);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  const notify = (msg) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(''), 3500);
  };

  useEffect(() => {
    try {
      localStorage.setItem('am_saved_reports_clean_v1', JSON.stringify(savedReports));
    } catch (_) {}
  }, [savedReports]);

  useEffect(() => {
    try {
      localStorage.setItem('am_ref_library_v1', JSON.stringify(referenceLibrary));
    } catch (_) {}
  }, [referenceLibrary]);

  useEffect(() => {
    let mounted = true;
    fetch('/api/analyze')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!mounted) return;
        if (data?.configured) {
          setEngineStatus('Canlı AI Aktif');
        } else {
          setEngineStatus(customApiKey.trim() ? 'Oturum AI Aktif' : 'Yerel & AI Hazır');
        }
      })
      .catch(() => {
        if (mounted) {
          setEngineStatus(customApiKey.trim() ? 'Oturum AI Aktif' : 'Yerel & AI Hazır');
        }
      });
    return () => {
      mounted = false;
    };
  }, [customApiKey]);

  useEffect(() => {
    if (!isTimerRunning || isUntimedMode) return undefined;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning, isUntimedMode]);

  const handleApiKeyChange = (val) => {
    setCustomApiKey(val);
    try {
      if (val.trim()) sessionStorage.setItem('am_gemini_key', val.trim());
      else sessionStorage.removeItem('am_gemini_key');
    } catch (_) {}
  };

  const verifyAndSaveApiKey = async () => {
    const trimmed = customApiKey.trim();
    if (!trimmed) {
      setShowApiConfig(false);
      setEngineStatus('Yerel & AI Hazır');
      notify('API anahtarı temizlendi.');
      return;
    }
    setIsTestingKey(true);
    try {
      const res = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': trimmed
          },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: 'Tek kelime yanıt ver: HAZIR' }] }]
          })
        }
      );
      if (res.ok) {
        setEngineStatus('Gemini AI Aktif ✓');
        setShowApiConfig(false);
        notify('API anahtarı doğrulandı! Fotoğraflardan birebir hata analizi ve ikiz soru üretimi aktif.');
      } else {
        const errData = await res.json().catch(() => ({}));
        notify('Anahtar doğrulanamadı: ' + (errData?.error?.message || 'Lütfen anahtarınızı kontrol edin.'));
      }
    } catch (_) {
      notify('Bağlantı testi sırasında ağ hatası oluştu.');
    } finally {
      setIsTestingKey(false);
    }
  };

  const callGeminiSecure = async ({ parts, systemInstruction, responseMimeType }) => {
    const payload = {
      contents: [{ role: 'user', parts }],
      ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
      ...(responseMimeType
        ? { generationConfig: { responseMimeType, temperature: 0.75 } }
        : { generationConfig: { temperature: 0.7 } })
    };

    try {
      const serverRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (serverRes.ok) {
        const sData = await serverRes.json();
        if (sData?.text) {
          setEngineStatus('Canlı AI Aktif');
          return { text: sData.text, error: null };
        }
      } else {
        const errObj = await serverRes.json().catch(() => ({}));
        const serverErr = errObj?.error || `Sunucu Hatası (${serverRes.status})`;
        if (!customApiKey.trim()) {
          return { text: null, error: serverErr };
        }
      }
    } catch (e) {
      if (!customApiKey.trim()) {
        return { text: null, error: 'Sunucu uç noktasına (/api/analyze) ulaşılamadı.' };
      }
    }

    const key = customApiKey.trim();
    if (!key) return { text: null, error: 'API anahtarı bulunamadı.' };

    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': key
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (text) {
          setEngineStatus('Gemini AI Aktif ✓');
          return { text, error: null };
        }
      } else {
        const errData = await res.json().catch(() => ({}));
        return { text: null, error: errData?.error?.message || `Google API Hatası (${res.status})` };
      }
    } catch (err) {
      return { text: null, error: 'Ağ bağlantı hatası: ' + err.message };
    }

    return { text: null, error: 'Yapay zekâdan yanıt alınamadı.' };
  };

  const handleMultiFileUpload = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 5);
    if (!files.length) return;
    notify('Fotoğraflar hazırlanıyor...');
    for (const file of files) {
      const compressed = await compressImageFile(file);
      setUploadedFiles((prev) => [
        ...prev.slice(0, 4),
        {
          id: `${Date.now()}-${Math.random()}`,
          name: file.name,
          mimeType: compressed.mimeType,
          previewUrl: compressed.previewUrl,
          base64: compressed.base64
        }
      ]);
    }
    notify(`${files.length} adet test/deneme görüntüsü eklendi.`);
    e.target.value = '';
  };

  const handleReferenceLibraryUpload = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    if (!files.length) return;
    notify('Çıkmış soru / kaynak PDF referans havuzuna işleniyor...');
    for (const file of files) {
      const compressed = await compressImageFile(file, 1024, 0.72);
      setReferenceLibrary((prev) => [
        {
          id: `ref-${Date.now()}-${Math.random()}`,
          name: file.name,
          subject: selectedSubject,
          grade: examGroup,
          addedAt: new Date().toLocaleDateString('tr-TR'),
          mimeType: compressed.mimeType,
          base64: compressed.base64
        },
        ...prev.slice(0, 5)
      ]);
    }
    notify(`${files.length} kaynak dosya kalıcı referans havuzuna kaydedildi!`);
    e.target.value = '';
  };

  const toggleTopicSelection = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  // ============================================================================
  // ZORUNLU ÖĞRENCİ BİLGİSİ KONTROLÜ + KİŞİYE ÖZEL ANALİZ & TEST ÜRETİMİ
  // ============================================================================
  const validateStudentProfile = () => {
    if (!studentName.trim()) {
      setProfileWarning('Lütfen analiz başlatmadan önce Öğrenci Adı Soyadı alanını doldurun.');
      notify('Eksik bilgi: Öğrenci Adı Soyadı zorunludur.');
      return false;
    }
    if (!schoolName.trim()) {
      setProfileWarning('Lütfen Okul / Kurum adı alanını doldurun (PDF kapağına basılacaktır).');
      notify('Eksik bilgi: Okul / Kurum adı zorunludur.');
      return false;
    }
    setProfileWarning('');
    return true;
  };

  const runPersonalizedGeneration = async () => {
    if (!validateStudentProfile()) return;

    if (workMode === 'photo' && uploadedFiles.length === 0 && !customNotes.trim()) {
      notify('Lütfen yanlış yaptığınız test/deneme fotoğrafını yükleyin veya soruyu/konuyu yazın.');
      return;
    }

    if (workMode === 'topic_bank' && selectedTopics.length === 0 && !customNotes.trim()) {
      notify('Lütfen listeden en az 1 konu seçin veya özel konu başlığı yazın.');
      return;
    }

    if (workMode === 'net_analysis' && !currentNetOrScore.trim() && selectedTopics.length === 0 && !customNotes.trim()) {
      notify('Lütfen mevcut net/puan bilginizi ve eksik olduğunuz konuları girin.');
      return;
    }

    setIsAnalyzing(true);
    const diffObj = DIFFICULTY_OPTIONS.find((d) => d.id === difficultyLevel) || DIFFICULTY_OPTIONS[1];
    const optionCountRule = examGroup.includes('8. Sınıf') ? '4 şıklı (A, B, C, D)' : '5 şıklı (A, B, C, D, E)';
    const topicSummary = selectedTopics.length > 0 ? selectedTopics.join(', ') : customNotes || selectedSubject;
    const targetQCount = Number(questionCount) || 10;

    try {
      const imageParts =
        workMode === 'photo'
          ? uploadedFiles
              .filter((f) => f.base64)
              .map((f) => ({ inlineData: { mimeType: f.mimeType, data: f.base64 } }))
          : [];

      const activeRefs = useReferenceBank
        ? referenceLibrary.filter((r) => r.base64).slice(0, 2)
        : [];
      const refImageParts = activeRefs.map((r) => ({
        inlineData: { mimeType: r.mimeType, data: r.base64 }
      }));

      const prompt = `Sen MEB (LGS) ve ÖSYM (TYT/AYT) düzeyinde yeni nesil, bağlam temelli ve şekilli soru yazan baş ölçme-değerlendirme uzmanısın.
Öğrenci Bilgileri: Ad Soyad: ${studentName.trim()}, Okul: ${schoolName.trim()}, Mevcut Puan/Net: ${currentNetOrScore || 'Belirtilmedi'}, Hedef: ${targetScore || 'Belirtilmedi'}.
Çalışma Modu: ${
        workMode === 'photo'
          ? 'Test/Deneme Fotoğrafı Hata Analizi + İkiz Soru Fasikülü'
          : workMode === 'topic_bank'
          ? 'İsteğe Bağlı Konu & Zorluk Seviyesi Seçimli Özel Test Üretimi'
          : 'Deneme Net & Eksik Kazanım Analizi + Telafi Fasikülü'
      }.
Seçilen Konular: ${topicSummary}.
Öğrenci Notu / Yanlış Detayı: "${customNotes}".
Zorluk Seviyesi: ${diffObj.label}.
Soru Sayısı: TAM OLARAK ${targetQCount} ADET, ${optionCountRule}.

YENİ NESİL & BAĞLAM TEMELLİ SORU KALİTE STANDARTLARI (ZORUNLU):
1) ASLA ezberci, tek işlemli, sade "x kaçtır?" tarzı basit okul alıştırması yazma! Her soruyu gerçek yaşam senaryosu, deney düzeneği, veri tablosu, grafik yorumu, geometrik yerleşim veya çok adımlı akıl yürütme (MEB örnek soruları / ÖSYM yeni nesil tarzı) üzerine kurgula.
2) ${
        requireVisualQuestions
          ? 'GÖRSELLİ / ŞEKİLLİ SORU ZORUNLULUĞU: Soruların en az %70’inde "svgVisual" alanına sorunun çözümü için gerekli olan temiz, anlaşılır, eksiksiz bir SVG çizimi (<svg viewBox="0 0 280 130">...</svg>) üret! Geometri şekli, parsel planı, sütun/çizgi grafiği, deney düzeneği, devre şeması, sayı doğrusu veya tablo çizimi yap; etiketleri net ve okunur yerleştir.'
          : 'Gerekli sorularda "svgVisual" alanına temiz bir SVG diyagramı veya tablo ekle.'
      }
3) ${
        activeRefs.length > 0
          ? `KAYNAK PDF / ÇIKMIŞ SORU REFERANSI: Ekte gönderilen referans kaynak dosyalarındaki (${activeRefs
              .map((r) => r.name)
              .join(', ')}) soru kurgusunu, görsel dilini ve zorluk çıtasını birebir model alarak benzer kalitede özgün sorular üret.`
          : ''
      }
4) BİÇİM KURALI: Sorularda, şıklarda ve çözümlerde ASLA $, $$, \\frac, \\sqrt, \\cdot, \\times, ^{} gibi ham LaTeX kodları kullanma! Düz okunur Türkçe matematik/fen sembolleri kullan (√3, 2⁵, 10⁷, 3/4, ×, ·, ≤, ≥, °).

${
  imageParts.length > 0
    ? `FOTOĞRAF ANALİZİ GÖREVİ:
1) Ekteki hatalı test fotoğraf(lar)ındaki soruları oku.
2) "mistakeBreakdown" dizisine her hatalı/boş soru için: sorunun hangi konuya ait olduğunu, öğrencinin tam olarak NEREDE ve NEDEN hata yaptığını ("whyWrong") ve doğru çözüm stratejisini ("howToFix") açıkla.
3) Bu hatalı soruların birebir mantığında ama sayıları, görseli ve senaryosu yenilenmiş ${targetQCount} adet ÖZGÜN YENİ NESİL İKİZ SORU üret.`
    : `KONU & EKSİK ANALİZİ GÖREVİ:
1) Seçilen konular (${topicSummary}) ve zorluk seviyesine (${diffObj.label}) uygun olarak öğrencinin gelişim planını ("gapAnalysis") ve kritik tuzak noktalarını ("mistakeBreakdown") hazırla.
2) Tam olarak ${targetQCount} adet yeni nesil, bağlam temelli, şekilli/grafikli çoktan seçmeli soru üret.`
}

SADECE aşağıdaki geçerli JSON formatında yanıt ver:
{
  "studentSummary": {
    "currentNet": "${currentNetOrScore || 'Belirtilmedi'}",
    "targetNet": "${targetScore || 'Belirtilmedi'}",
    "gapAnalysis": "Öğrenciye özel detaylı analiz ve çalışma tavsiyesi...",
    "priorityTopics": ["Öncelikli Konu 1", "Öncelikli Konu 2", "Öncelikli Konu 3"]
  },
  "mistakeBreakdown": [
    {
      "questionRef": "Soru / Kazanım Başlığı",
      "whyWrong": "Yapılan hatanın veya eksik bilginin net açıklaması",
      "howToFix": "Doğru çözüm yöntemi ve dikkat edilmesi gereken kural"
    }
  ],
  "twinQuestions": [
    {
      "id": "Q-1",
      "subject": "${selectedSubject} • Kazanım (${diffObj.label.split(' ')[0]})",
      "svgVisual": "<svg viewBox='0 0 280 120'>...</svg>",
      "questionText": "Bağlam temelli yeni nesil soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctOption": "B) ...",
      "distractorTrap": "Bu sorudaki en yaygın çeldirici hatası",
      "solutionSteps": "Adım adım anlaşılır çözüm açıklaması"
    }
  ]
}`;

      const aiResponse = await callGeminiSecure({
        parts: [{ text: prompt }, ...imageParts, ...refImageParts],
        responseMimeType: 'application/json'
      });

      const rawText = aiResponse?.text || null;
      const aiError = aiResponse?.error || null;

      let nextReport = null;
      let usedAI = false;

      if (rawText) {
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (Array.isArray(parsed.twinQuestions) && parsed.twinQuestions.length > 0) {
            const letters = ['A', 'B', 'C', 'D', 'E'];
            const normalizedQuestions = parsed.twinQuestions.map((q, idx) => ({
              ...q,
              id: q.id || `AI-${Date.now()}-${idx + 1}`,
              subject: cleanMathFormatting(q.subject || `${selectedSubject} • Kazanım`),
              svgVisual: typeof q.svgVisual === 'string' && q.svgVisual.includes('<svg') ? q.svgVisual : '',
              questionText: cleanMathFormatting(q.questionText || ''),
              options: (q.options || []).map((opt, oIdx) => {
                const cleanedOpt = cleanMathFormatting(opt);
                return /^[A-E]\)/.test(cleanedOpt.trim()) ? cleanedOpt : `${letters[oIdx] || 'A'}) ${cleanedOpt}`;
              }),
              correctOption: cleanMathFormatting(q.correctOption || ''),
              distractorTrap: cleanMathFormatting(q.distractorTrap || ''),
              solutionSteps: cleanMathFormatting(q.solutionSteps || '')
            }));

            nextReport = {
              createdAt: new Date().toLocaleDateString('tr-TR'),
              studentName: studentName.trim(),
              schoolName: schoolName.trim(),
              examGroup,
              selectedSubject,
              difficultyLabel: diffObj.label,
              workMode,
              studentSummary: {
                currentNet: currentNetOrScore || 'Belirtilmedi',
                targetNet: targetScore || 'Belirtilmedi',
                gapAnalysis: cleanMathFormatting(parsed.studentSummary?.gapAnalysis || ''),
                priorityTopics: (parsed.studentSummary?.priorityTopics || selectedTopics).slice(0, 4)
              },
              mistakeBreakdown: Array.isArray(parsed.mistakeBreakdown)
                ? parsed.mistakeBreakdown.map((m) => ({
                    questionRef: cleanMathFormatting(m.questionRef || 'Kazanım Analizi'),
                    whyWrong: cleanMathFormatting(m.whyWrong || ''),
                    howToFix: cleanMathFormatting(m.howToFix || '')
                  }))
                : [],
              twinQuestions: normalizedQuestions,
              weeklyPlan: buildWeeklyPlan(selectedSubject, selectedTopics.length > 0 ? selectedTopics : [selectedSubject])
            };
            usedAI = true;
          }
        }
      }

      if (!nextReport) {
        // FOTOĞRAF MODUNDA ASLA SAHTE/OTOMATİK SORU ÜRETME — GERÇEK HATAYI GÖSTER!
        if (workMode === 'photo' && imageParts.length > 0) {
          setProfileWarning(
            `Fotoğraf okunamadı! Sebep: ${
              aiError || 'Vercel sunucusunda /api/analyze.js dosyası bulunamadı veya GEMINI_API_KEY geçersiz.'
            } — Hemen test etmek için sağ üstteki "API Anahtarı" butonuna AIzaSy... anahtarınızı girip deneyebilirsiniz.`
          );
          notify('Fotoğraf AI bağlantısı başarısız oldu, detay ekranda gösterildi.');
          return;
        }

        const localQuestions = buildLocalQuestionsForTarget(
          selectedSubject,
          topicSummary,
          targetQCount,
          examGroup,
          difficultyLevel
        );

        const fallbackMistakes =
          workMode === 'photo'
            ? [
                {
                  questionRef: `${selectedSubject} • Yüklenen Test Görüntüsü Analizi`,
                  whyWrong:
                    customNotes.trim() ||
                    'Soru kökündeki sınırlayıcı ifadeler (en az, en çok, değildir) ve birim dönüşümü adımlarında işlem/dikkat hatası tespit edildi.',
                  howToFix:
                    'Önce verilenleri ve istenen birimi altını çizerek yazın; ardından aşağıdaki ikiz soruları adım adım çözerek pekiştirin.'
                }
              ]
            : [
                {
                  questionRef: `${selectedSubject} • ${topicSummary}`,
                  whyWrong: `Seçilen "${diffObj.label}" düzeyinde en sık yapılan hata: kavram tanımını eksik yorumlamak ve çeldirici şıklara erken yönelmektir.`,
                  howToFix:
                    'Her sorunun altındaki "Çözümü Gör" butonundan adım adım çözüm yolunu inceleyerek eksik noktaları kapatabilirsiniz.'
                }
              ];

        nextReport = {
          createdAt: new Date().toLocaleDateString('tr-TR'),
          studentName: studentName.trim(),
          schoolName: schoolName.trim(),
          examGroup,
          selectedSubject,
          difficultyLabel: diffObj.label,
          workMode,
          studentSummary: {
            currentNet: currentNetOrScore || 'Belirtilmedi',
            targetNet: targetScore || 'Belirtilmedi',
            gapAnalysis: `${studentName.trim()} (${schoolName.trim()}) için ${examGroup} • ${selectedSubject} dersinde "${diffObj.label}" seviyesinde ${localQuestions.length} soruluk kişiselleştirilmiş çalışma fasikülü ve analiz raporu hazırlandı.`,
            priorityTopics: selectedTopics.length > 0 ? selectedTopics.slice(0, 4) : [selectedSubject]
          },
          mistakeBreakdown: fallbackMistakes,
          twinQuestions: localQuestions,
          weeklyPlan: buildWeeklyPlan(selectedSubject, selectedTopics.length > 0 ? selectedTopics : [selectedSubject])
        };
      }

      setActiveReport(nextReport);
      setSelectedQuestionChoices({});
      setOpenSolutions({});
      setFocusedQuestionIdx(0);
      setIsExamSubmitted(false);
      setShowAnswerKey(false);
      setTimerSeconds(nextReport.twinQuestions.length * 120);
      setActiveTab('fasikul');

      setSavedReports((prev) => [
        {
          id: `rep-${Date.now()}`,
          studentName: nextReport.studentName,
          schoolName: nextReport.schoolName,
          examGroup: `${examGroup} • ${selectedSubject}`,
          date: nextReport.createdAt,
          summary: `${nextReport.twinQuestions.length} Soru (${diffObj.label.split(' ')[0]})`,
          report: nextReport
        },
        ...prev
      ]);

      notify(
        usedAI
          ? `Yapay zekâ analizi tamamladı! ${nextReport.twinQuestions.length} özgün soru ve hata raporu hazır.`
          : `${nextReport.twinQuestions.length} soruluk kişiye özel fasikül ve analiz raporu oluşturuldu.`
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  function buildWeeklyPlan(subject, topics) {
    const t1 = topics[0] || subject;
    const t2 = topics[1] || `${subject} Karma Tekrar`;
    return [
      {
        day: '1. Gün • Hata Analizi & İkiz Fasikül',
        focus: t1,
        blocks: [
          { time: '45 Dk', task: `${subject}: Hata yapılan soruların nedenlerini incele ve çözümleri tekrar yaz`, type: 'Analiz' },
          { time: '50 Dk', task: `Oluşturulan kişiye özel ikiz fasikülü süre tutarak çöz`, type: 'Pratik' }
        ]
      },
      {
        day: '3. Gün • 1. Aralıklı Tekrar',
        focus: t2,
        blocks: [
          { time: '40 Dk', task: `1. gün yanlış yapılan soruların boş halini yeniden çöz`, type: '1-3-7 Tekrar' },
          { time: '45 Dk', task: `${t2} konusundan orta-zor seviye tarama testi`, type: 'Tarama' }
        ]
      },
      {
        day: '7. Gün • Haftalık Kapanış Değerlendirmesi',
        focus: `${subject} Genel Pekiştirme`,
        blocks: [
          { time: '60 Dk', task: `İndirilen A4 PDF fasikül üzerinden genel tekrar sınavı`, type: 'Deneme' },
          { time: '20 Dk', task: `Yeni net/puan durumunu sisteme girerek gelişim raporu al`, type: 'Rapor' }
        ]
      }
    ];
  }

  // ============================================================================
  // DOĞRUDAN GERÇEK PDF İNDİRME (HEM FASİKÜL HEM ANALİZ RAPORU)
  // ============================================================================
  const handleDownloadDirectPdf = async (mode = 'fasikul') => {
    if (!activeReport) return;
    setActiveTab(mode);
    const prevAns = showAnswerKey;
    setShowAnswerKey(true);
    setIsDownloadingPdf(true);
    notify('PDF belgesi hazırlanıyor, lütfen bekleyin...');

    setTimeout(async () => {
      try {
        if (!window.html2pdf) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }

        const element = pdfSheetRef.current;
        if (element && window.html2pdf) {
          const cleanName = activeReport.studentName.replace(/\s+/g, '_');
          const cleanSubj = activeReport.selectedSubject.replace(/\s+/g, '_');
          const suffix = mode === 'analiz' ? 'Hata_Analiz_Raporu' : 'Kisiye_Ozel_Fasikul';
          const fileName = `${cleanName}_${cleanSubj}_${suffix}.pdf`;

          await window
            .html2pdf()
            .set({
              margin: [8, 8, 8, 8],
              filename: fileName,
              image: { type: 'jpeg', quality: 0.96 },
              html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
              jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            })
            .from(element)
            .save();
          notify(`"${fileName}" cihazınıza indirildi!`);
        } else {
          window.print();
        }
      } catch (_) {
        window.print();
      } finally {
        setShowAnswerKey(prevAns);
        setIsDownloadingPdf(false);
      }
    }, 180);
  };

  const handleSelectOption = (questionId, optionText) => {
    if (isExamSubmitted) return;
    setSelectedQuestionChoices((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === optionText ? '' : optionText
    }));
  };

  const handleGradeExam = () => {
    setIsExamSubmitted(true);
    setIsTimerRunning(false);
    setShowAnswerKey(true);
    notify('Test değerlendirildi! Doğru/yanlış dağılımın ve çözümler açıldı.');
  };

  const handleResetExam = () => {
    setSelectedQuestionChoices({});
    setIsExamSubmitted(false);
    setShowAnswerKey(false);
    setFocusedQuestionIdx(0);
    if (activeReport) {
      setTimerSeconds(activeReport.twinQuestions.length * 120);
    }
    setIsTimerRunning(false);
    notify('Test sıfırlandı, yeniden çözebilirsin.');
  };

  const handleCoachSend = async (e) => {
    e.preventDefault();
    if (!coachQuestion.trim() && !scratchImage) return;
    const userMsg = coachQuestion.trim() || 'Yüklediğim soru/çözüm fotoğrafını inceleyip hatamı açıklar mısın?';
    setCoachMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setCoachQuestion('');
    setIsCoachThinking(true);

    try {
      const parts = [{ text: `Öğrencinin sorusu/çözüm adımı: ${userMsg}` }];
      if (scratchImage?.base64) {
        parts.push({ inlineData: { mimeType: scratchImage.mimeType, data: scratchImage.base64 } });
      }
      const aiReplyObj = await callGeminiSecure({
        systemInstruction: `Sen sabırlı ve açıklayıcı bir ${examGroup} ${selectedSubject} öğretmenisin. Öğrencinin yüklediği soruyu veya çözüm adımını incele; nerede hata yaptığını net şekilde açıkla ve doğru çözüm adımlarını göster. Yanıtında $, \\frac, \\sqrt gibi LaTeX kodları kullanma; düz Türkçe matematik simgeleri yaz.`,
        parts
      });

      const reply = cleanMathFormatting(
        aiReplyObj?.text ||
          `AI Bağlantı Uyarısı (${aiReplyObj?.error || 'Anahtar eksik'}): Sağ üstteki "API Anahtarı" bölümünden AIzaSy... anahtarınızı girdiğinizde yüklediğiniz fotoğraf doğrudan okunacaktır.`
      );

      setCoachMessages((prev) => [...prev, { role: 'system', text: reply }]);
      setScratchImage(null);
    } finally {
      setIsCoachThinking(false);
    }
  };

  const handleAddCoachStudent = (e) => {
    e.preventDefault();
    if (!newStudentForm.name.trim()) return;
    setCoachStudents((prev) => [
      {
        id: `stu-${Date.now()}`,
        name: newStudentForm.name.trim(),
        school: newStudentForm.school.trim() || 'Belirtilmedi',
        grade: newStudentForm.grade,
        subject: newStudentForm.subject,
        lastNet: newStudentForm.lastNet || 'Yeni Kayıt',
        weakTopics: newStudentForm.weakTopics || 'Konu Seçilecek'
      },
      ...prev
    ]);
    setNewStudentForm({
      name: '',
      school: '',
      grade: '8. Sınıf (LGS)',
      subject: 'Matematik',
      lastNet: '',
      weakTopics: ''
    });
    setShowAddStudentForm(false);
    notify('Öğrenci listeye eklendi.');
  };

  const loadStudentToForm = (stu) => {
    setStudentName(stu.name);
    setSchoolName(stu.school);
    setExamGroup(stu.grade);
    setSelectedSubject(stu.subject);
    setCurrentNetOrScore(stu.lastNet);
    setCustomNotes(stu.weakTopics);
    setActiveReport(null);
    document.getElementById('calisma-alani')?.scrollIntoView({ behavior: 'smooth' });
    notify(`${stu.name} bilgileri forma aktarıldı. Şimdi mod seçip analiz başlatabilirsiniz.`);
  };

  const currentCurriculumTopics = CURRICULUM_CATALOG[examGroup]?.[selectedSubject] || [];
  const isHighSchoolGrade = !examGroup.includes('8. Sınıf');
  const optikLetters = isHighSchoolGrade ? ['A', 'B', 'C', 'D', 'E'] : ['A', 'B', 'C', 'D'];

  const totalQ = activeReport?.twinQuestions?.length || 0;
  const answeredCount = activeReport
    ? activeReport.twinQuestions.filter((q) => Boolean(selectedQuestionChoices[q.id])).length
    : 0;
  const correctCount = activeReport
    ? activeReport.twinQuestions.filter(
        (q) => selectedQuestionChoices[q.id] && selectedQuestionChoices[q.id] === q.correctOption
      ).length
    : 0;
  const wrongCount = Math.max(0, answeredCount - correctCount);
  const calculatedNet = (correctCount - wrongCount * (isHighSchoolGrade ? 0.25 : 0.33)).toFixed(2);

  const formattedTimer = isUntimedMode
    ? 'Süresiz'
    : `${String(Math.floor(timerSeconds / 60)).padStart(2, '0')}:${String(timerSeconds % 60).padStart(2, '0')}`;

  const filteredMatrixTopics = (EXAM_TOPIC_MATRIX[selectedMatrixExam] || []).filter((item) =>
    item.topic.toLowerCase().includes(matrixSearch.toLowerCase())
  );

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

      {/* BİLDİRİM BANDI */}
      {statusToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-stone-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg border border-stone-700 flex items-center gap-2 no-print">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{statusToast}</span>
        </div>
      )}

      {/* =====================================================================
          1. ÜST MENÜ
      ===================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-stone-900 flex items-center justify-center text-emerald-400">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-stone-900">AnalizMatik</span>
              <span className="hidden sm:inline-block ml-2 text-[11px] text-stone-500 font-medium">
                Kişiye Özel Hata Analizi & Soru Üretici
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-stone-600">
            <a href="#calisma-alani" className="hover:text-stone-900 transition-colors">
              Analiz & Test Üret
            </a>
            <a href="#soru-kocu" className="hover:text-stone-900 transition-colors">
              Soru Çözüm Koçu
            </a>
            <a href="#konu-arsivi" className="hover:text-stone-900 transition-colors">
              Konu Arşivi
            </a>
            <a href="#ogrenci-takip" className="hover:text-stone-900 transition-colors">
              Öğrenci Takip
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{engineStatus}</span>
            </span>

            <button
              type="button"
              onClick={() => setShowApiConfig(!showApiConfig)}
              title="Gemini API Anahtarı Ayarla"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                customApiKey
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">API Anahtarı</span>
            </button>

            <button
              type="button"
              onClick={() => setHistoryDrawerOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-1.5"
            >
              <History className="w-3.5 h-3.5" />
              <span>Geçmiş ({savedReports.length})</span>
            </button>
          </div>
        </div>

        {showApiConfig && (
          <div className="bg-stone-900 text-white py-3 px-4">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
              <span className="text-stone-300">
                Google Gemini API Anahtarınız — Fotoğraflardan birebir soru okumak için kullanın:
              </span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="password"
                  value={customApiKey}
                  onChange={(e) => handleApiKeyChange(e.target.value)}
                  placeholder="API anahtarınızı yapıştırın"
                  className="px-3 py-1.5 rounded bg-stone-800 border border-stone-700 text-white w-full sm:w-64 outline-none"
                />
                <button
                  type="button"
                  disabled={isTestingKey}
                  onClick={verifyAndSaveApiKey}
                  className="px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 font-semibold whitespace-nowrap"
                >
                  {isTestingKey ? 'Test Ediliyor...' : 'Doğrula & Kaydet'}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. ANA ÇALIŞMA ALANI (BOŞ ÖĞRENCİ FORMU + 3 ÇALIŞMA MODU + SONUÇ)
      ===================================================================== */}
      <section id="calisma-alani" className="py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl no-print">
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Kişiye Özel Hata Analizi & Soru / Fasikül Üretimi
            </h1>
            <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">
              Önce kendi bilgilerinizi doldurun; ardından ister hatalı test fotoğrafı yükleyerek <strong>neden yanlış yaptığınızı öğrenip ikiz fasikül üretin</strong>, ister istediğiniz ders ve konudan <strong>zorluk seviyesi seçerek</strong> yeni test oluşturun.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* SOL PANEL: ADIM 1 (ÖĞRENCİ BİLGİLERİ) + ADIM 2 (MOD & İÇERİK) */}
            <div className="lg:col-span-5 space-y-5 no-print">
              {/* ADIM 1: MANUEL ÖĞRENCİ PROFİLİ (TAMAMEN BOŞ BAŞLAR) */}
              <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-3.5">
                <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-stone-900 text-white text-[11px] font-bold flex items-center justify-center">
                      1
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-800">
                      Öğrenci Bilgileri (Zorunlu)
                    </span>
                  </div>
                  {(studentName || schoolName || currentNetOrScore || targetScore) && (
                    <button
                      type="button"
                      onClick={() => {
                        setStudentName('');
                        setSchoolName('');
                        setCurrentNetOrScore('');
                        setTargetScore('');
                        setProfileWarning('');
                      }}
                      className="text-[11px] text-stone-400 hover:text-rose-600 font-semibold"
                    >
                      Bilgileri Temizle
                    </button>
                  )}
                </div>

                {profileWarning && (
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{profileWarning}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Öğrenci Adı Soyadı <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Adınız ve Soyadınız"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs outline-none focus:border-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Okul / Kurum Adı <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="Okulunuzun adı"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs outline-none focus:border-stone-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Mevcut Net / Puan (İsteğe Bağlı)
                    </label>
                    <input
                      type="text"
                      value={currentNetOrScore}
                      onChange={(e) => setCurrentNetOrScore(e.target.value)}
                      placeholder="Örn: 64,5 Net veya 390 Puan"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs outline-none focus:border-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Hedef Net / Okul (İsteğe Bağlı)
                    </label>
                    <input
                      type="text"
                      value={targetScore}
                      onChange={(e) => setTargetScore(e.target.value)}
                      placeholder="Örn: 85 Net / Fen Lisesi"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs outline-none focus:border-stone-900"
                    />
                  </div>
                </div>
              </div>

              {/* ADIM 2: ÇALIŞMA MODU, DERS, KONU VE SEVİYE SEÇİMİ */}
              <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
                <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-700 text-white text-[11px] font-bold flex items-center justify-center">
                    2
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-800">
                    Analiz veya Soru Üretim Yöntemi Seçin
                  </span>
                </div>

                {/* 3 MOD BUTONU */}
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-stone-100">
                  <button
                    type="button"
                    onClick={() => setWorkMode('photo')}
                    className={`py-2 px-2 rounded-lg text-[11px] font-bold transition text-center ${
                      workMode === 'photo'
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Fotoğraflı Hata Analizi
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkMode('topic_bank')}
                    className={`py-2 px-2 rounded-lg text-[11px] font-bold transition text-center ${
                      workMode === 'topic_bank'
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Konu & Seviye Seçimli Test
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkMode('net_analysis')}
                    className={`py-2 px-2 rounded-lg text-[11px] font-bold transition text-center ${
                      workMode === 'net_analysis'
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Net & Eksik Reçetesi
                  </button>
                </div>

                {/* SINIF & BRANŞ */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Sınıf / Sınav Düzeyi</label>
                    <select
                      value={examGroup}
                      onChange={(e) => {
                        setExamGroup(e.target.value);
                        setSelectedTopics([]);
                      }}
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
                      onChange={(e) => {
                        setSelectedSubject(e.target.value);
                        setSelectedTopics([]);
                      }}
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

                {/* ZORLUK SEVİYESİ & SORU ADEDİ */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Soru Zorluk Seviyesi</label>
                    <select
                      value={difficultyLevel}
                      onChange={(e) => setDifficultyLevel(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-stone-300 text-xs font-semibold bg-white"
                    >
                      {DIFFICULTY_OPTIONS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Üretilecek Soru Sayısı</label>
                    <select
                      value={questionCount}
                      onChange={(e) => setQuestionCount(Number(e.target.value))}
                      className="w-full px-2.5 py-2 rounded-lg border border-stone-300 text-xs font-semibold bg-white"
                    >
                      <option value={5}>5 Soru (Hızlı Tarama)</option>
                      <option value={8}>8 Soru (Mini Test)</option>
                      <option value={10}>10 Soru (Standart Föy)</option>
                      <option value={15}>15 Soru (Kapsamlı Fasikül)</option>
                      <option value={20}>20 Soru (Tam Deneme)</option>
                    </select>
                  </div>
                </div>

                {/* YENİ NESİL ŞEKİLLİ SORU & ÇIKMIŞ SORU REFERANS KÜTÜPHANESİ */}
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs font-bold text-stone-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requireVisualQuestions}
                        onChange={(e) => setRequireVisualQuestions(e.target.checked)}
                        className="accent-emerald-700 w-3.5 h-3.5"
                      />
                      <span>Şekilli / Grafikli Yeni Nesil Soru Üret</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => refLibInputRef.current?.click()}
                      className="px-2.5 py-1 rounded-lg bg-white border border-stone-300 hover:border-emerald-700 text-[11px] font-bold text-emerald-800"
                    >
                      + Kaynak PDF / Kitap Ekle
                    </button>
                    <input
                      ref={refLibInputRef}
                      type="file"
                      multiple
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={handleReferenceLibraryUpload}
                    />
                  </div>

                  {referenceLibrary.length > 0 ? (
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-[11px] text-emerald-900 font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={useReferenceBank}
                          onChange={(e) => setUseReferenceBank(e.target.checked)}
                          className="accent-emerald-700"
                        />
                        <span>
                          Kayıtlı {referenceLibrary.length} Çıkmış Soru / Kitap Kaynağını Örnek Al
                        </span>
                      </label>
                      <div className="flex flex-wrap gap-1">
                        {referenceLibrary.map((refItem) => (
                          <span
                            key={refItem.id}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-stone-200 text-[10px] text-stone-700"
                          >
                            <span className="truncate max-w-[140px]">{refItem.name}</span>
                            <button
                              type="button"
                              onClick={() =>
                                setReferenceLibrary((prev) => prev.filter((item) => item.id !== refItem.id))
                              }
                              className="text-stone-400 hover:text-rose-600"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-[11px] text-stone-500 leading-snug">
                      Elindeki çıkmış soru PDF’lerini veya kitap sayfalarını buraya ekleyerek soruların birebir o kalitede üretilmesini sağlayabilirsin.
                    </p>
                  )}
                </div>

                {/* MOD 1: FOTOĞRAF YÜKLEME ALANI */}
                {workMode === 'photo' && (
                  <div className="space-y-2.5">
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
                          ? `${uploadedFiles.length}/5 Sayfa Yüklendi (+ Yeni Fotoğraf Ekle)`
                          : 'Yanlış Yaptığınız Test / Deneme Fotoğrafını Yükleyin'}
                      </div>
                      <p className="text-[11px] text-stone-500 mt-0.5">
                        Hatalı işaretlediğiniz veya boş bıraktığınız soruları okuyup nedenini açıklar ve ikiz test üretir.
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

                {/* MOD 2 & 3: KONU VERİTABANINDAN MANUEL KONU SEÇİMİ */}
                {(workMode === 'topic_bank' || workMode === 'net_analysis') && currentCurriculumTopics.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-stone-700">
                        {selectedSubject} Konuları (Birden Fazla Seçebilirsiniz)
                      </label>
                      {selectedTopics.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedTopics([])}
                          className="text-[11px] text-rose-600 hover:underline font-semibold"
                        >
                          Seçimi Temizle ({selectedTopics.length})
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 rounded-xl bg-[#FAF9F6] border border-stone-200">
                      {currentCurriculumTopics.map((topic) => {
                        const isSelected = selectedTopics.includes(topic);
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => toggleTopicSelection(topic)}
                            className={`text-[11px] px-2.5 py-1 rounded-lg border text-left transition ${
                              isSelected
                                ? 'bg-emerald-700 text-white border-emerald-700 font-semibold'
                                : 'bg-white text-stone-700 border-stone-200 hover:border-emerald-500'
                            }`}
                          >
                            {isSelected ? '✓ ' : '+ '}
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* EK NOT / ÖZEL KONU / HATA DETAYI */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {workMode === 'photo'
                      ? 'Hangi soruda takıldınız? (İsteğe bağlı açıklama)'
                      : 'Özel Konu Başlığı veya Eksik Detayı (İsteğe Bağlı)'}
                  </label>
                  <textarea
                    rows={2}
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder={
                      workMode === 'photo'
                        ? 'Örn: 4. soruyu yanlış yaptım, işlem hatası mı yaptım bilmiyorum...'
                        : 'Örn: Özellikle yeni nesil grafik yorumlama soruları olsun...'
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs outline-none focus:border-stone-900"
                  />
                </div>

                <button
                  type="button"
                  onClick={runPersonalizedGeneration}
                  disabled={isAnalyzing}
                  className="w-full py-3 rounded-xl bg-stone-900 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>
                    {isAnalyzing
                      ? 'Analiz Ediliyor ve Sorular Hazırlanıyor...'
                      : workMode === 'photo'
                      ? `Hata Analizi Yap & ${questionCount} Soruluk İkiz Fasikül Üret`
                      : `Seçili Konulardan ${questionCount} Soruluk Test Üret`}
                  </span>
                </button>
              </div>
            </div>

            {/* SAĞ PANEL: BOŞ DURUM EKRANI VEYA KİŞİYE ÖZEL ANALİZ & PDF ÇIKTISI */}
            <div className="lg:col-span-7">
              {!activeReport ? (
                <div className="bg-white p-8 sm:p-12 rounded-2xl border border-stone-200 text-center space-y-5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="max-w-md mx-auto space-y-2">
                    <h2 className="text-lg font-bold text-stone-900">
                      Henüz Oluşturulmuş Bir Analiz veya Fasikül Yok
                    </h2>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Ekranda hazır sahte veriler gösterilmez. Sol taraftan <strong>Ad Soyad</strong> ve <strong>Okul</strong> bilginizi girip test fotoğrafı yüklediğinizde veya konu seçtiğinizde size özel analiz raporu ve A4 PDF fasikül burada oluşturulacaktır.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto text-left pt-2">
                    <div className="p-3 rounded-xl bg-[#FAF9F6] border border-stone-200 text-xs space-y-1">
                      <div className="font-bold text-stone-900">1. Hata Açıklaması</div>
                      <p className="text-[11px] text-stone-500">Yüklenen soruda neden hata yapıldığını adım adım açıklar.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF9F6] border border-stone-200 text-xs space-y-1">
                      <div className="font-bold text-stone-900">2. İkiz & Konu Testi</div>
                      <p className="text-[11px] text-stone-500">Seçilen zorluk seviyesinde özgün sorular üretir.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF9F6] border border-stone-200 text-xs space-y-1">
                      <div className="font-bold text-stone-900">3. Tek Tıkla PDF</div>
                      <p className="text-[11px] text-stone-500">Öğrenci adına özel analiz ve test PDF’i indirilir.</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* ÜST KONTROL & PDF İNDİRME ÇUBUĞU */}
                  <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-3.5 no-print">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold text-emerald-800">
                          {activeReport.studentName} • {activeReport.schoolName}
                        </div>
                        <div className="text-sm font-bold text-stone-900 mt-0.5">
                          {activeReport.examGroup} • {activeReport.selectedSubject} ({totalQ} Soru)
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDownloadDirectPdf('analiz')}
                          disabled={isDownloadingPdf}
                          className="px-3 py-1.5 rounded-lg border border-stone-300 hover:border-stone-900 text-stone-800 text-xs font-semibold flex items-center gap-1.5"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Analiz Raporu (PDF)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadDirectPdf('fasikul')}
                          disabled={isDownloadingPdf}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>{isDownloadingPdf ? 'İndiriliyor...' : 'Test / Fasikül (PDF)'}</span>
                        </button>
                      </div>
                    </div>

                    {/* SEKMELER */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100">
                      <div className="flex gap-1.5 bg-stone-100 p-1 rounded-xl">
                        <button
                          type="button"
                          onClick={() => setActiveTab('fasikul')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                            activeTab === 'fasikul' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                          }`}
                        >
                          Soru Fasikülü ({totalQ})
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('analiz')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                            activeTab === 'analiz' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                          }`}
                        >
                          Hata Analizi & Reçete
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('program')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                            activeTab === 'program' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                          }`}
                        >
                          Çalışma Planı
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 text-xs font-mono font-bold text-stone-800">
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
                            className="text-[10px] font-sans px-1.5 py-0.5 rounded bg-white border border-stone-200"
                          >
                            {isUntimedMode ? 'Süreli' : 'Süresiz'}
                          </button>
                        </div>

                        {activeTab === 'fasikul' && (
                          <button
                            type="button"
                            onClick={() => setA4TwoColumnMode(!a4TwoColumnMode)}
                            className="px-2.5 py-1 rounded-lg border border-stone-200 text-xs font-semibold text-stone-700 flex items-center gap-1"
                          >
                            <Columns className="w-3.5 h-3.5" />
                            <span>{a4TwoColumnMode ? '2 Sütun' : '1 Sütun'}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* ETKİLEŞİMLİ TEST BİTİRME BANDI */}
                    {activeTab === 'fasikul' && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 text-xs">
                        <div className="text-stone-600">
                          İşaretlenen: <strong>{answeredCount}</strong> / {totalQ}
                          {isExamSubmitted && (
                            <span className="ml-2 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                              {correctCount} Doğru • {wrongCount} Yanlış • {totalQ - answeredCount} Boş ({calculatedNet} Net)
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {!isExamSubmitted ? (
                            <button
                              type="button"
                              onClick={handleGradeExam}
                              className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white font-semibold flex items-center gap-1.5"
                            >
                              <Award className="w-3.5 h-3.5" />
                              <span>Testi Bitir & Puanla</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={handleResetExam}
                              className="px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-100 text-stone-700 font-semibold flex items-center gap-1.5"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Yeniden Çöz</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* PDF YAZDIRILABİLİR ANA BELGE ALANI */}
                  <div ref={pdfSheetRef} className="bg-white p-6 rounded-2xl border border-stone-200 print-sheet space-y-6">
                    {/* BELGE ÜST BİLGİSİ (ÖĞRENCİNİN GİRDİĞİ AD, OKUL VE NETLER) */}
                    <div className="border-b-2 border-stone-900 pb-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                          {activeReport.schoolName} • ANALİZMATİK ÖLÇME DEĞERLENDİRME
                        </div>
                        <h3 className="text-lg font-bold text-stone-900">
                          {activeReport.examGroup} • {activeReport.selectedSubject} —{' '}
                          {activeTab === 'analiz' ? 'Kişiye Özel Hata Analiz Raporu' : `Kişisel Çalışma Fasikülü (${totalQ} Soru)`}
                        </h3>
                        <div className="text-xs text-stone-700 flex flex-wrap gap-x-4 gap-y-1 pt-0.5">
                          <span>
                            <strong>Öğrenci:</strong> {activeReport.studentName}
                          </span>
                          <span>
                            <strong>Seviye:</strong> {activeReport.difficultyLabel}
                          </span>
                          {activeReport.studentSummary.currentNet !== 'Belirtilmedi' && (
                            <span>
                              <strong>Mevcut:</strong> {activeReport.studentSummary.currentNet}
                            </span>
                          )}
                          {activeReport.studentSummary.targetNet !== 'Belirtilmedi' && (
                            <span>
                              <strong>Hedef:</strong> {activeReport.studentSummary.targetNet}
                            </span>
                          )}
                          <span>
                            <strong>Tarih:</strong> {activeReport.createdAt}
                          </span>
                        </div>
                      </div>

                      {activeTab === 'fasikul' && (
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
                      )}
                    </div>

                    {/* HATA ANALİZİ ÖZET KUTUSU (HEM ANALİZ HEM FASİKÜL PDF'İNDE GÖRÜNÜR) */}
                    <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5 text-xs">
                      <div className="font-bold text-stone-900">Genel Değerlendirme & Kişisel Analiz Özeti:</div>
                      <p className="text-stone-700 leading-relaxed">{activeReport.studentSummary.gapAnalysis}</p>

                      {activeReport.mistakeBreakdown?.length > 0 && (
                        <div className="pt-2 space-y-2">
                          <div className="font-bold text-emerald-900">Hata & Eksik Kazanım Açıklamaları:</div>
                          {activeReport.mistakeBreakdown.map((item, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-lg bg-white border border-stone-200 space-y-1 break-inside-avoid"
                            >
                              <div className="font-bold text-stone-900">{item.questionRef}</div>
                              <p className="text-rose-800">
                                <strong>Hata Nedeni:</strong> {item.whyWrong}
                              </p>
                              <p className="text-emerald-800">
                                <strong>Doğru Yaklaşım:</strong> {item.howToFix}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* SEKME 1: SORU FASİKÜLÜ */}
                    {activeTab === 'fasikul' && (
                      <>
                        <div className={`grid gap-4 ${a4TwoColumnMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                          {activeReport.twinQuestions.map((q, idx) => {
                            const pickedOption = selectedQuestionChoices[q.id] || '';
                            const isWrongCard = isExamSubmitted && pickedOption && pickedOption !== q.correctOption;
                            const isSolutionOpen = Boolean(openSolutions[q.id]);

                            return (
                              <div
                                key={q.id}
                                ref={(el) => {
                                  questionCardRefs.current[idx] = el;
                                }}
                                className={`p-4 rounded-xl border bg-[#FAF9F6] space-y-2.5 break-inside-avoid ${
                                  isWrongCard ? 'border-rose-400 ring-1 ring-rose-300' : 'border-stone-200'
                                }`}
                              >
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-bold text-stone-900">Soru {idx + 1}</span>
                                  <span className="text-stone-500">{cleanMathFormatting(q.subject)}</span>
                                </div>

                                {q.svgVisual && (
                                  <div
                                    className="p-2.5 rounded-lg bg-white border border-stone-200 flex items-center justify-center overflow-hidden"
                                    dangerouslySetInnerHTML={{ __html: q.svgVisual }}
                                  />
                                )}

                                <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
                                  {cleanMathFormatting(q.questionText)}
                                </p>

                                <div className="grid grid-cols-1 gap-1.5 pt-1">
                                  {q.options.map((opt) => {
                                    const displayOpt = cleanMathFormatting(opt);
                                    const isPicked = pickedOption === opt;
                                    const isCorrectOpt = isExamSubmitted && opt === q.correctOption;
                                    const isWrongPicked = isExamSubmitted && isPicked && opt !== q.correctOption;
                                    return (
                                      <button
                                        key={opt}
                                        type="button"
                                        onClick={() => handleSelectOption(q.id, opt)}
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
                                        {displayOpt}
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* SORU ALTI ÇÖZÜM GÖSTER/GİZLE */}
                                <div className="pt-1 flex items-center justify-between no-print">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setOpenSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                                    }
                                    className="text-[11px] font-semibold text-emerald-700 hover:underline flex items-center gap-1"
                                  >
                                    {isSolutionOpen ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                                    <span>{isSolutionOpen ? 'Çözümü Gizle' : 'Adım Adım Çözümü Gör'}</span>
                                  </button>
                                </div>

                                {isSolutionOpen && (
                                  <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-[11px] text-stone-800 space-y-1">
                                    <div className="font-bold text-emerald-900">
                                      Doğru Cevap: {cleanMathFormatting(q.correctOption)}
                                    </div>
                                    <p>{cleanMathFormatting(q.solutionSteps)}</p>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* CEVAP ANAHTARI VE ÇÖZÜMLER (PDF SONUNDA OTOMATİK YER ALIR) */}
                        <div className="pt-5 border-t border-dashed border-stone-300 page-break space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                              Cevap Anahtarı & Adım Adım Çözümler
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
                                    <span className="text-emerald-700">{cleanMathFormatting(q.correctOption)}</span>
                                  </div>
                                  <p className="text-stone-600">
                                    <strong>Dikkat / Tuzak:</strong> {cleanMathFormatting(q.distractorTrap)}
                                  </p>
                                  <p className="text-stone-800">
                                    <strong>Çözüm:</strong> {cleanMathFormatting(q.solutionSteps)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </>
                    )}

                    {/* SEKME 2: SADECE DETAYLI ANALİZ RAPORU GÖRÜNÜMÜ */}
                    {activeTab === 'analiz' && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2 text-xs">
                          <div className="font-bold text-stone-900">Öncelikli Çalışılması Gereken Konular:</div>
                          <div className="flex flex-wrap gap-2">
                            {activeReport.studentSummary.priorityTopics.map((topic, i) => (
                              <span
                                key={i}
                                className="px-3 py-1 rounded-lg bg-emerald-700 text-white font-semibold"
                              >
                                {i + 1}. {topic}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <div className="text-xs font-bold text-stone-900">
                            Kişiye Özel Çalışma Programı (1–3–7 Gün Tekrar Sistemi):
                          </div>
                          {activeReport.weeklyPlan.map((dayPlan) => (
                            <div
                              key={dayPlan.day}
                              className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1.5 break-inside-avoid"
                            >
                              <div className="font-bold text-stone-900">
                                {dayPlan.day} — <span className="text-emerald-800">{dayPlan.focus}</span>
                              </div>
                              {dayPlan.blocks.map((b, idx) => (
                                <div key={idx} className="text-stone-700 flex justify-between">
                                  <span>• {b.task}</span>
                                  <span className="text-stone-500 font-semibold">{b.time}</span>
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* SEKME 3: ETKİLEŞİMLİ ÇALIŞMA PLANI */}
                    {activeTab === 'program' && (
                      <div className="space-y-3">
                        {activeReport.weeklyPlan.map((dayPlan, dIdx) => (
                          <div key={dayPlan.day} className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-stone-900">{dayPlan.day}</span>
                              <span className="text-stone-500">{dayPlan.focus}</span>
                            </div>
                            <div className="space-y-1.5">
                              {dayPlan.blocks.map((blk, bIdx) => {
                                const key = `${dIdx}-${bIdx}`;
                                const done = !!completedBlocks[key];
                                return (
                                  <div
                                    key={key}
                                    onClick={() => setCompletedBlocks((prev) => ({ ...prev, [key]: !prev[key] }))}
                                    className={`p-2.5 rounded-lg border flex items-center justify-between cursor-pointer text-xs ${
                                      done
                                        ? 'bg-emerald-50 border-emerald-200 text-stone-500 line-through'
                                        : 'bg-white border-stone-200 hover:border-stone-400'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2">
                                      <CheckCircle2
                                        className={`w-4 h-4 ${done ? 'text-emerald-600' : 'text-stone-300'}`}
                                      />
                                      <span>{blk.task}</span>
                                    </div>
                                    <span className="text-[11px] text-stone-400">{blk.time}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. BİREBİR SORU ÇÖZÜM & HATA AÇIKLAMA KOÇU
      ===================================================================== */}
      <section id="soru-kocu" className="py-12 bg-white border-y border-stone-200 no-print">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-stone-900">Soru Çözüm & Hata Açıklama Koçu</h2>
              <p className="text-xs text-stone-500">
                Çözemediğin tek bir sorunun fotoğrafını yükle veya çözüm adımını yaz; hatanı adım adım açıklayayım.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scratchInputRef.current?.click()}
                className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-emerald-700" />
                <span>{scratchImage?.name || 'Soru Fotoğrafı Ekle'}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setCoachMessages([
                    {
                      role: 'system',
                      text: 'Sohbet temizlendi. Yeni soruyu yazabilir veya fotoğraf yükleyebilirsin.'
                    }
                  ])
                }
                className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-xs text-stone-500 hover:text-stone-900"
              >
                Temizle
              </button>
            </div>
            <input
              ref={scratchInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                const compressed = await compressImageFile(f);
                setScratchImage({
                  name: f.name,
                  mimeType: compressed.mimeType,
                  base64: compressed.base64
                });
                notify('Soru görseli koça eklendi.');
              }}
            />
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-3 max-h-72 overflow-y-auto">
            {coachMessages.map((m, i) => (
              <div
                key={i}
                className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                  m.role === 'system'
                    ? 'bg-stone-900 text-stone-100'
                    : 'bg-white border border-stone-200 text-stone-900 ml-8'
                }`}
              >
                {cleanMathFormatting(m.text)}
              </div>
            ))}
          </div>

          <form onSubmit={handleCoachSend} className="flex gap-2">
            <input
              type="text"
              value={coachQuestion}
              onChange={(e) => setCoachQuestion(e.target.value)}
              placeholder="Soruyu veya kendi çözüm adımını yaz..."
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs outline-none focus:border-stone-900"
            />
            <button
              type="submit"
              disabled={isCoachThinking}
              className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isCoachThinking ? 'İnceleniyor...' : 'Gönder'}</span>
            </button>
          </form>
        </div>
      </section>

      {/* =====================================================================
          4. ÇIKMIŞ SORU KONU ARŞİVİ (TEK TIKLA TEST ÜRETME DESTEKLİ)
      ===================================================================== */}
      <section id="konu-arsivi" className="py-12 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-stone-900">Sınav Konu Arşivi & Hızlı Test Üretici</h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Sınavlarda en çok çıkan konulardan seçerek kendi seviyenize uygun test oluşturabilirsiniz.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={matrixSearch}
                onChange={(e) => setMatrixSearch(e.target.value)}
                placeholder="Konu ara..."
                className="w-full pl-8 pr-3 py-2 rounded-lg border border-stone-300 bg-white text-xs outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {Object.keys(EXAM_TOPIC_MATRIX).map((exam) => (
              <button
                key={exam}
                type="button"
                onClick={() => setSelectedMatrixExam(exam)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  selectedMatrixExam === exam
                    ? 'bg-stone-900 text-white'
                    : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900'
                }`}
              >
                {exam}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredMatrixTopics.map((item) => (
              <div
                key={item.topic}
                className="p-4 rounded-2xl bg-white border border-stone-200 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xs font-bold text-stone-900">{item.topic}</h3>
                    <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded shrink-0">
                      {item.totalCount} Soru
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-600 leading-relaxed">{item.recurringPattern}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setWorkMode('topic_bank');
                    setSelectedSubject('Matematik');
                    setSelectedTopics([item.topic]);
                    document.getElementById('calisma-alani')?.scrollIntoView({ behavior: 'smooth' });
                    notify(`"${item.topic}" seçildi. Ad Soyad ve Okul bilginizi girip testi oluşturabilirsiniz.`);
                  }}
                  className="w-full py-2 rounded-lg border border-stone-300 hover:bg-stone-900 hover:text-white text-stone-800 text-xs font-semibold transition-colors"
                >
                  Bu Konuyu Forma Aktar
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. ÖĞRENCİ & KOÇ TAKİP LİSTESİ (SAHTE VERİ YOK, MANUEL EKLENİR)
      ===================================================================== */}
      <section id="ogrenci-takip" className="py-12 bg-white border-t border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-stone-900">Öğrenci Takip Listesi (Öğretmen / Veli)</h2>
              <p className="text-xs text-stone-500">
                Birden fazla öğrenci takip ediyorsanız buraya ekleyip tek tıkla analiz formuna aktarabilirsiniz.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddStudentForm(!showAddStudentForm)}
              className="px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Yeni Öğrenci Ekle</span>
            </button>
          </div>

          {showAddStudentForm && (
            <form
              onSubmit={handleAddCoachStudent}
              className="p-4 rounded-xl bg-stone-50 border border-stone-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 items-end"
            >
              <input
                type="text"
                required
                value={newStudentForm.name}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, name: e.target.value })}
                placeholder="Öğrenci Ad Soyad *"
                className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
              />
              <input
                type="text"
                value={newStudentForm.school}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, school: e.target.value })}
                placeholder="Okul Adı"
                className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
              />
              <select
                value={newStudentForm.grade}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, grade: e.target.value })}
                className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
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
                className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
              >
                {SUBJECT_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={newStudentForm.weakTopics}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, weakTopics: e.target.value })}
                placeholder="Eksik Konular"
                className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
              />
              <button
                type="submit"
                className="py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
              >
                Kaydet
              </button>
            </form>
          )}

          {coachStudents.length === 0 ? (
            <div className="p-6 rounded-xl border border-dashed border-stone-200 text-center text-xs text-stone-500">
              Henüz kayıtlı öğrenci eklenmedi. Yukarıdaki <strong>"Yeni Öğrenci Ekle"</strong> butonunu kullanarak öğrenci ekleyebilirsiniz.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-stone-100 text-stone-600 border-b border-stone-200">
                    <th className="p-3 font-semibold">Öğrenci & Okul</th>
                    <th className="p-3 font-semibold">Sınıf & Ders</th>
                    <th className="p-3 font-semibold">Eksik Konular</th>
                    <th className="p-3 font-semibold text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {coachStudents.map((stu) => (
                    <tr key={stu.id} className="hover:bg-stone-50">
                      <td className="p-3">
                        <div className="font-bold text-stone-900">{stu.name}</div>
                        <div className="text-[11px] text-stone-500">{stu.school}</div>
                      </td>
                      <td className="p-3 text-stone-700">
                        {stu.grade} • {stu.subject}
                      </td>
                      <td className="p-3 text-stone-600">{stu.weakTopics}</td>
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => loadStudentToForm(stu)}
                            className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white font-semibold"
                          >
                            Forma Aktar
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

      {/* FOOTER */}
      <footer className="py-8 border-t border-stone-200 text-xs text-stone-500 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 AnalizMatik — Kişiye Özel Hata Analizi ve Soru Üretim Platformu</span>
          <span>Tüm dersler • Gerçek zamanlı analiz & A4 PDF çıktı</span>
        </div>
      </footer>

      {/* KAYITLI RAPORLAR GEÇMİŞİ ÇEKMECESİ */}
      {historyDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex justify-end no-print">
          <div className="bg-white w-full max-w-sm h-full p-6 shadow-xl overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-base font-bold text-stone-900">Oluşturulan Rapor & Testler</h3>
              <div className="flex items-center gap-2">
                {savedReports.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSavedReports([])}
                    className="text-[11px] text-rose-600 hover:underline font-semibold"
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
              <p className="text-xs text-stone-500">Henüz oluşturulmuş rapor veya test bulunmuyor.</p>
            ) : (
              <div className="space-y-2.5">
                {savedReports.map((rep) => (
                  <div key={rep.id} className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 text-xs space-y-1.5">
                    <div className="flex justify-between font-bold">
                      <span>{rep.studentName}</span>
                      <span className="text-stone-400">{rep.date}</span>
                    </div>
                    <div className="text-[11px] text-stone-500">{rep.schoolName}</div>
                    <p className="text-stone-700 font-medium">
                      {rep.examGroup} • {rep.summary}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveReport(rep.report);
                          setStudentName(rep.studentName);
                          setSchoolName(rep.schoolName || '');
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
    </div>
  );
}
