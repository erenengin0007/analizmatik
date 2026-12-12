import React, { useState, useEffect } from 'react';
import {
  FileText, CheckCircle2, XCircle, Sparkles, Printer, Upload,
  Brain, Calendar, Target, Award, MessageSquare, ShieldCheck,
  Key, Send, PlusCircle, MessageCircle, Video, Camera, Sliders,
  Eye, Share2, Clock, ChevronRight, User, Pause, Play, RotateCcw,
  Lightbulb, AlertTriangle, Columns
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

const HIDDEN_QUESTION_BANK = {
  Matematik: [
    {
      id: 'MAT-1',
      gradeTag: '8. Sınıf (LGS)',
      topic: 'Üslü İfadeler & Bilimsel Gösterim',
      subOutcome: 'M.8.1.2.4 - Çok büyük ve çok küçük sayıları bilimsel gösterimle ifade eder.',
      cognitiveLevel: 'Yeni Nesil / Beceri Temelli',
      keywords: ['bilimsel', 'üslü', '10^', 'ondalık', 'virgül'],
      questionText:
        'Bir mikrobiyoloji laboratuvarında incelenen A bakterisinin çapı 0,000045 mm, B bakterisinin çapı ise 0,00036 mm olarak ölçülmüştür. Buna göre B bakterisinin çapının A bakterisinin çapına oranının bilimsel gösterimi aşağıdakilerden hangisidir?',
      options: ['A) 8 × 10⁰', 'B) 8 × 10⁻¹', 'C) 8 × 10¹', 'D) 0,8 × 10¹'],
      correctOption: 'A) 8 × 10⁰',
      distractorTrap: 'Virgül kaydırırken 10 üzeri negatif kuvvetlerin işaretini ters alma (10⁻¹ ve 10¹ çeldiricisi).',
      solutionSteps:
        '1) A = 4,5 × 10⁻⁵ mm, B = 36 × 10⁻⁵ mm yazılır.\n2) Oran: (36 × 10⁻⁵) / (4,5 × 10⁻⁵) = 8 = 8 × 10⁰ bulunur.',
      isPastExamStyle: true
    },
    {
      id: 'MAT-9-1',
      gradeTag: '9. Sınıf (Maarif Modeli)',
      topic: '1. Tema: Sayılar (Üslü-Köklü Gösterimler, Gerçek Sayı Aralıkları & Kümeler - MAT.9.1)',
      subOutcome: 'MAT.9.1.2 - Gerçek sayı aralıklarının gösteriminde mutlak değer ve küme işlemlerini kullanır.',
      cognitiveLevel: 'Maarif Modeli • Muhakeme',
      keywords: ['aralık', 'mutlak değer', 'gerçek sayı', 'sayılar', 'mat.9.1', 'küme'],
      questionText:
        'Bir hassas üretim bandında üretilen metal çubukların boyu x cm olmak üzere, kalite kontrol onay aralığı sayı doğrusunda (2, 8) açık aralığı ile tanımlanmıştır. Bu aralığın mutlak değer eşitsizliği ile gösterimi aşağıdakilerden hangisidir?',
      options: ['A) |x - 5| < 3', 'B) |x - 3| < 5', 'C) |x - 5| ≤ 3', 'D) |x + 5| < 3'],
      correctOption: 'A) |x - 5| < 3',
      distractorTrap: 'Uç noktaların aritmetik ortalaması (5) yerine farkını merkeze yazmak veya açık aralıkta ≤ kullanmak.',
      solutionSteps:
        '1) (2, 8) aralığının orta noktası (2 + 8) / 2 = 5, yarıçapı (8 - 2) / 2 = 3 birimdir.\n2) 2 < x < 8 eşitsizliği |x - 5| < 3 biçiminde gösterilir.',
      isPastExamStyle: false
    },
    {
      id: 'MAT-10-4',
      gradeTag: '10. Sınıf (Maarif Modeli)',
      topic: '4. Tema: Nicelikler ve Değişimler (Karesel, Karekök, Rasyonel & Ters Fonksiyonlar - MAT.10.4)',
      subOutcome: 'MAT.10.4.2 - Karesel referans fonksiyondan türetilen fonksiyonların tepe noktası ve değer aralığını belirler.',
      cognitiveLevel: 'Maarif Modeli • Muhakeme',
      keywords: ['karesel', 'parabol', 'karekök', 'ters fonksiyon', 'mat.10.4'],
      questionText:
        'Gerçel sayılar kümesi üzerinde f(x) = x² referans fonksiyonundan öteleme ve yansıma dönüşümleriyle türetilen g(x) = -(x - 3)² + 7 fonksiyonunun [-1, 5] kapalı aralığındaki en büyük ve en küçük değerlerinin toplamı kaçtır?',
      options: ['A) -2', 'B) 2', 'C) 7', 'D) 10'],
      correctOption: 'A) -2',
      distractorTrap: 'Tepe noktası olan x = 3 değerinin [-1, 5] aralığının içinde yer aldığını unutup yalnızca uç noktaları denemek.',
      solutionSteps:
        '1) Tepe noktası T(3, 7) olup x = 3 ∈ [-1, 5] olduğundan en büyük değer g(3) = 7’dir.\n2) Tepe noktasına en uzak uç x = -1 için g(-1) = -(-4)² + 7 = -9 en küçük değerdir. Toplam: 7 + (-9) = -2.',
      isPastExamStyle: false
    },
    {
      id: 'MAT-11-3',
      gradeTag: '11. Sınıf (Maarif Modeli)',
      topic: '4. Tema: Nicelikler ve Değişimler (2) (Üstel ve Logaritmik Fonksiyonlar, e Sayısı & Denklemler - MAT.11.3.3-6)',
      subOutcome: 'MAT.11.3.5 - Logaritmik fonksiyonun tanım kümesi ve işlem özelliklerini kullanarak problem çözer.',
      cognitiveLevel: 'Maarif Modeli • Problem Çözme',
      keywords: ['logaritma', 'üstel', 'mat.11.3', 'tanım kümesi', 'trigonometri'],
      questionText:
        'Richter ölçeğine göre bir depremin büyüklüğü M = log(I / I₀) bağıntısı ile modellenmektedir. Büyüklüğü 6,4 olan bir depremin sismik dalga şiddeti, büyüklüğü 4,4 olan bir depremin sismik dalga şiddetinin kaç katıdır?',
      options: ['A) 100', 'B) 20', 'C) 2', 'D) 1000'],
      correctOption: 'A) 100',
      distractorTrap: 'Logaritmik ölçek farkı 6,4 - 4,4 = 2 olduğunda şiddet oranını 10² = 100 yerine 2 kat sanmak.',
      solutionSteps:
        '1) log(I₁ / I₀) - log(I₂ / I₀) = 6,4 - 4,4 = 2 → log(I₁ / I₂) = 2.\n2) I₁ / I₂ = 10² = 100 kat bulunur.',
      isPastExamStyle: true
    },
    {
      id: 'MAT-12-4',
      gradeTag: '12. Sınıf (Maarif Modeli / YKS)',
      topic: '5. Tema: Değişimin Matematiği (1) (Limit, 0/0 Belirsizliği & Fonksiyonların Sürekliliği - MAT.12.4.1-4)',
      subOutcome: 'MAT.12.4.3 - 0/0 belirsizliği içeren limit ifadelerini cebirsel dönüşümle yorumlar.',
      cognitiveLevel: 'Maarif Modeli • Değişimin Matematiği',
      keywords: ['limit', 'süreklilik', 'türev', 'dizi', 'mat.12.4', 'değişimin matematiği'],
      questionText:
        'Gerçel sayılar kümesi üzerinde tanımlı f(x) = (x² - 9) / (x - 3) (x ≠ 3) fonksiyonunun x = 3 noktasında sürekli olabilmesi için f(3) değeri kaç olarak tanımlanmalıdır?',
      options: ['A) 6', 'B) 3', 'C) 0', 'D) 9'],
      correctOption: 'A) 6',
      distractorTrap: '0/0 belirsizliğinde sadeleştirme yapmadan doğrudan tanımsızdır demek.',
      solutionSteps:
        '1) lim(x→3) [(x - 3)(x + 3) / (x - 3)] = lim(x→3) (x + 3) = 6.\n2) Süreklilik şartı gereği f(3) = lim(x→3) f(x) = 6 olmalıdır.',
      isPastExamStyle: true
    }
  ],
  Fizik: [
    {
      id: 'FIZ-9-3',
      gradeTag: '9. Sınıf (Maarif Modeli)',
      topic: '3. Ünite: Akışkanlar (Basınç, Durgun Sıvılarda Basınç, Açık Hava Basıncı, Kaldırma Kuvveti & Bernoulli - FİZ.9.3)',
      subOutcome: 'FİZ.9.3.7 - Akışkanın geçtiği borunun kesit alanı ile sürati ve basıncı arasındaki ilişkiyi (Bernoulli İlkesi) geneller.',
      cognitiveLevel: 'Maarif Modeli • Tümevarımsal Akıl Yürütme',
      keywords: ['akışkanlar', 'bernoulli', 'basınç', 'kaldırma', 'fiz.9.3'],
      questionText:
        'Yatay olarak yerleştirilmiş ve kesit alanı daralan bir borudan sıkıştırılamayan ideal bir sıvı düzgün olarak akmaktadır. Borunun geniş bölgesinden dar bölgesine doğru ilerleyen sıvı için aşağıdakilerden hangisi doğrudur?',
      options: [
        'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
        'B) Akış sürati artar, boru çeperlerine yaptığı basınç artar.',
        'C) Akış sürati değişmez, basıncı azalır.',
        'D) Akış sürati azalır, basıncı artar.'
      ],
      correctOption: 'A) Akış sürati artar, boru çeperlerine yaptığı basınç azalır.',
      distractorTrap: 'Akış hızı artan akışkanın çepere yaptığı statik basıncın da artacağını düşünmek.',
      solutionSteps:
        '1) Süreklilik ilkesine göre kesit alanı daraldıkça akışkanın sürati artar.\n2) Bernoulli İlkesi gereği sürati artan akışkanın çeperlere uyguladığı basınç azalır.',
      isPastExamStyle: true
    },
    {
      id: 'FIZ-11-2',
      gradeTag: '11. Sınıf (Maarif Modeli)',
      topic: '2. Ünite: Elektrik ve Manyetizma (Coulomb Yasası, Elektrik Alan, Manyetik Alan-Kuvvet, İndüksiyon Akımı, Alternatif Akım & Transformatörler - FİZ.11.2)',
      subOutcome: 'FİZ.11.2.13 - Transformatörlerin elektrik enerjisi iletimindeki rolünü yorumlar.',
      cognitiveLevel: 'Maarif Modeli • Bilimsel Çıkarım',
      keywords: ['elektrik', 'manyetizma', 'transformatör', 'indüksiyon', 'fiz.11.2'],
      questionText:
        'Elektrik üretim santrallerinde üretilen elektrik enerjisinin yerleşim yerlerine uzak mesafelere taşınması sırasında iletim hatlarında ısıya dönüşen enerji kaybını azaltmak için yükseltici transformatörler kullanılır. Bu uygulamanın temel fiziksel gerekçesi nedir?',
      options: [
        'A) Gerilimi yükselterek iletim hattından geçen akım şiddetini düşürmek',
        'B) Alternatif akımı doğru akıma dönüştürerek direnci sıfırlamak',
        'C) İletim tellerinin kesit alanını küçülterek gerilimi sabit tutmak',
        'D) Santralin ürettiği toplam elektriksel gücü artırmak'
      ],
      correctOption: 'A) Gerilimi yükselterek iletim hattından geçen akım şiddetini düşürmek',
      distractorTrap: 'Transformatörlerin elektriksel gücü artırdığını sanmak (ideal transformatörde güç sabit kalır).',
      solutionSteps:
        '1) P = V·I bağıntısına göre sabit güçte gerilim (V) yükseltildiğinde akım (I) azalır.\n2) Hat üzerindeki ısı kaybı P_kayıp = I²·R olduğundan akımın düşmesi enerji kaybını büyük oranda azaltır.',
      isPastExamStyle: true
    }
  ],
  Kimya: [
    {
      id: 'KIM-9-2',
      gradeTag: '9. Sınıf (Maarif Modeli)',
      topic: '2. Tema: Çeşitlilik (Metalik-İyonik-Kovalent Bağ, Lewis Yapısı, Molekül Polarlığı, Katılar & Sıvılar - KİM.9.2)',
      subOutcome: 'KİM.9.2.10 - Sıvıların kaynama sıcaklığını etkileyen faktörleri moleküller arası etkileşimlerle açıklar.',
      cognitiveLevel: 'Maarif Modeli • Kanıt Kullanma',
      keywords: ['çeşitlilik', 'hidrojen bağı', 'kaynama', 'viskozite', 'kim.9.2', 'atom'],
      questionText:
        'Aynı dış basınç altında saf suyun (H₂O) kaynama noktasının (100 °C), aynı periyottaki diğer 6A grubu hidrürü olan H₂S’nin kaynama noktasından (-60 °C) çok daha yüksek olmasının temel nedeni aşağıdakilerden hangisidir?',
      options: [
        'A) H₂O molekülleri arasında etkin hidrojen bağlarının bulunması',
        'B) H₂O molekülünün mol kütlesinin H₂S’den büyük olması',
        'C) H₂S moleküllerinin apolar yapıda olması',
        'D) H₂O molekülündeki kovalent bağların iyonik karakterli olması'
      ],
      correctOption: 'A) H₂O molekülleri arasında etkin hidrojen bağlarının bulunması',
      distractorTrap: 'H₂S’nin mol kütlesi daha büyük olduğu için kaynama noktasının da yüksek olacağını varsaymak.',
      solutionSteps:
        '1) Oksijen atomunun yüksek elektronegatifliği nedeniyle H₂O molekülleri arasında güçlü hidrojen bağları oluşur.\n2) H₂S molekülleri arasında ise yalnızca dipol-dipol ve London etkileşimleri bulunur.',
      isPastExamStyle: true
    },
    {
      id: 'KIM-12-1',
      gradeTag: '12. Sınıf (Maarif Modeli / YKS)',
      topic: '1. Tema: Etkileşim (Redoks Tepkimeleri, Metalik Aktiflik, Galvanik Hücreler, Elektroliz, Faraday Yasaları & Korozyon - KİM.12.1)',
      subOutcome: 'KİM.12.1.3 - Galvanik hücrelerde anot-katot yarı tepkimelerini ve elektron akış yönünü belirler.',
      cognitiveLevel: 'Maarif Modeli • Bilimsel Tahmin',
      keywords: ['redoks', 'galvanik', 'elektroliz', 'aktiflik', 'kim.12.1'],
      questionText:
        'Standart koşullarda çalışan bir Zn-Cu galvanik pilinde Zn metalinin elektron verme eğilimi Cu metalinden büyüktür. Bu elektrokimyasal hücre çalışırken aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'A) Dış devrede elektronlar Zn elektrottan Cu elektroda doğru akar.',
        'B) Tuz köprüsündeki anyonlar Cu²⁺ iyonlarının bulunduğu kaba göç eder.',
        'C) Cu elektrodun kütlesi zamanla azalır.',
        'D) Zn elektrot katot olarak görev yapar.'
      ],
      correctOption: 'A) Dış devrede elektronlar Zn elektrottan Cu elektroda doğru akar.',
      distractorTrap: 'Tuz köprüsündeki anyonların katoda göç ettiğini sanmak (anyonlar anoda, katyonlar katoda göç eder).',
      solutionSteps:
        '1) Aktif olan Zn yükseltgenir (anot), Cu²⁺ iyonları indirgenir (katot).\n2) Elektronlar dış devrede anottan (Zn) katoda (Cu) doğru hareket eder.',
      isPastExamStyle: true
    }
  ],
  Biyoloji: [
    {
      id: 'BIY-9-1',
      gradeTag: '9. Sınıf (Maarif Modeli)',
      topic: '1. Tema: Yaşam (Bilimin Doğası, Bilim Etiği, Canlıların Ortak Özellikleri, İnorganik/Organik Bileşikler & Enzimler - BİY.9.1)',
      subOutcome: 'BİY.9.1.5 - Suyun genel özellikleri (adezyon, kohezyon, öz ısı) ve canlılık için önemini yorumlar.',
      cognitiveLevel: 'Maarif Modeli • Bilimsel Çıkarım',
      keywords: ['yaşam', 'su', 'enzim', 'organik', 'inorganik', 'biy.9.1'],
      questionText:
        'Suyun öz ısısının yüksek olması ve buharlaşma ısısının fazla olması, canlılar ve ekosistemler açısından aşağıdaki sonuçlardan hangisini doğrudan sağlar?',
      options: [
        'A) Su kütlelerinin yavaş ısınıp yavaş soğuyarak canlılar için kararlı bir yaşam ortamı sunması',
        'B) Su moleküllerinin bitki ksilem borularında yer çekimine zıt yönde kesintisiz yükselmesi',
        'C) Bazı böceklerin su yüzeyinde batmadan yürüyebilmesi',
        'D) Hücre içindeki metabolik atıkların çözünerek boşaltım organlarına taşınması'
      ],
      correctOption: 'A) Su kütlelerinin yavaş ısınıp yavaş soğuyarak canlılar için kararlı bir yaşam ortamı sunması',
      distractorTrap: 'Kohezyon/adezyon ve yüzey gerilimi ile yüksek öz ısının sonuçlarını birbirine karıştırmak.',
      solutionSteps:
        '1) Yüksek öz ısı, suyun sıcaklığının ani değişmesini önler; terleme ile buharlaşma ise vücut ısısını dengeler.\n2) Ksilemde taşınma kohezyon-adezyon, böceklerin yürümesi ise yüzey gerilimi sonucudur.',
      isPastExamStyle: true
    },
    {
      id: 'BIY-11-2',
      gradeTag: '11. Sınıf (Maarif Modeli)',
      topic: '2. Tema: Homeostazi (Geri Bildirim, Sinir-Endokrin-Dolaşım-Solunum-Boşaltım Sistemlerinin Eş Güdümü & Homeostatik Bozukluklar - BİY.11.2)',
      subOutcome: 'BİY.11.2.4 - Kanın ozmotik basıncının düzenlenmesinde hipotalamus ve hipofiz ilişkisini çözümler.',
      cognitiveLevel: 'Maarif Modeli • Sistem Analizi',
      keywords: ['homeostazi', 'geri bildirim', 'endokrin', 'hipofiz', 'biy.11.2'],
      questionText:
        'Uzun süre susuz kalan bir bireyin kanının ozmotik basıncı yükseldiğinde homeostazinin yeniden sağlanması sürecinde aşağıdaki olaylardan hangisi gerçekleşir?',
      options: [
        'A) Hipotalamus uyarılır, hipofizden salgılanan ADH artar ve böbrek nefronlarında suyun geri emilimi hızlanır.',
        'B) Hipofizden salgılanan ADH azalır ve seyreltik idrar oluşumu artar.',
        'C) Pankreastan insülin salgılanarak kanın ozmotik basıncı düşürülür.',
        'D) Böbrek üstü bezinden aldosteron salgısı durdurularak sodyum atılımı hızlandırılır.'
      ],
      correctOption: 'A) Hipotalamus uyarılır, hipofizden salgılanan ADH artar ve böbrek nefronlarında suyun geri emilimi hızlanır.',
      distractorTrap: 'ADH (antidiüretik hormon) artışının idrar miktarını artırdığını sanmak (ADH suyun geri emilimini artırıp idrarı azaltır).',
      solutionSteps:
        '1) Artan kan ozmotik basıncı hipotalamustaki ozmoreseptörleri uyarır.\n2) Hipofiz arka lobundan ADH salgılanır; toplama kanallarından su geri emilerek kanın ozmotik basıncı normale döner.',
      isPastExamStyle: true
    }
  ],
  'Türk Dili ve Edebiyatı': [
    {
      id: 'EDE-9-1',
      gradeTag: '9. Sınıf (Maarif Modeli)',
      topic: '1. Tema: Sözün İnceliği (Şiir, Deneme, Mülakat & Ses Bilgisi - TDE.9.1)',
      subOutcome: 'TDE.2.2 - Edebî dil ile günlük dil arasındaki farkı imge ve çağrışım bağlamında açıklar.',
      cognitiveLevel: 'Maarif Modeli • Metin Tahlili',
      keywords: ['sözün inceliği', 'imge', 'çağrışım', 'şiir', 'tde.9.1', 'anlam'],
      questionText:
        '“Şair, günlük dilde herkesin kullandığı sözcükleri alışılmış kalıpların dışına çıkararak onlara yeni çağrışım katmanları yükler; böylece okurun zihninde özgün imgeler uyandırır.” Bu açıklamaya göre aşağıdakilerden hangisi edebî dilin temel ayırt edici özelliğidir?',
      options: [
        'A) Sözcüklere bağlam içinde çok katmanlı çağrışım ve estetik değer kazandırması',
        'B) Nesnel verileri hiçbir yoruma yer bırakmadan doğrudan aktarması',
        'C) Yalnızca terim anlamlı sözcüklerle kurallı cümleler kurması',
        'D) Okura bilgi verme ve kanıt gösterme amacı taşıması'
      ],
      correctOption: 'A) Sözcüklere bağlam içinde çok katmanlı çağrışım ve estetik değer kazandırması',
      distractorTrap: 'Öğretici metinlerin (nesnellik, bilgi verme) özelliklerini edebî dil ile karıştırmak.',
      solutionSteps:
        '1) Edebî dil; imge, çağrışım ve örtük iletiler aracılığıyla estetik zevk uyandırmayı amaçlar.',
      isPastExamStyle: true
    },
    {
      id: 'EDE-10-4',
      gradeTag: '10. Sınıf (Maarif Modeli)',
      topic: '4. Tema: Nesillerin Mirası (Dede Korkut Hikâyeleri, Tanzimat-Servetifünun-Fecriati-Millî Edebiyat - TDE.10.4)',
      subOutcome: 'TDE.2.3 - Dede Korkut Hikâyelerinin Türk edebiyatı tarihindeki geçiş dönemi özelliğini açıklar.',
      cognitiveLevel: 'Maarif Modeli • Dönem ve Gelenek',
      keywords: ['dede korkut', 'nesillerin mirası', 'destan', 'tanzimat', 'tde.10.4'],
      questionText:
        'Dede Korkut Hikâyeleri ile ilgili aşağıdakilerden hangisi bu eserlerin Türk edebiyatı tarihindeki yerini en doğru biçimde açıklar?',
      options: [
        'A) Destan geleneğinden halk hikâyeciliğine geçiş döneminin en önemli ürünüdür.',
        'B) Tamamı aruz ölçüsüyle ve ağır bir divan nesriyle kaleme alınmıştır.',
        'C) Tanzimat Dönemi’nde Batılı anlamda yazılan ilk yerli hikâye örnekleridir.',
        'D) Olayların tamamı Anadolu’daki yerleşik şehir yaşamını konu alır.'
      ],
      correctOption: 'A) Destan geleneğinden halk hikâyeciliğine geçiş döneminin en önemli ürünüdür.',
      distractorTrap: 'Dede Korkut Hikâyelerinin yalnızca manzum ya da yalnızca mensur olduğunu düşünmek (nazım-nesir karışıktır).',
      solutionSteps:
        '1) Dede Korkut Hikâyeleri, hem destansı olağanüstülükleri hem de gerçekçi halk hikâyesi unsurlarını barındıran nazım-nesir karışık bir geçiş dönemi eseridir.',
      isPastExamStyle: true
    }
  ],
  Tarih: [
    {
      id: 'TAR-9-2',
      gradeTag: '9. Sınıf (Maarif Modeli)',
      topic: '2. Ünite: Eski Çağ Medeniyetleri (Tarım Devrimi, Hukuk, İnanç & Türklerde Konargöçer Yaşam - TAR.9.2)',
      subOutcome: 'TAR.9.2.1 - Tarım Devrimi ile ortaya çıkan artı ürünün yerleşme ve sosyal yapıya etkisini değerlendirir.',
      cognitiveLevel: 'Maarif Modeli • Değişim ve Süreklilik',
      keywords: ['tarım devrimi', 'artı ürün', 'konargöçer', 'eski çağ', 'tar.9.2'],
      questionText:
        'Tarım Devrimi ile birlikte üretimin artması sonucu ortaya çıkan “artı ürün” olgusu, Eski Çağ toplumlarında aşağıdakilerden hangisine doğrudan zemin hazırlamıştır?',
      options: [
        'A) Ticaretin gelişmesine, iş bölümünün artmasına ve toplumsal tabakalaşmanın belirginleşmesine',
        'B) Avcı-toplayıcı yaşam tarzının tüm kıtalarda yeniden yaygınlaşmasına',
        'C) Yazılı hukuk kurallarına duyulan ihtiyacın tamamen ortadan kalkmasına',
        'D) Konargöçer toplulukların yerleşik devletlerle tüm etkileşiminin kesilmesine'
      ],
      correctOption: 'A) Ticaretin gelişmesine, iş bölümünün artmasına ve toplumsal tabakalaşmanın belirginleşmesine',
      distractorTrap: 'Artı ürünün yalnızca tüketimi artırdığını düşünüp uzmanlaşma ve ticaret boyutunu gözden kaçırmak.',
      solutionSteps:
        '1) İhtiyaç fazlası ürünün (artı ürün) depolanması ve takası; tüccar, zanaatkâr, yönetici ve din adamı gibi sınıfların oluşmasını sağlamıştır.',
      isPastExamStyle: true
    },
    {
      id: 'TAR-10-2',
      gradeTag: '10. Sınıf (Maarif Modeli)',
      topic: '2. Ünite: Beylikten Devlete Osmanlı (1299-1453) (Kuruluş Görüşleri, İskân-İstimalet & İlim-İrfan Geleneği - TAR.10.2)',
      subOutcome: 'TAR.10.2.4 - Osmanlı Devleti’nin Rumeli’de uyguladığı iskân ve istimalet politikalarının sonuçlarını sorgular.',
      cognitiveLevel: 'Maarif Modeli • Tarihsel Bağlamsallaştırma',
      keywords: ['iskân', 'istimalet', 'osmanlı', 'rumeli', 'tar.10.2', 'selçuklu'],
      questionText:
        'Osmanlı Devleti’nin Rumeli’de fethettiği bölgelerde uyguladığı “istimalet” (hoşgörü ve gönül alma) politikasının temel amacı aşağıdakilerden hangisidir?',
      options: [
        'A) Bölge halkının devlete bağlılığını kazanarak fetihlerin kalıcı olmasını sağlamak',
        'B) Yerli halkın tamamını Anadolu’daki boş arazilere göç ettirmek',
        'C) Gayrimüslim tebaanın kendi inanç ve hukuk kurumlarını kapatmak',
        'D) Tımar sistemini kaldırarak tüm toprakları iltizama vermek'
      ],
      correctOption: 'A) Bölge halkının devlete bağlılığını kazanarak fetihlerin kalıcı olmasını sağlamak',
      distractorTrap: 'İskân (yerleştirme) ile istimalet (hoşgörü/uzlaştırma) kavramlarının işlevlerini karıştırmak.',
      solutionSteps:
        '1) İstimalet politikasıyla Balkan halklarının can, mal ve inanç güvenliği korunmuş; Osmanlı yönetimine karşı direniş önlenerek kalıcılık sağlanmıştır.',
      isPastExamStyle: true
    }
  ],
  Coğrafya: [
    {
      id: 'COG-9-6',
      gradeTag: '9. Sınıf (Maarif Modeli)',
      topic: '6. Ünite: Afetler ve Sürdürülebilir Çevre (Tehlike, Risk, Afet Türleri & Bütüncül Afet Yönetimi - COĞ.9.6)',
      subOutcome: 'COĞ.9.6.1 - Tehlike, risk ve afet kavramları arasındaki nedensel ilişkiyi çözümler.',
      cognitiveLevel: 'Maarif Modeli • Mekânsal Düşünme',
      keywords: ['tehlike', 'risk', 'afet', 'bütüncül afet', 'coğ.9.6'],
      questionText:
        'Bütüncül afet yönetimi yaklaşımına göre; aktif bir fay hattının bulunduğu bir ovada zemin etüdü yapılmadan çok katlı binaların inşa edilmesi aşağıdakilerden hangisini doğrudan ifade eder?',
      options: [
        'A) Mevcut deprem tehlikesine karşı maruziyet ve riskin artırılmasını',
        'B) Ekstrem doğa olayının oluşum sıklığının azaltılmasını',
        'C) Afet sonrası iyileştirme çalışmalarının tamamlandığını',
        'D) Tehlikenin tamamen ortadan kaldırıldığını'
      ],
      correctOption: 'A) Mevcut deprem tehlikesine karşı maruziyet ve riskin artırılmasını',
      distractorTrap: 'Doğa kaynaklı tehlike ile beşerî hatalar sonucu büyüyen risk kavramını eş anlamlı sanmak.',
      solutionSteps:
        '1) Fay hattı doğal bir tehlikedir; dirençsiz yapılaşma ise can ve mal kaybı ihtimalini yani riski artırır.',
      isPastExamStyle: true
    },
    {
      id: 'COG-11-6',
      gradeTag: '11. Sınıf (Maarif Modeli)',
      topic: '6. Ünite: Afetler ve Sürdürülebilir Çevre (Gezegen Sınırı, Küresel İklim Değişikliği & Su Tasarrufu - COĞ.11.6)',
      subOutcome: 'COĞ.11.6.1 - Gezegen sınırının zorlanması sonucu oluşan küresel çevre sorunlarını çözümler.',
      cognitiveLevel: 'Maarif Modeli • Coğrafi Sorgulama',
      keywords: ['gezegen sınırı', 'su stresi', 'iklim değişikliği', 'nüfus', 'coğ.11.6'],
      questionText:
        '“Gezegen Sınırı” (Planetary Boundaries) yaklaşımına göre insan faaliyetlerinin Dünya’nın kendini yenileme kapasitesini aşması durumunda ortaya çıkan en kritik küresel risk aşağıdakilerden hangisidir?',
      options: [
        'A) Biyoçeşitlilik kaybı, iklim değişikliği ve tatlı su döngüsünde geri dönüşü zor eşiklerin aşılması',
        'B) Yerkürenin eksen eğikliğinin artarak mevsimlerin ortadan kalkması',
        'C) Levha tektoniği hareketlerinin tamamen durması',
        'D) Atmosferdeki azot oranının %90’ın üzerine çıkması'
      ],
      correctOption: 'A) Biyoçeşitlilik kaybı, iklim değişikliği ve tatlı su döngüsünde geri dönüşü zor eşiklerin aşılması',
      distractorTrap: 'Beşerî kaynaklı ekolojik eşiklerle astronomik/jeolojik süreçleri karıştırmak.',
      solutionSteps:
        '1) Gezegen sınırı; iklim değişikliği, biyosfer bütünlüğü, azot-fosfor döngüleri ve tatlı su kullanımı gibi güvenli yaşam eşiklerini tanımlar.',
      isPastExamStyle: true
    }
  ],
  'Felsefe & Din Kültürü': [
    {
      id: 'FEL-10-2',
      gradeTag: '10. Sınıf (Maarif Modeli)',
      topic: '2. Ünite: Felsefe, Mantık ve Argümantasyon (Düşünme-Dil, Akıl İlkeleri & Safsatalar - FEL.10.2)',
      subOutcome: 'FEL.10.2.2 - Mantığın temel kavramlarını, akıl ilkelerini ve safsata türlerini yorumlar.',
      cognitiveLevel: 'Maarif Modeli • Felsefi Muhakeme',
      keywords: ['mantık', 'argümantasyon', 'safsata', 'özdeşlik', 'çelişmezlik', 'fel.10.2'],
      questionText:
        'Bir tartışmada konuşmacının, ileri sürülen argümanın içeriğini ve kanıtlarını çürütmek yerine argümanı öne süren kişinin karakterini, geçmişini veya mesleğini hedef alarak iddiayı geçersiz kılmaya çalışması aşağıdaki safsata türlerinden hangisine örnektir?',
      options: [
        'A) Adam karalama (Ad Hominem) safsatası',
        'B) Otoriteye başvurma safsatası',
        'C) Popülerliğe başvurma safsatası',
        'D) Yanlış analoji safsatası'
      ],
      correctOption: 'A) Adam karalama (Ad Hominem) safsatası',
      distractorTrap: 'İddiayı çoğunluğun kabulüne dayandırma (popülerliğe başvurma) ile kişiyi hedef almayı (adam karalama) karıştırmak.',
      solutionSteps:
        '1) Argümanın mantıksal tutarlılığı yerine argümanı savunan kişinin şahsına yönelen saldırılar adam karalama (ad hominem) safsatasıdır.',
      isPastExamStyle: true
    },
    {
      id: 'FEL-10-4',
      gradeTag: '10. Sınıf (Maarif Modeli)',
      topic: '4. Ünite: Bilgi Felsefesi (Epistemoloji, Bilginin İmkânı, Kaynağı & Doğruluk Ölçütleri - FEL.10.4)',
      subOutcome: 'FEL.10.4.1 - Bilginin doğruluk ölçütlerini (uygunluk, tutarlılık, apaçıklık, tümel uzlaşım, yarar) değerlendirir.',
      cognitiveLevel: 'Maarif Modeli • Felsefi Muhakeme',
      keywords: ['bilgi', 'epistemoloji', 'uygunluk', 'tutarlılık', 'apaçıklık', 'fel.10.4'],
      questionText:
        '“Dışarıda yağmur yağıyor” önermesinin doğruluğunun, pencereden dışarı bakılarak gerçekten yağmur yağıp yağmadığının gözlemlenmesiyle belirlenmesi aşağıdaki doğruluk ölçütlerinden hangisine dayanmaktadır?',
      options: [
        'A) Uygunluk (düşünce ile nesnesi arasındaki örtüşme)',
        'B) Tutarlılık (önermenin sistem içindeki diğer önermelerle çelişmemesi)',
        'C) Tümel uzlaşım (çoğunluğun aynı yargıda birleşmesi)',
        'D) Apaçıklık (bilginin açık, seçik ve kuşkuya yer bırakmaması)'
      ],
      correctOption: 'A) Uygunluk (düşünce ile nesnesi arasındaki örtüşme)',
      distractorTrap: 'Dış gerçeklikle örtüşme (uygunluk) ile önermeler arası mantıksal uyum (tutarlılık) ölçütlerini birbirine karıştırmak.',
      solutionSteps:
        '1) Zihindeki yargının dış dünyadaki gerçeklikle birebir örtüşmesi "uygunluk" doğruluk ölçütüdür.',
      isPastExamStyle: true
    },
    {
      id: 'FEL-11-1',
      gradeTag: '11. Sınıf (Maarif Modeli)',
      topic: '1. Ünite: Çevre Sorunları ve Felsefe (İnsan, Canlı ve Çevre Merkezci Etik - FEL.11.1)',
      subOutcome: 'FEL.11.1.2 - Çevre etiği yaklaşımlarını (insan merkezci, canlı merkezci, çevre merkezci) karşılaştırır.',
      cognitiveLevel: 'Maarif Modeli • Felsefi Düşünce Ortaya Koyma',
      keywords: ['çevre', 'çevre etiği', 'ekosistem', 'insan merkezci', 'çevre merkezci', 'fel.11.1'],
      questionText:
        'Doğadaki yalnızca canlı varlıkların değil; akarsuların, toprakların, atmosferin ve tüm ekosistemlerin kendi başlarına içsel bir değere sahip olduğunu savunan ve insanı doğanın hâkimi değil bir parçası olarak gören yaklaşım aşağıdakilerden hangisidir?',
      options: [
        'A) Çevre merkezci (ekosentrik) etik',
        'B) İnsan merkezci (antroposentrik) etik',
        'C) Faydacı bireysel etik',
        'D) Mekanik doğa anlayışı'
      ],
      correctOption: 'A) Çevre merkezci (ekosentrik) etik',
      distractorTrap: 'Yalnızca bireysel canlı organizmaları merkeze alan canlı merkezci etik ile cansız unsurları ve ekosistemi bir bütün olarak ele alan çevre merkezci etiği karıştırmak.',
      solutionSteps:
        '1) Çevre merkezci etik; canlı-cansız tüm doğa unsurlarını ekosistem bütünlüğü içinde içsel değere sahip kabul eder.',
      isPastExamStyle: true
    },
    {
      id: 'FEL-11-2',
      gradeTag: '11. Sınıf (Maarif Modeli)',
      topic: '2. Ünite: Teknoloji ve Hayat (Ontolojik Yabancılaşma, Simülasyon & Aksiyoloji - FEL.11.2)',
      subOutcome: 'FEL.11.2.2 - Teknoloji bağlamında ontolojik anlam kaybı, yabancılaşma ve simülasyon problemlerini çözümler.',
      cognitiveLevel: 'Maarif Modeli • Felsefi Düşünce Ortaya Koyma',
      keywords: ['teknoloji', 'yabancılaşma', 'simülasyon', 'baudrillard', 'heidegger', 'fel.11.2'],
      questionText:
        'J. Baudrillard’ın “simülasyon kuramı”na göre dijital medya ve teknolojik göstergelerin gerçekliğin yerini alarak gerçeğin kendisinden daha gerçekmiş gibi algılanmasına yol açan durum aşağıdakilerden hangisiyle ifade edilir?',
      options: [
        'A) Hipergerçeklik (üst-gerçeklik)',
        'B) Yöntemsel şüphe',
        'C) Doğal hukuk düzeni',
        'D) Tümel uzlaşım'
      ],
      correctOption: 'A) Hipergerçeklik (üst-gerçeklik)',
      distractorTrap: 'Klasik taklit (mimesis) kavramı ile kopyanın aslının yerini aldığı simülasyon/hipergerçeklik durumunu karıştırmak.',
      solutionSteps:
        '1) Baudrillard’a göre simülasyon evreninde modeller ve imgeler gerçekliğin önüne geçerek "hipergerçeklik" oluşturur.',
      isPastExamStyle: true
    }
  ]
};

const ERROR_REASONS = [
  {
    id: 'dikkat',
    label: 'Dikkat / Okuma Hatası',
    advice: 'Soru kökündeki "değildir / en az / kalan" ifadelerinin altını çizerek 20 saniye kontrol kuralı uygula.'
  },
  {
    id: 'islem',
    label: 'İşlem / İşaret Hatası',
    advice: 'Zihinden işlem yerine ara adımları kâğıda dökerek sadeleştirme sırasını takip et.'
  },
  {
    id: 'bilgi',
    label: 'Konuyu / Kuralı Bilmiyorum',
    advice: 'Önce her sorunun üstündeki "Altın Kural İpucu" kartını açıp formülü kavra, ardından ikiz soruyu çöz.'
  }
];

const DIFFICULTY_LEVELS = [
  { id: 'isinma', label: 'Kolaylaştırılmış' },
  { id: 'sinav', label: 'Eş Seviye' },
  { id: 'zorlayici', label: 'Zorlaştırılmış' }
];

const QUALITY_MODES = [
  { id: 'yeninesil', label: 'Yeni Nesil / Beceri Temelli' },
  { id: 'osym', label: 'ÖSYM / MEB Çıkmış Kalitesi' },
  { id: 'kazanim', label: 'Kazanım Kavrama & İşlem' }
];

// Öğrencinin hatasına, eksiğine veya yüklediği test sayfasına göre dinamik soru sayısı (Ort. 10)
function computeDynamicQuestionCount(rawText, uploadedCount, selectedTopicCount = 1) {
  const text = String(rawText || '').toLowerCase();
  const yMatches = [...text.matchAll(/(\d+)\s*y\b/g)].map((m) => parseInt(m[1], 10));
  const bMatches = [...text.matchAll(/(\d+)\s*b\b/g)].map((m) => parseInt(m[1], 10));

  const totalWrong = yMatches.reduce((acc, n) => acc + n, 0);
  const totalBlank = bMatches.reduce((acc, n) => acc + n, 0);

  let count = 10;
  if (totalWrong + totalBlank > 0) {
    count = Math.round(totalWrong * 1.5 + totalBlank * 1.0 + 3);
  } else if (uploadedCount > 0) {
    count = Math.min(14, Math.max(8, uploadedCount * 4 + 4));
  } else if (selectedTopicCount > 1) {
    count = Math.min(14, Math.max(8, selectedTopicCount * 3 + 3));
  }

  return Math.max(6, Math.min(14, count));
}

// Parametrik & Çok Şıklı İkiz Soru Üretici (Aynı sorunun birebir kopyalanmasını önler)
function buildParametricVariant(base, index, isFiveOptionGrade) {
  const round = Math.floor(index / 1);
  let qText = base.questionText;
  let opts = [...(base.options || [])];
  let correct = base.correctOption;

  // Matematik ve Fizik sorularında sayısal varyasyon üretimi
  if (index > 0 && base.id === 'MAT-9-1') {
    const shift = (index % 5) + 1;
    const low = 2 + shift;
    const high = 8 + shift;
    const mid = (low + high) / 2;
    const rad = (high - low) / 2;
    qText = `Bir hassas üretim bandında üretilen metal çubukların boyu x cm olmak üzere, kalite kontrol onay aralığı sayı doğrusunda (${low}, ${high}) açık aralığı ile tanımlanmıştır. Bu aralığın mutlak değer eşitsizliği ile gösterimi aşağıdakilerden hangisidir?`;
    opts = [
      `A) |x - ${mid}| < ${rad}`,
      `B) |x - ${rad}| < ${mid}`,
      `C) |x - ${mid}| ≤ ${rad}`,
      `D) |x + ${mid}| < ${rad}`
    ];
    correct = opts[0];
  } else if (index > 0 && base.id === 'MAT-11-3') {
    const mLow = 4.2;
    const mHigh = 7.2;
    qText = `Richter ölçeğine göre bir depremin büyüklüğü M = log(I / I₀) bağıntısı ile modellenmektedir. Büyüklüğü ${mHigh.toString().replace('.', ',')} olan bir depremin sismik dalga şiddeti, büyüklüğü ${mLow.toString().replace('.', ',')} olan bir depremin sismik dalga şiddetinin kaç katıdır?`;
    opts = ['A) 1000', 'B) 30', 'C) 3', 'D) 100'];
    correct = opts[0];
  } else if (index > 0 && base.id === 'MAT-12-4') {
    const a = (index % 4) + 2;
    const sq = a * a;
    const limVal = 2 * a;
    qText = `Gerçel sayılar kümesi üzerinde tanımlı f(x) = (x² - ${sq}) / (x - ${a}) (x ≠ ${a}) fonksiyonunun x = ${a} noktasında sürekli olabilmesi için f(${a}) değeri kaç olarak tanımlanmalıdır?`;
    opts = [`A) ${limVal}`, `B) ${a}`, 'C) 0', `D) ${sq}`];
    correct = opts[0];
  } else if (index > 0 && base.id === 'FIZ-9-3') {
    const speeds = ['v₁ ve v₂', '2 m/s ve 6 m/s', '3 m/s ve 9 m/s'];
    const pair = speeds[index % speeds.length];
    qText = `Yatay konumda bulunan ve kesit alanı daralan bir borudan sıkıştırılamayan ideal bir sıvı akmaktadır. Geniş ve dar kesitlerdeki akış süratleri (${pair}) olduğuna göre dar kesitteki akışkanın boru çeperine uyguladığı statik basınç için aşağıdakilerden hangisi doğrudur?`;
  }

  // 9-12. sınıflar için 5. şık (E) adaptörü
  if (isFiveOptionGrade && opts.length === 4) {
    opts.push('E) Hiçbiri / Verilen bilgilerle kesin belirlenemez');
  }

  // Doğru şıkkı sorunun sırasına göre dengeli dağıt
  const letters = isFiveOptionGrade ? ['A', 'B', 'C', 'D', 'E'] : ['A', 'B', 'C', 'D'];
  const correctIdx = opts.findIndex((o) => o === correct);
  if (correctIdx >= 0 && opts.length >= 4) {
    const targetIdx = index % opts.length;
    const textsOnly = opts.map((o) => o.replace(/^[A-E]\)\s*/, ''));
    const correctBody = textsOnly[correctIdx];
    const swappedBody = textsOnly[targetIdx];
    textsOnly[correctIdx] = swappedBody;
    textsOnly[targetIdx] = correctBody;
    opts = textsOnly.map((body, idx) => `${letters[idx]}) ${body}`);
    correct = opts[targetIdx];
  }

  return {
    ...base,
    questionText: qText,
    options: opts,
    correctOption: correct,
    cognitiveLevel: index > 0 ? `${base.cognitiveLevel || 'Maarif Modeli'} • İkiz ${round + 1}` : base.cognitiveLevel
  };
}

function expandQuestionsToTarget(pool, targetCount, suffixTag = '', isFiveOptionGrade = false) {
  if (!pool || pool.length === 0) return [];
  const list = [];
  for (let i = 0; i < targetCount; i++) {
    const base = pool[i % pool.length];
    const variant = buildParametricVariant(base, i, isFiveOptionGrade);
    list.push({
      ...variant,
      id: `${base.id}${suffixTag}-${i + 1}`
    });
  }
  return list;
}

export default function App() {
  const whatsappNumber = '905550000000';
  const formspreeEndpoint = '';

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Rol & Kullanıcı Bilgisi
  const [userRole, setUserRole] = useState('student');
  const [userName, setUserName] = useState(() => {
    try {
      return localStorage.getItem('am_user_name') || 'Elif Yılmaz';
    } catch (_) {
      return 'Elif Yılmaz';
    }
  });
  const [institutionTitle, setInstitutionTitle] = useState('AnalizMatik Kişisel Gelişim Akademisi');

  // Çalışma Modu: 'paper_xray' | 'topic_builder'
  const [builderMode, setBuilderMode] = useState('paper_xray');

  // Test & Analiz Ayarları
  const [examGroup, setExamGroup] = useState('9. Sınıf (Maarif Modeli)');
  const [selectedSubject, setSelectedSubject] = useState('Matematik');
  const [mistakeInput, setMistakeInput] = useState(
    '1. Tema: Sayılar (Üslü-Köklü Gösterimler, Gerçek Sayı Aralıkları & Kümeler - MAT.9.1)'
  );
  const [errorReason, setErrorReason] = useState('dikkat');
  const [difficulty, setDifficulty] = useState('sinav');
  const [qualityMode, setQualityMode] = useState('yeninesil');

  // Çoklu Fotoğraf Yükleme & Kota Takibi
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [studentWorkNote, setStudentWorkNote] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dailyXrayUsage, setDailyXrayUsage] = useState({});

  // Güvenli Gemini API & Dış Havuz Ayarları
  const [apiKey, setApiKey] = useState(() => {
    try {
      return sessionStorage.getItem('am_gemini_key') || '';
    } catch (_) {
      return '';
    }
  });
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [engineBadge, setEngineBadge] = useState('Hazır');
  const [requestTimestamps, setRequestTimestamps] = useState([]);
  const [externalBank, setExternalBank] = useState({});

  const handleApiKeyChange = (val) => {
    setApiKey(val);
    try {
      if (val.trim()) sessionStorage.setItem('am_gemini_key', val.trim());
      else sessionStorage.removeItem('am_gemini_key');
    } catch (_) {}
  };

  // Kişisel Veri (PII) Maskeleme & Hız Sınırlamalı Güvenli Gemini Çağrısı
  const sanitizeForAI = (rawText) => {
    let cleaned = String(rawText || '');
    if (userName && userName.trim().length > 2) {
      const escapedName = userName.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      cleaned = cleaned.replace(new RegExp(escapedName, 'gi'), '[ÖĞRENCİ]');
    }
    cleaned = cleaned.replace(/\b0?5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b/g, '[TELEFON]');
    cleaned = cleaned.replace(/\b\d{11}\b/g, '[KİMLİK]');
    return cleaned;
  };

  const callGeminiSecure = async ({ parts, systemInstruction, responseMimeType }) => {
    const cleanKey = apiKey.trim();
    if (!cleanKey) return null;

    const now = Date.now();
    const recent = requestTimestamps.filter((t) => now - t < 60000);
    if (recent.length >= 12) {
      setEngineBadge('Hız Sınırı • Yerel Motor');
      return null;
    }
    setRequestTimestamps([...recent, now]);

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${cleanKey}`;
    const payload = {
      contents: [{ role: 'user', parts }],
      ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
      ...(responseMimeType
        ? { generationConfig: { responseMimeType, temperature: 0.85 } }
        : { generationConfig: { temperature: 0.8 } })
    };

    const delays = [1000, 2000, 4000];
    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (text) {
            setEngineBadge('Gemini AI Aktif');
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
    setEngineBadge('Yerel Yedek Motor');
    return null;
  };

  const handleMultiFileUpload = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 5);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        const base64 = result.includes(',') ? result.split(',')[1] : '';
        setUploadedFiles((prev) => [
          ...prev.slice(0, 4),
          {
            id: `${Date.now()}-${Math.random()}`,
            name: file.name,
            mimeType: file.type || 'image/jpeg',
            previewUrl: file.type?.startsWith('image/') ? result : '',
            base64
          }
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeUploadedFile = (id) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const toggleQuickTopic = (topic) => {
    setMistakeInput((prev) => {
      const parts = prev
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (parts.includes(topic)) {
        return parts.filter((p) => p !== topic).join(', ');
      }
      return [...parts, topic].join(', ');
    });
  };

  // Hedef Net Sayacı (localStorage kalıcı)
  const [currentNet, setCurrentNet] = useState(() => {
    try {
      return parseFloat(localStorage.getItem('am_current_net')) || 14.5;
    } catch (_) {
      return 14.5;
    }
  });
  const [targetNet, setTargetNet] = useState(() => {
    try {
      return parseFloat(localStorage.getItem('am_target_net')) || 19.0;
    } catch (_) {
      return 19.0;
    }
  });

  // Sağ Çalışma Alanı Sekmeleri & Çıktılar
  const [activeTab, setActiveTab] = useState('worksheet');
  const [testTitle, setTestTitle] = useState('Kişiye Özel Telafi & İkiz Soru Föyü');
  const [generatedQuestions, setGeneratedQuestions] = useState([]);
  const [examReportSummary, setExamReportSummary] = useState(null);
  const [focusedQuestionIdx, setFocusedQuestionIdx] = useState(0);
  const [twoColumnLayout, setTwoColumnLayout] = useState(true);
  const [showPrintAnswerKey, setShowPrintAnswerKey] = useState(true);

  // Canlı Sınav Kronometresi (Geri Sayım)
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(20 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isUntimedMode, setIsUntimedMode] = useState(false);

  // Ekranda Çözme & Optik & İpuçları
  const [userAnswers, setUserAnswers] = useState({});
  const [isGraded, setIsGraded] = useState(false);
  const [openHints, setOpenHints] = useState({});
  const [scratchNotes, setScratchNotes] = useState({});
  const [copiedReportNotice, setCopiedReportNotice] = useState(false);

  // 3 Günlük Ücretsiz Deneme Takibi
  const [trialRemainingText] = useState(() => {
    try {
      let start = parseInt(localStorage.getItem('am_trial_start') || '0', 10);
      if (!start) {
        start = Date.now();
        localStorage.setItem('am_trial_start', String(start));
      }
      const totalMs = 3 * 24 * 60 * 60 * 1000;
      const leftMs = Math.max(0, start + totalMs - Date.now());
      const days = Math.floor(leftMs / (24 * 60 * 60 * 1000));
      const hours = Math.floor((leftMs % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
      return leftMs > 0 ? `Deneme: ${days}g ${hours}s` : 'Deneme Süresi Doldu';
    } catch (_) {
      return '3 Gün Ücretsiz Deneme';
    }
  });

  // 1-5-15-30 Gün Aralıklı Tekrar Kuyruğu (localStorage kalıcı)
  const [spacedQueue, setSpacedQueue] = useState(() => {
    try {
      const raw = localStorage.getItem('am_spaced_queue');
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return [
      { id: 1, topic: 'Üslü İfadeler & Bilimsel Gösterim', dayStep: '5. Gün Tekrarı', status: 'Bugün Çözülecek', dueToday: true },
      { id: 2, topic: 'Çarpanlar ve Katlar (EBOB - EKOK)', dayStep: '15. Gün Tekrarı', status: 'Tamamlandı', dueToday: false },
      { id: 3, topic: 'Kareköklü İfadeler', dayStep: '1. Gün Tekrarı', status: 'Yarın', dueToday: false }
    ];
  });
  const [spacedFilter, setSpacedFilter] = useState('all');

  // Çözüm Koçu Sohbeti
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'bot',
      text: 'Merhaba! Takıldığın soruyu veya çözüm adımını yazabilirsin. Sana cevabı doğrudan söylemeden adım adım ipucu vereceğim.'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [showLiveCoachBridge, setShowLiveCoachBridge] = useState(false);

  // Kurum / Koç Paneli
  const [coachStudents, setCoachStudents] = useState([
    { id: 101, name: 'Kerem Aydın', grade: '8. Sınıf (LGS)', subject: 'Matematik', weakTopic: 'EBOB-EKOK & Üslü İfadeler', net: '15.25 → 18.00' },
    { id: 102, name: 'Zeynep Kaya', grade: '12. Sınıf (Maarif Modeli / YKS)', subject: 'Matematik', weakTopic: 'Limit & Logaritmik Fonksiyonlar', net: '24.50 → 31.00' },
    { id: 103, name: 'Mert Demir', grade: '10. Sınıf (Maarif Modeli)', subject: 'Felsefe & Din Kültürü', weakTopic: 'Mantık ve Argümantasyon', net: '12.00 → 16.50' }
  ]);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentWeak, setNewStudentWeak] = useState('');

  // Modallar
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showParentReportModal, setShowParentReportModal] = useState(false);
  const [selectedPlanModal, setSelectedPlanModal] = useState(null);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const isFiveOptionGrade = !examGroup.includes('8. Sınıf');
  const optionLetters = isFiveOptionGrade ? ['A', 'B', 'C', 'D', 'E'] : ['A', 'B', 'C', 'D'];
  const usedTodayForSubject = dailyXrayUsage[selectedSubject] || 0;

  useEffect(() => {
    try {
      localStorage.setItem('am_user_name', userName);
      localStorage.setItem('am_current_net', String(currentNet));
      localStorage.setItem('am_target_net', String(targetNet));
      localStorage.setItem('am_spaced_queue', JSON.stringify(spacedQueue));
    } catch (_) {}
  }, [userName, currentNet, targetNet, spacedQueue]);

  useEffect(() => {
    if (!isTimerRunning || isUntimedMode) return;
    const interval = setInterval(() => {
      setTimerSecondsLeft((prev) => {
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
    fetch('/questions.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === 'object') setExternalBank(data);
      })
      .catch(() => {});
  }, []);

  // Klavye kısayolları (A-E şık seçimi & Sağ/Sol ok tuşları ile soru geçişi)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (activeTab !== 'worksheet') return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowRight') {
        setFocusedQuestionIdx((prev) => Math.min(generatedQuestions.length - 1, prev + 1));
        return;
      }
      if (e.key === 'ArrowLeft') {
        setFocusedQuestionIdx((prev) => Math.max(0, prev - 1));
        return;
      }
      if (isGraded) return;
      const key = e.key.toUpperCase();
      if (optionLetters.includes(key) && generatedQuestions[focusedQuestionIdx]) {
        handleSelectOption(generatedQuestions[focusedQuestionIdx].id, key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, isGraded, focusedQuestionIdx, generatedQuestions, optionLetters]);

  const handleGradeChange = (newGrade) => {
    setExamGroup(newGrade);
    const fiveOpt = !newGrade.includes('8. Sınıf');
    const topics = CURRICULUM_CATALOG[newGrade]?.[selectedSubject] || [];
    if (topics.length > 0) setMistakeInput(topics.slice(0, 2).join(', '));
    const subjectQuestions = HIDDEN_QUESTION_BANK[selectedSubject] || [];
    if (subjectQuestions.length > 0) {
      setGeneratedQuestions(expandQuestionsToTarget(subjectQuestions, 10, '-GRD', fiveOpt));
    }
  };

  const handleSubjectChange = (newSubject) => {
    setSelectedSubject(newSubject);
    const topics = CURRICULUM_CATALOG[examGroup]?.[newSubject] || [];
    if (topics.length > 0) setMistakeInput(topics.slice(0, 2).join(', '));
    const subjectQuestions = HIDDEN_QUESTION_BANK[newSubject] || [];
    if (subjectQuestions.length > 0) {
      setGeneratedQuestions(expandQuestionsToTarget(subjectQuestions, 10, '-SUB', isFiveOptionGrade));
      setTestTitle(`${examGroup} • ${newSubject} Telafi & İkiz Soru Föyü (10 Soru)`);
    }
  };

  // ============================================================================
  // 1. ÇÖZÜLMÜŞ TEST KAĞITLARI & EL YAZISI RÖNTGENİ (DİNAMİK ~10 SORU)
  // ============================================================================
  const analyzeSolvedTestPapers = async (targetPace = 'same') => {
    setIsAnalyzing(true);
    setUserAnswers({});
    setIsGraded(false);
    setActiveTab('worksheet');
    setDailyXrayUsage((prev) => ({
      ...prev,
      [selectedSubject]: (prev[selectedSubject] || 0) + 1
    }));

    const dynamicCount = computeDynamicQuestionCount(studentWorkNote, uploadedFiles.length, 2);
    setTimerSecondsLeft(dynamicCount * 120);

    const groupBank = [
      ...(HIDDEN_QUESTION_BANK[selectedSubject] || []),
      ...(externalBank[selectedSubject] || []),
      ...(externalBank[examGroup] || [])
    ];

    if (uploadedFiles.length > 0 || apiKey.trim()) {
      const imageParts = uploadedFiles
        .filter((f) => f.base64)
        .map((f) => ({
          inlineData: { mimeType: f.mimeType, data: f.base64 }
        }));

      let pacePrompt = `Çözülen sorularla BİREBİR AYNI SORU TARZI VE SEVİYESİNDE eksik kapatıcı TAM ${dynamicCount} ADET ikiz soru üret.`;
      if (targetPace === 'easier') {
        pacePrompt = `Aynı soru tarzını ve kazanımını koruyarak sayıları ve adımları KOLAYLAŞTIRILMIŞ TAM ${dynamicCount} ADET ikiz soru üret.`;
      } else if (targetPace === 'harder') {
        pacePrompt = `Aynı soru tarzını ve kazanımını koruyarak çok adımlı yorum ekleyip ZORLAŞTIRILMIŞ TAM ${dynamicCount} ADET ikiz soru üret.`;
      }

      const safeNote = sanitizeForAI(studentWorkNote);
      const uniqueSeed = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      const optSchema = isFiveOptionGrade
        ? '["A) ...", "B) ...", "C) ...", "D) ...", "E) ..."]'
        : '["A) ...", "B) ...", "C) ...", "D) ..."]';

      const prompt = `Sen uzman bir ${examGroup} - ${selectedSubject} (2026 Türkiye Yüzyılı Maarif Modeli) ölçme-değerlendirme koçusun.
Oturum Kodu: ${uniqueSeed}. Öğrenci çözdüğü ${uploadedFiles.length} sayfalık test fotoğrafını yükledi. Maskelenmiş öğrenci notu: "${safeNote || 'Yok'}".
Fotoğraflardaki işaretli şıkları, doğru-yanlış-boşları ve el yazısı işlemlerini analiz et. Her öğrenci için sayıları ve bağlamı özgünleştirerek TAM ${dynamicCount} ADET ikiz soru üret. ${pacePrompt}
SADECE aşağıdaki şemaya uygun geçerli JSON döndür:
{
  "detectedLevel": "Eş Seviye",
  "estimatedCorrect": 14,
  "estimatedWrong": 4,
  "estimatedBlank": 2,
  "handwritingFindings": ["Bulgu 1", "Bulgu 2"],
  "questions": [
    {
      "id": "XRAY-1",
      "topic": "Konu Başlığı",
      "subOutcome": "Maarif Modeli kazanım kodu ve açıklaması",
      "cognitiveLevel": "Aynı Soru Tarzı",
      "questionText": "Özgün soru metni...",
      "options": ${optSchema},
      "correctOption": "A) ...",
      "distractorTrap": "Çeldirici uyarısı",
      "solutionSteps": "Adım adım çözüm"
    }
  ]
}`;

      const raw = await callGeminiSecure({
        parts: [{ text: prompt }, ...imageParts],
        responseMimeType: 'application/json'
      });

      if (raw) {
        try {
          const cleanedRaw = raw.replace(/```json|```/gi, '').trim();
          const match = cleanedRaw.match(/\{[\s\S]*\}/);
          if (match) {
            const parsed = JSON.parse(match[0]);
            const penalty = examGroup.includes('YKS') ? 0.25 : 0.33;
            const net = Math.max(
              0,
              (parsed.estimatedCorrect || 0) - (parsed.estimatedWrong || 0) * penalty
            ).toFixed(2);
            const paceTitle =
              targetPace === 'easier'
                ? 'Aynı Tarz • Kolaylaştırılmış'
                : targetPace === 'harder'
                ? 'Aynı Tarz • Zorlaştırılmış'
                : 'Aynı Tarz • Eş Seviye';

            setExamReportSummary({
              sourceCount: Math.max(1, uploadedFiles.length),
              detectedLevel: paceTitle,
              correct: parsed.estimatedCorrect ?? 14,
              wrong: parsed.estimatedWrong ?? 4,
              blank: parsed.estimatedBlank ?? 2,
              net,
              findings: parsed.handwritingFindings || [],
              pace: targetPace
            });

            if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
              setGeneratedQuestions(parsed.questions);
              setTestTitle(`${examGroup} • ${selectedSubject} (${paceTitle} • ${parsed.questions.length} Soru)`);
              setIsAnalyzing(false);
              return;
            }
          }
        } catch (_) {}
      }
    }

    const pageCount = Math.max(1, uploadedFiles.length);
    const noteLower = (studentWorkNote + ' ' + uploadedFiles.map((f) => f.name).join(' ')).toLowerCase();

    const dMatch = noteLower.match(/(\d+)\s*d/);
    const yMatch = noteLower.match(/(\d+)\s*y/);
    const bMatch = noteLower.match(/(\d+)\s*b/);

    const estCorrect = dMatch ? parseInt(dMatch[1], 10) : pageCount * 4 + 6;
    const estWrong = yMatch ? parseInt(yMatch[1], 10) : Math.min(6, pageCount + 2);
    const estBlank = bMatch ? parseInt(bMatch[1], 10) : Math.max(1, pageCount);
    const penalty = examGroup.includes('YKS') ? 0.25 : 0.33;
    const calcNet = Math.max(0, estCorrect - estWrong * penalty).toFixed(2);

    const prioritized = [
      ...groupBank.filter((q) => q.keywords?.some((kw) => noteLower.includes(kw))),
      ...groupBank.filter((q) => !q.keywords?.some((kw) => noteLower.includes(kw)))
    ];
    const expanded = expandQuestionsToTarget(prioritized, dynamicCount, `-XR-${targetPace}`, isFiveOptionGrade);

    const detectedLevelLabel =
      targetPace === 'easier'
        ? 'Aynı Tarz • Kolaylaştırılmış'
        : targetPace === 'harder'
        ? 'Aynı Tarz • Zorlaştırılmış'
        : 'Aynı Tarz • Eş Seviye';

    setExamReportSummary({
      sourceCount: pageCount,
      detectedLevel: detectedLevelLabel,
      correct: estCorrect,
      wrong: estWrong,
      blank: estBlank,
      net: calcNet,
      findings: [
        `${selectedSubject} dersi ${pageCount} sayfadaki işaretli cevaplar ve boş sorular birleştirilerek ${estWrong} yanlış, ${estBlank} boş kazanım belirlendi; buna göre ${expanded.length} soruluk ikiz föy üretildi.`,
        `Çözüm / okuma kontrolü: Soru kökündeki sınırlayıcı ifadeler ve kavram ayrımları için ikiz sorular oluşturuldu.`
      ],
      pace: targetPace
    });

    setGeneratedQuestions(
      expanded.map((q) => ({
        ...q,
        cognitiveLevel: detectedLevelLabel
      }))
    );
    setTestTitle(`${examGroup} • ${selectedSubject} (${detectedLevelLabel} • ${expanded.length} Soru)`);
    setIsAnalyzing(false);
  };

  // ============================================================================
  // 2. KONU & SEVİYE SEÇEREK MANUEL TEST ÜRETİMİ (DİNAMİK ~10 SORU)
  // ============================================================================
  const generateCustomTest = async (pastExamOnly = false) => {
    setIsAnalyzing(true);
    setUserAnswers({});
    setIsGraded(false);
    setExamReportSummary(null);
    setActiveTab('worksheet');

    const selectedTopicList = mistakeInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const dynamicCount = computeDynamicQuestionCount(mistakeInput, 0, selectedTopicList.length);
    setTimerSecondsLeft(dynamicCount * 120);

    const groupBank = [
      ...(HIDDEN_QUESTION_BANK[selectedSubject] || []),
      ...(externalBank[selectedSubject] || []),
      ...(externalBank[examGroup] || [])
    ];
    const selectedDiff = DIFFICULTY_LEVELS.find((d) => d.id === difficulty);
    const selectedQual = QUALITY_MODES.find((q) => q.id === qualityMode);
    const safeTopics = sanitizeForAI(mistakeInput);
    const uniqueSeed = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const optSchema = isFiveOptionGrade
      ? '["A) ...", "B) ...", "C) ...", "D) ...", "E) ..."]'
      : '["A) ...", "B) ...", "C) ...", "D) ..."]';

    const prompt = `Sen uzman bir ${examGroup} - ${selectedSubject} (2026 Türkiye Yüzyılı Maarif Modeli) soru yazarısın.
Oturum Kodu: ${uniqueSeed}. Seçilen Tema/Kazanımlar: "${safeTopics}".
Zorluk: ${selectedDiff?.label}, Soru Tipi: ${pastExamOnly ? 'MEB/ÖSYM Çıkmış Soru Kalitesi' : selectedQual?.label}.
Öğrencinin seçtiği eksik konuların yoğunluğuna göre TAM OLARAK ${dynamicCount} ADET birbirinden özgün, farklı sayılar ve günlük yaşam senaryoları içeren çoktan seçmeli soru üret. Doğru şıkları dengeli dağıt.
SADECE geçerli JSON dizisi döndür:
[
  {
    "id": "GEN-1",
    "topic": "Tema / Ünite Başlığı",
    "subOutcome": "İlgili öğrenme çıktısı kodu",
    "cognitiveLevel": "${selectedDiff?.label} • ${selectedQual?.label}",
    "questionText": "Soru metni...",
    "options": ${optSchema},
    "correctOption": "B) ...",
    "distractorTrap": "Öğrencinin düşebileceği çeldirici hatası",
    "solutionSteps": "1) ...\n2) ..."
  }
]`;

    const raw = await callGeminiSecure({
      parts: [{ text: prompt }],
      responseMimeType: 'application/json'
    });

    if (raw) {
      try {
        const cleanedRaw = raw.replace(/```json|```/gi, '').trim();
        const match = cleanedRaw.match(/\[[\s\S]*\]/);
        if (match) {
          const parsedList = JSON.parse(match[0]);
          if (Array.isArray(parsedList) && parsedList.length > 0) {
            setGeneratedQuestions(
              parsedList.map((q, idx) => ({
                ...q,
                id: q.id || `AI-${uniqueSeed}-${idx + 1}`
              }))
            );
            setTestTitle(
              pastExamOnly
                ? `${examGroup} • ${selectedSubject} Çıkmış Kalıp Föyü (${parsedList.length} Soru)`
                : `${examGroup} • ${selectedSubject} (${selectedDiff?.label} • ${parsedList.length} Soru)`
            );
            setIsAnalyzing(false);
            return;
          }
        }
      } catch (_) {}
    }

    const queryLower = mistakeInput.toLowerCase();
    const basePool = pastExamOnly ? groupBank.filter((q) => q.isPastExamStyle) : groupBank;
    const prioritized = [
      ...basePool.filter(
        (q) =>
          queryLower.includes(q.topic.toLowerCase()) ||
          q.keywords?.some((kw) => queryLower.includes(kw))
      ),
      ...basePool.filter(
        (q) =>
          !queryLower.includes(q.topic.toLowerCase()) &&
          !q.keywords?.some((kw) => queryLower.includes(kw))
      )
    ];

    const expanded = expandQuestionsToTarget(prioritized, dynamicCount, '-GEN', isFiveOptionGrade);
    const diffPrefix =
      difficulty === 'isinma'
        ? '[Temel Kavrama] '
        : difficulty === 'zorlayici'
        ? '[İleri Düzey Muhakeme] '
        : '';

    setGeneratedQuestions(
      expanded.map((q) => ({
        ...q,
        questionText: `${diffPrefix}${q.questionText}`,
        cognitiveLevel: `${selectedDiff?.label} • ${selectedQual?.label}`
      }))
    );
    setTestTitle(
      pastExamOnly
        ? `${examGroup} • ${selectedSubject} Çıkmış Soru Föyü (${expanded.length} Soru)`
        : `${examGroup} • ${selectedSubject} (${selectedDiff?.label} • ${expanded.length} Soru)`
    );
    setIsAnalyzing(false);
  };

  // Şık İşaretleme & Değerlendirme
  const handleSelectOption = (qId, optionLetter) => {
    if (isGraded) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: optionLetter }));
  };

  const handleGradeTest = () => {
    setIsGraded(true);
    setIsTimerRunning(false);
    const wrongTopics = [];
    generatedQuestions.forEach((q) => {
      const picked = userAnswers[q.id];
      const correctLetter = q.correctOption.trim()[0];
      if (!picked || picked !== correctLetter) wrongTopics.push(q.topic);
    });

    if (wrongTopics.length > 0) {
      const uniqueTopics = Array.from(new Set(wrongTopics));
      setSpacedQueue((prev) => [
        ...uniqueTopics.map((t, i) => ({
          id: Date.now() + i,
          topic: t,
          dayStep: '1. Gün Tekrarı',
          status: 'Yeni Eklendi',
          dueToday: true
        })),
        ...prev
      ]);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    generatedQuestions.forEach((q) => {
      const picked = userAnswers[q.id];
      const correctLetter = q.correctOption.trim()[0];
      if (!picked) blank += 1;
      else if (picked === correctLetter) correct += 1;
      else wrong += 1;
    });
    const penalty = examGroup.includes('YKS') ? 0.25 : 0.33;
    const net = Math.max(0, correct - wrong * penalty).toFixed(2);
    return { correct, wrong, blank, net };
  };

  // Tekrar Planı Kademe İlerletme
  const advanceSpacedItem = (id) => {
    const nextStepMap = {
      '1. Gün Tekrarı': { dayStep: '5. Gün Tekrarı', status: '5. Gün Planlandı', dueToday: false },
      '5. Gün Tekrarı': { dayStep: '15. Gün Tekrarı', status: '15. Gün Planlandı', dueToday: false },
      '15. Gün Tekrarı': { dayStep: '30. Gün Tekrarı', status: '30. Gün Planlandı', dueToday: false },
      '30. Gün Tekrarı': { dayStep: 'Tamamlandı', status: 'Kalıcı Öğrenme ✓', dueToday: false }
    };
    setSpacedQueue((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = nextStepMap[item.dayStep] || { dayStep: 'Tamamlandı', status: 'Tamamlandı', dueToday: false };
        return { ...item, ...next };
      })
    );
  };

  // Çözüm Koçu Sohbeti
  const handleSendChat = async (e, presetText = null) => {
    if (e) e.preventDefault();
    const messageText = (presetText || chatInput).trim();
    if (!messageText) return;

    setChatMessages((prev) => [...prev, { sender: 'user', text: messageText }]);
    if (!presetText) setChatInput('');

    const activeQ = generatedQuestions[focusedQuestionIdx] || generatedQuestions[0];
    const safeMsg = sanitizeForAI(messageText);

    const aiReply = await callGeminiSecure({
      systemInstruction: `Sen Sokratik yöntemle çalışan bir ${examGroup} ${selectedSubject} öğretmenisin. Öğrenciye cevabı asla doğrudan söyleme; sadece bir sonraki düşünme adımını bulduracak kısa bir ipucu ver.`,
      parts: [
        {
          text: `Aktif Soru: "${activeQ?.questionText || ''}"\nÖğrencinin mesajı: "${safeMsg}"`
        }
      ]
    });

    const fallbackReply = activeQ
      ? `Güzel bir noktaya değindin! "${activeQ.topic}" konusunda şu ipucuna odaklan: ${activeQ.distractorTrap} Şimdi ilk adımı bu kurala göre yeniden dener misin?`
      : 'Harika! Soruda verilenleri adım adım yazıp birimlerin aynı olup olmadığını kontrol ederek ilk adımı tekrar dene.';

    setChatMessages((prev) => [...prev, { sender: 'bot', text: aiReply || fallbackReply }]);
    setShowLiveCoachBridge(true);
  };

  // Koç Öğrenci Ekleme & Yönetimi
  const handleAddCoachStudent = (e) => {
    e.preventDefault();
    if (!newStudentName.trim() || !newStudentWeak.trim()) return;
    setCoachStudents((prev) => [
      {
        id: Date.now(),
        name: newStudentName.trim(),
        grade: examGroup,
        subject: selectedSubject,
        weakTopic: newStudentWeak.trim(),
        net: 'Yeni Kayıt'
      },
      ...prev
    ]);
    setNewStudentName('');
    setNewStudentWeak('');
  };

  const handleRemoveCoachStudent = (id) => {
    setCoachStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const handleUpdateCoachStudentNet = (id, newNetVal) => {
    setCoachStudents((prev) => prev.map((s) => (s.id === id ? { ...s, net: newNetVal } : s)));
  };

  // Yanlış yapılan sorulardan anında yeni telafi ikiz testi üret
  const generateRetestFromWrongQuestions = () => {
    const wrongTopics = generatedQuestions
      .filter((q) => {
        const picked = userAnswers[q.id];
        const correctLetter = q.correctOption.trim()[0];
        return !picked || picked !== correctLetter;
      })
      .map((q) => q.topic);

    const uniqueWrongTopics = Array.from(new Set(wrongTopics));
    if (uniqueWrongTopics.length === 0) return;

    setBuilderMode('topic_builder');
    setMistakeInput(uniqueWrongTopics.join(', '));
    setTimeout(() => generateCustomTest(false), 30);
  };

  // Veli Karnesi WhatsApp Paylaşımı
  const shareParentReportWhatsApp = () => {
    const lastTestLine = scoreStats
      ? `\n• Son Çözülen Föy: ${scoreStats.correct}D ${scoreStats.wrong}Y (${scoreStats.net} Net)`
      : '';
    const msg = `Merhaba, ${userName} adlı öğrencimizin AnalizMatik Haftalık Gelişim Karnesi:\n• Sınıf / Sınav: ${examGroup} (${selectedSubject})\n• Mevcut / Hedef Net: ${currentNet} → ${targetNet}${lastTestLine}\n• Tekrar Planındaki Konu Sayısı: ${spacedQueue.length} (1-5-15-30 Gün Aktif)\n• Odak Konular: ${mistakeInput}\nDetaylar: ${window.location.href}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // Paket / Ders Başvurusu
  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) return;

    if (formspreeEndpoint) {
      try {
        await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ plan: selectedPlanModal, name: leadName, phone: leadPhone, examGroup })
        });
      } catch (_) {}
    }

    const waText = `Merhaba Hocam, AnalizMatik üzerinden "${selectedPlanModal}" için kayıt olmak istiyorum.\n• Ad Soyad: ${leadName}\n• Telefon: ${leadPhone}\n• Sınav Grubu: ${examGroup}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`, '_blank');
    setLeadSubmitted(true);
  };

  const activeErrorObj = ERROR_REASONS.find((r) => r.id === errorReason) || ERROR_REASONS[0];
  const progressPercent = Math.min(100, Math.round((currentNet / Math.max(1, targetNet)) * 100));
  const netGap = Math.max(0, targetNet - currentNet).toFixed(2);
  const dueTodayItem = spacedQueue.find((item) => item.dueToday);
  const scoreStats = isGraded ? calculateScore() : null;
  const estimatedTopicCount = mistakeInput.split(',').map((s) => s.trim()).filter(Boolean).length;
  const estimatedQuestionCount =
    builderMode === 'paper_xray'
      ? computeDynamicQuestionCount(studentWorkNote, uploadedFiles.length, 2)
      : computeDynamicQuestionCount(mistakeInput, 0, estimatedTopicCount);

  const formattedTimer = `${String(Math.floor(timerSecondsLeft / 60)).padStart(2, '0')}:${String(
    timerSecondsLeft % 60
  ).padStart(2, '0')}`;

  const visibleSpacedQueue =
    spacedFilter === 'due' ? spacedQueue.filter((item) => item.dueToday) : spacedQueue;

  const highlightCriticalWords = (text) => {
    if (errorReason !== 'dikkat') return text;
    const parts = String(text).split(/(değildir|en az|en çok|kesinlikle|yanlıştır|doğrudur|olamaz)/gi);
    return parts.map((part, idx) =>
      /^(değildir|en az|en çok|kesinlikle|yanlıştır|doğrudur|olamaz)$/i.test(part) ? (
        <span key={idx} className="underline decoration-2 decoration-amber-600 font-bold text-stone-950">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 font-sans selection:bg-emerald-700 selection:text-white">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #printable-worksheet, #printable-worksheet * { visibility: visible; }
          #printable-worksheet {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
          }
          .no-print { display: none !important; }
          .print-break-avoid { break-inside: avoid; page-break-inside: avoid; }
        }
      `}</style>

      {/* =====================================================================
          1. ÜST MENÜ
      ===================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-stone-900 text-emerald-400 flex items-center justify-center">
              <Brain className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight text-stone-900">
              Analiz<span className="text-emerald-700">Matik</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-stone-600">
            <button onClick={() => scrollToSection('calisma-alani')} className="hover:text-stone-900">
              Test Röntgeni & Föy
            </button>
            <button onClick={() => setShowParentReportModal(true)} className="hover:text-emerald-700">
              Veli Karnesi
            </button>
            <button onClick={() => scrollToSection('paketler')} className="hover:text-stone-900">
              Paketler & Ücretler
            </button>
            <button onClick={() => setShowAboutModal(true)} className="hover:text-stone-900">
              Biz Ne İş Yapıyoruz?
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200 text-stone-700 text-[11px] font-semibold">
              <Clock className="w-3 h-3 text-emerald-700" />
              <span>{trialRemainingText}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{engineBadge}</span>
            </span>
            <div className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200">
              <button
                onClick={() => setUserRole('student')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  userRole === 'student' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                Öğrenci / Veli
              </button>
              <button
                onClick={() => setUserRole('coach')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  userRole === 'coach' ? 'bg-stone-900 text-white shadow-xs' : 'text-stone-600'
                }`}
              >
                Kurum / Koç
              </button>
            </div>

            <button
              onClick={() => setShowKeyInput(!showKeyInput)}
              title="Güvenli Gemini API Anahtarı & Gizlilik Ayarları"
              className={`p-2 rounded-lg border transition ${
                apiKey ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-stone-200 text-stone-500'
              }`}
            >
              <Key className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showKeyInput && (
          <div className="bg-stone-900 text-white px-4 py-2.5 text-xs flex flex-col sm:flex-row items-center justify-center gap-2">
            <span>Gemini API Anahtarı (Yalnızca oturum belleğinde tutulur; öğrenci adı otomatik maskelenir):</span>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => handleApiKeyChange(e.target.value)}
              placeholder="AIzaSy... (Boş bırakılırsa dahili motor çalışır)"
              className="px-3 py-1 rounded bg-stone-800 border border-stone-700 text-white w-full sm:w-72 outline-none"
            />
          </div>
        )}
      </header>

      {/* =====================================================================
          2. GİRİŞ BÖLÜMÜ
      ===================================================================== */}
      <section className="bg-white border-b border-stone-200 py-10 sm:py-14 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-semibold">
              <span>2026 Maarif Modeli • 9–12. Sınıf • LGS & YKS • Tüm Branşlar</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900 leading-tight">
              Tüm Derslerde Çözülmüş Testlerini Yükle,{' '}
              <span className="text-emerald-700">Aynı Soru Tarzında</span> Telafi Föyün Hazırlansın.
            </h1>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Matematik, Fizik, Kimya, Biyoloji, Edebiyat, Tarih, Coğrafya ve Felsefe derslerinde çözdüğün testleri analiz eder; aynı seviyede veya istediğin ayarda A4 ikiz soru föyü oluşturur.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                onClick={() => scrollToSection('calisma-alani')}
                className="px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center gap-1.5 transition"
              >
                <span>Hemen Başla</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setShowParentReportModal(true)}
                className="px-4 py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-stone-800 font-semibold text-xs transition"
              >
                Veli Karnesi
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF9F6] rounded-2xl border border-stone-200 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
              <span className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                <Target className="w-4 h-4 text-emerald-700" /> Hedef Net İlerlemesi
              </span>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                Hedefe {netGap} Net Kaldı
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-2.5 rounded-xl border border-stone-200">
                <label className="block text-[11px] text-stone-500">Mevcut Netin</label>
                <input
                  type="number"
                  step="0.25"
                  value={currentNet}
                  onChange={(e) => setCurrentNet(parseFloat(e.target.value) || 0)}
                  className="w-full font-bold text-lg text-stone-900 outline-none"
                />
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-stone-200">
                <label className="block text-[11px] text-stone-500">Hedef Netin</label>
                <input
                  type="number"
                  step="0.25"
                  value={targetNet}
                  onChange={(e) => setTargetNet(parseFloat(e.target.value) || 1)}
                  className="w-full font-bold text-lg text-emerald-700 outline-none"
                />
              </div>
            </div>

            <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-700 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {dueTodayItem && (
              <div className="pt-1 flex items-center justify-between text-xs text-stone-600">
                <span>
                  Bugünkü Tekrar: <strong className="text-stone-900">{dueTodayItem.topic}</strong>
                </span>
                <button
                  onClick={() => {
                    setBuilderMode('topic_builder');
                    setMistakeInput(dueTodayItem.topic);
                    generateCustomTest(false);
                    scrollToSection('calisma-alani');
                  }}
                  className="font-semibold text-emerald-700 hover:underline shrink-0"
                >
                  Çöz →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ANA ÇALIŞMA ALANI (SOL: KONTROL PANELİ — SAĞ: A4 ÇALIŞMA FÖYÜ)
      ===================================================================== */}
      <main id="calisma-alani" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* SOL PANEL */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-stone-200 p-5 space-y-5 no-print">
          {/* Öğrenci Adı & Günlük Röntgen Kotası Bilgisi */}
          <div className="p-3 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-stone-500 uppercase flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-emerald-700" /> Öğrenci Bilgisi
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                  {selectedSubject}: {usedTodayForSubject}/3 Hak
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setUserName('Yeni Öğrenci');
                    setUserAnswers({});
                    setIsGraded(false);
                    setStudentWorkNote('');
                  }}
                  title="Öğrenci Oturumunu Sıfırla"
                  className="text-[10px] text-stone-400 hover:text-rose-600 underline"
                >
                  Sıfırla
                </button>
              </div>
            </div>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Öğrenci Adı Soyadı (PDF başlığında görünür)"
              className="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-900 outline-none focus:border-emerald-700"
            />
          </div>

          {/* Adım 1: Yöntem Seçimi */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-2">
              1. Adım • Çalışma Yöntemi
            </div>
            <div className="grid grid-cols-2 gap-1.5 bg-stone-100 p-1 rounded-xl border border-stone-200">
              <button
                onClick={() => setBuilderMode('paper_xray')}
                className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                  builderMode === 'paper_xray' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                <Camera className="w-3.5 h-3.5 text-emerald-700" />
                <span>Test Fotoğrafı</span>
              </button>
              <button
                onClick={() => setBuilderMode('topic_builder')}
                className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                  builderMode === 'topic_builder' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                <Sliders className="w-3.5 h-3.5 text-emerald-700" />
                <span>Konu Seç</span>
              </button>
            </div>
          </div>

          {/* Adım 2: Sınıf / Sınav ve Branş (Ders) Seçimi */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-400">
              2. Adım • Sınıf & Branş (Ders) Seçimi
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={examGroup}
                onChange={(e) => handleGradeChange(e.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-2.5 text-xs font-semibold text-stone-800 outline-none focus:border-stone-900"
              >
                {GRADE_OPTIONS.map((gr) => (
                  <option key={gr} value={gr}>
                    {gr}
                  </option>
                ))}
              </select>

              <select
                value={selectedSubject}
                onChange={(e) => handleSubjectChange(e.target.value)}
                className="w-full rounded-xl border border-emerald-600 bg-emerald-50/40 px-2.5 py-2.5 text-xs font-bold text-emerald-950 outline-none focus:border-stone-900"
              >
                {SUBJECT_OPTIONS.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Adım 3A: Test Kağıdı Fotoğrafı Röntgeni */}
          {builderMode === 'paper_xray' ? (
            <div className="space-y-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                  3. Adım • Çözülmüş Test Sayfaları (1–5 Sayfa)
                </div>
                <label className="flex flex-col items-center justify-center border border-dashed border-stone-300 hover:border-stone-800 bg-[#FAF9F6] rounded-xl p-4 cursor-pointer transition text-center">
                  <Upload className="w-5 h-5 text-emerald-700 mb-1" />
                  <span className="text-xs font-semibold text-stone-800">Fotoğraf veya PDF Seç</span>
                  <span className="text-[11px] text-stone-500 mt-0.5">
                    İşaretli şıklar, el yazısı işlemler ve boşlar analiz edilir
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf"
                    onChange={handleMultiFileUpload}
                    className="hidden"
                  />
                </label>

                {uploadedFiles.length > 0 && (
                  <div className="mt-2.5 space-y-1.5">
                    {uploadedFiles.map((f, idx) => (
                      <div
                        key={f.id}
                        className="flex items-center gap-2 p-1.5 rounded-lg border border-stone-200 bg-stone-50 text-xs"
                      >
                        {f.previewUrl ? (
                          <img src={f.previewUrl} alt={f.name} className="w-8 h-8 rounded object-cover shrink-0" />
                        ) : (
                          <FileText className="w-5 h-5 text-emerald-700 shrink-0" />
                        )}
                        <span className="truncate text-[11px] font-medium text-stone-700">
                          {idx + 1}. {f.name}
                        </span>
                        <button
                          onClick={() => removeUploadedFile(f.id)}
                          className="ml-auto text-stone-400 hover:text-rose-600"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-stone-700">
                    Ek Not veya Deneme Sonucu (İsteğe Bağlı)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setStudentWorkNote(
                        `${selectedSubject} 2 Haftalık Deneme Özeti: 14D 4Y 2B • En çok takıldığım konu: ${
                          (CURRICULUM_CATALOG[examGroup]?.[selectedSubject] || ['Temel Kavramlar'])[0]
                        }`
                      )
                    }
                    className="text-[10px] font-semibold text-emerald-700 hover:underline"
                  >
                    + 2 Haftalık Deneme Şablonu
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={studentWorkNote}
                  onChange={(e) => setStudentWorkNote(e.target.value)}
                  placeholder="Örn: 14D 4Y 2B - EBOB-EKOK yerleşiminde takıldım..."
                  className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-800 outline-none focus:border-stone-900"
                />
              </div>

              <div className="space-y-2 pt-1">
                <button
                  onClick={() => analyzeSolvedTestPapers('same')}
                  disabled={isAnalyzing}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-2 transition disabled:opacity-60 shadow-xs"
                >
                  <Eye className="w-4 h-4" />
                  <span>
                    {isAnalyzing
                      ? 'Analiz Ediliyor...'
                      : `Aynı Soru Tarzında Föy Üret (~${estimatedQuestionCount} Soru)`}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => analyzeSolvedTestPapers('easier')}
                    className="py-2 px-2 rounded-xl bg-emerald-50/70 border border-emerald-200 hover:border-emerald-600 text-emerald-900 font-semibold text-xs transition"
                  >
                    Tarzı Kolaylaştır
                  </button>
                  <button
                    onClick={() => analyzeSolvedTestPapers('harder')}
                    className="py-2 px-2 rounded-xl bg-amber-50/70 border border-amber-200 hover:border-amber-600 text-amber-900 font-semibold text-xs transition"
                  >
                    Tarzı Zorlaştır
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Adım 3B: Konu & Seviye Seçerek Üretim */
            <div className="space-y-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                  3. Adım • {selectedSubject} Müfredat Konuları (Yeşil Kutucuklar)
                </div>
                <div className="flex flex-wrap gap-1.5 mb-2 max-h-40 overflow-y-auto p-1">
                  {(CURRICULUM_CATALOG[examGroup]?.[selectedSubject] || []).map((topic) => {
                    const active = mistakeInput.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleQuickTopic(topic)}
                        className={`text-[11px] leading-snug px-2.5 py-1.5 rounded-xl border font-semibold transition text-left ${
                          active
                            ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                            : 'bg-emerald-50/60 text-emerald-950 border-emerald-200 hover:bg-emerald-100/80 hover:border-emerald-500'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {topic}
                      </button>
                    );
                  })}
                </div>
                <textarea
                  rows={2}
                  value={mistakeInput}
                  onChange={(e) => setMistakeInput(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-800 outline-none focus:border-emerald-700"
                />
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {DIFFICULTY_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setDifficulty(lvl.id)}
                    className={`py-2 px-1 rounded-xl border text-[11px] font-semibold transition ${
                      difficulty === lvl.id
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-emerald-50/40 text-emerald-950 border-emerald-200 hover:border-emerald-500'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={qualityMode}
                  onChange={(e) => setQualityMode(e.target.value)}
                  className="rounded-xl border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-800"
                >
                  {QUALITY_MODES.map((qm) => (
                    <option key={qm.id} value={qm.id}>
                      {qm.label}
                    </option>
                  ))}
                </select>

                <select
                  value={errorReason}
                  onChange={(e) => setErrorReason(e.target.value)}
                  className="rounded-xl border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-800"
                >
                  {ERROR_REASONS.map((er) => (
                    <option key={er.id} value={er.id}>
                      {er.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-[11px] text-amber-950">
                <strong>Koç Tavsiyesi:</strong> {activeErrorObj.advice}
              </div>

              <div className="space-y-2 pt-1">
                <button
                  onClick={() => generateCustomTest(false)}
                  disabled={isAnalyzing}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold text-xs flex items-center justify-center gap-2 transition shadow-xs"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {isAnalyzing
                      ? 'Föy Hazırlanıyor...'
                      : `İkiz Test Föyü Oluştur (~${estimatedQuestionCount} Soru)`}
                  </span>
                </button>
                <button
                  onClick={() => generateCustomTest(true)}
                  disabled={isAnalyzing}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 border border-emerald-200 hover:border-emerald-600 disabled:opacity-60 text-emerald-900 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Award className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Çıkmış Soru Testi Üret (~{estimatedQuestionCount} Soru)</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* SAĞ PANEL: A4 ÇALIŞMA FÖYÜ, TEKRAR PLANI & ÇÖZÜM KOÇU */}
        <div className="lg:col-span-8 space-y-4">
          {usedTodayForSubject > 3 && (
            <div className="bg-amber-50 border border-amber-200 text-amber-950 px-4 py-2.5 rounded-xl text-xs flex items-center justify-between gap-2 no-print">
              <span>
                <strong>Bilgi:</strong> {selectedSubject} dersinde günlük 3 standart röntgen hakkınızı tamamladınız. Sınırsız erişim için Dijital Pro'ya geçebilirsiniz.
              </span>
              <button
                onClick={() => scrollToSection('paketler')}
                className="px-2.5 py-1 rounded-lg bg-amber-900 text-white font-semibold shrink-0"
              >
                Paketleri Gör
              </button>
            </div>
          )}

          {/* Sade Sekme Çubuğu */}
          <div className="bg-white rounded-2xl border border-stone-200 p-2.5 flex flex-wrap items-center justify-between gap-2 no-print">
            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => setActiveTab('worksheet')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                  activeTab === 'worksheet' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>A4 Telafi Föyü</span>
              </button>
              <button
                onClick={() => setActiveTab('spaced')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                  activeTab === 'spaced' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Tekrar Planı ({spacedQueue.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('coach')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                  activeTab === 'coach' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Çözüm Koçu</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Canlı Sınav Kronometresi */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-stone-100 border border-stone-200 text-xs font-bold text-stone-800">
                <Clock className="w-3.5 h-3.5 text-emerald-700" />
                {isUntimedMode ? (
                  <span className="text-stone-600">Süresiz</span>
                ) : (
                  <>
                    <span className={timerSecondsLeft < 120 ? 'text-rose-600' : ''}>{formattedTimer}</span>
                    <button
                      type="button"
                      onClick={() => setIsTimerRunning((r) => !r)}
                      title={isTimerRunning ? 'Duraklat' : 'Sınav Süresini Başlat'}
                      className="p-0.5 rounded hover:bg-stone-200 text-stone-700"
                    >
                      {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsTimerRunning(false);
                        setTimerSecondsLeft(generatedQuestions.length * 120);
                      }}
                      title="Süreyi Sıfırla"
                      className="p-0.5 rounded hover:bg-stone-200 text-stone-500"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setIsTimerRunning(false);
                    setIsUntimedMode((u) => !u);
                  }}
                  className="ml-1 pl-1.5 border-l border-stone-300 text-[10px] font-semibold text-stone-500 hover:text-stone-900"
                >
                  {isUntimedMode ? 'Süreli' : 'Süresiz'}
                </button>
              </div>

              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>A4 PDF İndir</span>
              </button>
            </div>
          </div>

          {/* Föy Hızlı Kontrol & Görünüm Çubuğu */}
          {activeTab === 'worksheet' && (
            <div className="bg-white rounded-2xl border border-stone-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs no-print">
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-[11px] font-semibold text-stone-500 mr-1">Soru Gezgini:</span>
                {generatedQuestions.map((q, idx) => {
                  const ans = userAnswers[q.id];
                  const correctLetter = q.correctOption.trim()[0];
                  const isCur = idx === focusedQuestionIdx;

                  let btnCls = 'bg-stone-50 text-stone-600 border-stone-200 hover:border-stone-500';
                  if (isGraded) {
                    btnCls =
                      ans === correctLetter
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-rose-600 text-white border-rose-600';
                  } else if (isCur) {
                    btnCls = 'ring-2 ring-emerald-600 border-emerald-700 bg-emerald-50 text-emerald-950';
                  } else if (ans) {
                    btnCls = 'bg-stone-900 text-white border-stone-900';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setFocusedQuestionIdx(idx);
                        document.getElementById(`q-card-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className={`w-6 h-6 rounded-lg text-[11px] font-bold border transition ${btnCls}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTwoColumnLayout((v) => !v)}
                  className="px-2.5 py-1 rounded-lg border border-stone-200 hover:border-stone-500 text-[11px] font-semibold text-stone-700 flex items-center gap-1"
                >
                  <Columns className="w-3 h-3" />
                  <span>{twoColumnLayout ? 'Çift Sütun' : 'Tek Sütun'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPrintAnswerKey((v) => !v)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
                    showPrintAnswerKey
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-white border-stone-200 text-stone-600'
                  }`}
                >
                  Cevap Anahtarı: {showPrintAnswerKey ? 'Açık' : 'Gizli'}
                </button>
              </div>
            </div>
          )}

          {/* Süre Doldu Uyarısı */}
          {!isUntimedMode && timerSecondsLeft === 0 && !isGraded && activeTab === 'worksheet' && (
            <div className="bg-rose-50 border border-rose-300 text-rose-900 px-4 py-3 rounded-xl text-xs flex items-center justify-between gap-2 no-print">
              <span className="font-semibold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Sınav süreniz doldu! Cevaplarınızı değerlendirip netinizi görebilirsiniz.</span>
              </span>
              <button
                onClick={handleGradeTest}
                className="px-3 py-1.5 rounded-lg bg-rose-700 text-white font-semibold shrink-0"
              >
                Sürem Doldu, Testi Bitir
              </button>
            </div>
          )}

          {/* SEKME 1: A4 ÇALIŞMA FÖYÜ */}
          {activeTab === 'worksheet' && (
            <div
              id="printable-worksheet"
              className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 space-y-6"
            >
              {/* Föy Başlığı + Mini Optik Form */}
              <div className="border-b border-stone-900 pb-4 flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    {userRole === 'coach' ? institutionTitle : 'ANALİZMATİK ÖLÇME & DEĞERLENDİRME'}
                  </div>
                  <h2 className="text-xl font-bold text-stone-900">{testTitle}</h2>
                  <div className="text-xs text-stone-600">
                    <strong>{userName}</strong> • {examGroup} • <strong>{selectedSubject}</strong> • Süre: {generatedQuestions.length * 2} Dk
                  </div>
                </div>

                {/* Mini Optik Kodlama (Sınıf Seviyesine Göre 4 veya 5 Şıklı) */}
                <div className="border border-stone-200 rounded-xl p-2.5 bg-[#FAF9F6] shrink-0 self-start">
                  <div className="text-[10px] font-bold text-stone-500 uppercase text-center mb-1">
                    Optik Form ({optionLetters.length} Şık)
                  </div>
                  <div className="space-y-1">
                    {generatedQuestions.map((q, idx) => {
                      const correctLetter = q.correctOption.trim()[0];
                      return (
                        <div key={q.id} className="flex items-center gap-1 text-[10px] font-bold">
                          <span className="w-3.5 text-stone-400">{idx + 1}.</span>
                          {optionLetters.map((letter) => {
                            const selected = userAnswers[q.id] === letter;
                            const isKeyAnswer = (isGraded || showPrintAnswerKey) && letter === correctLetter;
                            return (
                              <button
                                key={letter}
                                type="button"
                                onClick={() => handleSelectOption(q.id, letter)}
                                className={`w-4 h-4 rounded-full border text-[9px] flex items-center justify-center ${
                                  isKeyAnswer
                                    ? 'bg-emerald-700 text-white border-emerald-700'
                                    : selected
                                    ? 'bg-stone-900 text-white border-stone-900'
                                    : 'bg-white text-stone-700 border-stone-300'
                                }`}
                              >
                                {letter}
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bütünsel Test Kağıdı Röntgen Özeti (Varsa) */}
              {examReportSummary && (
                <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-900">
                      Test Kağıdı & El Yazısı Röntgen Özeti ({examReportSummary.sourceCount} Sayfa)
                    </span>
                    <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded">
                      {examReportSummary.correct}D • {examReportSummary.wrong}Y • {examReportSummary.blank}B ({examReportSummary.net} Net)
                    </span>
                  </div>

                  <ul className="space-y-1 text-xs text-stone-600">
                    {examReportSummary.findings.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 no-print">
                    <span className="text-[11px] font-semibold text-stone-500">Aynı soru tarzını ayarla:</span>
                    <div className="flex gap-1.5">
                      {[
                        { key: 'easier', label: 'Kolaylaştır' },
                        { key: 'same', label: 'Eş Seviye' },
                        { key: 'harder', label: 'Zorlaştır' }
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          onClick={() => analyzeSolvedTestPapers(opt.key)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                            examReportSummary.pace === opt.key
                              ? 'bg-stone-900 text-white border-stone-900'
                              : 'bg-white text-stone-700 border-stone-200 hover:border-stone-500'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Sorular (Tek veya Çift Sütun) */}
              <div className={`grid gap-5 ${twoColumnLayout ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                {generatedQuestions.map((q, idx) => {
                  const picked = userAnswers[q.id];
                  const correctLetter = q.correctOption.trim()[0];
                  const hintVisible = errorReason === 'bilgi' || !!openHints[q.id];

                  return (
                    <div
                      key={q.id}
                      id={`q-card-${q.id}`}
                      onClick={() => setFocusedQuestionIdx(idx)}
                      className={`p-4 rounded-xl border space-y-3 transition print-break-avoid ${
                        focusedQuestionIdx === idx
                          ? 'border-emerald-600 bg-[#FAF9F6]'
                          : 'border-stone-200 bg-[#FAF9F6]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                            Soru {idx + 1} • {q.cognitiveLevel}
                          </span>
                          <div className="text-[11px] font-semibold text-stone-500 mt-1">{q.topic}</div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
                          }}
                          className="text-[11px] font-semibold text-stone-500 hover:text-emerald-700 flex items-center gap-1 no-print"
                        >
                          <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                          <span>İpucu</span>
                        </button>
                      </div>

                      {hintVisible && (
                        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-950 no-print">
                          <strong>Altın Kural İpucu:</strong> {q.distractorTrap}
                        </div>
                      )}

                      <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
                        {highlightCriticalWords(q.questionText)}
                      </p>

                      <div className="space-y-1.5">
                        {q.options.map((opt) => {
                          const letter = opt.trim()[0];
                          const isSelected = picked === letter;
                          const isCorrect = letter === correctLetter;

                          let styleClass = 'bg-white border-stone-200 hover:border-stone-500 text-stone-800';
                          if (isGraded) {
                            if (isCorrect) styleClass = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                            else if (isSelected && !isCorrect) styleClass = 'bg-rose-50 border-rose-500 text-rose-950';
                          } else if (isSelected) {
                            styleClass = 'bg-stone-900 border-stone-900 text-white font-semibold';
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleSelectOption(q.id, letter)}
                              className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition ${styleClass}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {errorReason === 'islem' && (
                        <div className="pt-1 no-print">
                          <input
                            type="text"
                            value={scratchNotes[q.id] || ''}
                            onChange={(e) =>
                              setScratchNotes((prev) => ({ ...prev, [q.id]: e.target.value }))
                            }
                            onClick={(e) => e.stopPropagation()}
                            placeholder="Ara işlem / karalama notun (İşlem hatasını önlemek için adımını yaz)..."
                            className="w-full rounded-lg border border-dashed border-stone-300 bg-white px-2.5 py-1.5 text-[11px] text-stone-700 outline-none focus:border-emerald-700"
                          />
                        </div>
                      )}

                      {(isGraded || showPrintAnswerKey) && (
                        <div className="pt-2 border-t border-stone-200 text-[11px] text-stone-700 space-y-1">
                          <div>
                            <strong className="text-emerald-800">Doğru Cevap:</strong> {q.correctOption}
                          </div>
                          <div className="whitespace-pre-line text-stone-600">{q.solutionSteps}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Alt Değerlendirme Çubuğu */}
              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 no-print">
                {!isGraded ? (
                  <>
                    <span className="text-xs text-stone-500">
                      İşaretlenen: <strong>{Object.keys(userAnswers).length}</strong> / {generatedQuestions.length}
                    </span>
                    <button
                      onClick={handleGradeTest}
                      className="px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white font-semibold text-xs transition"
                    >
                      Testi Bitir ve Netimi Hesapla
                    </button>
                  </>
                ) : (
                  <div className="w-full flex flex-wrap items-center justify-between gap-3 bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl text-xs">
                    <div>
                      <strong>Sonuç:</strong> {scoreStats.correct} Doğru, {scoreStats.wrong} Yanlış, {scoreStats.blank} Boş →{' '}
                      <strong className="text-emerald-800">{scoreStats.net} Net</strong> • Süre:{' '}
                      <strong>
                        {isUntimedMode
                          ? 'Süresiz Mod'
                          : `${Math.floor((generatedQuestions.length * 120 - timerSecondsLeft) / 60)} dk ${
                              (generatedQuestions.length * 120 - timerSecondsLeft) % 60
                            } sn`}
                      </strong>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setCurrentNet(parseFloat(scoreStats.net) || currentNet)}
                        className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white font-semibold"
                      >
                        Bu Neti Mevcut Netime İşle
                      </button>
                      {scoreStats.wrong + scoreStats.blank > 0 && (
                        <button
                          onClick={generateRetestFromWrongQuestions}
                          className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold"
                        >
                          Yanlışlarımdan İkiz Test Üret
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setUserAnswers({});
                          setIsGraded(false);
                          setTimerSecondsLeft(generatedQuestions.length * 120);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-emerald-900 font-semibold"
                      >
                        Tekrar Çöz
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SEKME 2: 1-5-15-30 GÜN ARALIKLI TEKRAR PLANI */}
          {activeTab === 'spaced' && (
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-base text-stone-900">1–5–15–30 Gün Aralıklı Tekrar Planı</h3>
                  <p className="text-xs text-stone-500">
                    Yanlış ve boş sorular unutma eğrisine göre otomatik tekrar sırasına alınır.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <button
                    onClick={() => setSpacedFilter('all')}
                    className={`px-2.5 py-1 rounded-lg font-semibold ${
                      spacedFilter === 'all' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    Tümü ({spacedQueue.length})
                  </button>
                  <button
                    onClick={() => setSpacedFilter('due')}
                    className={`px-2.5 py-1 rounded-lg font-semibold ${
                      spacedFilter === 'due' ? 'bg-emerald-700 text-white' : 'bg-emerald-50 text-emerald-900'
                    }`}
                  >
                    Bugün Çözülecekler
                  </button>
                  {spacedQueue.some((i) => i.dayStep === 'Tamamlandı') && (
                    <button
                      onClick={() =>
                        setSpacedQueue((prev) => prev.filter((i) => i.dayStep !== 'Tamamlandı'))
                      }
                      className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-rose-50 text-stone-600 hover:text-rose-700 font-semibold"
                    >
                      Tamamlananları Temizle
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-2.5">
                {visibleSpacedQueue.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FAF9F6]"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded mr-2">
                        {item.dayStep}
                      </span>
                      <span className="font-semibold text-xs sm:text-sm text-stone-900">{item.topic}</span>
                      <div className="text-[11px] text-stone-500 mt-0.5">{item.status}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.dayStep !== 'Tamamlandı' && (
                        <button
                          onClick={() => advanceSpacedItem(item.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold"
                        >
                          ✓ Sonraki Tekrara Aktar
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setBuilderMode('topic_builder');
                          setMistakeInput(item.topic);
                          generateCustomTest(false);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-semibold"
                      >
                        Kontrol Testi Üret
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SEKME 3: ÇÖZÜM KOÇU */}
          {activeTab === 'coach' && (
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
              <div>
                <h3 className="font-bold text-base text-stone-900">Adım Adım Çözüm Koçu</h3>
                <p className="text-xs text-stone-500">
                  Takıldığın adımı yaz; cevabı doğrudan söylemeden ipucuyla yönlendirelim.
                </p>
              </div>

              {generatedQuestions[focusedQuestionIdx] && (
                <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs space-y-1">
                  <div className="font-bold text-emerald-900">
                    Aktif Soru #{focusedQuestionIdx + 1} • {generatedQuestions[focusedQuestionIdx].topic}
                  </div>
                  <p className="text-stone-700 line-clamp-2">
                    {generatedQuestions[focusedQuestionIdx].questionText}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => handleSendChat(null, `${focusedQuestionIdx + 1}. sorunun ilk adımı için ipucu verir misin?`)}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold hover:bg-emerald-100"
                >
                  + {focusedQuestionIdx + 1}. Sorunun İpucunu Ver
                </button>
                <button
                  type="button"
                  onClick={() => handleSendChat(null, 'Bu sorudaki temel formülü veya kuralı hatırlatır mısın?')}
                  className="px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200 text-stone-800 font-semibold hover:bg-stone-200"
                >
                  + Kuralı / Formülü Hatırlat
                </button>
              </div>

              <div className="h-60 overflow-y-auto space-y-2.5 p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200">
                {chatMessages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'ml-auto bg-stone-900 text-white'
                        : 'bg-white border border-stone-200 text-stone-800'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <form onSubmit={(e) => handleSendChat(e)} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Takıldığın adımı yaz..."
                  className="flex-1 rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs outline-none focus:border-stone-900"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-stone-900 text-white font-semibold text-xs flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Gönder</span>
                </button>
              </form>

              {showLiveCoachBridge && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <span className="text-emerald-950 font-medium">Soruyu canlı eğitmene aktarmak ister misin?</span>
                  <button
                    onClick={() => {
                      setSelectedPlanModal('Online Birebir Ders (40 Dk • 1.250 ₺)');
                      setLeadSubmitted(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-semibold shrink-0"
                  >
                    Hocaya Gönder
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* =====================================================================
          4. KURUM & KOÇ YÖNETİM PANELİ (YALNIZCA KURUM / KOÇ GİRİŞİNDE AÇILIR)
      ===================================================================== */}
      {userRole === 'coach' && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 no-print">
          <div className="bg-white rounded-2xl border border-stone-300 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4">
              <div>
                <div className="text-xs font-bold text-emerald-700">Kurum & Koç Paneli</div>
                <h2 className="text-lg font-bold text-stone-900">Öğrenci Takip & Toplu Föy Oluşturma</h2>
              </div>
              <input
                type="text"
                value={institutionTitle}
                onChange={(e) => setInstitutionTitle(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-semibold"
                placeholder="Kurum Başlığı"
              />
            </div>

            <form onSubmit={handleAddCoachStudent} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="Öğrenci Adı Soyadı"
                className="rounded-xl border border-stone-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={newStudentWeak}
                onChange={(e) => setNewStudentWeak(e.target.value)}
                placeholder="Eksik Kazanım"
                className="rounded-xl border border-stone-300 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="rounded-xl bg-stone-900 text-white font-semibold text-xs py-2 px-4 flex items-center justify-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Öğrenci Ekle</span>
              </button>
            </form>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-200 text-stone-500">
                    <th className="py-2">Öğrenci</th>
                    <th className="py-2">Grup</th>
                    <th className="py-2">Eksik Konular</th>
                    <th className="py-2">Net Gelişimi</th>
                    <th className="py-2 text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {coachStudents.map((st) => (
                    <tr key={st.id}>
                      <td className="py-2.5 font-bold text-stone-900">{st.name}</td>
                      <td className="py-2.5 text-stone-600">{st.grade}</td>
                      <td className="py-2.5 text-stone-700">{st.weakTopic}</td>
                      <td className="py-2.5">
                        <input
                          type="text"
                          value={st.net}
                          onChange={(e) => handleUpdateCoachStudentNet(st.id, e.target.value)}
                          className="w-28 px-2 py-0.5 rounded border border-stone-200 font-semibold text-emerald-700 bg-stone-50 text-xs"
                        />
                      </td>
                      <td className="py-2.5 text-right space-x-1.5">
                        <button
                          onClick={() => {
                            setUserName(st.name);
                            setExamGroup(st.grade);
                            if (st.subject) setSelectedSubject(st.subject);
                            setMistakeInput(st.weakTopic);
                            setBuilderMode('topic_builder');
                            generateCustomTest(false);
                            scrollToSection('calisma-alani');
                          }}
                          className="px-3 py-1 rounded-lg bg-stone-900 text-white hover:bg-emerald-700 font-semibold transition"
                        >
                          Föy Bas
                        </button>
                        <button
                          onClick={() => handleRemoveCoachStudent(st.id)}
                          title="Listeden Çıkar"
                          className="px-2 py-1 rounded-lg bg-stone-100 hover:bg-rose-100 text-stone-500 hover:text-rose-700 font-semibold transition"
                        >
                          Sil
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          5. VELİ GÜVENİ & GERÇEK GELİŞİM SONUÇLARI
      ===================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 no-print">
        <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-stone-900">Öğrenci & Veli Gelişim Sonuçları</h2>
              <p className="text-xs text-stone-500">Düzenli test röntgeni ve aralıklı tekrar uygulayan öğrencilerimizin özeti.</p>
            </div>
            <button
              onClick={() => setShowAboutModal(true)}
              className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Sistem Nasıl Çalışır?</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-1">
              <div className="text-xs font-bold text-emerald-800">E.T.Y. • 8. Sınıf LGS</div>
              <div className="text-base font-bold text-stone-900">11,25 → 18,00 Net</div>
              <p className="text-xs text-stone-600">
                “Deneme yanlışlarının fotoğrafını yükleyip 5. gün tekrar föylerini çözdük, 6 haftada 6,75 net arttı.”
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-1">
              <div className="text-xs font-bold text-emerald-800">B.K. • TYT Matematik</div>
              <div className="text-base font-bold text-stone-900">19,50 → 29,25 Net</div>
              <p className="text-xs text-stone-600">
                “Çözdüğüm testlerle aynı tarzda ikiz sorular çıkması sınav hızımı ve özgüvenimi çok artırdı.”
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-1">
              <div className="text-xs font-bold text-emerald-800">S.A. • Veli Değerlendirmesi</div>
              <div className="text-base font-bold text-stone-900">Haftalık WhatsApp Karnesi</div>
              <p className="text-xs text-stone-600">
                “Her hafta gelen gelişim karnesi sayesinde çocuğumun hangi konuyu kapattığını net takip ediyorum.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. PAKETLER & ÜCRETLER (5 KART + 7 GÜN İADE GARANTİSİ)
      ===================================================================== */}
      <section id="paketler" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 no-print">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-stone-900">Üyelik & Koçluk Paketleri</h2>
            <p className="text-xs text-stone-500">İhtiyacına uygun planı seç, talebin doğrudan koordinatör eğitmene iletilsin.</p>
          </div>
          <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full w-fit">
            ✓ İlk 7 Gün Koşulsuz İade Garantisi
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-stone-500">Başlangıç (3 Gün Deneme)</div>
              <div className="text-2xl font-bold text-stone-900">
                Ücretsiz <span className="text-xs font-normal text-stone-500">/ 3 Gün</span>
              </div>
              <ul className="text-xs text-stone-600 space-y-1.5 pt-2">
                <li>• 3 Gün Boyunca Test Kağıdı Röntgeni</li>
                <li>• A4 PDF İkiz Soru Föyü Üretimi</li>
                <li>• Ekranda Çözme & Otomatik Net Hesabı</li>
              </ul>
            </div>
            <button
              onClick={() => scrollToSection('calisma-alani')}
              className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-stone-900 font-semibold text-xs transition"
            >
              3 Gün Ücretsiz Dene
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-emerald-700">Dijital Sistem</div>
              <div className="text-2xl font-bold text-stone-900">
                490 ₺ <span className="text-xs font-normal text-stone-500">/ Ay</span>
              </div>
              <ul className="text-xs text-stone-600 space-y-1.5 pt-2">
                <li>• Her Gün Ders Başına 3 Test Röntgeni</li>
                <li>• 1–5–15–30 Gün Tekrar Programı</li>
                <li>• Kolaylaştır / Zorlaştır Seviye Ayarı</li>
                <li>• 2 Haftada 1 Deneme Analizi & Program Güncelleme</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setSelectedPlanModal('Dijital Sistem Paketi (490 ₺ / Ay)');
                setLeadSubmitted(false);
              }}
              className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-stone-900 hover:text-white text-stone-900 font-semibold text-xs transition"
            >
              Paketi Seç
            </button>
          </div>

          <div className="bg-emerald-50/70 rounded-2xl border-2 border-emerald-700 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-bold text-emerald-800">Dijital Pro (Sınırsız)</div>
              <div className="text-2xl font-bold text-stone-900">
                1.490 ₺ <span className="text-xs font-normal text-stone-500">/ Ay</span>
              </div>
              <ul className="text-xs text-stone-700 space-y-1.5 pt-2">
                <li>• Tüm Branşlarda Sınırsız Test Röntgeni</li>
                <li>• Sınırsız A4 PDF İkiz Soru Föyü Üretimi</li>
                <li>• Sınırsız Çözüm Koçu & İpucu Sistemi</li>
                <li>• 1–5–15–30 Gün Tekrar & Deneme Analizi</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setSelectedPlanModal('Dijital Pro Sınırsız Paketi (1.490 ₺ / Ay)');
                setLeadSubmitted(false);
              }}
              className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs transition"
            >
              Sınırsız Başlat
            </button>
          </div>

          <div className="bg-stone-900 text-white rounded-2xl border-2 border-stone-900 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-emerald-400">Bireysel Koçluk</div>
              <div className="text-2xl font-bold">
                3.500 ₺ <span className="text-xs font-normal text-stone-400">/ Ay</span>
              </div>
              <ul className="text-xs text-stone-300 space-y-1.5 pt-2">
                <li>• Dijital Pro'nun Tüm Sınırsız Özellikleri</li>
                <li>• Haftada 1 Defa 30 Dk Birebir Koçluk Görüşmesi</li>
                <li>• Kişiye Özel Çalışma Programı Takibi</li>
                <li>• Haftalık WhatsApp Veli Gelişim Karnesi</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setSelectedPlanModal('Bireysel Koçluk Paketi (3.500 ₺ / Ay)');
                setLeadSubmitted(false);
              }}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition"
            >
              Koçluğu Başlat
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-stone-500">Online Birebir Ders</div>
              <div className="text-2xl font-bold text-stone-900">
                1.250 ₺ <span className="text-xs font-normal text-stone-500">/ 40 Dk</span>
              </div>
              <ul className="text-xs text-stone-600 space-y-1.5 pt-2">
                <li>• 1 Ders (40 Dk): 1.250 ₺</li>
                <li>• Aylık 8 Ders (8 × 40 Dk): 8.000 ₺</li>
                <li>• Eksik Kazanım Odaklı Birebir Anlatım</li>
                <li>• Ders Sonrası Özel A4 İkiz Soru Föyü</li>
                <li>• Kurum Paneli (30 Öğr.): 4.900 ₺ / Ay</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setSelectedPlanModal('Online Birebir Ders Paketi (40 Dk 1.250 ₺ / 8 Ders 8.000 ₺)');
                setLeadSubmitted(false);
              }}
              className="w-full py-2.5 rounded-xl border border-stone-300 hover:border-stone-900 text-stone-900 font-semibold text-xs transition"
            >
              Ders Planla
            </button>
          </div>
        </div>
      </section>

      {/* ALT BİLGİ */}
      <footer className="border-t border-stone-200 bg-white mt-8 py-6 px-4 text-xs text-stone-500 no-print">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© 2026 AnalizMatik • Kişiye Özel Test Röntgeni & Ölçme-Değerlendirme</span>
          <div className="flex gap-4 font-semibold text-stone-600">
            <button onClick={() => setShowAboutModal(true)} className="hover:text-stone-900">
              Biz Ne İş Yapıyoruz?
            </button>
            <button onClick={() => scrollToSection('paketler')} className="hover:text-stone-900">
              Paketler
            </button>
          </div>
        </div>
      </footer>

      {/* SABİT WHATSAPP DANIŞMA BUTONU */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          'Merhaba Hocam, AnalizMatik hakkında bilgi almak istiyorum.'
        )}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs shadow-lg transition no-print"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Hocaya Sor</span>
      </a>

      {/* MODAL 1: SİSTEM NASIL ÇALIŞIR & BİZ NE İŞ YAPIYORUZ? */}
      {showAboutModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-stone-900">AnalizMatik Nasıl Çalışır?</h3>
              <button onClick={() => setShowAboutModal(false)} className="text-stone-400 hover:text-stone-700">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs text-stone-600 leading-relaxed">
              <p>
                <strong>1. Çözülmüş Test Röntgeni:</strong> Öğrenci çözdüğü 1–5 sayfa testin fotoğrafını yükler; sistem işaretli şıkları, boşları ve el yazısı işlem adımlarını analiz eder.
              </p>
              <p>
                <strong>2. Aynı Tarzda ~10 Soruluk İkiz Föy:</strong> Eksik kazanımlara özel A4 çift sütunlu PDF ikiz soru föyü üretilir; öğrenci isterse aynı soru tarzını kolaylaştırabilir veya zorlaştırabilir.
              </p>
              <p>
                <strong>3. 1–5–15–30 Gün Aralıklı Tekrar & Veli Karnesi:</strong> Yanlış yapılan konular otomatik tekrar takvimine eklenir ve haftalık gelişim özeti tek tıkla veliye iletilir.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={shareParentReportWhatsApp}
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span>WhatsApp ile Gönder</span>
              </button>
              <button
                onClick={() => {
                  const summaryText = `${userName} (${examGroup} - ${selectedSubject}) | Mevcut: ${currentNet} → Hedef: ${targetNet} | Odak Konular: ${mistakeInput}`;
                  if (navigator.clipboard) navigator.clipboard.writeText(summaryText);
                  setCopiedReportNotice(true);
                  setTimeout(() => setCopiedReportNotice(false), 2000);
                }}
                className="w-full py-3 rounded-xl border border-stone-300 hover:border-stone-900 text-stone-800 font-semibold text-xs"
              >
                {copiedReportNotice ? '✓ Panoya Kopyalandı' : 'Metni Panoya Kopyala'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: HAFTALIK VELİ KARNESİ */}
      {showParentReportModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-stone-900">Haftalık Veli Gelişim Karnesi</h3>
              <button onClick={() => setShowParentReportModal(false)} className="text-stone-400 hover:text-stone-700">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-stone-500">Öğrenci:</span>
                <span className="font-bold">{userName} ({examGroup})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Mevcut → Hedef Net:</span>
                <span className="font-bold text-emerald-700">{currentNet} → {targetNet}</span>
              </div>
              {scoreStats && (
                <div className="flex justify-between">
                  <span className="text-stone-500">Son Föy Performansı:</span>
                  <span className="font-bold text-stone-900">
                    {scoreStats.correct}D {scoreStats.wrong}Y ({scoreStats.net} Net)
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-stone-500">Aralıklı Tekrar Kuyruğu:</span>
                <span className="font-bold text-stone-800">{spacedQueue.length} Konu Takipte</span>
              </div>
              <div className="pt-1 border-t border-stone-200">
                <span className="text-stone-500 block">Çalışılan Konular:</span>
                <span className="font-semibold text-stone-800">{mistakeInput}</span>
              </div>
            </div>
            <button
              onClick={shareParentReportWhatsApp}
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              <span>Veliye WhatsApp ile Gönder</span>
            </button>
          </div>
        </div>
      )}

      {/* MODAL 3: KOÇLUK / DERS KAYIT FORMU */}
      {selectedPlanModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-stone-900">{selectedPlanModal}</h3>
              <button onClick={() => setSelectedPlanModal(null)} className="text-stone-400 hover:text-stone-700">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            {!leadSubmitted ? (
              <form onSubmit={handleLeadSubmit} className="space-y-3 text-xs">
                <p className="text-stone-600">
                  Bilgilerinizi girdiğinizde talebiniz doğrudan koordinatör öğretmenin WhatsApp hattına iletilir.
                </p>
                <input
                  type="text"
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Veli veya Öğrenci Adı Soyadı"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5"
                />
                <input
                  type="tel"
                  required
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  placeholder="Telefon Numaranız (05XX XXX XX XX)"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-stone-900 hover:bg-emerald-800 text-white font-semibold"
                >
                  Talebi Hocaya İlet
                </button>
              </form>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                <div className="font-bold">✓ Talebiniz WhatsApp üzerinden hocaya iletildi!</div>
                <p>En kısa sürede dönüş sağlanacaktır.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
