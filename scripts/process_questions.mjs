import fs from 'fs';
import path from 'path';

const PDF_DIR = 'soru-havuzu-pdf';
const QUESTIONS_FILE = 'src/questions.json';
const TRACKER_FILE = 'scripts/processed_files.json';
const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.log('GEMINI_API_KEY bulunamadı, işlem durduruldu.');
  process.exit(0);
}

if (!fs.existsSync(PDF_DIR)) fs.mkdirSync(PDF_DIR, { recursive: true });
const processed = fs.existsSync(TRACKER_FILE)
  ? JSON.parse(fs.readFileSync(TRACKER_FILE, 'utf8'))
  : [];

const questionBank = fs.existsSync(QUESTIONS_FILE)
  ? JSON.parse(fs.readFileSync(QUESTIONS_FILE, 'utf8'))
  : { '8. Sınıf (LGS)': [], 'YKS (TYT - AYT)': [], '9. Sınıf (MEBİ 2026)': [] };

const files = fs
  .readdirSync(PDF_DIR)
  .filter((f) => (f.endsWith('.pdf') || f.endsWith('.txt')) && !processed.includes(f));

if (files.length === 0) {
  console.log('Yeni eklenecek soru bankası dosyası yok.');
  process.exit(0);
}

// Kredi/limit dostu olması için her çalışmada en fazla 1 yeni dosyayı işler
const targetFile = files[0];
const filePath = path.join(PDF_DIR, targetFile);
const fileBuffer = fs.readFileSync(filePath);
const base64Data = fileBuffer.toString('base64');
const mimeType = targetFile.endsWith('.pdf') ? 'application/pdf' : 'text/plain';

const prompt = `Sen bir LGS, YKS ve 9. Sınıf MEBİ matematik/fen ölçme değerlendirme uzmanısın.
Ekteki dosyadan en fazla 15 adet özgün çoktan seçmeli soruyu ayıkla ve SADECE aşağıdaki geçerli JSON formatında döndür (başka hiçbir açıklama yazma):
{
  "examGroup": "8. Sınıf (LGS) veya YKS (TYT - AYT) veya 9. Sınıf (MEBİ 2026)",
  "questions": [
    {
      "id": "AUTO-1",
      "topic": "Konu Başlığı",
      "keywords": ["anahtar1", "anahtar2"],
      "questionText": "Soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctOption": "A) ...",
      "distractorTrap": "Öğrencinin düşebileceği çeldirici tuzak",
      "solutionSteps": "Kısa ve net çözüm adımı",
      "isPastExamStyle": false
    }
  ]
}`;

const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt },
            { inline_data: { mime_type: mimeType, data: base64Data } }
          ]
        }
      ]
    })
  }
);

if (!response.ok) {
  console.error('Gemini API hatası (kota dolmuş olabilir, sonraki döngüde tekrar denenecek):', await response.text());
  process.exit(0);
}

const data = await response.json();
const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
const jsonMatch = rawText.match(/\{[\s\S]*\}/);

if (jsonMatch) {
  const parsed = JSON.parse(jsonMatch[0]);
  const group = questionBank[parsed.examGroup] ? parsed.examGroup : '8. Sınıf (LGS)';
  const existingTexts = new Set(questionBank[group].map((q) => q.questionText.slice(0, 60)));

  const uniqueNew = (parsed.questions || [])
    .filter((q) => q.questionText && !existingTexts.has(q.questionText.slice(0, 60)))
    .map((q, idx) => ({ ...q, id: `AUTO-${Date.now()}-${idx}` }));

  questionBank[group].push(...uniqueNew);
  fs.writeFileSync(QUESTIONS_FILE, JSON.stringify(questionBank, null, 2));
  processed.push(targetFile);
  fs.writeFileSync(TRACKER_FILE, JSON.stringify(processed, null, 2));
  console.log(`${targetFile} dosyasından ${uniqueNew.length} yeni soru eklendi!`);
}
