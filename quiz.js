// Taslak ölçme içeriği: ekip, kaynak eşleştirmesini ve uzman cevaplarını
// teslimden önce TMMi v2.0 / TAMAR belgeleriyle doğrulamalıdır.
const QUIZ_OUTCOMES = {
  tr: {
    O1: 'K4 süreç iddiasını kanıtla karşılaştırır.',
    O2: 'K5 inceleme ve işlevsel olmayan test kanıtını değerlendirir.',
    O3: 'K6 değerlendirme kanıtını ve derece kararını yorumlar.',
    O4: 'Eksik kanıt ile çelişkili kanıtı ayırt eder.'
  },
  en: {
    O1: 'Compare K4 process claims with evidence.',
    O2: 'Evaluate K5 review and non-functional testing evidence.',
    O3: 'Interpret K6 assessment evidence and rating decisions.',
    O4: 'Distinguish missing evidence from contradictory evidence.'
  }
};

const QUIZ_ITEMS = [
  { id: 'q1', outcome: 'O1', source: 'K4 · 3.2', answer: 1,
    tr: ['Eğitim katılım listesi, eğitimin iş üzerindeki etkililiğini tek başına kanıtlar mı?', ['Evet, katılım yeterlidir.', 'Hayır, uygulamadaki etki de değerlendirilmelidir.', 'Yalnız eğitim bütçesi yeterlidir.']],
    en: ['Does attendance alone prove on-the-job training effectiveness?', ['Yes, attendance is sufficient.', 'No, effectiveness in practice must also be assessed.', 'Only the training budget is needed.']] },
  { id: 'q2', outcome: 'O2', source: 'K5 · 3.5', answer: 2,
    tr: ['Akran incelemesinde sorun “çözüldü” olarak işaretlenmiş. Hangi ek kanıt gerekir?', ['Toplantı daveti.', 'Yeni bir katılım listesi.', 'Düzeltmenin doğrulandığını gösteren kayıt.']],
    en: ['A peer review issue is marked resolved. What further evidence is needed?', ['A meeting invitation.', 'Another attendance list.', 'A record that the correction was verified.']] },
  { id: 'q3', outcome: 'O1', source: 'K4 · 3.1', answer: 0,
    tr: ['Test organizasyonu iddiasını en güçlü hangi kanıt destekler?', ['Tanımlı rollerin projelerde fiilen uygulandığı kayıtlar.', 'Yalnız organizasyon şeması.', 'Yalnız yönetici beyanı.']],
    en: ['Which best supports a test organization claim?', ['Records showing defined roles applied in projects.', 'Only an organization chart.', 'Only a manager statement.']] },
  { id: 'q4', outcome: 'O1', source: 'K4 · 3.3', answer: 2,
    tr: ['Standart test yaşam döngüsü belgelenmiş ama bir ekip SDLC kapılarını kullanmıyor. Karar nedir?', ['Tüm ekiplerde uygulanıyor sayılır.', 'Belge tek başına yeterlidir.', 'Uygulama kanıtı çeliştiği için iddia iade edilir.']],
    en: ['A test lifecycle is documented, but one team ignores SDLC gates. What follows?', ['It counts as adoption across all teams.', 'Documentation alone is enough.', 'The claim is returned because practice contradicts it.']] },
  { id: 'q5', outcome: 'O2', source: 'K5 · 3.4', answer: 1,
    tr: ['Yük testi için ölçülebilir SLA var. Hangi belge sonucu doğrular?', ['Test planı başlığı.', 'SLA ile karşılaştırılan koşum ölçümleri.', 'Ekipten sözlü güvence.']],
    en: ['A load test has a measurable SLA. What verifies the outcome?', ['A test-plan heading.', 'Execution metrics compared with the SLA.', 'A verbal assurance.']] },
  { id: 'q6', outcome: 'O4', source: 'K5 · 3.4/3.5', answer: 0,
    tr: ['Güvenlik incelemesi yapıldığı söyleniyor fakat kontrol listesi ve rol dağılımı yok. En doğru yaklaşım?', ['Eksik hazırlık kanıtını sorgulamak.', 'Sözlü iddiayı doğrudan onaylamak.', 'Yalnız toplantı tarihine bakmak.']],
    en: ['A security review is claimed, but checklist and roles are absent. Best response?', ['Question the missing preparation evidence.', 'Approve the verbal claim.', 'Check only the meeting date.']] },
  { id: 'q7', outcome: 'O3', source: 'K6 · TAMAR kanıt', answer: 2,
    tr: ['TAMAR değerlendirmesinde belge bulgularını desteklemek için hangi kaynak kullanılır?', ['Yalnız proje logosu.', 'Yalnız puan ortalaması.', 'İlgili rollerle görüşme ve çapraz doğrulama.']],
    en: ['What supports documentary findings in a TAMAR assessment?', ['Only the project logo.', 'Only an average score.', 'Interviews and corroboration across relevant roles.']] },
  { id: 'q8', outcome: 'O3', source: 'K6 · TAMAR derece', answer: 1,
    tr: ['Kapsamdaki bir hedef P derecesindeyken Seviye 3 kararı nasıl ele alınır?', ['Ortalamaya göre doğrudan verilir.', 'Seviye eşiği sağlanmadığından verilmez.', 'O hedef değerlendirmeden çıkarılır.']],
    en: ['One in-scope goal has a P rating. How is Level 3 handled?', ['Grant it from the average.', 'Do not grant it because the threshold is unmet.', 'Exclude that goal from the assessment.']] }
];

let quizMode = null;
let preAnswers = null;
let postAnswers = null;
let pilotAssessmentActive = false;

function startPilotAssessment() {
  preAnswers = null;
  postAnswers = null;
  pilotAssessmentActive = true;
  showQuiz('pre');
}

function clearPilotAssessment() {
  quizMode = null;
  preAnswers = null;
  postAnswers = null;
  pilotAssessmentActive = false;
}

function quizText(tr, en) { return getLang() === 'en' ? en : tr; }

function showQuiz(mode) {
  quizMode = mode;
  const overlay = document.getElementById('quizOverlay');
  const form = document.getElementById('quizForm');
  const results = document.getElementById('quizResults');
  form.classList.remove('hidden');
  results.classList.add('hidden');
  overlay.classList.remove('hidden');
  renderQuiz();
  overlay.scrollTop = 0;
}

function renderQuiz() {
  if (!quizMode) return;
  const pre = quizMode === 'pre';
  document.getElementById('quizEyebrow').textContent = quizText('ÖLÇME · K4 / K5 / K6', 'ASSESSMENT · K4 / K5 / K6');
  document.getElementById('quizTitle').textContent = pre ? quizText('Ön test', 'Pre-test') : quizText('Son test', 'Post-test');
  document.getElementById('quizIntro').textContent = pre
    ? quizText('Oyuna başlamadan önce 8 soruyu yanıtla. Bu aşamada cevaplar gösterilmez.', 'Answer 8 questions before playing. Answers are not shown yet.')
    : quizText('Aynı 8 soruyu yeniden yanıtla. Sonuçta gelişimini ve cevap anahtarını göreceksin.', 'Answer the same 8 questions again. Your progress and answer key follow.');
  document.getElementById('quizProgress').textContent = quizText('8 soru · Her soru bir kazanımla eşleşir', '8 questions · Each maps to a learning outcome');
  document.getElementById('quizSubmit').textContent = pre ? quizText('Oyuna geç', 'Start game') : quizText('Sonuçları gör', 'Show results');
  document.getElementById('quizError').classList.add('hidden');
  const host = document.getElementById('quizQuestions');
  host.replaceChildren();
  QUIZ_ITEMS.forEach((item, i) => {
    const [prompt, options] = item[getLang()];
    const field = document.createElement('fieldset');
    field.className = 'quiz-question';
    const legend = document.createElement('legend');
    legend.textContent = `${i + 1}. ${prompt}`;
    const meta = document.createElement('small');
    meta.textContent = `${item.outcome} · ${QUIZ_OUTCOMES[getLang()][item.outcome]} · ${item.source}`;
    field.append(legend, meta);
    options.forEach((option, j) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio'; radio.name = item.id; radio.value = String(j);
      label.append(radio, document.createTextNode(option));
      field.append(label);
    });
    host.append(field);
  });
}

function quizScore(answers) {
  return QUIZ_ITEMS.reduce((sum, item, i) => sum + Number(answers[i] === item.answer), 0);
}

document.getElementById('quizForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  if (QUIZ_ITEMS.some(item => !data.has(item.id))) {
    const error = document.getElementById('quizError');
    error.textContent = quizText('Lütfen 8 sorunun tamamını yanıtla.', 'Please answer all 8 questions.');
    error.classList.remove('hidden');
    return;
  }
  const answers = QUIZ_ITEMS.map(item => Number(data.get(item.id)));
  if (quizMode === 'pre') {
    preAnswers = answers;
    quizMode = null;
    document.getElementById('quizOverlay').classList.add('hidden');
    beginSimulation();
    return;
  }
  postAnswers = answers;
  const preScore = quizScore(preAnswers);
  const postScore = quizScore(postAnswers);
  const results = document.getElementById('quizResults');
  results.replaceChildren();
  const heading = document.createElement('h3');
  heading.textContent = quizText(`Ön test ${preScore}/8 · Son test ${postScore}/8`, `Pre-test ${preScore}/8 · Post-test ${postScore}/8`);
  const delta = document.createElement('p');
  delta.textContent = quizText(`Değişim: ${postScore - preScore >= 0 ? '+' : ''}${postScore - preScore} doğru`, `Change: ${postScore - preScore >= 0 ? '+' : ''}${postScore - preScore} correct`);
  results.append(heading, delta);
  const keyTitle = document.createElement('h3');
  keyTitle.textContent = quizText('Cevap anahtarı', 'Answer key');
  results.append(keyTitle);
  QUIZ_ITEMS.forEach((item, i) => {
    const row = document.createElement('p');
    row.className = 'quiz-key-row';
    row.textContent = `${i + 1}. ${item[getLang()][1][item.answer]} (${item.outcome} · ${item.source})`;
    results.append(row);
  });
  const note = document.createElement('p');
  note.className = 'quiz-draft-note';
  note.textContent = quizText('Taslak ölçme içeriği: ekip, soru metinlerini, kaynak eşleştirmesini ve cevap anahtarını teslimden önce doğrulamalıdır.', 'Draft assessment: the team must verify questions, source mapping, and answer key before submission.');
  results.append(note);
  const replay = document.createElement('button');
  replay.type = 'button'; replay.className = 'primary-button';
  replay.textContent = quizText('Yeniden oyna', 'Play again');
  replay.addEventListener('click', () => {
    clearPilotAssessment();
    document.getElementById('quizOverlay').classList.add('hidden');
    resetAllGameState();
    hasActiveSession = false;
    gameStarted = false;
    updateStartScreenButtons();
    document.getElementById('startScreen').classList.remove('hidden');
  });
  results.append(replay);
  document.getElementById('quizForm').classList.add('hidden');
  results.classList.remove('hidden');
  document.getElementById('quizOverlay').scrollTop = 0;
});
