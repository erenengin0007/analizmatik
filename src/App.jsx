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
  Lightbulb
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
      '6. Tema: İstatistiksel Araştırma Süreci (Histogram, Kutu Grafiği, Çeyrekler Açıklığı & Standart Sapma - MAT.9.6)',
      '7. Tema: Veriden Olasılığa (Deneysel ve Teorik Olasılık, Ayrık/Ayrık Olmayan Olaylar - MAT.9.7)'
    ],
    Fizik: [
      '1. Ünite: Fizik Bilimi ve Kariyer Keşfi (Alt Dallar, Bilim İnsanları & Kariyer - FİZ.9.1)',
      '2. Ünite: Kuvvet ve Hareket (Temel-Türetilmiş, Skaler-Vektörel Nicelikler & Hareket Türleri - FİZ.9.2)',
      '3. Ünite: Akışkanlar (Basınç, Durgun Sıvılarda Basınç, Açık Hava Basıncı, Kaldırma Kuvveti & Bernoulli - FİZ.9.3)',
      '4. Ünite: Enerji (İç Enerji, Isı, Öz Isı, Isı Sığası, Hâl Değişimi, Isıl Denge & Isı Aktarım Yolları - FİZ.9.4)'
    ],
    Kimya: [
      '1. Tema: Etkileşim (Kimya Hayattır, Atom Teorileri, Orbitaller, Periyodik Tablo & Özellikler - KİM.9.1)',
      '2. Tema: Çeşitlilik (Metalik-İyonik-Kovalent Bağ, Lewis Yapısı, Molekül Polarlığı, Katılar & Sıvılar - KİM.9.2)',
      '3. Tema: Sürdürülebilirlik (Metal Nanoparçacıklar, Ağır Metaller & Yeşil Kimya Atık Önleme - KİM.9.3)'
    ],
    Biyoloji: [
      '1. Tema: Yaşam (Bilimin Doğası, Bilim Etiği, Canlıların Ortak Özellikleri, İnorganik/Organik Bileşikler & Enzimler - BİY.9.1)',
      '2. Tema: Organizasyon (Hücre Alt Birimleri, Zardan Madde Geçişleri, Üç Üst Âlem/Domain & Biyoçeşitlilik - BİY.9.2)'
    ],
    'Türk Dili ve Edebiyatı': [
      '1. Tema: Sözün İnceliği (Şiir, Deneme, Mülakat & Ses Bilgisi - TDE.9.1)',
      '2. Tema: Anlam Arayışı (Hikâye, Anı, İstiklâl Marşı & Tema/Ana Düşünce - TDE.9.2)',
      '3. Tema: Anlamın Yapı Taşları (Hikâye, Gezi Yazısı, Belgesel & Şekil Bilgisi - TDE.9.3)',
      '4. Tema: Dilin Zenginliği (Roman, Eleştiri, Otobiyografi & Üslup/Cümle Bilgisi - TDE.9.4)'
    ],
    Tarih: [
      '1. Ünite: Geçmişin İnşa Sürecinde Tarih (Tarihin Doğası & Dijital Tarih - TAR.9.1)',
      '2. Ünite: Eski Çağ Medeniyetleri (Tarım Devrimi, Hukuk, İnanç & Türklerde Konargöçer Yaşam - TAR.9.2)',
      '3. Ünite: Orta Çağ Medeniyetleri (Kitlesel Göçler, Ticaret Yolları & Medeniyet Havzaları - TAR.9.3)'
    ],
    Coğrafya: [
      '1. Ünite: Coğrafyanın Doğası (Konusu, Bölümleri & Mekânsal Düşünme - COĞ.9.1)',
      '2. Ünite: Mekânsal Bilgi Teknolojileri (Harita Uygulamaları, Türkiye’nin Konumu & CBS - COĞ.9.2)',
      '3. Ünite: Doğal Sistemler ve Süreçler (Hava Olayları, İklim Sistemi & İklim Değişikliği - COĞ.9.3)',
      '4. Ünite: Beşerî Sistemler ve Süreçler (Nüfus Dağılışı, Nüfus Piramitleri & Demografik Dönüşüm - COĞ.9.4)',
      '5. Ünite: Ekonomik Faaliyetler ve Etkileri (Ekonomik Faaliyetleri Etkileyen Faktörler - COĞ.9.5)',
      '6. Ünite: Afetler ve Sürdürülebilir Çevre (Tehlike, Risk, Afet Türleri & Bütüncül Afet Yönetimi - COĞ.9.6)',
      '7. Ünite: Bölgeler, Ülkeler ve Küresel Bağlantılar (Bölge Belirleme Kriterleri & Sınırlar - COĞ.9.7)'
    ],
    'Felsefe & Din Kültürü': [
      'İnanç ve İbadet Esasları',
      'Hz. Muhammed’in Hayatı ve Örnekliği',
      'Temel Ahlaki Değerler'
    ]
  },
  '10. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: Geometrik Şekiller (Dik Üçgende Trigonometrik Oranlar, Yardımcı Elemanlar, Sinüs-Kosinüs Teoremleri - MAT.10.1)',
      '2. Tema: İstatistiksel Araştırma Süreci (İki Kategorik Değişkenli Veriler & İki Yönlü Tablolar - MAT.10.2)',
      '3. Tema: Sayılar (Asal Çarpanlar, Bölenler, EBOB-EKOK & Bölünebilme - MAT.10.3)',
      '4. Tema: Nicelikler ve Değişimler (Karesel, Karekök, Rasyonel & Ters Fonksiyonlar - MAT.10.4)',
      '5. Tema: Sayma, Algoritma ve Bilişim (Permütasyon, Kombinasyon, Faktöriyel & Algoritmik İşlemler - MAT.10.5)',
      '6. Tema: Analitik İnceleme (İki Nokta Arası Uzaklık, Doğru Parçasını Bölme & Doğrunun Eğimi - MAT.10.6)',
      '7. Tema: Veriden Olasılığa (Koşullu Olasılık, Bağımlı/Bağımsız Olaylar & Bayes Teoremi - MAT.10.7)'
    ],
    Fizik: [
      '1. Ünite: Kuvvet ve Hareket (Yatay Doğrultuda Sabit Hızlı & Sabit İvmeli Hareket Grafikleri - FİZ.10.1)',
      '2. Ünite: Enerji (İş, Güç, Mekanik Enerjinin Korunumu & Yenilenebilir Enerji Kaynakları - FİZ.10.2)',
      '3. Ünite: Elektrik (Ohm Yasası, Direnç ve Üreteçlerin Bağlanması & Topraklama - FİZ.10.3)',
      '4. Ünite: Dalgalar (Periyodik Hareketler, Dalga Çeşitleri, Yansıma-Kırılma, Rezonans & Deprem - FİZ.10.4)'
    ],
    Kimya: [
      '1. Tema: Etkileşim (Kimyasal Tepkime Türleri, Mol Kavramı, Stokiyometri, Gaz Yasaları & İdeal Gaz - KİM.10.1)',
      '2. Tema: Çeşitlilik (Çözünme Süreci, Çözünürlük, Molarite, ppm & Koligatif Özellikler - KİM.10.2)',
      '3. Tema: Sürdürülebilirlik (Yeşil Kimya, Makro/Mikro Ölçekli Deneyler & Atmosferdeki Tepkimeler - KİM.10.3)'
    ],
    Biyoloji: [
      '1. Tema: Enerji (ATP, Fotosentez, Kemosentez, Sindirim, Hücresel Solunum & Fermantasyon - BİY.10.1)',
      '2. Tema: Ekoloji (Ekosistem Bileşenleri, Enerji Akışı, Madde Döngüleri & Ekolojik Sürdürülebilirlik - BİY.10.2)'
    ],
    'Türk Dili ve Edebiyatı': [
      '1. Tema: Sözün Ezgisi (Koşuk, Türkü, Koşma, Ninni & Masal - TDE.10.1)',
      '2. Tema: Kelimelerin Ritmi (Gazel, Kaside, Saf Şiir & Söyleşi - TDE.10.2)',
      '3. Tema: Dünden Bugüne (Destan, Halk Hikâyesi, Mesnevi & Fabl - TDE.10.3)',
      '4. Tema: Nesillerin Mirası (Dede Korkut Hikâyeleri, Tanzimat-Servetifünun-Fecriati-Millî Edebiyat - TDE.10.4)'
    ],
    Tarih: [
      '1. Ünite: Türkistan’dan Türkiye’ye (1040-1299) (Dandanakan-Malazgirt-Miryokefalon, Ahilik & Anadolu’nun İslamlaşması - TAR.10.1)',
      '2. Ünite: Beylikten Devlete Osmanlı (1299-1453) (Kuruluş Görüşleri, İskân-İstimalet & İlim-İrfan Geleneği - TAR.10.2)',
      '3. Ünite: Cihan Devleti Osmanlı (1453-1683) (Fetihler, Sömürgecilik, Celâli İsyanları & Klasik Çağ - TAR.10.3)'
    ],
    Coğrafya: [
      '1. Ünite: Coğrafyanın Doğası (Coğrafi Bakış Açısı - COĞ.10.1)',
      '2. Ünite: Mekânsal Bilgi Teknolojileri (CBS, Uzaktan Algılama & Vektör Veri Haritaları - COĞ.10.2)',
      '3. Ünite: Doğal Sistemler ve Süreçler (Levha Tektoniği, Aşınım-Birikim & Yeryüzü Şekilleri - COĞ.10.3)',
      '4. Ünite: Beşerî Sistemler ve Süreçler (Yerleşme Yeri Seçimi & Yerleşmelerin Fonksiyonları - COĞ.10.4)',
      '5. Ünite: Ekonomik Faaliyetler ve Etkileri (Ekonomik Sektörler & Gelişmişlik - COĞ.10.5)',
      '6. Ünite: Afetler ve Sürdürülebilir Çevre (Afete Dirençli Yaşam Alanları & Afet Bilinci - COĞ.10.6)',
      '7. Ünite: Bölgeler, Ülkeler ve Küresel Bağlantılar (Türk Kültürünün Mekânsal Özellikleri - COĞ.10.7)'
    ],
    'Felsefe & Din Kültürü': [
      '1. Ünite: Felsefenin Doğası (Felsefenin Anlamı, Özellikleri & İşlevi - FEL.10.1)',
      '2. Ünite: Felsefe, Mantık ve Argümantasyon (Düşünme-Dil, Akıl İlkeleri & Safsatalar - FEL.10.2)',
      '3. Ünite: Varlık Felsefesi (Ontoloji, Varlığın Var Olup Olmadığı & Varlık Akımları - FEL.10.3)',
      '4. Ünite: Bilgi Felsefesi (Epistemoloji, Bilginin İmkânı, Kaynağı & Doğruluk Ölçütleri - FEL.10.4)',
      '5. Ünite: Ahlak Felsefesi (Etik, Evrensel Ahlak Yasası & Özgürlük-Sorumluluk - FEL.10.5)',
      '6. Ünite: Estetik ve Sanat Felsefesi (Sanat Kuramları, Güzellik & Estetik Yargılar - FEL.10.6)',
      '7. Ünite: Siyaset Felsefesi (Devletin Kökeni, Meşruiyet, Adalet & Ütopyalar - FEL.10.7)',
      '8. Ünite: Din Felsefesi (Tanrı’nın Varlığına İlişkin Görüşler, Argümanlar & Evren - FEL.10.8)',
      '9. Ünite: Bilim Felsefesi (Bilimsel Yöntem, Paradigma, Klasik & Çağdaş Bilim - FEL.10.9)',
      'Din Kültürü: Allah-İnsan İlişkisi ve İslam Düşüncesinde Yorumlar'
    ]
  },
  '11. Sınıf (Maarif Modeli)': {
    Matematik: [
      '1. Tema: İstatistiksel Araştırma Süreci (İki Nicel Değişkenli Veriler, Serpme Diyagramı & Korelasyon - MAT.11.1)',
      '2. Tema: Geometrik Şekiller (Dörtgenler, Özel Dörtgenler & İçbükey/Dışbükey Çokgenler - MAT.11.2)',
      '3. Tema: Nicelikler ve Değişimler (1) (Trigonometrik Fonksiyonlar, Periyot & Trigonometrik Denklemler - MAT.11.3.1-2)',
      '4. Tema: Nicelikler ve Değişimler (2) (Üstel ve Logaritmik Fonksiyonlar, e Sayısı & Denklemler - MAT.11.3.3-6)',
      '5. Tema: Nicelikler ve Değişimler (3) (Fonksiyonların Bileşkesi & Fonksiyonlarda Dört İşlem - MAT.11.3.7-8)'
    ],
    Fizik: [
      '1. Ünite: Kuvvet ve Hareket (Serbest Düşme, İki Boyutta Sabit İvmeli Hareket, Newton Yasaları, Sürtünme, Limit Hız & Düzgün Çembersel Hareket - FİZ.11.1)',
      '2. Ünite: Elektrik ve Manyetizma (Coulomb Yasası, Elektrik Alan, Manyetik Alan-Kuvvet, İndüksiyon Akımı, Alternatif Akım & Transformatörler - FİZ.11.2)',
      '3. Ünite: Optik (Aydınlanma, Düzlem ve Küresel Aynalar, Kırılma, Snell Yasası, Fiber Optik, Prizmalar & Mercekler - FİZ.11.3)'
    ],
    Kimya: [
      '1. Tema: Etkileşim (Tepkimelerde Enerji, Bağ ve Oluşum Entalpisi, Çarpışma Teorisi & Tepkime Hızı - KİM.11.1)',
      '2. Tema: Çeşitlilik (Kimyasal Denge, Le Chatelier İlkesi, Asit-Baz Dengesi, Titrasyon & Çözünürlük Dengesi Kçç - KİM.11.2)',
      '3. Tema: Sürdürülebilirlik (Yeşil Hidrojen Enerjisi, Nanoteknoloji & Mikroplastikler - KİM.11.3)'
    ],
    Biyoloji: [
      '1. Tema: Tepki (Bitkilerde Tropizma/Nasti, Nöron, Sinaps, Duyu Organları, Sinir Sistemi, Refleks, Destek-Hareket & Bağışıklık - BİY.11.1)',
      '2. Tema: Homeostazi (Geri Bildirim, Sinir-Endokrin-Dolaşım-Solunum-Boşaltım Sistemlerinin Eş Güdümü & Homeostatik Bozukluklar - BİY.11.2)'
    ],
    'Türk Dili ve Edebiyatı': [
      '1. Tema: Bir Diyeceğim Var! (Karagöz, Mektup, Dilekçe & E-Posta - TDE.11.1)',
      '2. Tema: Kültür Yolculuğu (Türk Dünyası Hikâyesi, Orhun Abideleri, Dîvânu Lugâti’t-Türk & Âşık Atışması - TDE.11.2)',
      '3. Tema: Yaşamın İzinde (Roman, Biyografi, Tezkire & Radyo Tiyatrosu - TDE.11.3)',
      '4. Tema: Hayatın Aynası (Modern Tiyatro, Küçürek Hikâye & Belgesel - TDE.11.4)'
    ],
    Tarih: [
      '1. Ünite: Değişen Dünyada Osmanlı (1683-1789) (Karlofça-Küçük Kaynarca, Lale Devri, Depremler & Sanayi Devrimi - TAR.11.1)',
      '2. Ünite: Dönüşüm Sürecinde Osmanlı (1789-1908) (Fransız İhtilali, Tanzimat-Islahat-Meşrutiyet & Sanayileşme Çabaları - TAR.11.2)',
      '3. Ünite: Savaşlar Sarmalında Osmanlı (1908-1918) (Trablusgarp, Balkan Savaşları, I. Dünya Savaşı, Göç ve Salgınlar - TAR.11.3)'
    ],
    Coğrafya: [
      '1. Ünite: Coğrafyanın Doğası (Mekânsal Sorunlar Karşısında Coğrafya Bilimi - COĞ.11.1)',
      '2. Ünite: Mekânsal Bilgi Teknolojileri (Web Tabanlı CBS Uygulamaları - COĞ.11.2)',
      '3. Ünite: Doğal Sistemler ve Süreçler (Su Kaynakları & Türkiye’de Su Kaynaklarının Etkileri - COĞ.11.3)',
      '4. Ünite: Beşerî Sistemler ve Süreçler (Yerleşmelerin Mekânsal Organizasyonu & Etki Alanları - COĞ.11.4)',
      '5. Ünite: Ekonomik Faaliyetler ve Etkileri (Gıda Güvencesi, Stratejik Madenler, Enerji Kaynakları & Sanayileşme - COĞ.11.5)',
      '6. Ünite: Afetler ve Sürdürülebilir Çevre (Gezegen Sınırı, Küresel İklim Değişikliği & Su Tasarrufu - COĞ.11.6)',
      '7. Ünite: Bölgeler, Ülkeler ve Küresel Bağlantılar (Türkiye’nin Kültürel Hinterlandı & Örnek Ülkeler - COĞ.11.7)'
    ],
    'Felsefe & Din Kültürü': [
      '1. Ünite: Çevre Sorunları ve Felsefe (İnsan, Canlı ve Çevre Merkezci Etik - FEL.11.1)',
      '2. Ünite: Teknoloji ve Hayat (Ontolojik Yabancılaşma, Simülasyon & Aksiyoloji - FEL.11.2)',
      '3. Ünite: Akıl ve İnanç (İnancın Temellendirilmesi, Akıl-İnanç-Gönül İlişkisi - FEL.11.3)',
      '4. Ünite: Edebiyat ve Felsefe (Edebî Unsurlara Felsefi Bakış & Felsefi Metinler - FEL.11.4)',
      '5. Ünite: Hayatın Anlamı (Mutluluk, Varoluş, Kendi Olma & Yabancılaşma - FEL.11.5)',
      '6. Ünite: Hukuk ve Felsefe (Doğal-Pozitif Hukuk, Adalet, Hakkaniyet & Ahlak-Hukuk - FEL.11.6)',
      'Din Kültürü: Kur’an’da Bazı Kavramlar ve İnanç Meseleleri'
    ]
  },
  '12. Sınıf (Maarif Modeli / YKS)': {
    Matematik: [
      '1. Tema: Nicelikler ve Değişimler (1) (Aritmetik ve Geometrik Diziler & Gerçek Sayı Dizileri - MAT.12.1.1-2)',
      '2. Tema: Nicelikler ve Değişimler (2) (Polinom Fonksiyonlar & Polinom-Rasyonel Denklem/Eşitsizlikler - MAT.12.1.3-5)',
      '3. Tema: Geometrik Şekiller (Çemberin Elemanları, Çemberde Açı-Kiriş-Teğet & Dairenin Alanı - MAT.12.2)',
      '4. Tema: Geometrik Cisimler (Dik Prizma, Silindir, Piramit, Koni ve Kürenin Alan-Hacim Bağıntıları - MAT.12.3)',
      '5. Tema: Değişimin Matematiği (1) (Limit, 0/0 Belirsizliği & Fonksiyonların Sürekliliği - MAT.12.4.1-4)',
      '6. Tema: Değişimin Matematiği (2) (Türev Tanımı, Türevsiz Noktalar & Toplam-Fark-Çarpım-Bölüm-Bileşke Türevi - MAT.12.4.5-7)',
      '7. Tema: Değişimin Matematiği (3) (Türevin Geometrik Yorumu, Rolle/Ortalama Değer Teoremi & Ekstremum - MAT.12.4.8-9)',
      '8. Tema: Hazır Veriler Üzerinde Çalışma (Toplumsal/Bilimsel Hazır Veriye Dayalı İstatistiksel Araştırma - MAT.12.5)'
    ],
    Fizik: [
      '1. Ünite: Kuvvet ve Hareket (Tork, Denge, Kütle-Ağırlık Merkezi, İtme-Momentum, Eylemsizlik Momenti & Açısal Momentum - FİZ.12.1)',
      '2. Ünite: Enerji (Yay Sabiti, Hooke Yasası, Esneklik Potansiyel Enerjisi, Sürtünme İşi & Mekanik Verim - FİZ.12.2)',
      '3. Ünite: Dalgalar (Su ve Işıkta Kırınım ile Girişim, Elektromanyetik Dalga Spektrumu & Işık Renkleri - FİZ.12.3)',
      '4. Ünite: Madde ve Doğası (Siyah Cisim Işıması, Fotoelektrik Etki, Yarı İletkenler, Süper İletkenler, Standart Model & Nükleer Enerji - FİZ.12.4)'
    ],
    Kimya: [
      '1. Tema: Etkileşim (Redoks Tepkimeleri, Metalik Aktiflik, Galvanik Hücreler, Elektroliz, Faraday Yasaları & Korozyon - KİM.12.1)',
      '2. Tema: Çeşitlilik (Sigma-Pi Bağları, Hibritleşme, VSEPR, Alifatik-Aromatik Hidrokarbonlar, Fonksiyonel Gruplar & İzomerlik - KİM.12.2)',
      '3. Tema: Sürdürülebilirlik (Boyaya Duyarlı Güneş Pilleri, Biyobozunur Polimerler & Yapay Zekâ-Yeşil Kimya - KİM.12.3)'
    ],
    Biyoloji: [
      '1. Tema: Üreme (Hücre Döngüsü, Mitoz-Mayoz, Kromozomlarda Ayrılmama, Eşeyli/Eşeysiz Üreme, İnsanda Üreme & Çiçekli Bitkilerde Üreme - BİY.12.1)',
      '2. Tema: Gen (Nükleik Asitler, DNA Replikasyonu, Protein Sentezi, Mendel Kalıtımı, Eş Baskınlık, Eşeye Bağlı Kalıtım & Biyoteknoloji - BİY.12.2)'
    ],
    'Türk Dili ve Edebiyatı': [
      '1. Tema: Benim Yolculuğum (Günlük, Blog, Şiir, Hikâye & Forum Metni - TDE.12.1)',
      '2. Tema: Toplumun Ahengi (Roman, Makale, Haber Metni & Eleştiri Yazısı - TDE.12.2)',
      '3. Tema: Hayatın Dengesi (Gezi Yazısı, Broşür, Hikâye & Sürdürülebilirlik - TDE.12.3)',
      '4. Tema: Hayalimdeki Yarın (Makale, Hikâye, Öz Geçmiş & Mülakat/Röportaj - TDE.12.4)'
    ],
    Tarih: [
      '1. Ünite: XX. Yüzyıl Başlarında Osmanlı Devleti ve Dünya (İnkılap Tarihi)',
      '2. Ünite: Millî Mücadele Hazırlık ve Cepheler Dönemi',
      '3. Ünite: Atatürkçülük ve Türk İnkılabı',
      '4. Ünite: İki Savaş Arasındaki Dönem & Çağdaş Türk ve Dünya Tarihi'
    ],
    Coğrafya: [
      '1. Ünite: Coğrafyanın Doğası (Geleceğin Dünyasında Coğrafya Bilimi - COĞ.12.1)',
      '2. Ünite: Mekânsal Bilgi Teknolojileri (Web Tabanlı CBS ve Tematik Haritalar - COĞ.12.2)',
      '3. Ünite: Doğal Sistemler ve Süreçler (Toprak Oluşumu, Türkiye’de Toprak ve Bitki Örtüsü - COĞ.12.3)',
      '4. Ünite: Beşerî Sistemler ve Süreçler (Kültür-Mekân Etkileşimi & Kültürel Peyzaj - COĞ.12.4)',
      '5. Ünite: Ekonomik Faaliyetler ve Etkileri (Ulaşım Sistemleri, Küresel Ticaret & Turizm - COĞ.12.5)',
      '6. Ünite: Afetler ve Sürdürülebilir Çevre (Toprak Sürdürülebilirliği, Çevre Politikaları & Ortak Miras - COĞ.12.6)',
      '7. Ünite: Bölgeler, Ülkeler ve Küresel Bağlantılar (Uluslararası Birliktelikler & Örnek Ülkeler - COĞ.12.7)'
    ],
    'Felsefe & Din Kültürü': [
      '20. Yüzyıl Çağdaş Felsefe Akımları',
      'Mantık (Klasik Mantık & Sembolik Mantık)',
      'İslam ve Bilim & Anadolu’da İslam'
    ]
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
    Coğrafya: [
      'Türkiye’nin Coğrafi Konumu ve İklim Özellikleri'
    ],
    'Felsefe & Din Kültürü': [
      'Kader İnancı ve İnsanın İradesi',
      'Zekât ve Sadaka İbadeti',
      'Din ve Hayat & Hz. Muhammed’in Örnekliği'
    ]
  }
};

// ============================================================================
// BRANŞ BAZLI ZENGİN SORU HAVUZU
// ============================================================================
const SUBJECT_QUESTION_POOL = {
  Matematik: [
    {
      id: 'MAT-1',
      grades: ['8. Sınıf (LGS)', '10. Sınıf (Maarif Modeli)'],
      subject: 'Matematik • Çarpanlar ve Katlar',
      keywords: ['ebob', 'ekok', 'çarpan', 'asal', 'sayılar'],
      questionText:
        'Kenar uzunlukları 168 cm ve 99 cm olan dikdörtgen biçimindeki bir karton, kenarlarına paralel doğru parçaları çizilerek eş bölgelere ayrılmıştır. Oluşan her bölgenin kenar uzunluklarının asal çarpan sayısı 1 adet olduğuna göre elde edilen bölge sayısı en az kaçtır?',
      options: ['A) 189', 'B) 216', 'C) 231', 'D) 264'],
      correctOption: 'C) 231',
      distractorTrap: 'Asal çarpan sayısı 1 şartını (asal kuvvet: 8 ve 9) gözden kaçırıp EBOB = 3 almak.',
      solutionSteps: '168 için en büyük tek asal çarpanlı bölen 2³ = 8, 99 için 3² = 9. (168/8) × (99/9) = 21 × 11 = 231.'
    },
    {
      id: 'MAT-2',
      grades: ['8. Sınıf (LGS)', '9. Sınıf (Maarif Modeli)'],
      subject: 'Matematik • Üslü İfadeler & Bilimsel Gösterim',
      keywords: ['bilimsel', 'üslü', '10^', 'sayılar'],
      questionText:
        'Yatayda 32, dikeyde 25 eş kare modülden oluşan bir ekranda her modülde 1 saniyede 125⁵ nanojul enerji tüketen 1024 piksel vardır. Ekranın 1 saniyede tükettiği enerjinin joule cinsinden bilimsel gösterimi nedir? (1 Jul = 10⁹ nanojul)',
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
      questionText:
        'Alanları 75 cm², 147 cm² ve 192 cm² olan üç kareden birer kenar çubuğu alınarak uç uca ekleniyor ve bir üçgen oluşturuluyor. Bu üçgenin çevresinin uzunluğu kaç santimetredir?',
      options: ['A) √1200', 'B) √1500', 'C) √1800', 'D) √2700'],
      correctOption: 'A) √1200',
      distractorTrap: 'Kök içlerini doğrudan toplayıp √414 işaretlemek.',
      solutionSteps: '5√3 + 7√3 + 8√3 = 20√3 = √1200 cm.'
    },
    {
      id: 'MAT-4',
      grades: ['8. Sınıf (LGS)', '9. Sınıf (Maarif Modeli)', '10. Sınıf (Maarif Modeli)'],
      subject: 'Matematik • Veriden Olasılığa',
      keywords: ['olasılık', 'veri', 'istatistik'],
      questionText:
        '1’den 12’ye kadar numaralandırılmış özdeş kartların bulunduğu bir torbadan rastgele çekilen kartın pozitif tam sayı çarpan sayısının tek sayı olma olasılığı kaçtır?',
      options: ['A) 1/6', 'B) 1/4', 'C) 1/3', 'D) 1/2'],
      correctOption: 'B) 1/4',
      distractorTrap: 'Pozitif çarpan sayısı tek olan sayıların tam kare sayılar (1, 4, 9) olduğunu unutmak.',
      solutionSteps: 'Tam kare sayılar {1, 4, 9} → 3/12 = 1/4.'
    },
    {
      id: 'MAT-5',
      grades: ['9. Sınıf (Maarif Modeli)', '10. Sınıf (Maarif Modeli)'],
      subject: 'Matematik • Gerçek Sayı Aralıkları & Mutlak Değer',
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
      grades: ['10. Sınıf (Maarif Modeli)', '11. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Matematik • Fonksiyonlar & Nicelikler',
      keywords: ['fonksiyon', 'parabol', 'karesel', 'nicelik'],
      questionText:
        'Gerçel sayılar kümesi üzerinde tanımlı g(x) = -(x - 3)² + 7 fonksiyonunun [-1, 5] kapalı aralığındaki en büyük ve en küçük değerlerinin toplamı kaçtır?',
      options: ['A) -2', 'B) 2', 'C) 7', 'D) 10'],
      correctOption: 'A) -2',
      distractorTrap: 'Tepe noktası x = 3’ün [-1, 5] aralığı içinde kaldığını gözden kaçırmak.',
      solutionSteps: 'En büyük değer g(3) = 7, en küçük değer g(-1) = -9; toplam = 7 + (-9) = -2.'
    },
    {
      id: 'MAT-7',
      grades: ['11. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Matematik • Üstel ve Logaritmik Fonksiyonlar',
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
      grades: ['12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Matematik • Limit ve Süreklilik',
      keywords: ['limit', 'süreklilik', 'türev', 'değişimin matematiği'],
      questionText:
        'Gerçel sayılar kümesi üzerinde tanımlı f(x) = (x² - 9) / (x - 3) (x ≠ 3) fonksiyonunun x = 3 noktasında sürekli olabilmesi için f(3) kaç olmalıdır?',
      options: ['A) 0', 'B) 3', 'C) 6', 'D) 9'],
      correctOption: 'C) 6',
      distractorTrap: '0/0 belirsizliğinde sadeleştirme yapmadan doğrudan tanımsızdır demek.',
      solutionSteps: 'lim(x→3) [(x-3)(x+3)/(x-3)] = lim(x→3)(x+3) = 6.'
    },
    {
      id: 'MAT-9',
      grades: ['8. Sınıf (LGS)', '9. Sınıf (Maarif Modeli)', '10. Sınıf (Maarif Modeli)'],
      subject: 'Matematik • Geometrik Şekiller & Benzerlik',
      keywords: ['üçgen', 'benzerlik', 'eşlik', 'geometri', 'öklid'],
      questionText:
        'ABC dik üçgeninde [AH] ⊥ [BC], |BH| = 4 cm ve |HC| = 9 cm olduğuna göre |AH| + |AB| toplamı kaç santimetredir?',
      options: ['A) 6 + 2√13', 'B) 6 + 3√13', 'C) 12', 'D) 13'],
      correctOption: 'A) 6 + 2√13',
      distractorTrap: 'Öklid bağıntılarında h² = p·k ile c² = p·a formüllerini karıştırmak.',
      solutionSteps: 'h² = 4·9 = 36 → |AH| = 6 cm; |AB|² = 4·13 = 52 → |AB| = 2√13 cm.'
    },
    {
      id: 'MAT-10',
      grades: ['9. Sınıf (Maarif Modeli)', '10. Sınıf (Maarif Modeli)'],
      subject: 'Matematik • Algoritma ve Mantık',
      keywords: ['algoritma', 'mantık', 'önerme', 'bilişim'],
      questionText:
        'Öklid algoritmasında başlangıçta a = 120 ve b = 72 girildiğinde, her adımda büyük sayıdan küçük sayı çıkarılarak eşitlik sağlanıncaya kadar döngü sürdürülürse döngü sonunda bulunan EBOB değeri kaçtır?',
      options: ['A) 12', 'B) 18', 'C) 24', 'D) 36'],
      correctOption: 'C) 24',
      distractorTrap: 'Çıkarma döngüsünü bir adım erken sonlandırıp 48 işaretlemek.',
      solutionSteps: '120 - 72 = 48 → 72 - 48 = 24 → 48 - 24 = 24. Eşitlik sağlandığında sonuç 24’tür.'
    }
  ],
  Fizik: [
    {
      id: 'FIZ-1',
      grades: ['8. Sınıf (LGS)', '9. Sınıf (Maarif Modeli)'],
      subject: 'Fizik • Akışkanlar & Bernoulli İlkesi',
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
      distractorTrap: 'Sürati artan akışkanın çeper basıncının da artacağını düşünmek.',
      solutionSteps: 'Kesit alanı daraldıkça sürat artar; Bernoulli İlkesi gereği statik basınç azalır.'
    },
    {
      id: 'FIZ-2',
      grades: ['10. Sınıf (Maarif Modeli)', '11. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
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
      grades: ['9. Sınıf (Maarif Modeli)', '10. Sınıf (Maarif Modeli)', '11. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Fizik • Kuvvet ve Hareket',
      keywords: ['kuvvet', 'hareket', 'ivme', 'hız', 'newton'],
      questionText:
        'Sürtünmesiz yatay düzlemde durmakta olan 4 kg kütleli bir cisme yatay doğrultuda 20 N büyüklüğünde sabit net kuvvet 3 saniye boyunca uygulanıyor. 3. saniye sonunda cismin yer değiştirmesi kaç metredir?',
      options: ['A) 15', 'B) 22,5', 'C) 30', 'D) 45'],
      correctOption: 'B) 22,5',
      distractorTrap: 'x = ½·a·t² formülündeki 1/2 çarpanını unutarak 45 m bulmak.',
      solutionSteps: 'a = F/m = 20/4 = 5 m/s²; x = ½ · 5 · 3² = 22,5 m.'
    },
    {
      id: 'FIZ-4',
      grades: ['8. Sınıf (LGS)', '9. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Fizik • Enerji, Isı & Fotoelektrik',
      keywords: ['enerji', 'ısı', 'öz ısı', 'sıcaklık', 'fotoelektrik'],
      questionText:
        'Deniz kıyısındaki yerleşim yerlerinde gece ile gündüz arasındaki sıcaklık farkının karasal bölgelere göre daha az olmasının temel nedeni suyun hangi özelliğidir?',
      options: ['A) Öz ısısının yüksek olması', 'B) Yoğunluğunun büyük olması', 'C) İletkenliğinin yüksek olması', 'D) Donarken hacminin artması'],
      correctOption: 'A) Öz ısısının yüksek olması',
      distractorTrap: 'Öz ısı ile ısı sığası ve hâl değişimi ısısını karıştırmak.',
      solutionSteps: 'Öz ısısı yüksek olan su geç ısınır ve geç soğur; bu da sıcaklık farkını dengeler.'
    }
  ],
  Kimya: [
    {
      id: 'KIM-1',
      grades: ['8. Sınıf (LGS)', '9. Sınıf (Maarif Modeli)', '10. Sınıf (Maarif Modeli)'],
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
      grades: ['11. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Kimya • Elektrokimya & Galvanik Hücreler',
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
      grades: ['8. Sınıf (LGS)', '9. Sınıf (Maarif Modeli)', '10. Sınıf (Maarif Modeli)'],
      subject: 'Biyoloji • Yaşam & Suyun Özellikleri',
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
      grades: ['11. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Biyoloji • Homeostazi & Endokrin Sistem',
      keywords: ['homeostazi', 'geri bildirim', 'hipofiz', 'endokrin', 'gen'],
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
      subject: 'Türk Dili ve Edebiyatı • Sözün İnceliği',
      keywords: ['sözün inceliği', 'imge', 'şiir', 'edebi'],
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
      subject: 'Türk Dili ve Edebiyatı • Nesillerin Mirası',
      keywords: ['dede korkut', 'destan', 'nesillerin mirası', 'hikâye'],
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
      subject: 'Tarih • Eski Çağ Medeniyetleri',
      keywords: ['tarım', 'artı ürün', 'eski çağ', 'konargöçer'],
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
      subject: 'Tarih • Beylikten Devlete Osmanlı',
      keywords: ['iskân', 'istimalet', 'osmanlı', 'rumeli'],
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
      subject: 'Coğrafya • Afetler ve Sürdürülebilir Çevre',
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
    },
    {
      id: 'COG-2',
      subject: 'Coğrafya • Gezegen Sınırı & İklim',
      keywords: ['gezegen sınırı', 'iklim', 'su', 'sürdürülebilir'],
      questionText:
        '“Gezegen Sınırı” yaklaşımına göre insan faaliyetlerinin Dünya’nın kendini yenileme kapasitesini aşması durumunda ortaya çıkan en kritik küresel risk nedir?',
      options: [
        'A) Biyoçeşitlilik kaybı, iklim değişikliği ve tatlı su döngüsünde geri dönüşü zor eşiklerin aşılması',
        'B) Yerkürenin eksen eğikliğinin artarak mevsimlerin ortadan kalkması',
        'C) Levha tektoniği hareketlerinin tamamen durması',
        'D) Atmosferdeki azot oranının %90’ın üzerine çıkması'
      ],
      correctOption: 'A) Biyoçeşitlilik kaybı, iklim değişikliği ve tatlı su döngüsünde geri dönüşü zor eşiklerin aşılması',
      distractorTrap: 'Ekolojik eşiklerle jeolojik/astronomik süreçleri karıştırmak.',
      solutionSteps: 'Gezegen sınırı iklim, biyosfer ve tatlı su döngülerindeki kritik dayanıklılık eşiklerini ifade eder.'
    }
  ],
  'Felsefe & Din Kültürü': [
    {
      id: 'FEL-1',
      grades: ['10. Sınıf (Maarif Modeli)', '12. Sınıf (Maarif Modeli / YKS)'],
      subject: 'Felsefe • Mantık ve Argümantasyon (FEL.10.2)',
      keywords: ['mantık', 'safsata', 'argüman', 'özdeşlik', 'fel.10.2'],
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
    },
    {
      id: 'FEL-2',
      grades: ['10. Sınıf (Maarif Modeli)'],
      subject: 'Felsefe • Bilgi Felsefesi (FEL.10.4)',
      keywords: ['bilgi', 'uygunluk', 'tutarlılık', 'doğruluk', 'fel.10.4'],
      questionText:
        '“Dışarıda yağmur yağıyor” önermesinin doğruluğunun, pencereden dışarı bakılarak gerçekten yağmur yağıp yağmadığının gözlemlenmesiyle belirlenmesi hangi doğruluk ölçütüne dayanır?',
      options: [
        'A) Uygunluk (düşünce ile nesnesi arasındaki örtüşme)',
        'B) Tutarlılık (önermenin sistem içindeki diğer önermelerle çelişmemesi)',
        'C) Tümel uzlaşım (çoğunluğun aynı yargıda birleşmesi)',
        'D) Apaçıklık (bilginin açık ve kuşkuya yer bırakmaması)'
      ],
      correctOption: 'A) Uygunluk (düşünce ile nesnesi arasındaki örtüşme)',
      distractorTrap: 'Uygunluk ile tutarlılık doğruluk ölçütlerini karıştırmak.',
      solutionSteps: 'Yargının dış dünyadaki gerçeklikle örtüşmesi uygunluk ölçütüdür.'
    },
    {
      id: 'FEL-3',
      grades: ['11. Sınıf (Maarif Modeli)'],
      subject: 'Felsefe • Çevre Sorunları ve Felsefe (FEL.11.1)',
      keywords: ['çevre', 'etik', 'ekosistem', 'doğa', 'fel.11.1'],
      questionText:
        'Doğadaki yalnızca canlı varlıkların değil; akarsuların, toprakların, atmosferin ve tüm ekosistemlerin kendi başlarına içsel bir değere sahip olduğunu savunan yaklaşım aşağıdakilerden hangisidir?',
      options: [
        'A) Çevre merkezci (ekosentrik) etik',
        'B) İnsan merkezci (antroposentrik) etik',
        'C) Faydacı bireysel etik',
        'D) Mekanik doğa anlayışı'
      ],
      correctOption: 'A) Çevre merkezci (ekosentrik) etik',
      distractorTrap: 'Canlı merkezci etik ile cansız unsurları da kapsayan çevre merkezci etiği karıştırmak.',
      solutionSteps: 'Çevre merkezci etik tüm ekosistemi içsel değere sahip bir bütün olarak kabul eder.'
    },
    {
      id: 'FEL-4',
      grades: ['11. Sınıf (Maarif Modeli)'],
      subject: 'Felsefe • Teknoloji ve Hayat (FEL.11.2)',
      keywords: ['teknoloji', 'simülasyon', 'yabancılaşma', 'baudrillard', 'fel.11.2'],
      questionText:
        'J. Baudrillard’ın “simülasyon kuramı”na göre dijital göstergelerin gerçekliğin yerini alarak gerçeğin kendisinden daha gerçekmiş gibi algılanmasına yol açan durum hangisiyle ifade edilir?',
      options: [
        'A) Hipergerçeklik (üst-gerçeklik)',
        'B) Yöntemsel şüphe',
        'C) Doğal hukuk düzeni',
        'D) Tümel uzlaşım'
      ],
      correctOption: 'A) Hipergerçeklik (üst-gerçeklik)',
      distractorTrap: 'Klasik taklit (mimesis) kavramı ile hipergerçekliği karıştırmak.',
      solutionSteps: 'Simülasyon kuramında modellerin gerçekliğin önüne geçmesine hipergerçeklik denir.'
    }
  ]
};

// ============================================================================
// 2018–2026 MEB / ÖSYM & MEBİ KONU FREKANS VERİTABANI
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
    },
    {
      topic: 'Olasılık & Veri Analizi',
      yearsAppeared: ['2018–2026'],
      totalCount: 34,
      recurringPattern: 'Daire grafiği merkez açısı ile sütun grafiği dönüşümü ve eş olasılıklı çekim.',
      sampleCloneQuestion:
        'Daire grafiğinde 144° ile gösterilen stok grubu %25 artırıldığında yeni merkez açısı kaç derece olur?'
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
    },
    {
      topic: 'Fonksiyonlar, Kümeler & Olasılık',
      yearsAppeared: ['2018–2026'],
      totalCount: 48,
      recurringPattern: 'Parçalı ve mutlak değer grafikleri ile Venn şeması küme farkı problemleri.',
      sampleCloneQuestion:
        'f(x) = |x - 2| - 4 fonksiyonunun eksenleri kestiği noktaların oluşturduğu üçgenin alanı kaç birimkaredir?'
    }
  ],
  'AYT Matematik': [
    {
      topic: 'Polinomlar & Parabol',
      yearsAppeared: ['2018–2026'],
      totalCount: 39,
      recurringPattern: 'Kök-katsayı ilişkileri ve parabol tepe noktası öteleme uygulamaları.',
      sampleCloneQuestion:
        'Başkatsayısı 1 olan üçüncü dereceden P(x) polinomu P(1)=P(2)=P(3)=4 ise P(4) değeri kaçtır?'
    },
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
  ],
  '9. Sınıf MEBİ (2026)': [
    {
      topic: 'Üslü-Köklü Örüntüler & Mutlak Değer Aralıkları',
      yearsAppeared: ['2026'],
      totalCount: 64,
      recurringPattern: 'Rasyonel üs dönüşümleri ve tolerans/hata payı mutlak değerli eşitsizlikleri.',
      sampleCloneQuestion:
        'Termometre 77 °F gösterdiğinde ±3 °F hata payı varsa gerçek sıcaklığın Celsius aralığı nedir?'
    },
    {
      topic: 'Doğrusal & Parçalı Fonksiyon Modelleri',
      yearsAppeared: ['2026'],
      totalCount: 58,
      recurringPattern: 'f(x) = x referans fonksiyonundan öteleme ve iki tarife grafiğinin kesişimi.',
      sampleCloneQuestion:
        'A paketi 200 + 5x TL, B paketi 150 + 7x TL ise kaç GB sonrası A paketi daha ekonomik olur?'
    },
    {
      topic: 'Eşlik-Benzerlik, Algoritma & Olasılık',
      yearsAppeared: ['2026'],
      totalCount: 72,
      recurringPattern: 'Thales-Öklid-Pisagor teoremleri, akış şeması mantık bağlaçları ve deneysel olasılık.',
      sampleCloneQuestion:
        'Öklid algoritmasında a = 120 ve b = 72 girildiğinde döngü sonunda bulunan EBOB kaçtır?'
    }
  ],
  'Felsefe & Sosyal (2026)': [
    {
      topic: 'Mantık, Argümantasyon & Safsatalar (FEL.10.2)',
      yearsAppeared: ['2026'],
      totalCount: 30,
      recurringPattern: 'Öncül-sonuç ayrımı, akıl ilkeleri ve günlük dildeki safsataların tespiti.',
      sampleCloneQuestion:
        'Argümanı çürütmek yerine konuşmacının kişiliğine saldırmak hangi safsata türüne girer?'
    },
    {
      topic: 'Çevre Etiği & Teknoloji Felsefesi (FEL.11.1–2)',
      yearsAppeared: ['2026'],
      totalCount: 32,
      recurringPattern: 'İnsan/canlı/çevre merkezci etik ayrımı ve Baudrillard simülasyon kuramı.',
      sampleCloneQuestion:
        'Dijital göstergelerin gerçekliğin yerine geçerek ondan daha gerçek algılanmasına ne ad verilir?'
    }
  ]
};

const DEFAULT_REPORT_DATA = {
  studentSummary: {
    estimatedNet: '80,67 Net',
    targetNet: '86,00 Net',
    detectedWrongCount: 5,
    detectedBlankCount: 2,
    recommendedQuestionCount: 10,
    gapAnalysis:
      'Tespit edilen 5 yanlış ve 2 boş kazanım için toplam 10 soruluk kişiselleştirilmiş telafi fasikülü oluşturuldu.',
    priorityTopics: [
      'Üslü & Kareköklü İfadeler',
      'EBOB-EKOK Yerleşim',
      'Olumsuz Soru Kökü Analizi'
    ]
  },
  twinQuestions: SUBJECT_QUESTION_POOL.Matematik,
  weeklyPlan: [
    {
      day: '1. Gün • Pazartesi',
      focus: 'Üslü-Köklü Birim Dönüşümü',
      blocks: [
        { time: '17:00 - 17:45', task: 'Hatalı soruların kalem izi analizi', type: 'Analiz' },
        { time: '18:00 - 18:50', task: '10 soruluk ikiz kazanım fasikülü çözümü', type: 'Pratik' }
      ]
    },
    {
      day: '3. Gün • Çarşamba (1. Tekrar)',
      focus: 'EBOB-EKOK & 1. Gün Yanlışları',
      blocks: [
        { time: '17:00 - 17:40', task: '1. gün yanlışlarının boş şablonla tekrarı', type: '1-3-7 Tekrar' },
        { time: '17:50 - 18:40', task: 'Karma hız testi', type: 'Deneme' }
      ]
    },
    {
      day: '7. Gün • Pazar (Kapanış)',
      focus: 'Haftalık Kapanış Mini Denemesi',
      blocks: [
        { time: '10:30 - 11:50', task: 'Kişiye Özel A4 PDF Fasikül Sınavı', type: 'Sınav' },
        { time: '12:00 - 12:30', task: 'Haftalık Net Gelişim Raporu', type: 'Rapor' }
      ]
    }
  ]
};

function computeDynamicQuestionCount(rawText, uploadedCount, manualOverride = 'auto') {
  if (manualOverride !== 'auto') {
    const parsed = parseInt(manualOverride, 10);
    if (!Number.isNaN(parsed)) return parsed;
  }
  const text = String(rawText || '').toLowerCase();
  const yMatches = [...text.matchAll(/(\d+)\s*y\b/g)].map((m) => parseInt(m[1], 10));
  const bMatches = [...text.matchAll(/(\d+)\s*b\b/g)].map((m) => parseInt(m[1], 10));
  const totalWrong = yMatches.reduce((acc, n) => acc + n, 0);
  const totalBlank = bMatches.reduce((acc, n) => acc + n, 0);
  const topicLineCount = text
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean).length;

  let count = 10;
  if (totalWrong + totalBlank > 0) {
    count = Math.round(totalWrong * 1.4 + totalBlank * 1.0 + 3);
  } else if (uploadedCount > 0) {
    count = Math.min(14, Math.max(8, uploadedCount * 4 + 4));
  } else if (topicLineCount > 1) {
    count = Math.min(14, Math.max(8, topicLineCount * 3 + 2));
  }
  return Math.max(6, Math.min(14, count));
}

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

function buildLocalQuestionsForTarget(subject, rawText, targetCount, grade = '8. Sınıf (LGS)', paceMode = 'same') {
  const pool = SUBJECT_QUESTION_POOL[subject] || SUBJECT_QUESTION_POOL.Matematik;
  const queryLower = String(rawText || '').toLowerCase();
  const isHighSchool = !grade.includes('8. Sınıf');

  const gradeMatched = pool.filter((q) => !q.grades || q.grades.includes(grade));
  const activePool = gradeMatched.length > 0 ? gradeMatched : pool;

  const prioritized = [
    ...activePool.filter((q) => q.keywords?.some((kw) => queryLower.includes(kw))),
    ...activePool.filter((q) => !q.keywords?.some((kw) => queryLower.includes(kw)))
  ];

  const paceLabel =
    paceMode === 'easier' ? 'Isınma Seviyesi' : paceMode === 'harder' ? 'Zorlayıcı Düzey' : 'Eş Seviye İkiz';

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
      qText = `[Varyant ${cycle + 1}] ${qText}`;
    }

    if (isHighSchool && opts.length === 4) {
      opts.push('E) Hiçbiri / Belirlenemez');
    }

    result.push({
      ...base,
      id: `${base.id}-${Date.now().toString().slice(-4)}-${i + 1}`,
      subject: `${subject} • ${base.subject.split('•')[1]?.trim() || 'Kazanım'} (${paceLabel})`,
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
  // Kullanıcı & Kurum Oturumu
  const [currentUser, setCurrentUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authForm, setAuthForm] = useState({
    fullName: '',
    email: '',
    role: 'Öğrenci / Veli',
    institutionName: ''
  });
  const [savedReports, setSavedReports] = useState(() => {
    try {
      const saved = localStorage.getItem('am_saved_reports_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);

  // Karne Röntgeni & A4 PDF Motoru (Kalıcı Oturum Verileri)
  const [studentName, setStudentName] = useState(() => localStorage.getItem('am_student_name') || 'Efe Talha Yavaş');
  const [examGroup, setExamGroup] = useState(() => localStorage.getItem('am_exam_group') || '8. Sınıf (LGS)');
  const [selectedSubject, setSelectedSubject] = useState(() => localStorage.getItem('am_subject') || 'Matematik');
  const [targetScore, setTargetScore] = useState(() => localStorage.getItem('am_target_score') || '485+ Fen Lisesi');
  const [scoreInputText, setScoreInputText] = useState(
    'Matematik: 15D 4Y 1B\nEksik Konular: Bilimsel Gösterim, Kareköklü Çevre, EBOB-EKOK Yerleşim.'
  );
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [questionCountOverride, setQuestionCountOverride] = useState('auto');

  // Etkileşimli Öğrenci Sınav & Kronometre Durumu
  const [selectedQuestionChoices, setSelectedQuestionChoices] = useState({});
  const [scratchNotes, setScratchNotes] = useState({});
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(20 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isUntimedMode, setIsUntimedMode] = useState(false);
  const [focusedQuestionIdx, setFocusedQuestionIdx] = useState(0);
  const [errorReasonTag, setErrorReasonTag] = useState('Bilgi Eksiği');
  const [parentCardOpen, setParentCardOpen] = useState(false);
  const [newSpacedTopic, setNewSpacedTopic] = useState('');
  const [statusToast, setStatusToast] = useState('');

  // 3 Günlük Ücretsiz Deneme & Günlük Röntgen Sayacı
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
      const raw = JSON.parse(localStorage.getItem('am_daily_usage_v1') || '{}');
      return raw.date === today ? raw.count || 0 : 0;
    } catch (_) {
      return 0;
    }
  });

  const [activeReport, setActiveReport] = useState(() => {
    try {
      const saved = localStorage.getItem('am_active_report_v1');
      return saved ? JSON.parse(saved) : DEFAULT_REPORT_DATA;
    } catch (_) {
      return DEFAULT_REPORT_DATA;
    }
  });
  const [activeTab, setActiveTab] = useState('fasikul');
  const [a4TwoColumnMode, setA4TwoColumnMode] = useState(true);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [completedBlocks, setCompletedBlocks] = useState(() => {
    try {
      const saved = localStorage.getItem('am_completed_blocks_v1');
      return saved ? JSON.parse(saved) : {};
    } catch (_) {
      return {};
    }
  });
  const [customApiKey, setCustomApiKey] = useState(() => {
    try {
      return sessionStorage.getItem('am_gemini_key') || '';
    } catch (_) {
      return '';
    }
  });
  const [showApiConfig, setShowApiConfig] = useState(false);
  const [engineStatus, setEngineStatus] = useState('Hazır');
  const [requestTimestamps, setRequestTimestamps] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Kalem İzi Bilişsel Koçu
  const [coachQuestion, setCoachQuestion] = useState(
    '25·10⁶ buldum ama cevap anahtarı 2,5·10⁷ diyor, nerede hata yaptım?'
  );
  const [scratchImage, setScratchImage] = useState(null);
  const [coachMessages, setCoachMessages] = useState([
    {
      role: 'system',
      text: 'Çözüm adımını yaz veya kâğıt fotoğrafını yükle; cevabı doğrudan vermeden takıldığın noktayı birlikte bulalım.'
    }
  ]);
  const [isCoachThinking, setIsCoachThinking] = useState(false);

  // Soru Matrisi
  const [selectedMatrixExam, setSelectedMatrixExam] = useState('LGS Matematik & Fen');
  const [matrixSearch, setMatrixSearch] = useState('');

  // Kurum & Koç Paneli
  const [coachStudents, setCoachStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('am_coach_students_v1');
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return [
      {
        id: 'stu-1',
        name: 'Efe Talha Yavaş',
        grade: '8. Sınıf (LGS)',
        subject: 'Matematik',
        target: '485+ Fen Lisesi',
        lastNet: '80,67 Net',
        spacedReviewStatus: '3. Gün Tekrarı',
        weakTopics: 'Üslü & Kareköklü Birim Dönüşümü, EBOB-EKOK',
        rawScoreText: 'Matematik: 15D 4Y 1B • Üslü-Köklü & EBOB-EKOK'
      },
      {
        id: 'stu-2',
        name: 'Zeynep Sude Karahan',
        grade: '10. Sınıf (Maarif Modeli)',
        subject: 'Felsefe & Din Kültürü',
        target: 'Okul 1.liği',
        lastNet: '88,50 Puan',
        spacedReviewStatus: '1. Gün Tekrarı',
        weakTopics: 'Mantık ve Argümantasyon, Bilgi Felsefesi',
        rawScoreText: 'Felsefe: 14D 5Y 1B • Safsatalar & Doğruluk Ölçütleri'
      },
      {
        id: 'stu-3',
        name: 'Mert Kaan Demir',
        grade: '12. Sınıf (Maarif Modeli / YKS)',
        subject: 'Matematik',
        target: 'İlk 15.000 Sayısal',
        lastNet: '96,25 TYT',
        spacedReviewStatus: '7. Gün Tamam',
        weakTopics: 'Limit-Süreklilik, Logaritmik Fonksiyonlar',
        rawScoreText: 'Matematik: 32D 6Y 2B • Limit & Logaritma'
      }
    ];
  });
  const [newStudentForm, setNewStudentForm] = useState({
    name: '',
    grade: '9. Sınıf (Maarif Modeli)',
    subject: 'Matematik',
    target: '',
    lastNet: '',
    weakTopics: ''
  });
  const [showAddStudentForm, setShowAddStudentForm] = useState(false);

  // Altyapı & Ödeme Modalları
  const [deployGuideOpen, setDeployGuideOpen] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState('');
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState('Dijital Pro Paketi (1.490 ₺/Ay)');
  const [orderForm, setOrderForm] = useState({
    parentOrStudentName: '',
    phone: '',
    grade: '8. Sınıf (LGS)'
  });
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const fileInputRef = useRef(null);
  const scratchInputRef = useRef(null);
  const questionCardRefs = useRef([]);

  const notify = (msg) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(''), 3000);
  };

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
      setCopiedSnippet(key);
      notify('Metin panoya kopyalandı.');
      setTimeout(() => setCopiedSnippet(''), 2000);
    } catch (_) {
      notify('Kopyalama sırasında bir sorun oluştu.');
    }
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
    notify('Test değerlendirildi ve cevap anahtarı açıldı.');
  };

  const handleResetExam = () => {
    setSelectedQuestionChoices({});
    setScratchNotes({});
    setIsExamSubmitted(false);
    setShowAnswerKey(false);
    setFocusedQuestionIdx(0);
    setTimerSeconds(activeReport.twinQuestions.length * 120);
    setIsTimerRunning(false);
    notify('Test sıfırlandı, yeniden çözebilirsin.');
  };

  const formattedTimer = isUntimedMode
    ? 'Süresiz'
    : `${String(Math.floor(timerSeconds / 60)).padStart(2, '0')}:${String(timerSeconds % 60).padStart(2, '0')}`;

  useEffect(() => {
    try {
      localStorage.setItem('am_student_name', studentName);
      localStorage.setItem('am_exam_group', examGroup);
      localStorage.setItem('am_subject', selectedSubject);
      localStorage.setItem('am_target_score', targetScore);
    } catch (_) {}
  }, [studentName, examGroup, selectedSubject, targetScore]);

  useEffect(() => {
    try {
      localStorage.setItem('am_active_report_v1', JSON.stringify(activeReport));
    } catch (_) {}
  }, [activeReport]);

  useEffect(() => {
    try {
      localStorage.setItem('am_saved_reports_v1', JSON.stringify(savedReports));
    } catch (_) {}
  }, [savedReports]);

  useEffect(() => {
    try {
      localStorage.setItem('am_coach_students_v1', JSON.stringify(coachStudents));
    } catch (_) {}
  }, [coachStudents]);

  useEffect(() => {
    try {
      localStorage.setItem('am_completed_blocks_v1', JSON.stringify(completedBlocks));
    } catch (_) {}
  }, [completedBlocks]);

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

  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (activeTab !== 'fasikul' || isExamSubmitted) return;
      const questions = activeReport.twinQuestions || [];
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
            handleSelectOption(currentQ.id, opt);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, isExamSubmitted, activeReport.twinQuestions, focusedQuestionIdx]);

  const handleApiKeyChange = (val) => {
    setCustomApiKey(val);
    try {
      if (val.trim()) sessionStorage.setItem('am_gemini_key', val.trim());
      else sessionStorage.removeItem('am_gemini_key');
    } catch (_) {}
  };

  const sanitizeForAI = (raw) => {
    let text = String(raw || '');
    if (studentName && studentName.trim().length > 2) {
      const esc = studentName.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      text = text.replace(new RegExp(esc, 'gi'), '[ÖĞRENCİ]');
    }
    text = text.replace(/\b0?5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b/g, '[TELEFON]');
    text = text.replace(/\b\d{11}\b/g, '[KİMLİK]');
    return text;
  };

  // Hız Sınırlamalı ve Üstel Geri Çekilmeli Güvenli Gemini Çağrısı (Önce Sunucu Proxy /api/analyze, Sonra Oturum Anahtarı)
  const callGeminiSecure = async ({ parts, systemInstruction, responseMimeType }) => {
    const now = Date.now();
    const recent = requestTimestamps.filter((t) => now - t < 60000);
    if (recent.length >= 12) {
      setEngineStatus('Hız Sınırı • Yerel Motor');
      return null;
    }
    setRequestTimestamps([...recent, now]);

    const payload = {
      contents: [{ role: 'user', parts }],
      ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
      ...(responseMimeType
        ? { generationConfig: { responseMimeType, temperature: 0.85 } }
        : { generationConfig: { temperature: 0.8 } })
    };

    // 1. Adım: Canlı sunucuda /api/analyze proxy varsa öğrenci anahtar girmeden doğrudan kullanır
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
          setEngineStatus('Ücretsiz Canlı AI Aktif');
          return proxyText;
        }
      }
    } catch (_) {
      // Yerel geliştirmede proxy yoksa istemci oturum anahtarına geç
    }

    // 2. Adım: İstemci oturum belleğindeki API anahtarı
    const key = customApiKey.trim();
    if (!key) return null;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${key}`;

    const delays = [1000, 2000, 4000];
    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (text) {
            setEngineStatus('Gemini AI Aktif');
            return text;
          }
        }
        if ((res.status === 429 || res.status >= 500) && attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        break;
      } catch (_) {
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
      }
    }
    setEngineStatus('Yerel Yedek Motor');
    return null;
  };

  const handleMultiFileUpload = async (e) => {
    const rawFiles = Array.from(e.target.files || []);
    if (uploadedFiles.length + rawFiles.length > 5) {
      notify('En fazla 5 sayfa test fotoğrafı/PDF yükleyebilirsiniz.');
    }
    const files = rawFiles.slice(0, Math.max(0, 5 - uploadedFiles.length));
    for (const file of files) {
      const processed = await compressImageFile(file);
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
    if (!customApiKey.trim()) {
      notify('Fotoğraflar yüklendi! Görselleri okumak için sağ üstteki Anahtar ikonundan Gemini API anahtarını girin.');
    } else {
      notify(`${files.length} sayfa sıkıştırılarak analize hazırlandı.`);
    }
  };

  const toggleCurriculumTopic = (topic) => {
    setScoreInputText((prev) => {
      if (prev.includes(topic)) {
        return prev
          .replace(`• ${topic}`, '')
          .replace(topic, '')
          .replace(/\n{2,}/g, '\n')
          .trim();
      }
      return `${prev.trim()}\n• ${topic}`;
    });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!authForm.fullName.trim() || !authForm.email.trim()) return;
    setCurrentUser({
      ...authForm,
      quotaRemaining: 300,
      fascicleRemaining: 4
    });
    setStudentName(authForm.fullName);
    setAuthModalOpen(false);
    notify('Oturum ve kurum ayarları kaydedildi.');
  };

  const runAnalysis = async (paceMode = 'same') => {
    if (!scoreInputText.trim() && uploadedFiles.length === 0) {
      notify('Lütfen önce eksik konu/net bilgisi yazın veya test fotoğrafı yükleyin.');
      return;
    }
    setIsAnalyzing(true);
    const targetQuestionCount = computeDynamicQuestionCount(
      scoreInputText,
      uploadedFiles.length,
      questionCountOverride
    );
    const safeInput = sanitizeForAI(scoreInputText);
    const uniqueSeed = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const optionCountRule = examGroup.includes('8. Sınıf') ? '4 şıklı (A, B, C, D)' : '5 şıklı (A, B, C, D, E)';

    const paceInstruction =
      paceMode === 'easier'
        ? 'Soruları aynı kazanımdan ancak sayıları ve adımları KOLAYLAŞTIRILMIŞ seviyede kurgula.'
        : paceMode === 'harder'
        ? 'Soruları aynı kazanımdan ancak çok adımlı yorum ekleyerek ZORLAŞTIRILMIŞ seviyede kurgula.'
        : 'Soruları öğrencinin yanlış/boş bıraktığı sorularla BİREBİR EŞ SEVİYEDE ikiz sorular olarak kurgula.';

    try {
      const imageParts = uploadedFiles
        .filter((f) => f.base64)
        .map((f) => ({ inlineData: { mimeType: f.mimeType, data: f.base64 } }));

      const prompt = `Sen deneyimli bir ${examGroup} - ${selectedSubject} (2026 Türkiye Yüzyılı Maarif Modeli) ölçme-değerlendirme uzmanısın.
Oturum Kodu: ${uniqueSeed}. Hedef: ${targetScore}.
Öğrenci verisi / yanlış-boş analizi: "${safeInput}". Yüklenen sayfa sayısı: ${uploadedFiles.length}.
${
  imageParts.length > 0
    ? 'ÇOK ÖNEMLİ: Ekteki test fotoğraf(lar)ındaki soruları, özellikle yanlış işaretlenmiş veya boş bırakılmış olanları tek tek oku. Her bir hatalı/boş sorunun kazanımını tespit et ve o soruların birebir mantığında ama sayıları/bağlamı değiştirilmiş ÖZGÜN İKİZ SORULAR üret!'
    : ''
}
Öğrencinin hata ve boş yoğunluğuna göre TAM OLARAK ${targetQuestionCount} ADET birbirinden özgün, ${optionCountRule}, sayı ve bağlamları yenilenmiş çoktan seçmeli soru üret. ${paceInstruction}
SADECE aşağıdaki JSON şemasında yanıt ver:
{
  "studentSummary": {
    "estimatedNet": "Hesaplanan Net",
    "targetNet": "${targetScore}",
    "recommendedQuestionCount": ${targetQuestionCount},
    "gapAnalysis": "Fotoğraflardan ve verilerden tespit edilen hata ve eksik kazanım özeti...",
    "priorityTopics": ["Konu 1", "Konu 2", "Konu 3"]
  },
  "twinQuestions": [
    {
      "id": "Q-1",
      "subject": "${selectedSubject} • Kazanım Başlığı",
      "questionText": "Özgün soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctOption": "B) ...",
      "distractorTrap": "Çeldirici hatası açıklaması",
      "solutionSteps": "Adım adım çözüm"
    }
  ]
}`;

      const rawText = await callGeminiSecure({
        parts: [{ text: prompt }, ...imageParts],
        responseMimeType: 'application/json'
      });

      let nextReport = null;
      let usedRealAI = false;
      if (rawText) {
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (Array.isArray(parsed.twinQuestions) && parsed.twinQuestions.length > 0) {
            const letters = ['A', 'B', 'C', 'D', 'E'];
            const normalizedQuestions = parsed.twinQuestions.map((q, idx) => ({
              ...q,
              id: q.id || `AI-${Date.now()}-${idx + 1}`,
              options: (q.options || []).map((opt, oIdx) =>
                /^[A-E]\)/.test(opt.trim()) ? opt : `${letters[oIdx] || 'A'}) ${opt}`
              )
            }));
            nextReport = {
              ...activeReport,
              ...parsed,
              studentSummary: {
                ...activeReport.studentSummary,
                ...(parsed.studentSummary || {}),
                recommendedQuestionCount: normalizedQuestions.length
              },
              twinQuestions: normalizedQuestions
            };
            usedRealAI = true;
          }
        }
      }

      if (!nextReport) {
        const localQuestions = buildLocalQuestionsForTarget(
          selectedSubject,
          scoreInputText,
          targetQuestionCount,
          examGroup,
          paceMode
        );
        nextReport = {
          ...activeReport,
          studentSummary: {
            ...activeReport.studentSummary,
            targetNet: targetScore,
            recommendedQuestionCount: localQuestions.length,
            gapAnalysis:
              uploadedFiles.length > 0 && !customApiKey.trim()
                ? `${uploadedFiles.length} sayfa test kâğıdı yapısı işlendi; ${examGroup} • ${selectedSubject} müfredatına göre ${localQuestions.length} soruluk ikiz telafi fasikülü oluşturuldu. (Canlı OCR için /api/analyze sunucusu veya API anahtarı bağlandığında fotoğraf üzerindeki el yazısı doğrudan okunur.)`
                : `${examGroup} • ${selectedSubject} (${errorReasonTag}) analizine göre ${localQuestions.length} soruluk kişiselleştirilmiş ikiz telafi fasikülü oluşturuldu.`
          },
          twinQuestions: localQuestions
        };
      }

      setActiveReport(nextReport);
      setSelectedQuestionChoices({});
      setScratchNotes({});
      setFocusedQuestionIdx(0);
      setIsExamSubmitted(false);
      setShowAnswerKey(false);
      setTimerSeconds(nextReport.twinQuestions.length * 120);
      setActiveTab('fasikul');

      // Günlük kullanım sayacını güncelle
      const today = new Date().toISOString().slice(0, 10);
      const nextCount = dailyUsageCount + 1;
      setDailyUsageCount(nextCount);
      try {
        localStorage.setItem('am_daily_usage_v1', JSON.stringify({ date: today, count: nextCount }));
      } catch (_) {}

      setSavedReports((prev) => [
        {
          id: `rep-${Date.now()}`,
          studentName,
          examGroup: `${examGroup} • ${selectedSubject}`,
          date: new Date().toLocaleDateString('tr-TR'),
          summary: `${nextReport.twinQuestions.length} Soru • ${scoreInputText.slice(0, 60)}...`,
          report: nextReport
        },
        ...prev
      ]);

      notify(
        usedRealAI
          ? `Yapay zekâ ${uploadedFiles.length > 0 ? 'fotoğrafları okudu ve ' : ''}${nextReport.twinQuestions.length} özgün soru üretti!`
          : `${nextReport.twinQuestions.length} soruluk ikiz telafi fasikülü hazırlandı.`
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Tek Tıkla Örnek Hatalı Test Kâğıdı Yükle & Canlı Röntgeni Başlat (Ziyaretçi / Tanıtım Modu)
  const loadSampleExamPaperAndRun = () => {
    const svgPaper = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="420" viewBox="0 0 760 420">
      <rect width="760" height="420" fill="#fffdf9" stroke="#d6d3d1" stroke-width="3"/>
      <text x="28" y="42" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1c1917">LGS DENEME SINAVI • MATEMATİK TESTİ (ÖĞRENCİ ÇÖZÜM KÂĞIDI)</text>
      <line x1="28" y1="54" x2="732" y2="54" stroke="#a8a29e" stroke-width="1.5"/>
      <text x="28" y="88" font-family="sans-serif" font-size="14" fill="#292524">Soru 4: 32 x 25 modülden oluşan ekranda her piksel 125^5 nJ harcıyorsa toplam enerji kaç Jul'dür?</text>
      <text x="28" y="122" font-family="sans-serif" font-size="13" fill="#44403c">A) 2,5·10^5      B) 2,5·10^7      [X] C) 25·10^6 (Öğrenci İşareti - YANLIŞ)      D) 25·10^24</text>
      <rect x="24" y="140" width="712" height="58" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="38" y="164" font-family="sans-serif" font-size="12" font-weight="bold" fill="#991b1b">Kalem İzi Tespiti: Öğrenci 25·10^6 bulmuş ancak bilimsel gösterimde katsayı aralığını (1 ≤ a &lt; 10) kontrol etmemiş.</text>
      <text x="38" y="184" font-family="sans-serif" font-size="12" fill="#7f1d1d">Önerilen Telafi: Üslü ifadelerde bilimsel gösterim + kareköklü çevre problemlerinden 10 soruluk ikiz fasikül.</text>
      <text x="28" y="236" font-family="sans-serif" font-size="14" fill="#292524">Soru 9: Alanları 75 cm², 147 cm² ve 192 cm² olan üç karenin birer kenarıyla oluşturulan üçgenin çevresi?</text>
      <text x="28" y="268" font-family="sans-serif" font-size="13" fill="#44403c">A) √1200      B) √1500      C) √1800      D) √2700   (BOŞ BIRAKILDI)</text>
    </svg>`;
    const base64Svg = btoa(unescape(encodeURIComponent(svgPaper)));
    const dataUrl = `data:image/svg+xml;base64,${base64Svg}`;

    setExamGroup('8. Sınıf (LGS)');
    setSelectedSubject('Matematik');
    setErrorReasonTag('Dikkat Hatası');
    setScoreInputText(
      'Örnek Deneme Kâğıdı: 14D 4Y 2B\nHatalı Kazanımlar: Bilimsel Gösterim (25·10⁶ tuzağı), Kareköklü İfadelerde Çevre, EBOB-EKOK Yerleşim.'
    );
    setUploadedFiles([
      {
        id: `sample-${Date.now()}`,
        name: 'Ornek_LGS_Matematik_Test_Kagidi.svg',
        mimeType: 'image/svg+xml',
        previewUrl: dataUrl,
        base64: ''
      }
    ]);
    setTimeout(() => {
      runAnalysis('same');
      scrollToSection('canli-analiz');
    }, 60);
  };

  const handleCoachSend = async (e) => {
    e.preventDefault();
    if (!coachQuestion.trim()) return;
    const userMsg = coachQuestion;
    setCoachMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setCoachQuestion('');
    setIsCoachThinking(true);

    try {
      const safeMsg = sanitizeForAI(userMsg);
      const parts = [{ text: `Öğrencinin sorusu: ${safeMsg}` }];
      if (scratchImage?.base64) {
        parts.push({ inlineData: { mimeType: scratchImage.mimeType, data: scratchImage.base64 } });
      }
      const aiReply = await callGeminiSecure({
        systemInstruction: `Sen Sokratik yöntemle çalışan bir ${examGroup} ${selectedSubject} öğretmenisin. Cevabı doğrudan asla söyleme; öğrencinin çözüm adımındaki ilk hatayı fark etmesini sağlayacak 2-3 cümlelik yönlendirici bir ipucu ver.`,
        parts
      });

      const reply =
        aiReply ||
        'İşlemin sayısal adımı doğru görünüyor. Ancak birim dönüşümü veya katsayı aralığı (1 ≤ a < 10) şartını tekrar kontrol etmelisin. Sayıyı 10’a böldüğünde üssü 1 artırmayı deneyip sonucu tekrar yazar mısın?';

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
        subject: newStudentForm.subject,
        target: newStudentForm.target || 'Hedef Belirleniyor',
        lastNet: newStudentForm.lastNet || 'Yeni Kayıt',
        spacedReviewStatus: '1. Gün Röntgeni',
        weakTopics: newStudentForm.weakTopics || 'İlk Deneme Bekleniyor',
        rawScoreText: newStudentForm.weakTopics || 'İlk deneme karnesi yüklenecek.'
      },
      ...prev
    ]);
    setNewStudentForm({
      name: '',
      grade: '9. Sınıf (Maarif Modeli)',
      subject: 'Matematik',
      target: '',
      lastNet: '',
      weakTopics: ''
    });
    setShowAddStudentForm(false);
    notify('Öğrenci koç paneline eklendi.');
  };

  const loadStudentToAnalyzer = (stu) => {
    setStudentName(stu.name);
    setExamGroup(stu.grade);
    if (stu.subject) setSelectedSubject(stu.subject);
    setTargetScore(stu.target);
    setScoreInputText(`${stu.rawScoreText}\nEksik Kazanımlar: ${stu.weakTopics}`);
    setTimeout(() => runAnalysis('same'), 50);
    scrollToSection('canli-analiz');
  };

  const filteredMatrixTopics = (EXAM_TOPIC_MATRIX[selectedMatrixExam] || []).filter((item) =>
    item.topic.toLowerCase().includes(matrixSearch.toLowerCase())
  );

  const previewQuestionCount = computeDynamicQuestionCount(
    scoreInputText,
    uploadedFiles.length,
    questionCountOverride
  );
  const currentCurriculumTopics = CURRICULUM_CATALOG[examGroup]?.[selectedSubject] || [];
  const isHighSchoolGrade = !examGroup.includes('8. Sınıf');
  const optikLetters = isHighSchoolGrade ? ['A', 'B', 'C', 'D', 'E'] : ['A', 'B', 'C', 'D'];

  const totalQ = activeReport.twinQuestions.length;
  const answeredCount = activeReport.twinQuestions.filter((q) => Boolean(selectedQuestionChoices[q.id])).length;
  const correctCount = activeReport.twinQuestions.filter(
    (q) => selectedQuestionChoices[q.id] && selectedQuestionChoices[q.id] === q.correctOption
  ).length;
  const wrongCount = Math.max(0, answeredCount - correctCount);
  const calculatedNet = (correctCount - wrongCount * (isHighSchoolGrade ? 0.25 : 0.33)).toFixed(2);

  const generateFromWrongOnly = () => {
    const wrongTopics = activeReport.twinQuestions
      .filter((q) => selectedQuestionChoices[q.id] && selectedQuestionChoices[q.id] !== q.correctOption)
      .map((q) => q.subject);
    if (wrongTopics.length === 0) return;
    setScoreInputText(`Yanlış Yapılan Soruların Telafisi (${wrongTopics.length}H):\n${wrongTopics.join('\n')}`);
    setTimeout(() => runAnalysis('same'), 40);
  };

  const handleAddSpacedTopic = (e) => {
    e.preventDefault();
    if (!newSpacedTopic.trim()) return;
    setActiveReport((prev) => ({
      ...prev,
      weeklyPlan: [
        {
          day: 'Eklenen Görev • Bugün',
          focus: newSpacedTopic.trim(),
          blocks: [
            {
              time: '18:00 - 18:40',
              task: `${selectedSubject}: ${newSpacedTopic.trim()} — 10 Soruluk Hız Tekrarı`,
              type: 'Özel Tekrar'
            }
          ]
        },
        ...prev.weeklyPlan
      ]
    }));
    setNewSpacedTopic('');
    notify('Konu 1–3–7 tekrar planına eklendi.');
  };

  const totalPlanBlocks = activeReport.weeklyPlan.reduce((acc, d) => acc + d.blocks.length, 0);
  const completedPlanCount = Object.values(completedBlocks).filter(Boolean).length;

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
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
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
            <span className="font-bold text-lg tracking-tight text-stone-900">AnalizMatik</span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            <button onClick={() => scrollToSection('canli-analiz')} className="hover:text-stone-900 transition-colors">
              Karne & Fasikül
            </button>
            <button onClick={() => scrollToSection('koc-paneli')} className="hover:text-stone-900 transition-colors">
              Kurum Paneli
            </button>
            <button onClick={() => scrollToSection('soru-matrisi')} className="hover:text-stone-900 transition-colors">
              Soru Arşivi
            </button>
            <button onClick={() => scrollToSection('paketler')} className="hover:text-stone-900 transition-colors">
              Üyelik
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <span
              title="3 Günlük Ücretsiz Deneme ve Bugünkü Röntgen Kullanımı"
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200 text-stone-700 text-[11px] font-semibold"
            >
              <span>Deneme: {trialRemainingText}</span>
              <span className="text-stone-400">•</span>
              <span>Bugün: {dailyUsageCount}/3</span>
            </span>

            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{customApiKey.trim() ? engineStatus : 'Hazır'}</span>
            </span>

            <button
              onClick={() => setDeployGuideOpen(true)}
              aria-label="Sunucu & Veritabanı Kurulumu"
              title="Sunucu & Veritabanı Kurulumu"
              className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
            >
              <Server className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowApiConfig(!showApiConfig)}
              aria-label="Güvenli Gemini API Anahtarı"
              title="Güvenli Gemini API Anahtarı & Gizlilik"
              className={`p-2 rounded-lg transition-colors ${
                customApiKey ? 'text-emerald-700 bg-emerald-50' : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Key className="w-4 h-4" />
            </button>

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
                <button
                  onClick={() => setCurrentUser(null)}
                  aria-label="Çıkış Yap"
                  className="p-1.5 rounded-lg text-stone-500 hover:text-rose-600"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-3.5 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Giriş</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobil Hızlı Navigasyon Şeridi */}
        <div className="flex md:hidden items-center justify-around border-t border-stone-100 py-1.5 text-[11px] font-semibold text-stone-600 bg-white">
          <button onClick={() => scrollToSection('canli-analiz')}>Fasikül</button>
          <button onClick={() => scrollToSection('koc-paneli')}>Kurum</button>
          <button onClick={() => scrollToSection('soru-matrisi')}>Arşiv</button>
          <button onClick={() => scrollToSection('paketler')}>Üyelik</button>
        </div>

        {showApiConfig && (
          <div className="bg-stone-900 text-white py-2.5 px-4">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
              <span className="text-stone-300">
                Güvenli Gemini API Anahtarı (Yalnızca oturum belleğinde tutulur; öğrenci adı otomatik maskelenir):
              </span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="password"
                  value={customApiKey}
                  onChange={(e) => handleApiKeyChange(e.target.value)}
                  placeholder="AIzaSy... girin"
                  className="px-3 py-1.5 rounded bg-stone-800 border border-stone-700 text-white w-full sm:w-64 outline-none"
                />
                <button
                  onClick={() => setShowApiConfig(false)}
                  className="px-3 py-1.5 rounded bg-emerald-600 font-semibold"
                >
                  Tamam
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. GİRİŞ (HERO)
      ===================================================================== */}
      <section className="py-16 sm:py-24 border-b border-stone-200 bg-white no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-semibold">
              <span>2026 Maarif Modeli (9–12. Sınıf) • LGS • YKS • Tüm Branşlar</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 leading-[1.15]">
              Deneme hatalarını analiz et, <span className="text-emerald-700">kişiye özel fasikülünü</span> hemen hazırla.
            </h1>

            <p className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-xl">
              Matematik, Fizik, Kimya, Biyoloji, Edebiyat, Tarih, Coğrafya ve Felsefe derslerindeki yanlışlarını ve yüklediğin test fotoğraflarını analiz eder; hata yoğunluğuna göre ortalama 10 soruluk A4 çift sütunlu ikiz test fasikülü oluşturur.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => scrollToSection('canli-analiz')}
                className="px-6 py-3 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center gap-2 transition-colors"
              >
                <span>Karne Röntgeni Başlat</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={loadSampleExamPaperAndRun}
                className="px-5 py-3 rounded-xl bg-emerald-50 border border-emerald-300 hover:bg-emerald-100 text-emerald-900 font-semibold text-sm flex items-center gap-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <span>Örnek Test Kâğıdı Röntgeni Dene</span>
              </button>
              <button
                onClick={() => scrollToSection('koc-paneli')}
                className="px-5 py-3 rounded-xl border border-stone-300 hover:border-stone-900 text-stone-800 font-semibold text-sm transition-colors"
              >
                Kurum & Koç Girişi
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-stone-100 max-w-md text-xs">
              <div>
                <div className="text-xl font-bold text-stone-900">8 Branş</div>
                <div className="text-stone-500 mt-0.5">2026 Maarif Müfredatı</div>
              </div>
              <div>
                <div className="text-xl font-bold text-stone-900">~10 Soru</div>
                <div className="text-stone-500 mt-0.5">Hataya Göre Dinamik A4</div>
              </div>
              <div>
                <div className="text-xl font-bold text-stone-900">1–3–7 Gün</div>
                <div className="text-stone-500 mt-0.5">Aralıklı Tekrar</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-5">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Örnek Röntgen Özeti</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                  +5,33 Net Hedefi
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-stone-500">Tespit Edilen Kırılma Noktası</div>
                <p className="text-sm font-medium text-stone-800 leading-relaxed">
                  "İşlem sonucu doğru (25·10⁶), ancak bilimsel gösterimde katsayı aralığı (1 ≤ a &lt; 10) kontrol edilmeden işaretlenmiş."
                </p>
              </div>

              <div className="space-y-2 pt-1 text-xs">
                <div className="flex justify-between font-medium text-stone-700">
                  <span>1. Gün • İkiz Soru Fasikülü ({activeReport.twinQuestions.length} Soru)</span>
                  <span className="text-emerald-700 font-semibold">Hazır</span>
                </div>
                <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-emerald-700" />
                </div>

                <div className="flex justify-between font-medium text-stone-700 pt-2">
                  <span>3. Gün • Aralıklı Tekrar Oturumu</span>
                  <span className="text-stone-500">Planlandı</span>
                </div>
                <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-stone-800" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. KARNE RÖNTGENİ, A4 PDF FASİKÜLÜ & KALEM İZİ KOÇU
      ===================================================================== */}
      <section id="canli-analiz" className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 no-print">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">Karne Analizi & Kişisel Fasikül</h2>
              <p className="text-sm text-stone-500 mt-0.5">
                Sınıf ve branşını seç, deneme verilerini veya test fotoğrafını ekle; eksiğine göre ortalama 10 soruluk föyün hazırlansın.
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
                <span>A4 PDF Fasikül ({activeReport.twinQuestions.length} Soru)</span>
              </button>
              <button
                onClick={() => setActiveTab('program')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'program' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  1–3–7 Tekrar Planı ({completedPlanCount}/{totalPlanBlocks})
                </span>
              </button>
              <button
                onClick={() => setActiveTab('koc')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'koc' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Kalem İzi Koçu</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* SOL FORM */}
            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-stone-200 space-y-4 no-print">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">Öğrenci & Sınav Ayarı</span>
                <button
                  type="button"
                  onClick={() => {
                    setScoreInputText('');
                    setUploadedFiles([]);
                    setQuestionCountOverride('auto');
                    notify('Form alanları temizlendi.');
                  }}
                  className="text-[11px] text-stone-400 hover:text-rose-600 font-semibold"
                >
                  Temizle
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Öğrenci Adı</label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs font-medium outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Hedef</label>
                  <input
                    type="text"
                    value={targetScore}
                    onChange={(e) => setTargetScore(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Sınıf / Sınav</label>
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

              {/* 2026 Maarif Modeli Hızlı Tema / Ünite Seçici */}
              {currentCurriculumTopics.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-semibold text-stone-600">
                      {selectedSubject} Temaları (Tıkla Ekle)
                    </label>
                    <select
                      value={questionCountOverride}
                      onChange={(e) => setQuestionCountOverride(e.target.value)}
                      className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded"
                    >
                      <option value="auto">Otomatik (~{previewQuestionCount} Soru)</option>
                      <option value="6">6 Soru</option>
                      <option value="10">10 Soru</option>
                      <option value="15">15 Soru</option>
                    </select>
                  </div>
                  <div className="flex flex-wrap gap-1 max-h-28 overflow-y-auto p-1.5 rounded-lg bg-[#FAF9F6] border border-stone-200">
                    {currentCurriculumTopics.map((topic) => {
                      const active = scoreInputText.includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => toggleCurriculumTopic(topic)}
                          className={`text-[10px] px-2 py-1 rounded border text-left leading-snug transition ${
                            active
                              ? 'bg-emerald-700 text-white border-emerald-700'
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
                    Netler, Yanlış-Boş & Eksik Konular
                  </label>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setScoreInputText(
                          `${selectedSubject} Deneme Analizi: 13D 5Y 2B\nEksik Kazanımlar: ${
                            currentCurriculumTopics.slice(0, 2).join(', ') || 'Temel Kavramlar'
                          }`
                        )
                      }
                      className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 hover:bg-stone-200 text-stone-600 font-semibold"
                    >
                      Şablon
                    </button>
                    <select
                      value={errorReasonTag}
                      onChange={(e) => setErrorReasonTag(e.target.value)}
                      className="text-[10px] font-semibold px-1.5 py-0.5 rounded border border-stone-300 bg-stone-50 text-stone-700"
                    >
                      <option value="Bilgi Eksiği">Bilgi Eksiği</option>
                      <option value="Dikkat Hatası">Dikkat / Okuma</option>
                      <option value="İşlem Hatası">İşlem Hatası</option>
                    </select>
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={scoreInputText}
                  onChange={(e) => setScoreInputText(e.target.value)}
                  placeholder="Örn: 14D 5Y 1B • Eksik konular..."
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs leading-relaxed outline-none focus:border-stone-900"
                />
              </div>

              {/* Çoklu Test Kağıdı Fotoğrafı Yükleme + Önizleme */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-stone-600">Test Fotoğrafı Röntgeni</span>
                  <button
                    type="button"
                    onClick={loadSampleExamPaperAndRun}
                    className="text-[10px] font-bold text-emerald-700 hover:underline flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Örnek Test Kâğıdı Yükle</span>
                  </button>
                </div>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3.5 rounded-xl border border-dashed border-stone-300 hover:border-stone-700 bg-stone-50 cursor-pointer text-center transition-colors"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,image/*"
                    className="hidden"
                    onChange={handleMultiFileUpload}
                  />
                  <div className="text-xs font-medium text-stone-700 flex items-center justify-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-emerald-700" />
                    <span>
                      {uploadedFiles.length > 0
                        ? `${uploadedFiles.length}/5 Sayfa Yüklendi (+ Ekle)`
                        : 'Çözülmüş Test Fotoğrafı / PDF Yükle (1–5 Sayfa)'}
                    </span>
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-1.5">
                    {!customApiKey.trim() && (
                      <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-950 flex items-center justify-between gap-2">
                        <span>
                          <strong>Ücretsiz Deneme Modu:</strong> Sunucu proxy (/api/analyze) aktifse otomatik okunur; yerel testte anahtar girebilirsin.
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowApiConfig(true)}
                          className="px-2 py-1 rounded bg-emerald-800 text-white font-semibold shrink-0"
                        >
                          Anahtar
                        </button>
                      </div>
                    )}
                    {uploadedFiles.map((f, i) => (
                      <div
                        key={f.id}
                        className="flex items-center justify-between px-2.5 py-1 rounded bg-stone-50 border border-stone-200 text-[11px]"
                      >
                        <div className="flex items-center gap-2 truncate">
                          {f.previewUrl && (
                            <img src={f.previewUrl} alt={f.name} className="w-6 h-6 rounded object-cover border" />
                          )}
                          <span className="truncate text-stone-700">
                            {i + 1}. {f.name}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setUploadedFiles((prev) => prev.filter((item) => item.id !== f.id))}
                          aria-label="Dosyayı Kaldır"
                          className="text-stone-400 hover:text-rose-600 ml-2"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => runAnalysis('same')}
                  disabled={isAnalyzing}
                  className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold text-xs transition-colors"
                >
                  {isAnalyzing
                    ? 'Fasikül Hazırlanıyor...'
                    : `Röntgeni Çek & ${previewQuestionCount} Soruluk Fasikül Üret`}
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => runAnalysis('easier')}
                    disabled={isAnalyzing}
                    className="py-2 rounded-lg border border-stone-200 hover:border-emerald-700 text-stone-700 text-[11px] font-semibold transition-colors flex items-center justify-center gap-1"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>Tarzı Kolaylaştır</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => runAnalysis('harder')}
                    disabled={isAnalyzing}
                    className="py-2 rounded-lg border border-stone-200 hover:border-amber-700 text-stone-700 text-[11px] font-semibold transition-colors flex items-center justify-center gap-1"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>Tarzı Zorlaştır</span>
                  </button>
                </div>
              </div>
            </div>

            {/* SAĞ ÇIKTI ALANI */}
            <div className="lg:col-span-8 space-y-5">
              {/* DURUM ÇUBUĞU + ETKİLEŞİMLİ SÜRE & PUANLAMA */}
              <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-3 no-print">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-stone-500 font-medium">
                      {studentName} • {examGroup} • <strong className="text-emerald-800">{selectedSubject}</strong>
                    </div>
                    <div className="text-base font-bold text-stone-900">
                      {activeReport.studentSummary.estimatedNet} → {targetScore} ({totalQ} Soru)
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
                          title={isTimerRunning ? 'Duraklat' : 'Süreyi Başlat'}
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
                      onClick={() => window.print()}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>PDF İndir</span>
                    </button>
                  </div>
                </div>
                <p className="text-xs text-stone-600 bg-stone-50 p-3 rounded-xl border border-stone-100">
                  <strong>Tespit:</strong> {activeReport.studentSummary.gapAnalysis}
                </p>

                {!isUntimedMode && timerSeconds === 0 && !isExamSubmitted && (
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span>Sınav süresi doldu! Testi tamamlayıp netini görebilirsin.</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleGradeExam}
                      className="px-3 py-1 rounded-lg bg-amber-700 text-white font-semibold"
                    >
                      Testi Bitir
                    </button>
                  </div>
                )}

                {/* Hızlı Soru Gezgini (1..N) */}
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
                    Klavye: A–E şık • ← → soru geçişi
                  </span>
                </div>

                {/* Etkileşimli Test Bitirme & Net Karne Bandı */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 text-xs">
                  <div className="text-stone-600">
                    İşaretlenen: <strong>{answeredCount}</strong> / {totalQ}
                    {isExamSubmitted && (
                      <span className="ml-3 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                        {correctCount}D • {wrongCount}Y • {totalQ - answeredCount}B → {calculatedNet} Net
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
                        onClick={handleGradeExam}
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
                            onClick={generateFromWrongOnly}
                            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold flex items-center gap-1"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Yanlışlarımdan İkiz Üret ({wrongCount})</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleResetExam}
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

              {/* SEKME 1: A4 PDF FASİKÜL + OPTİK FORM */}
              {activeTab === 'fasikul' && (
                <div className="bg-white p-6 rounded-2xl border border-stone-200 print-sheet space-y-6">
                  <div className="border-b border-stone-900 pb-3 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        {currentUser?.institutionName || 'ANALİZMATİK ÖLÇME DEĞERLENDİRME'}
                      </div>
                      <h3 className="text-lg font-bold text-stone-900">
                        {examGroup} • {selectedSubject} — Kişisel İkiz Soru Fasikülü ({totalQ} Soru)
                      </h3>
                      <div className="text-xs text-stone-600 mt-1">
                        <strong>{studentName}</strong> • {new Date().toLocaleDateString('tr-TR')}
                      </div>
                    </div>

                    {/* Canlı Optik Form Kutusu */}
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

                  <div className={`grid gap-5 ${a4TwoColumnMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                    {activeReport.twinQuestions.map((q, idx) => {
                      const pickedOption = selectedQuestionChoices[q.id] || '';
                      const isFocusedCard = focusedQuestionIdx === idx;
                      const isWrongCard = isExamSubmitted && pickedOption && pickedOption !== q.correctOption;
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
                            <div className="flex items-center gap-2">
                              <span className="text-stone-500">{q.subject}</span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCoachQuestion(`Soru ${idx + 1} (${q.subject}) için ilk çözüm ipucunu verir misin?`);
                                  setActiveTab('koc');
                                }}
                                className="text-emerald-700 hover:underline font-semibold no-print"
                              >
                                Koça Sor
                              </button>
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
                            {renderHighlightedText(q.questionText, errorReasonTag === 'Dikkat Hatası')}
                          </p>

                          {errorReasonTag === 'Bilgi Eksiği' && !isExamSubmitted && (
                            <div className="p-2 rounded-lg bg-amber-50/80 border border-amber-200 text-[11px] text-amber-950 flex items-start gap-1.5 no-print">
                              <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                              <span>
                                <strong>Dikkat Noktası:</strong> {q.distractorTrap}
                              </span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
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
                                    handleSelectOption(q.id, opt);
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
                              placeholder="Ara işlem & karalama notun..."
                              className="w-full px-2.5 py-1.5 rounded border border-dashed border-stone-300 bg-white text-[11px] text-stone-700 no-print"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* CEVAP ANAHTARI */}
                  <div className="pt-5 border-t border-dashed border-stone-300 page-break space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                        Cevap Anahtarı & Çeldirici Analizi
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowAnswerKey(!showAnswerKey)}
                        className="text-xs font-semibold text-emerald-700 hover:underline no-print"
                      >
                        {showAnswerKey ? 'Cevapları Gizle' : 'Cevapları Göster'}
                      </button>
                    </div>

                    {showAnswerKey && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {activeReport.twinQuestions.map((q, idx) => (
                          <div
                            key={`ans-${q.id}`}
                            className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1"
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
              )}

              {/* SEKME 2: 1–3–7 TEKRAR PLANI */}
              {activeTab === 'program' && (
                <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-stone-900">1–3–7 Gün Aralıklı Tekrar Planı</h3>
                      <p className="text-xs text-stone-500">
                        Tamamlanan görevler: {completedPlanCount} / {totalPlanBlocks}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <form onSubmit={handleAddSpacedTopic} className="flex gap-1.5">
                        <input
                          type="text"
                          value={newSpacedTopic}
                          onChange={(e) => setNewSpacedTopic(e.target.value)}
                          placeholder="Tekrara konu ekle..."
                          className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-semibold"
                        >
                          + Ekle
                        </button>
                      </form>
                      {completedPlanCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setCompletedBlocks({})}
                          className="px-2.5 py-1.5 rounded-lg border border-stone-300 text-xs font-semibold text-stone-600 hover:bg-stone-100"
                        >
                          İşaretleri Sıfırla
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="space-y-3">
                    {activeReport.weeklyPlan.map((dayPlan, dIdx) => (
                      <div key={dayPlan.day} className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5">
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
                                <span className="text-[11px] text-stone-400">{blk.time}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SEKME 3: KALEM İZİ KOÇU */}
              {activeTab === 'koc' && (
                <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-stone-900">Kalem İzi Çözüm Koçu</h3>
                      <p className="text-xs text-stone-500">Takıldığın adımı yaz, ipucuyla kendi çözümünü tamamla.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => scratchInputRef.current?.click()}
                        className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{scratchImage?.name || 'Kâğıt Yükle'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCoachMessages([
                            {
                              role: 'system',
                              text: 'Sohbet temizlendi. Yeni sorunun çözüm adımını yazabilirsin.'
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
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          const res = String(reader.result || '');
                          setScratchImage({
                            name: f.name,
                            mimeType: f.type || 'image/jpeg',
                            base64: res.includes(',') ? res.split(',')[1] : ''
                          });
                        };
                        reader.readAsDataURL(f);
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

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      '1. sorunun çözümü için ilk adımı ipucu olarak verir misin?',
                      'Bu konudaki temel formülü ve dikkat etmem gereken tuzağı hatırlatır mısın?',
                      'Benzer mantıkta daha kolay bir örnek soru gösterir misin?'
                    ].map((quickPrompt) => (
                      <button
                        key={quickPrompt}
                        type="button"
                        onClick={() => setCoachQuestion(quickPrompt)}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 border border-stone-200 text-stone-700 transition"
                      >
                        {quickPrompt}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleCoachSend} className="flex gap-2">
                    <input
                      type="text"
                      value={coachQuestion}
                      onChange={(e) => setCoachQuestion(e.target.value)}
                      placeholder="Çözüm adımını yaz..."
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
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. KURUM & EĞİTİM KOÇU PANELİ
      ===================================================================== */}
      <section id="koc-paneli" className="py-16 bg-white border-y border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">Kurum & Koç Yönetim Paneli</h2>
              <p className="text-sm text-stone-500 mt-0.5">
                Öğrencilerinizi tek ekrandan izleyin, ortak eksik konulara göre fasikül atayın.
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
                value={newStudentForm.lastNet}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, lastNet: e.target.value })}
                placeholder="Son Net (Örn: 76,5)"
                className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
              />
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 flex items-center justify-between">
              <div>
                <div className="text-xs text-stone-500">Kayıtlı Öğrenci</div>
                <div className="text-xl font-bold text-stone-900 mt-0.5">{coachStudents.length} Öğrenci</div>
              </div>
              <Users className="w-5 h-5 text-stone-400" />
            </div>

            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 md:col-span-2 flex flex-col justify-center">
              <div className="text-xs text-stone-500 mb-1.5 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-600" />
                <span>Sınıf Ortak Eksik Kazanımları</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-stone-800">
                <span className="px-2.5 py-1 rounded bg-white border border-stone-200">%67 Üslü & Kareköklü</span>
                <span className="px-2.5 py-1 rounded bg-white border border-stone-200">%54 Mantık & Safsatalar</span>
                <span className="px-2.5 py-1 rounded bg-white border border-stone-200">%48 Akışkanlar & Limit</span>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-stone-200">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-stone-100 text-stone-600 border-b border-stone-200">
                  <th className="p-3.5 font-semibold">Öğrenci</th>
                  <th className="p-3.5 font-semibold">Son Net</th>
                  <th className="p-3.5 font-semibold">Tekrar Durumu</th>
                  <th className="p-3.5 font-semibold">Öncelikli Eksikler</th>
                  <th className="p-3.5 font-semibold text-right">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 bg-white">
                {coachStudents.map((stu) => (
                  <tr key={stu.id} className="hover:bg-stone-50">
                    <td className="p-3.5">
                      <div className="font-bold text-stone-900">{stu.name}</div>
                      <div className="text-stone-500 text-[11px]">
                        {stu.grade} • {stu.subject || 'Matematik'}
                      </div>
                    </td>
                    <td className="p-3.5">
                      <input
                        type="text"
                        value={stu.lastNet}
                        onChange={(e) =>
                          setCoachStudents((prev) =>
                            prev.map((item) => (item.id === stu.id ? { ...item, lastNet: e.target.value } : item))
                          )
                        }
                        className="w-24 px-2 py-1 rounded border border-stone-200 font-semibold text-emerald-800 bg-stone-50"
                      />
                    </td>
                    <td className="p-3.5 text-stone-600">{stu.spacedReviewStatus}</td>
                    <td className="p-3.5 text-stone-700 max-w-xs">{stu.weakTopics}</td>
                    <td className="p-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => loadStudentToAnalyzer(stu)}
                          className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-emerald-800 text-white font-semibold transition-colors"
                        >
                          Fasikül Üret
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            safeCopyToClipboard(
                              `stu-${stu.id}`,
                              `Sayın Velimiz, ${stu.name} (${stu.grade} - ${stu.subject}) son durum: ${stu.lastNet}. Öncelikli eksik konular: ${stu.weakTopics}.`
                            )
                          }
                          title="Veli Bilgilendirme Metni Kopyala"
                          className="p-1.5 rounded-lg border border-stone-200 hover:border-emerald-400 text-stone-600"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setCoachStudents((prev) => prev.filter((item) => item.id !== stu.id))}
                          title="Öğrenciyi Listeden Çıkar"
                          className="p-1.5 rounded-lg border border-stone-200 hover:border-rose-300 hover:text-rose-600 text-stone-400 transition-colors"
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
        </div>
      </section>

      {/* =====================================================================
          5. 2018–2026 SORU FREKANS ARŞİVİ
      ===================================================================== */}
      <section id="soru-matrisi" className="py-16 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">2018–2026 Çıkmış Soru Frekans Arşivi</h2>
              <p className="text-sm text-stone-500 mt-0.5">
                MEB, ÖSYM ve 2026 Maarif Modeli kaynaklarındaki tekrarlayan soru kalıplarını inceleyin.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={matrixSearch}
                onChange={(e) => setMatrixSearch(e.target.value)}
                placeholder="Konu ara..."
                className="w-full pl-8 pr-3 py-2 rounded-lg border border-stone-300 bg-white text-xs outline-none focus:border-stone-900"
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

          {filteredMatrixTopics.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white border border-stone-200 text-center text-xs text-stone-500">
              Aramanıza uygun konu bulunamadı. Farklı bir anahtar kelime deneyebilirsiniz.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMatrixTopics.map((item) => (
                <div
                  key={item.topic}
                  className="p-5 rounded-2xl bg-white border border-stone-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-stone-900">{item.topic}</h3>
                      <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded shrink-0">
                        {item.totalCount} Soru
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">{item.recurringPattern}</p>
                    <div className="p-3 rounded-lg bg-stone-50 text-xs text-stone-700 border border-stone-100">
                      <strong>Örnek Kalıp:</strong> {item.sampleCloneQuestion}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (selectedMatrixExam.includes('Felsefe')) setSelectedSubject('Felsefe & Din Kültürü');
                      else setSelectedSubject('Matematik');
                      setScoreInputText(`Konu Odaklı Çalışma: ${item.topic}\n${item.recurringPattern}`);
                      setTimeout(() => runAnalysis('same'), 50);
                      scrollToSection('canli-analiz');
                    }}
                    className="w-full py-2 rounded-lg border border-stone-300 hover:bg-stone-900 hover:text-white text-stone-800 text-xs font-semibold transition-colors"
                  >
                    Bu Konudan ~10 Soruluk Test Üret
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          6. ÜYELİK PAKETLERİ
      ===================================================================== */}
      <section id="paketler" className="py-16 bg-white border-t border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-lg mx-auto">
            <h2 className="text-2xl font-bold text-stone-900">Üyelik Paketleri</h2>
            <p className="text-sm text-stone-500 mt-1">Bireysel öğrenciler ve eğitim kurumları için esnek planlar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-stone-500">Başlangıç</div>
                <div className="text-2xl font-bold text-stone-900">Ücretsiz (3 Gün)</div>
                <ul className="space-y-2 text-xs text-stone-600 pt-3">
                  <li>• 3 Gün Boyunca Karne & Test Röntgeni</li>
                  <li>• Ortalama 10 Soruluk A4 PDF Fasikül</li>
                  <li>• 8 Branş 2026 Maarif Müfredatı</li>
                </ul>
              </div>
              <button
                onClick={() => scrollToSection('canli-analiz')}
                className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-xs font-semibold"
              >
                Hemen Dene
              </button>
            </div>

            <div className="p-6 rounded-2xl border-2 border-stone-900 bg-[#FAF9F6] flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-emerald-700">Dijital Pro & Bireysel Koçluk</div>
                <div className="text-2xl font-bold text-stone-900">
                  1.490 ₺ <span className="text-xs font-normal text-stone-500">/ Ay</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-700 pt-3">
                  <li>• Sınırsız Röntgen & A4 PDF İkiz Föy</li>
                  <li>• Kalem İzi Çözüm Koçu & 1–3–7 Tekrar Planı</li>
                  <li>• Bireysel Koçluk (Haftada 1x30 Dk): 3.500 ₺/Ay</li>
                </ul>
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setSelectedPlanName('Dijital Pro Paketi (1.490 ₺/Ay)');
                    setOrderSubmitted(false);
                    setOrderModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                >
                  Dijital Pro Başlat (1.490 ₺)
                </button>
                <button
                  onClick={() => {
                    setSelectedPlanName('Bireysel Koçluk — Haftada 1x30 Dk (3.500 ₺/Ay)');
                    setOrderSubmitted(false);
                    setOrderModalOpen(true);
                  }}
                  className="w-full py-2 rounded-xl border border-stone-300 hover:border-stone-900 text-stone-800 text-xs font-semibold transition-colors"
                >
                  Bireysel Koçluk Başvurusu (3.500 ₺)
                </button>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-stone-500">Online Birebir Ders & Kurum</div>
                <div className="text-2xl font-bold text-stone-900">
                  1.250 ₺ <span className="text-xs font-normal text-stone-500">/ 40 Dk Ders</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-600 pt-3">
                  <li>• Aylık 8 Online Birebir Ders Paketi: 8.000 ₺</li>
                  <li>• Kurum Logolu A4 PDF Çıktısı & Koç Paneli</li>
                  <li>• Sınıf Ortak Eksik Kazanım Analizi</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanName('Online Birebir Ders / 8 Ders Paketi (8.000 ₺)');
                  setOrderSubmitted(false);
                  setOrderModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-xs font-semibold"
              >
                Başvuru Oluştur
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-stone-200 text-xs text-stone-500 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© 2026 AnalizMatik Ölçme ve Değerlendirme Sistemleri</span>
          <div className="flex items-center gap-4">
            <button onClick={() => setDeployGuideOpen(true)} className="hover:text-stone-900">
              Teknik Altyapı
            </button>
            <button onClick={() => scrollToSection('koc-paneli')} className="hover:text-stone-900">
              Kurum Paneli
            </button>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          MODALLAR
      ===================================================================== */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-stone-900">Oturum Aç & Kurum Ayarları</h3>
            <form onSubmit={handleAuthSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Ad Soyad *</label>
                <input
                  type="text"
                  required
                  value={authForm.fullName}
                  onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">E-Posta *</label>
                <input
                  type="email"
                  required
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Kurum Başlığı (PDF Üst Bilgisi)</label>
                <input
                  type="text"
                  value={authForm.institutionName}
                  onChange={(e) => setAuthForm({ ...authForm, institutionName: e.target.value })}
                  placeholder="Örn: BAŞARI EĞİTİM KURUMLARI"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-stone-900 text-white font-semibold">
                Kaydet ve Devam Et
              </button>
            </form>
          </div>
        </div>
      )}

      {historyDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex justify-end no-print">
          <div className="bg-white w-full max-w-sm h-full p-6 shadow-xl overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-base font-bold text-stone-900">Kayıtlı Raporlar</h3>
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
                          setActiveReport(rep.report);
                          setStudentName(rep.studentName);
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
                }}
                className="space-y-3 text-xs"
              >
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Ad Soyad *</label>
                  <input
                    type="text"
                    required
                    value={orderForm.parentOrStudentName}
                    onChange={(e) => setOrderForm({ ...orderForm, parentOrStudentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Telefon *</label>
                  <input
                    type="tel"
                    required
                    value={orderForm.phone}
                    onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3 py-2 rounded-lg border border-stone-300"
                  />
                </div>
                <div className="p-3 rounded-lg bg-stone-50 border border-stone-200 text-[11px] text-stone-600 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-stone-700 shrink-0" />
                  <span>Iyzico / PayTR güvenli ödeme altyapısı ile anında aktivasyon sağlanır.</span>
                </div>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-stone-900 text-white font-semibold">
                  Aboneliği Tamamla
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <div className="font-bold text-stone-900">Üyelik Talebiniz Alındı</div>
                <p className="text-xs text-stone-600">Hesap bilgileriniz kısa mesaj ile iletilecektir.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {deployGuideOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-xl border border-stone-200 relative space-y-4">
            <button
              onClick={() => setDeployGuideOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-base font-bold text-stone-900">Veritabanı & Sunucu Yapılandırması</h3>
            <div className="p-3.5 rounded-xl bg-stone-900 text-stone-200 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-emerald-400">PostgreSQL Tablo Şeması</span>
                <button
                  onClick={() =>
                    safeCopyToClipboard(
                      'sql',
                      `create table student_reports (\n  id uuid primary key default gen_random_uuid(),\n  student_name text not null,\n  exam_group text not null,\n  report_json jsonb not null\n);`
                    )
                  }
                  className="px-2 py-1 rounded bg-stone-800 text-[11px] flex items-center gap-1"
                >
                  {copiedSnippet === 'sql' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedSnippet === 'sql' ? 'Kopyalandı' : 'Kopyala'}</span>
                </button>
              </div>
              <pre className="text-[11px] overflow-x-auto font-mono text-stone-300">
{`create table student_reports (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  exam_group text not null,
  report_json jsonb not null
);`}
              </pre>
            </div>
          </div>
        </div>
      )}

      {parentCardOpen && (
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
                <strong>Öğrenci:</strong> {studentName} ({examGroup})
              </div>
              <div>
                <strong>Branş & Hedef:</strong> {selectedSubject} → {targetScore}
              </div>
              <div>
                <strong>Son Test Performansı:</strong> {correctCount} Doğru, {wrongCount} Yanlış ({calculatedNet} Net)
              </div>
              <div>
                <strong>Öncelikli Telafi Konuları:</strong> {activeReport.studentSummary.priorityTopics.join(', ')}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  safeCopyToClipboard(
                    'parent-msg',
                    `Sayın Velimiz, ${studentName} (${examGroup} - ${selectedSubject}) öğrencimizin son telafi testinde ${correctCount} Doğru, ${wrongCount} Yanlış (${calculatedNet} Net) elde edilmiştir. Öncelikli tekrar konuları: ${activeReport.studentSummary.priorityTopics.join(', ')}.`
                  )
                }
                className="py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                {copiedSnippet === 'parent-msg' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSnippet === 'parent-msg' ? 'Kopyalandı!' : 'Metni Kopyala'}</span>
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Sayın Velimiz, ${studentName} (${examGroup} - ${selectedSubject}) öğrencimizin son telafi testinde ${correctCount} Doğru, ${wrongCount} Yanlış (${calculatedNet} Net) elde edilmiştir.`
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
