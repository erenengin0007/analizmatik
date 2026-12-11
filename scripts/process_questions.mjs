const prompt = `Sen bir LGS, YKS ve 9. Sınıf MEBİ matematik/fen ölçme değerlendirme uzmanısın.
Ekteki dosyadaki soruları incele. Telif ihlali olmaması ve öğrencinin ezber yapmaması için soruları BİREBİR KOPYALAMA; her sorunun ölçtüğü kazanımı ve çözüm mantığını koruyarak sayılarını, senaryosunu ve isimlerini tamamen değiştirip en fazla 15 adet YENİ İKİZ SORU üret.
SADECE aşağıdaki geçerli JSON formatında döndür (başka hiçbir açıklama yazma):
{
  "examGroup": "8. Sınıf (LGS) veya YKS (TYT - AYT) veya 9. Sınıf (MEBİ 2026)",
  "questions": [
    {
      "id": "AUTO-1",
      "topic": "Konu Başlığı",
      "keywords": ["anahtar1", "anahtar2"],
      "questionText": "Sayıları ve senaryosu değiştirilmiş yeni ikiz soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctOption": "A) ...",
      "distractorTrap": "Öğrencinin düşebileceği çeldirici tuzak",
      "solutionSteps": "Yeni sayılara göre kısa ve net çözüm adımı",
      "isPastExamStyle": false
    }
  ]
}`;
