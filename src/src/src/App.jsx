import React, { useState, useRef } from 'react';
import {
  Upload,
  Calendar,
  CheckCircle2,
  Printer,
  ChevronRight,
  Send,
  X,
  Key,
  UserCheck,
  LogOut,
  History,
  Columns,
  Building2,
  UserPlus,
  CreditCard,
  Compass,
  BookOpen
} from 'lucide-react';

// ============================================================================
// SİSTEM İÇİ GÖMÜLÜ KAZANIM & ÇIKMIŞ SORU HAVUZU (2018–2026 MEB / ÖSYM / MEBİ)
// ============================================================================
const HIDDEN_QUESTION_BANK = {
  '8. Sınıf (LGS)': [
    {
      id: 'LGS-1',
      topic: 'Çarpanlar ve Katlar (EBOB - EKOK)',
      keywords: ['ebob', 'ekok', 'çarpan', 'kat', 'asal'],
      questionText:
        'Kenar uzunlukları 168 cm ve 99 cm olan dikdörtgen biçimindeki bir karton, kenarlarına paralel doğru parçaları çizilerek eş bölgelere ayrılmıştır. Oluşan her bölgenin kenar uzunluklarının asal çarpan sayısı 1 adet olduğuna göre elde edilen bölge sayısı en az kaçtır?',
      options: ['A) 189', 'B) 216', 'C) 231', 'D) 264'],
      correctOption: 'C) 231',
      distractorTrap: 'Asal çarpan sayısı 1 şartını (asal kuvvet: 8 ve 9) gözden kaçırıp EBOB = 3 almak.',
      solutionSteps: '168 için en büyük tek asal çarpanlı bölen 2³ = 8, 99 için 3² = 9. (168/8) × (99/9) = 21 × 11 = 231.',
      isPastExamStyle: true
    },
    {
      id: 'LGS-2',
      topic: 'Üslü İfadeler & Bilimsel Gösterim',
      keywords: ['üslü', 'bilimsel', 'gösterim', 'kuvvet'],
      questionText:
        'Yatayda 32, dikeyde 25 eş kare modülden oluşan bir ekranda her modülde 1 saniyede 125⁵ nanojul enerji tüketen 1024 piksel vardır. Ekranın 1 saniyede tükettiği enerjinin joule cinsinden bilimsel gösterimi nedir? (1 Jul = 10⁹ nanojul)',
      options: ['A) 2,5·10⁵', 'B) 2,5·10⁷', 'C) 25·10⁶', 'D) 25·10²⁴'],
      correctOption: 'B) 2,5·10⁷',
      distractorTrap: 'C şıkkındaki 25·10⁶ ifadesi 1 ≤ a < 10 bilimsel gösterim şartını sağlamaz.',
      solutionSteps: '2⁵ × 5² × 2¹⁰ × 5¹⁵ = 2¹⁵ × 5¹⁷ nJ = 25 × 10⁶ J = 2,5 × 10⁷ J.',
      isPastExamStyle: true
    },
    {
      id: 'LGS-3',
      topic: 'Kareköklü İfadeler',
      keywords: ['karekök', 'köklü', 'alan', 'çevre'],
      questionText:
        'Alanları 75 cm², 147 cm² ve 192 cm² olan üç kareden birer kenar çubuğu alınarak uç uca ekleniyor ve bir üçgen oluşturuluyor. Bu üçgenin çevresinin uzunluğu kaç santimetredir?',
      options: ['A) √1200', 'B) √1500', 'C) √1800', 'D) √2700'],
      correctOption: 'A) √1200',
      distractorTrap: 'Kök içlerini doğrudan toplayıp √414 işaretlemek.',
      solutionSteps: '5√3 + 7√3 + 8√3 = 20√3 = √1200 cm.',
      isPastExamStyle: false
    },
    {
      id: 'LGS-4',
      topic: 'Olasılık & Veri Analizi',
      keywords: ['olasılık', 'veri', 'grafik', 'daire'],
      questionText:
        '1’den 12’ye kadar numaralandırılmış özdeş kartların bulunduğu bir torbadan rastgele çekilen kartın pozitif tam sayı çarpan sayısının tek sayı olma olasılığı kaçtır?',
      options: ['A) 1/6', 'B) 1/4', 'C) 1/3', 'D) 1/2'],
      correctOption: 'B) 1/4',
      distractorTrap: 'Pozitif çarpan sayısı tek olan sayıların tam kare sayılar (1, 4, 9) olduğunu unutmak.',
      solutionSteps: 'Tam kare sayılar {1, 4, 9} → 3/12 = 1/4.',
      isPastExamStyle: true
    }
  ],
  'YKS (TYT - AYT)': [
    {
      id: 'YKS-1',
      topic: 'TYT • Problemler & Fonksiyon Grafik',
      keywords: ['problem', 'hız', 'grafik', 'fonksiyon', 'tyt'],
      questionText:
        'Tam dolu batarya ile aynı anda yola çıkan iki elektrikli araçtan E aracında kalan enerji p(t) = 75 − 15t, F aracında kalan enerji q(t) = 70 − 10t (kWh) fonksiyonlarıyla modellenmektedir. Kaç saat sonra iki aracın kalan enerjileri eşitlenir?',
      options: ['A) 1', 'B) 1,5', 'C) 2', 'D) 2,5', 'E) 3'],
      correctOption: 'A) 1',
      distractorTrap: 'Tüketim hızları farkını 5 yerine 25 alarak t = 0,2 işaretlemek.',
      solutionSteps: '75 − 15t = 70 − 10t ⇒ 5t = 5 ⇒ t = 1 saat.',
      isPastExamStyle: true
    },
    {
      id: 'YKS-2',
      topic: 'TYT • Mutlak Değer & Eşitsizlik',
      keywords: ['mutlak', 'eşitsizlik', 'aralık', 'sayı'],
      questionText:
        'Bir fabrikada üretilen paketlerin standart kütlesi 1000 gram olup ±10 gram sapma kabul edilmektedir. Buna göre hatalı üretim sayılan paketlerin kütlesini (x) ifade eden eşitsizlik aşağıdakilerden hangisidir?',
      options: ['A) |x - 1000| ≤ 10', 'B) |x - 1000| > 10', 'C) |x - 10| > 1000', 'D) |x + 1000| < 10', 'E) |x - 990| ≤ 20'],
      correctOption: 'B) |x - 1000| > 10',
      distractorTrap: 'Kabul edilen aralık (≤ 10) ile hatalı aralık (> 10) yönünü karıştırmak.',
      solutionSteps: 'Hatalı üretim 990 g altı veya 1010 g üstüdür: |x - 1000| > 10.',
      isPastExamStyle: true
    },
    {
      id: 'YKS-3',
      topic: 'AYT • Polinom & Türev Ekstremum',
      keywords: ['polinom', 'türev', 'parabol', 'ayt', 'limit'],
      questionText:
        'Çevresi 48 cm olan bir dikdörtgenin alanının en büyük değerini alabilmesi için kısa kenar uzunluğu kaç santimetre olmalıdır?',
      options: ['A) 6', 'B) 8', 'C) 10', 'D) 12', 'E) 16'],
      correctOption: 'D) 12',
      distractorTrap: '2(x + y) = 48 yerine x + y = 48 alıp sonucu 24 bulmak.',
      solutionSteps: 'x + y = 24 ⇒ A(x) = x(24 - x) = 24x - x² ⇒ A′(x) = 24 - 2x = 0 ⇒ x = 12.',
      isPastExamStyle: true
    },
    {
      id: 'YKS-4',
      topic: 'AYT • Logaritma & Diziler',
      keywords: ['logaritma', 'dizi', 'trigonometri'],
      questionText:
        'Bir çözeltinin asitlik derecesi pH = -log[H⁺] formülüyle hesaplanmaktadır. Hidrojen iyonu derişimi [H⁺] 100 katına çıkarılırsa çözeltinin pH değeri nasıl değişir?',
      options: ['A) 2 artar', 'B) 2 azalır', 'C) 10 artar', 'D) 10 azalır', 'E) 100 azalır'],
      correctOption: 'B) 2 azalır',
      distractorTrap: 'Baştaki eksi işaretini unutup "2 artar" seçeneğini işaretlemek.',
      solutionSteps: '-log(100·[H⁺]) = -(log100 + log[H⁺]) = -2 - log[H⁺] ⇒ 2 azalır.',
      isPastExamStyle: false
    }
  ],
  '9. Sınıf (MEBİ 2026)': [
    {
      id: 'MEBI-1',
      topic: 'Sayılar • Üslü ve Köklü Gösterimler',
      keywords: ['üslü', 'köklü', 'sayılar', 'bilimsel'],
      questionText:
        'a, b, c pozitif tam sayılar olmak üzere 15. dereceden kök içinde 8⁴ ifadesi b. dereceden kök içinde aᶜ eşitliğini sağlamaktadır. Buna göre a + b + c toplamının en küçük değeri kaçtır?',
      options: ['A) 9', 'B) 11', 'C) 13', 'D) 15', 'E) 19'],
      correctOption: 'B) 11',
      distractorTrap: '8 = 2³ dönüşümünü yapmadan doğrudan 8 + 15 + 4 = 27 almak.',
      solutionSteps: '8⁴ = (2³)⁴ = 2¹². Kök derecesi ve üs 3 ile sadeleşirse 5. dereceden kök 2⁴ ⇒ 2 + 5 + 4 = 11.',
      isPastExamStyle: false
    },
    {
      id: 'MEBI-2',
      topic: 'Nicelikler • Doğrusal & Parçalı Fonksiyon',
      keywords: ['fonksiyon', 'doğrusal', 'parçalı', 'mutlak'],
      questionText:
        'Bir otoparkta ilk 1 saat sabit 20 TL, 1 saati aşan her saat için ek 10 TL (en fazla 5 saate kadar), 5 saatten uzun parklarda ise sabit 60 TL ücret alınmaktadır. 4 saat park eden bir sürücü kaç TL öder?',
      options: ['A) 40', 'B) 50', 'C) 60', 'D) 70', 'E) 80'],
      correctOption: 'B) 50',
      distractorTrap: 'İlk 1 saati düşmeden 20 + 10·4 = 60 hesaplamak.',
      solutionSteps: '1 < x ≤ 5 aralığında f(x) = 20 + 10(x - 1) ⇒ f(4) = 20 + 30 = 50 TL.',
      isPastExamStyle: false
    },
    {
      id: 'MEBI-3',
      topic: 'Eşlik ve Benzerlik • Tales & Öklid',
      keywords: ['üçgen', 'benzerlik', 'eşlik', 'pisagor', 'öklid', 'tales'],
      questionText:
        'Yerden 240 cm yükseklikteki platforma uzanan 400 cm uzunluğundaki engelli rampasının tam ortasına zemine dik bir destek bloğu konulmuştur. Bu destek bloğunun yüksekliği kaç santimetredir?',
      options: ['A) 100', 'B) 120', 'C) 150', 'D) 160', 'E) 180'],
      correctOption: 'B) 120',
      distractorTrap: 'Orta taban oranını 1/2 yerine 2/3 almak.',
      solutionSteps: 'Temel orantı (orta taban) teoreminden 240 / 2 = 120 cm.',
      isPastExamStyle: false
    },
    {
      id: 'MEBI-4',
      topic: 'Algoritma, İstatistik & Olasılık',
      keywords: ['algoritma', 'olasılık', 'istatistik', 'medyan', 'mod'],
      questionText:
        'Öklid EBOB algoritmasında başlangıç değerleri a = 120 ve b = 72 olarak girildiğinde, kalan (k = a % b) sıfır olana kadar döngü kaç kez tekrarlanır ve sonuç kaç çıkar?',
      options: ['A) 1 döngü - 48', 'B) 2 döngü - 24', 'C) 3 döngü - 12', 'D) 2 döngü - 36', 'E) 4 döngü - 6'],
      correctOption: 'B) 2 döngü - 24',
      distractorTrap: 'İlk kalan 48 değerini EBOB sanmak.',
      solutionSteps: '120%72=48 (1. döngü), 72%48=24 (2. döngü), 48%24=0 ⇒ EBOB = 24.',
      isPastExamStyle: false
    }
  ]
};

const DEFAULT_REPORT = {
  studentSummary: {
    estimatedNet: '80,67 Net',
    targetNet: '86,00 Net',
    gapAnalysis:
      'Hatalar bilgi eksikliğinden değil; bilimsel gösterim katsayı aralığı ve olumsuz soru köklerindeki dikkat kaybından kaynaklanıyor.'
  },
  questions: HIDDEN_QUESTION_BANK['8. Sınıf (LGS)'],
  weeklyPlan: [
    {
      day: '1. Gün • İlk Çözüm & Röntgen',
      focus: 'Hatalı Kazanımların İkiz Çözümü',
      blocks: [
        { time: '1. Aşama • Oturum 1', task: 'Yanlış yapılan soruların çözüm adımı kontrolü' },
        { time: '1. Aşama • Oturum 2', task: 'Kişisel fasiküldeki ikiz soruların çözümü' }
      ]
    },
    {
      day: '5. Gün • 1. Pekiştirme Tekrarı',
      focus: 'Kısa Süreli Hafıza Sabitleme',
      blocks: [
        { time: '2. Aşama • Oturum 1', task: '1. gün hatalarının boş kâğıda yeniden çözümü' },
        { time: '2. Aşama • Oturum 2', task: 'Aynı kazanımdan 15 soruluk karma tarama' }
      ]
    },
    {
      day: '15. Gün • 2. Pekiştirme Tekrarı',
      focus: 'Orta Vadeli Kalıcılık Kontrolü',
      blocks: [
        { time: '3. Aşama • Oturum 1', task: 'Çeldirici tuzakların ve benzer kalıpların kontrolü' },
        { time: '3. Aşama • Oturum 2', task: 'Süreli A4 çift sütunlu pekiştirme testi' }
      ]
    },
    {
      day: '30. Gün • 3. Kapanış Tekrarı',
      focus: 'Uzun Süreli Hafıza & Tam Hakimiyet',
      blocks: [
        { time: '4. Aşama • Oturum 1', task: 'Aylık karma deneme ile kalıcı öğrenme testi' },
        { time: '4. Aşama • Oturum 2', task: 'Kapanış değerlendirmesi ve yeni hedef belirleme' }
      ]
    }
  ]
};

export default function App() {
  // Kullanıcı & Kurum Oturumu
  const [currentUser, setCurrentUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authForm, setAuthForm] = useState({
    fullName: '',
    email: '',
    role: 'Öğrenci / Veli',
    institutionName: ''
  });
  const [savedReports, setSavedReports] = useState([]);
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);

  // Sadeleştirilmiş Soru & Fasikül Motoru
  const [studentName, setStudentName] = useState('');
  const [examGroup, setExamGroup] = useState('8. Sınıf (LGS)');
  const [targetScore, setTargetScore] = useState('485+ Fen Lisesi');
  const [scoreInputText, setScoreInputText] = useState(
    'Yanlış Konular: Bilimsel Gösterim, Kareköklü İfadeler, EBOB-EKOK.'
  );
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [customApiKey, setCustomApiKey] = useState('');
  const [showApiConfig, setShowApiConfig] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeReport, setActiveReport] = useState(DEFAULT_REPORT);
  const [activeTab, setActiveTab] = useState('fasikul');
  const [a4TwoColumnMode, setA4TwoColumnMode] = useState(true);
  const [showAnswerKey, setShowAnswerKey] = useState(true);
  const [completedBlocks, setCompletedBlocks] = useState({});
  const [fascicleBadge, setFascicleBadge] = useState('Hata Odaklı İkiz Fasikül');

  // Kalem İzi Çözüm Koçu
  const [coachQuestion, setCoachQuestion] = useState(
    '25·10⁶ buldum ama cevap anahtarı 2,5·10⁷ diyor, nerede hata yaptım?'
  );
  const [scratchImageName, setScratchImageName] = useState('');
  const [coachMessages, setCoachMessages] = useState([
    {
      role: 'system',
      text: 'Çözüm adımını yaz veya kâğıt fotoğrafını yükle; cevabı doğrudan vermeden takıldığın noktayı birlikte bulalım.'
    }
  ]);
  const [isCoachThinking, setIsCoachThinking] = useState(false);

  // Kurum & Koç Paneli
  const [coachStudents, setCoachStudents] = useState([
    {
      id: 'stu-1',
      name: 'Efe Talha Yavaş',
      grade: '8. Sınıf (LGS)',
      target: '485+ Fen Lisesi',
      lastNet: '80,67 Net',
      spacedReviewStatus: '3. Gün Tekrarı',
      weakTopics: 'Bilimsel Gösterim, Kareköklü İfadeler, EBOB-EKOK'
    },
    {
      id: 'stu-2',
      name: 'Zeynep Sude Karahan',
      grade: '8. Sınıf (LGS)',
      target: '470+ Anadolu Lisesi',
      lastNet: '74,33 Net',
      spacedReviewStatus: '1. Gün Tekrarı',
      weakTopics: 'Olasılık, Veri Analizi, Üslü İfadeler'
    },
    {
      id: 'stu-3',
      name: 'Mert Kaan Demir',
      grade: 'YKS (TYT - AYT)',
      target: 'İlk 15.000 Sayısal',
      lastNet: '96,25 TYT',
      spacedReviewStatus: '7. Gün Tamam',
      weakTopics: 'Problemler, Mutlak Değer, Türev Ekstremum'
    }
  ]);
  const [newStudentForm, setNewStudentForm] = useState({
    name: '',
    grade: '8. Sınıf (LGS)',
    target: '',
    lastNet: '',
    weakTopics: ''
  });
  const [showAddStudentForm, setShowAddStudentForm] = useState(false);

  // Ödeme Modalı
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState('Bireysel Koçluk Paketi (1.490 ₺/Ay)');
  const [orderForm, setOrderForm] = useState({
    parentOrStudentName: '',
    phone: ''
  });
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  // "Biz Ne İş Yapıyoruz? / Kısaca Biz" Sekme & Modal Durumu
  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  const fileInputRef = useRef(null);
  const scratchInputRef = useRef(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!authForm.fullName.trim() || !authForm.email.trim()) return;
    setCurrentUser(authForm);
    setStudentName(authForm.fullName);
    setAuthModalOpen(false);
  };

  // Aktif kullanıcının kimliğine göre izole edilmiş arşiv (herkes sadece kendini görür)
  const displayStudentName = currentUser?.fullName || studentName.trim() || 'Öğrenci';
  const userVisibleReports = savedReports.filter(
    (rep) => rep.ownerEmail === (currentUser?.email || 'guest')
  );
  const isCoachOrInstitution =
    currentUser?.role === 'Eğitim Koçu / Kurum';

  // Gömülü veri tabanından öğrenci hatalarına uygun ikiz soruları sessizce seçer
  const selectTailoredQuestions = (group, inputText, onlyPastStyle = false) => {
    const bank = HIDDEN_QUESTION_BANK[group] || HIDDEN_QUESTION_BANK['8. Sınıf (LGS)'];
    const lowerInput = inputText.toLowerCase();

    let matched = bank.filter((q) => {
      if (onlyPastStyle && !q.isPastExamStyle) return false;
      return q.keywords.some((kw) => lowerInput.includes(kw));
    });

    if (matched.length < 2) {
      matched = onlyPastStyle ? bank.filter((q) => q.isPastExamStyle) : bank;
    }
    return matched.length > 0 ? matched : bank;
  };

  const runAnalysis = async (mode = 'tailored') => {
    setIsAnalyzing(true);
    try {
      const onlyPast = mode === 'past';
      const selectedQuestions = selectTailoredQuestions(examGroup, scoreInputText, onlyPast);
      let updatedReport = {
        ...activeReport,
        questions: selectedQuestions
      };

      if (customApiKey.trim()) {
        const prompt = `Sen deneyimli bir ${examGroup} ölçme-değerlendirme uzmanısın. Öğrenci: ${studentName}, Hedef: ${targetScore}. Veri: ${scoreInputText}. 4 adet özgün sınav sorusu, şıkları, doğru cevabı ve çeldirici tuzağını JSON formatında döndür: {"questions":[{"id":"Q1","topic":"...","questionText":"...","options":["A) ...","B) ...","C) ...","D) ..."],"correctOption":"A) ...","distractorTrap":"...","solutionSteps":"..."}]}`;
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${customApiKey.trim()}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
          }
        );
        if (res.ok) {
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          const jsonMatch = rawText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
              updatedReport = { ...updatedReport, questions: parsed.questions };
            }
          }
        }
      } else {
        await new Promise((r) => setTimeout(r, 450));
      }

      setActiveReport(updatedReport);
      setFascicleBadge(onlyPast ? 'Çıkmış Soru Seçkisi (2018–2026)' : 'Hata Odaklı İkiz Fasikül');
      setActiveTab('fasikul');

      setSavedReports((prev) => [
        {
          id: `rep-${Date.now()}`,
          ownerEmail: currentUser?.email || 'guest',
          studentName: displayStudentName,
          examGroup,
          date: new Date().toLocaleDateString('tr-TR'),
          summary: scoreInputText.slice(0, 65) + '...',
          report: updatedReport
        },
        ...prev
      ]);
    } finally {
      setIsAnalyzing(false);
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
      let reply =
        'İşlemin sayısal değeri doğru (25·10⁶). Ancak bilimsel gösterim kuralı gereği katsayı 1 ≤ a < 10 aralığında olmalıdır. 25’i 10’a bölüp 2,5 yaptığında üssü 1 artırmalısın: 2,5·10⁷. Şimdi sen dene: 480·10⁴ sayısını bilimsel gösterimle nasıl yazarsın?';
      if (customApiKey.trim()) {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${customApiKey.trim()}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `Sokratik bir matematik öğretmeni gibi öğrencinin çözüm adımındaki ilk hatayı cevabı doğrudan söylemeden yönlendirici ipucuyla buldur. Soru: ${userMsg}`
                    }
                  ]
                }
              ]
            })
          }
        );
        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) reply = text;
        }
      } else {
        await new Promise((r) => setTimeout(r, 400));
      }
      setCoachMessages((prev) => [...prev, { role: 'system', text: reply }]);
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
        name: newStudentForm.name,
        grade: newStudentForm.grade,
        target: newStudentForm.target || 'Hedef Belirleniyor',
        lastNet: newStudentForm.lastNet || 'Yeni Kayıt',
        spacedReviewStatus: '1. Gün Röntgeni',
        weakTopics: newStudentForm.weakTopics || 'İlk Deneme Bekleniyor'
      },
      ...prev
    ]);
    setNewStudentForm({ name: '', grade: '8. Sınıf (LGS)', target: '', lastNet: '', weakTopics: '' });
    setShowAddStudentForm(false);
  };

  const loadStudentToAnalyzer = (stu) => {
    setStudentName(stu.name);
    setExamGroup(stu.grade);
    setTargetScore(stu.target);
    setScoreInputText(`Son Deneme: ${stu.lastNet}\nEksik Konular: ${stu.weakTopics}`);
    const tailored = selectTailoredQuestions(stu.grade, stu.weakTopics, false);
    setActiveReport((prev) => ({ ...prev, questions: tailored }));
    setFascicleBadge('Hata Odaklı İkiz Fasikül');
    scrollToSection('canli-analiz');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-600 selection:text-white">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: #fff !important; }
          .print-sheet { box-shadow: none !important; border: none !important; padding: 0 !important; }
          .page-break { page-break-before: always; }
        }
      `}</style>

      {/* =====================================================================
          1. ÜST MENÜ (ORİJİNAL KOYU ŞABLON + SADE BAŞLIKLAR)
      ===================================================================== */}
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur border-b border-slate-800 text-white no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight">
              Analiz<span className="text-emerald-400">Matik</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <button onClick={() => setAboutModalOpen(true)} className="hover:text-emerald-400 transition-colors">
              Biz Ne İş Yapıyoruz?
            </button>
            <button onClick={() => scrollToSection('canli-analiz')} className="hover:text-emerald-400 transition-colors">
              Test Oluştur
            </button>
            <button
              onClick={() => {
                if (isCoachOrInstitution) {
                  scrollToSection('koc-paneli');
                } else {
                  setAuthForm((prev) => ({ ...prev, role: 'Eğitim Koçu / Kurum' }));
                  setAuthModalOpen(true);
                }
              }}
              className="hover:text-emerald-400 transition-colors"
            >
              Kurum Girişi
            </button>
            <button onClick={() => scrollToSection('paketler')} className="hover:text-emerald-400 transition-colors">
              Paketler
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowApiConfig(!showApiConfig)}
              title="Sistem Bağlantı Ayarı"
              className={`p-2 rounded-lg transition-colors ${
                customApiKey
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              <Key className="w-4 h-4" />
            </button>

            <button
              onClick={() => setHistoryDrawerOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
            >
              <History className="w-3.5 h-3.5 text-emerald-400" />
              <span>Testlerim ({userVisibleReports.length})</span>
            </button>

            {currentUser ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <span className="text-xs font-semibold text-emerald-300 hidden sm:inline">{currentUser.fullName}</span>
                <button
                  onClick={() => setCurrentUser(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Giriş Yap</span>
              </button>
            )}
          </div>
        </div>

        {showApiConfig && (
          <div className="bg-slate-900 border-t border-slate-800 py-2.5 px-4">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
              <span className="text-slate-300">Özel Servis Anahtarı (İsteğe Bağlı):</span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="password"
                  value={customApiKey}
                  onChange={(e) => setCustomApiKey(e.target.value)}
                  placeholder="Anahtar girin..."
                  className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white w-full sm:w-64 outline-none"
                />
                <button
                  onClick={() => setShowApiConfig(false)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold"
                >
                  Tamam
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO BÖLÜMÜ (ESKİ KOYU ŞABLON RENKLERİ + SADE SORU ODAKLI BAŞLIK)
      ===================================================================== */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-14 pb-20 lg:pt-20 lg:pb-24 no-print">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.16),_transparent_50%),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,0.14),_transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <span>LGS • YKS • 9. Sınıf Kişisel Sınav Hazırlık</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15]">
              Hangi Konuda Takıldın?{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                Sana Özel Testini
              </span>{' '}
              Hemen Oluşturalım.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Yanlış yaptığın konuları seç, senin için aynı kazanımdan yeni sorular ve A4 baskıya hazır çalışma föyü oluşturalım.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={() => scrollToSection('canli-analiz')}
                className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
              >
                <span>Testimi Oluştur</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setActiveTab('koc');
                  scrollToSection('canli-analiz');
                }}
                className="px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition-all"
              >
                Çözemediğim Soruyu Sor
              </button>
              <button
                onClick={() => setAboutModalOpen(true)}
                className="px-5 py-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-emerald-500/30 text-emerald-300 font-semibold text-sm transition-all"
              >
                Kısaca Biz?
              </button>
            </div>
          </div>

          {/* Sağ Kişisel Durum Kartı (Başka öğrenci ismi içermez, kişiseldir) */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Kişisel Hata Analizin</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-md">
                  Sadece Sana Özel
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1">
                <div className="text-[11px] font-bold text-amber-400 uppercase">Son Dikkat Notu</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Bilimsel gösterimde katsayı aralığını (1 ≤ a &lt; 10) kontrol ettiğinde aynı konudaki hata oranını sıfırlayabilirsin.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between font-medium text-slate-300">
                  <span>1. Gün • Hatalarına Benzer Test</span>
                  <span className="text-emerald-400 font-bold">Hazır</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-emerald-500" />
                </div>

                <div className="flex justify-between font-medium text-slate-300 pt-1">
                  <span>5 • 15 • 30. Gün • 4 Aşamalı Tekrar</span>
                  <span className="text-indigo-400 font-bold">Aktif</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-indigo-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. SORU SORARAK YÖNLENDİREN PARÇALI ÇALIŞMA ALANI
      ===================================================================== */}
      <section id="canli-analiz" className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* 3 Ayrı Soru Kartı (Uzun başlık yerine parçalanmış yönlendirici sorular) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 no-print">
            <button
              type="button"
              onClick={() => {
                setActiveTab('fasikul');
                runAnalysis('tailored');
              }}
              className={`p-5 rounded-2xl border text-left transition-all ${
                activeTab === 'fasikul' && fascicleBadge.includes('İkiz')
                  ? 'bg-slate-900 text-white border-emerald-500 shadow-lg'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-500'
              }`}
            >
              <div className="text-xs font-bold text-emerald-500 uppercase mb-1">1. Seçenek</div>
              <div className="text-base font-bold">Hatalarına benzer test mi çözmek istersin?</div>
              <p className={`text-xs mt-1 ${activeTab === 'fasikul' && fascicleBadge.includes('İkiz') ? 'text-slate-300' : 'text-slate-500'}`}>
                Yanlış yaptığın konulardan sana özel yeni sorular üretelim.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('fasikul');
                runAnalysis('past');
              }}
              className={`p-5 rounded-2xl border text-left transition-all ${
                activeTab === 'fasikul' && fascicleBadge.includes('Çıkmış')
                  ? 'bg-slate-900 text-white border-emerald-500 shadow-lg'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-500'
              }`}
            >
              <div className="text-xs font-bold text-emerald-500 uppercase mb-1">2. Seçenek</div>
              <div className="text-base font-bold">Çıkmış sorularla kendini denemek ister misin?</div>
              <p className={`text-xs mt-1 ${activeTab === 'fasikul' && fascicleBadge.includes('Çıkmış') ? 'text-slate-300' : 'text-slate-500'}`}>
                Sınav arşivinden seçilmiş sorularla A4 deneme föyü hazırla.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('koc')}
              className={`p-5 rounded-2xl border text-left transition-all ${
                activeTab === 'koc'
                  ? 'bg-slate-900 text-white border-emerald-500 shadow-lg'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-500'
              }`}
            >
              <div className="text-xs font-bold text-emerald-500 uppercase mb-1">3. Seçenek</div>
              <div className="text-base font-bold">Çözemediğin soruda nerede takıldın?</div>
              <p className={`text-xs mt-1 ${activeTab === 'koc' ? 'text-slate-300' : 'text-slate-500'}`}>
                İşlem adımını yaz veya kâğıdını yükle, birlikte çözelim.
              </p>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* SOL PANEL (SADELEŞTİRİLMİŞ FORM) */}
            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 no-print">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Adın Soyadın</label>
                  <input
                    type="text"
                    value={currentUser ? currentUser.fullName : studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    disabled={!!currentUser}
                    placeholder="Adını yaz..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium outline-none focus:border-emerald-600 disabled:bg-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Sınıf / Sınav</label>
                  <select
                    value={examGroup}
                    onChange={(e) => setExamGroup(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs font-medium bg-white"
                  >
                    <option value="8. Sınıf (LGS)">8. Sınıf (LGS)</option>
                    <option value="YKS (TYT - AYT)">YKS (TYT - AYT)</option>
                    <option value="9. Sınıf (MEBİ 2026)">9. Sınıf (MEBİ 2026)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hangi konularda yanlışın var?
                </label>
                <textarea
                  rows={3}
                  value={scoreInputText}
                  onChange={(e) => setScoreInputText(e.target.value)}
                  placeholder="Örn: Bilimsel gösterim, kareköklü ifadeler, EBOB-EKOK..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs leading-relaxed outline-none focus:border-emerald-600"
                />
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="p-3 rounded-xl border border-dashed border-slate-300 hover:border-emerald-600 bg-slate-50 cursor-pointer text-center transition-colors"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setUploadedFileName(f.name);
                  }}
                />
                <div className="text-xs font-medium text-slate-600 flex items-center justify-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{uploadedFileName || 'Deneme Karnesi Yükle (İsteğe Bağlı)'}</span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => runAnalysis('tailored')}
                  disabled={isAnalyzing}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white font-bold text-xs shadow-sm transition-colors"
                >
                  {isAnalyzing ? 'Hazırlanıyor...' : 'Hatalarıma Benzer Test Oluştur'}
                </button>

                <button
                  type="button"
                  onClick={() => runAnalysis('past')}
                  disabled={isAnalyzing}
                  className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Çıkmış Soru Testi Oluştur</span>
                </button>
              </div>
            </div>

            {/* SAĞ ÇIKTI ALANI */}
            <div className="lg:col-span-8 space-y-4">
              {/* ÜST KONTROL ÇUBUĞU */}
              <div className="p-4 rounded-2xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3 no-print">
                <div>
                  <div className="text-[11px] text-emerald-400 font-bold uppercase tracking-wider">{fascicleBadge}</div>
                  <div className="text-sm font-bold">
                    {displayStudentName} • {examGroup}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab(activeTab === 'program' ? 'fasikul' : 'program')}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{activeTab === 'program' ? 'Teste Dön' : '1–5–15–30 Tekrar Planı'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setA4TwoColumnMode(!a4TwoColumnMode)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Columns className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{a4TwoColumnMode ? 'Çift Sütun' : 'Tek Sütun'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>PDF İndir</span>
                  </button>
                </div>
              </div>

              {/* SEKME 1: A4 PDF FASİKÜL */}
              {activeTab === 'fasikul' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm print-sheet space-y-5">
                  <div className="border-b-2 border-slate-900 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {currentUser?.institutionName || 'ANALİZMATİK ÖLÇME DEĞERLENDİRME'}
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {examGroup} — {fascicleBadge}
                      </h3>
                    </div>
                    <div className="text-xs text-slate-600">
                      <strong>{displayStudentName}</strong> • {new Date().toLocaleDateString('tr-TR')}
                    </div>
                  </div>

                  <div className={`grid gap-4 ${a4TwoColumnMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                    {activeReport.questions.map((q, idx) => (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5 break-inside-avoid"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-extrabold text-slate-900">Soru {idx + 1}</span>
                          <span className="text-slate-500 font-medium">{q.topic}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{q.questionText}</p>
                        <div className="grid grid-cols-2 gap-1.5 pt-1">
                          {q.options.map((opt) => (
                            <div
                              key={opt}
                              className="px-2.5 py-1.5 rounded bg-white border border-slate-200 text-xs text-slate-700"
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CEVAP ANAHTARI */}
                  <div className="pt-4 border-t border-dashed border-slate-300 page-break space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                        Cevap Anahtarı & Çeldirici Analizi
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowAnswerKey(!showAnswerKey)}
                        className="text-xs font-semibold text-emerald-700 hover:underline no-print"
                      >
                        {showAnswerKey ? 'Gizle' : 'Göster'}
                      </button>
                    </div>

                    {showAnswerKey && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {activeReport.questions.map((q, idx) => (
                          <div
                            key={`ans-${q.id}`}
                            className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between font-bold text-slate-900">
                              <span>Soru {idx + 1}</span>
                              <span className="text-emerald-700">{q.correctOption}</span>
                            </div>
                            <p className="text-slate-600">
                              <strong>Tuzak:</strong> {q.distractorTrap}
                            </p>
                            <p className="text-slate-700">
                              <strong>Çözüm:</strong> {q.solutionSteps}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* SEKME 2: 1–5–15–30 TEKRAR PLANI */}
              {activeTab === 'program' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-900">1–5–15–30 Gün 4 Aşamalı Tekrar Planı</h3>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                      4 Aşamalı Kalıcılık Sistemi
                    </span>
                  </div>
                  <div className="space-y-3">
                    {activeReport.weeklyPlan.map((dayPlan, dIdx) => (
                      <div key={dayPlan.day} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-900">{dayPlan.day}</span>
                          <span className="text-slate-500">{dayPlan.focus}</span>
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
                                    ? 'bg-emerald-50 border-emerald-200 text-slate-500 line-through'
                                    : 'bg-white border-slate-200 hover:border-emerald-400'
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <CheckCircle2
                                    className={`w-4 h-4 ${done ? 'text-emerald-600' : 'text-slate-300'}`}
                                  />
                                  <span>{blk.task}</span>
                                </div>
                                <span className="text-[11px] text-slate-400">{blk.time}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SEKME 3: ÇÖZÜM KOÇU */}
              {activeTab === 'koc' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Adım Adım Çözüm Koçu</h3>
                      <p className="text-xs text-slate-500">Takıldığın adımı yaz, ipucuyla kendi çözümünü tamamla.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => scratchInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{scratchImageName || 'Kâğıt Yükle'}</span>
                    </button>
                    <input
                      ref={scratchInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) setScratchImageName(f.name);
                      }}
                    />
                  </div>

                  <div className="space-y-2.5 max-h-64 overflow-y-auto">
                    {coachMessages.map((m, i) => (
                      <div
                        key={i}
                        className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                          m.role === 'system'
                            ? 'bg-slate-900 text-slate-100'
                            : 'bg-emerald-50 border border-emerald-200 text-slate-900 ml-8'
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
                      placeholder="Çözüm adımını yaz..."
                      className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 text-xs outline-none focus:border-emerald-600"
                    />
                    <button
                      type="submit"
                      disabled={isCoachThinking}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Gönder</span>
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. KURUM & EĞİTİM KOÇU PANELİ (YALNIZCA YETKİLİ KURUM GİRİŞİNDE GÖRÜNÜR)
      ===================================================================== */}
      {isCoachOrInstitution ? (
        <section id="koc-paneli" className="py-14 bg-slate-950 text-white border-y border-slate-800 no-print">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold">Kurum & Koç Yönetim Paneli</h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Yalnızca kurum yöneticisi ve yetkili koç hesabına özel öğrenci takip ekranı.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddStudentForm(!showAddStudentForm)}
                  className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Öğrenci Ekle</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Kurum Başlığı</span>
                </button>
              </div>
            </div>

            {showAddStudentForm && (
              <form
                onSubmit={handleAddCoachStudent}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 items-end"
              >
                <input
                  type="text"
                  required
                  value={newStudentForm.name}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, name: e.target.value })}
                  placeholder="Öğrenci Ad Soyad *"
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white text-xs"
                />
                <select
                  value={newStudentForm.grade}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, grade: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white text-xs"
                >
                  <option value="8. Sınıf (LGS)">8. Sınıf (LGS)</option>
                  <option value="YKS (TYT - AYT)">YKS (TYT - AYT)</option>
                  <option value="9. Sınıf (MEBİ 2026)">9. Sınıf (MEBİ 2026)</option>
                </select>
                <input
                  type="text"
                  value={newStudentForm.lastNet}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, lastNet: e.target.value })}
                  placeholder="Son Net (Örn: 76,5)"
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white text-xs"
                />
                <input
                  type="text"
                  value={newStudentForm.weakTopics}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, weakTopics: e.target.value })}
                  placeholder="Eksik Konular"
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white text-xs"
                />
                <button
                  type="submit"
                  className="py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold"
                >
                  Kaydet
                </button>
              </form>
            )}

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900 text-slate-400 border-b border-slate-800">
                    <th className="p-3.5 font-semibold">Öğrenci</th>
                    <th className="p-3.5 font-semibold">Son Net</th>
                    <th className="p-3.5 font-semibold">Tekrar Durumu</th>
                    <th className="p-3.5 font-semibold">Öncelikli Eksikler</th>
                    <th className="p-3.5 font-semibold text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900/50">
                  {coachStudents.map((stu) => (
                    <tr key={stu.id} className="hover:bg-slate-900">
                      <td className="p-3.5">
                        <div className="font-bold text-white">{stu.name}</div>
                        <div className="text-slate-400 text-[11px]">{stu.grade} • {stu.target}</div>
                      </td>
                      <td className="p-3.5 font-semibold text-emerald-400">{stu.lastNet}</td>
                      <td className="p-3.5 text-slate-300">{stu.spacedReviewStatus}</td>
                      <td className="p-3.5 text-slate-300 max-w-xs">{stu.weakTopics}</td>
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => loadStudentToAnalyzer(stu)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-colors"
                        >
                          Fasikül Üret
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : (
        <section id="koc-paneli" className="py-10 bg-slate-950 text-white border-y border-slate-800 no-print">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Kurum veya Eğitim Koçu musunuz?</h3>
                <p className="text-xs text-slate-400">
                  Öğrenci gizliliği gereği öğrenci listesi yalnızca yetkili kurum girişinde görüntülenir.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setAuthForm((prev) => ({ ...prev, role: 'Eğitim Koçu / Kurum' }));
                setAuthModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-emerald-400 text-xs font-bold shrink-0"
            >
              Kurum Girişi Yap
            </button>
          </div>
        </section>
      )}

      {/* =====================================================================
          5. ÜYELİK PAKETLERİ (SADE & ŞIK)
      ===================================================================== */}
      <section id="paketler" className="py-14 bg-white border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-lg mx-auto">
            <h2 className="text-2xl font-extrabold text-slate-900">Üyelik Paketleri</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">Bireysel öğrenciler ve eğitim kurumları için paket seçenekleri.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-500">Başlangıç</div>
                <div className="text-2xl font-extrabold text-slate-900">Ücretsiz</div>
                <ul className="space-y-2 text-xs text-slate-600 pt-3">
                  <li>• 1 Adet Karne Röntgeni</li>
                  <li>• 1 Adet A4 PDF Fasikül</li>
                  <li>• 1–5–15–30 Gün Tekrar Planı</li>
                </ul>
              </div>
              <button
                onClick={() => scrollToSection('canli-analiz')}
                className="w-full py-2.5 rounded-xl border border-slate-300 hover:border-slate-900 text-xs font-bold"
              >
                Hemen Dene
              </button>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 text-white border-2 border-emerald-500 shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-emerald-400">Bireysel Koçluk</div>
                <div className="text-2xl font-extrabold">
                  1.490 ₺ <span className="text-xs font-normal text-slate-400">/ Ay</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300 pt-3">
                  <li>• Aylık 4 Adet Kişiye Özel A4 Fasikül</li>
                  <li>• Sınırsız Adım Adım Çözüm Koçu</li>
                  <li>• Çıkmış Soru Seçki Testleri</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanName('Bireysel Koçluk Paketi (1.490 ₺/Ay)');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors"
              >
                Aboneliği Başlat
              </button>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-500">Kurum & Koç</div>
                <div className="text-2xl font-extrabold text-slate-900">
                  4.900 ₺ <span className="text-xs font-normal text-slate-500">/ Ay</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-600 pt-3">
                  <li>• 30 Öğrenciye Kadar Yönetim Paneli</li>
                  <li>• Kurum Logolu A4 PDF Çıktısı</li>
                  <li>• Sınıf Ortak Eksik Kazanım Analizi</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanName('Kurum & Koç Paketi (4.900 ₺/Ay)');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl border border-slate-300 hover:border-slate-900 text-xs font-bold"
              >
                Kurumsal Başvuru
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 bg-slate-950 text-slate-400 text-xs no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© 2026 AnalizMatik Ölçme ve Değerlendirme Sistemleri</span>
          <div className="flex items-center gap-5">
            <button onClick={() => setAboutModalOpen(true)} className="hover:text-white">
              Biz Ne İş Yapıyoruz?
            </button>
            <button onClick={() => scrollToSection('koc-paneli')} className="hover:text-white">
              Kurum & Koç Girişi
            </button>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          "BİZ NE İŞ YAPIYORUZ? / KISACA BİZ" MODAL PENCERESİ
      ===================================================================== */}
      {aboutModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative space-y-5">
            <button
              onClick={() => setAboutModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                Kısaca Biz
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 pt-1">Biz Ne İş Yapıyoruz?</h3>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed space-y-3">
              <p className="font-semibold text-slate-900">
                Tüm öğrencilerin eksiklerini kapatıyoruz.
              </p>
              <p>
                Önce sizin röntgeninizi çekiyoruz, daha sonrasında eksikleriniz doğrultusunda size özel program oluşturuyoruz.
              </p>
              <p>
                Her gün sisteme çözdüğünüz soruları yüklüyorsunuz; biz size eksiklerinizi ve yanlışlarınızı gösteriyoruz, ardından reçetenizi yazıyoruz — yani eksik ve hatalarınıza göre size özel test oluşturuyoruz ve bunu her gün yapıyoruz.
              </p>
              <p>
                Hâlâ halledemediğiniz bir konu olursa canlı destek alabiliyor ya da profesyonel hocalardan online özel ders talebinde bulunabiliyorsunuz.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px] font-semibold">
              <div className="p-2.5 rounded-xl bg-slate-900 text-white">1. Röntgen Çekimi</div>
              <div className="p-2.5 rounded-xl bg-slate-900 text-white">2. Günlük Reçete Test</div>
              <div className="p-2.5 rounded-xl bg-slate-900 text-white">3. Canlı Destek</div>
              <div className="p-2.5 rounded-xl bg-emerald-600 text-white">4. Online Özel Ders</div>
            </div>

            <div className="flex flex-wrap justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setAboutModalOpen(false);
                  setSelectedPlanName('Profesyonel Hocalardan Online Özel Ders Talebi');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-900 text-slate-800 text-xs font-bold"
              >
                Online Özel Ders Talep Et
              </button>
              <button
                type="button"
                onClick={() => {
                  setAboutModalOpen(false);
                  scrollToSection('canli-analiz');
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                Hemen Röntgenimi Çek
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODALLAR (OTURUM, ARŞİV VE ÖDEME)
      ===================================================================== */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 relative space-y-4">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-slate-900">Hesap Girişi</h3>
            <form onSubmit={handleAuthSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Hesap Türü</label>
                <select
                  value={authForm.role}
                  onChange={(e) => setAuthForm({ ...authForm, role: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium"
                >
                  <option value="Öğrenci / Veli">Öğrenci / Veli (Sadece Kendi Analizim)</option>
                  <option value="Eğitim Koçu / Kurum">Eğitim Koçu / Kurum</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Ad Soyad *</label>
                <input
                  type="text"
                  required
                  value={authForm.fullName}
                  onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">E-Posta *</label>
                <input
                  type="email"
                  required
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              {authForm.role === 'Eğitim Koçu / Kurum' && (
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kurum Başlığı (PDF Üst Bilgisi)</label>
                  <input
                    type="text"
                    value={authForm.institutionName}
                    onChange={(e) => setAuthForm({ ...authForm, institutionName: e.target.value })}
                    placeholder="Örn: BAŞARI EĞİTİM KURUMLARI"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300"
                  />
                </div>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold"
              >
                Giriş Yap
              </button>
            </form>
          </div>
        </div>
      )}

      {historyDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex justify-end no-print">
          <div className="bg-white w-full max-w-sm h-full p-6 shadow-xl overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">Kayıtlı Testlerim</h3>
              <button onClick={() => setHistoryDrawerOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            {userVisibleReports.length === 0 ? (
              <p className="text-xs text-slate-500">Henüz sana ait kayıtlı bir test bulunmuyor.</p>
            ) : (
              <div className="space-y-2.5">
                {userVisibleReports.map((rep) => (
                  <div key={rep.id} className="p-3.5 rounded-xl border border-slate-200 bg-stone-50 text-xs space-y-1.5">
                    <div className="flex justify-between font-bold">
                      <span>{rep.studentName}</span>
                      <span className="text-slate-400">{rep.date}</span>
                    </div>
                    <p className="text-slate-600">{rep.summary}</p>
                    <button
                      onClick={() => {
                        setActiveReport(rep.report);
                        setStudentName(rep.studentName);
                        setHistoryDrawerOpen(false);
                      }}
                      className="font-bold text-emerald-700 hover:underline"
                    >
                      Testi Aç →
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {orderModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 relative space-y-4">
            <button
              onClick={() => setOrderModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-slate-900">{selectedPlanName}</h3>
            {!orderSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setOrderSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Ad Soyad *</label>
                  <input
                    type="text"
                    required
                    value={orderForm.parentOrStudentName}
                    onChange={(e) => setOrderForm({ ...orderForm, parentOrStudentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Telefon *</label>
                  <input
                    type="tel"
                    required
                    value={orderForm.phone}
                    onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300"
                  />
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Güvenli ödeme altyapısı ile üyeliğiniz anında aktif edilir.</span>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold"
                >
                  Aboneliği Tamamla
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <div className="font-bold text-slate-900">Üyelik Talebiniz Alındı</div>
                <p className="text-xs text-slate-600">Hesap bilgileriniz kısa mesaj ile iletilecektir.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
