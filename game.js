const cases = [
  {
    person: 'Maya', role: 'EĞİTİM SORUMLUSU', sprite: 'assets/maya-still.png',
    title: 'Eğitim dosyası', claim: '“Yeni test eğitimimiz etkili oldu; ekibi göreve hazır sayabiliriz.”',
    dialogue: '“Katılım listesini ve sınav sonuçlarını getirdim. Dosyamı onaylar mısınız?”',
    documents: [
      { title: 'Eğitim katılım listesi', kind: 'İK KAYDI · 12 KASIM', body: '12 test çalışanından 12’si üç saatlik eğitime katıldı. İçerik: test tasarımı, hata raporlama ve inceleme kuralları.', foot: 'İmza: Eğitim koordinatörü' },
      { title: 'Eğitim sonuç özeti', kind: 'DEĞERLENDİRME · 15 KASIM', body: 'Eğitim sonu bilgi sınavında ortalama puan 78/100. Katılımcıların gerçek işlerinde yeni yöntemi uygulayıp uygulamadığı henüz gözlemlenmedi.', foot: 'Not: Görev performansı değerlendirmesi planlanmadı' }
    ],
    correct: 'request',
    explanation: 'Katılım ve sınav kayıtları eğitimin verildiğini gösteriyor. Ancak “ekip göreve hazır” iddiası için eğitimin test görevlerindeki etkisi henüz değerlendirilmemiş. Bu yüzden ek kanıt istemek en iyi karar.',
    basis: 'TMMi v2.0, 3.2 Test Training Program, G2 / P2.2–P2.3, s. 86: eğitim kayıtları tutulur ve eğitimin etkililiği değerlendirilir.'
  },
  {
    person: 'Victor', role: 'İNCELEME KOORDİNATÖRÜ', sprite: 'assets/victor-still.png',
    title: 'Akran incelemesi dosyası', claim: '“Gereksinim incelemesini kapattık; bulunan bütün sorunlar çözüldü.”',
    dialogue: '“Toplantı yapıldı ve üç sorun bulundu. Dosyanın kapanmasını istiyorum.”',
    documents: [
      { title: 'İnceleme toplantı kaydı', kind: 'TOPLANTI TUTANAĞI · 18 KASIM', body: 'Ödeme akışı gereksinimleri üç kişiyle incelendi. Üç belirsiz kabul kriteri tespit edildi ve sorun listesine yazıldı.', foot: 'Katılımcılar: testçi, analist, ürün sahibi' },
      { title: 'Sorun takip listesi', kind: 'TAKİP KAYDI · 21 KASIM', body: 'Sorun 1: çözüldü ve doğrulandı. Sorun 2: açık; ürün sahibinden yanıt bekleniyor. Sorun 3: “çözüldü” olarak işaretli, fakat doğrulama kaydı yok.', foot: 'Liste durumu: 1 açık · 1 doğrulanmamış' }
    ],
    correct: 'return',
    explanation: 'İnceleme gerçekten yapılmış, fakat “bütün sorunlar çözüldü” iddiası kayıtlarla çelişiyor. Bir sorun açık, birinin çözümü de doğrulanmamış. Dosyayı kapanış için iade etmek gerekir.',
    basis: 'TMMi v2.0, 3.5 Peer Reviews, G2 / P2.1–P2.3, s. 105–106: inceleme sonuçları kaydedilir; bulunan sorunların çözümleri doğrulanır.'
  }
];

const $ = id => document.getElementById(id);
let index = 0, opened = new Set(), completed = 0, currentDoc = -1;
const labels = { approve: 'UYGUN', request: 'EK KANIT', return: 'İADE ET' };

function drawPerson(path) {
  const canvas = $('personCanvas'), ctx = canvas.getContext('2d');
  const image = new Image();
  image.onload = () => {
    const bounds = path.includes('maya') ? [54,70,116,204] : [50,84,120,204];
    const [left,top,right,bottom] = bounds;
    ctx.clearRect(0,0,240,280); ctx.imageSmoothingEnabled = false;
    if (right > left) {
      const w = right-left, h = bottom-top, scale = Math.min(215/w,265/h);
      const dw = Math.round(w*scale), dh = Math.round(h*scale);
      ctx.drawImage(image,left,top,w,h,Math.round((240-dw)/2),280-dh,dw,dh);
    }
  };
  image.src = path;
}

function renderCase() {
  const item = cases[index]; opened = new Set(); currentDoc = -1;
  $('deskHint').textContent = '';
  $('queueLabel').textContent = `SIRA ${index+1} / ${cases.length}`;
  $('fileNo').textContent = String(index+1).padStart(2,'0');
  $('personName').textContent = item.person.toUpperCase(); $('speakerRole').textContent = item.role;
  $('dialogue').textContent = item.dialogue; $('caseTitle').textContent = item.title; $('claimText').textContent = item.claim;
  $('clock').textContent = index === 0 ? '08:00' : '08:20';
  $('documentList').replaceChildren(...item.documents.map((doc,n) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'doc-tab';
    b.innerHTML = `<span class="doc-icon">▤</span><strong>${doc.title}</strong><small>${doc.kind}</small>`;
    b.addEventListener('click', () => openDocument(n)); return b;
  }));
  $('documentViewer').innerHTML = '<div class="empty-view"><span>▤</span><p>Bir belge seçerek incelemeye başla.</p></div>';
  document.querySelectorAll('.stamp').forEach(b => b.disabled = true);
  drawPerson(item.sprite);
}

function openDocument(n) {
  const doc = cases[index].documents[n]; currentDoc = n; opened.add(n);
  document.querySelectorAll('.doc-tab').forEach((b,i) => { b.classList.toggle('active',i===n); b.classList.toggle('read',opened.has(i)); });
  const view = $('documentViewer'); view.replaceChildren();
  const meta = document.createElement('div'); meta.className='viewer-meta'; meta.textContent=doc.kind;
  const title = document.createElement('h3'); title.textContent=doc.title;
  const body = document.createElement('p'); body.textContent=doc.body;
  const foot = document.createElement('div'); foot.className='signature'; foot.textContent=doc.foot;
  view.append(meta,title,body,foot);
  if (opened.size === cases[index].documents.length) document.querySelectorAll('.stamp').forEach(b => b.disabled = false);
}

function submit(verdict) {
  if (opened.size !== cases[index].documents.length) return;
  const item = cases[index], right = verdict === item.correct;
  $('feedbackKicker').textContent = right ? 'DOĞRU KARAR' : 'BU DOSYAYI YENİDEN DÜŞÜN';
  $('feedbackTitle').textContent = right ? `${labels[verdict]} damgası yerinde.` : `Sen ${labels[verdict]} dedin. Uzman kararı: ${labels[item.correct]}.`;
  $('feedbackText').textContent = item.explanation;
  $('feedbackBasis').textContent = item.basis;
  $('nextButton').textContent = index < cases.length-1 ? 'Sıradaki çalışan →' : 'Gün sonunu gör →';
  $('feedbackOverlay').classList.remove('hidden');
  if (!item.done) { item.done = true; completed++; $('completedCount').textContent = `${completed} / ${cases.length}`; $('progressFill').style.width = `${completed/cases.length*100}%`; }
}

function next() {
  $('feedbackOverlay').classList.add('hidden');
  if (index < cases.length-1) { index++; renderCase(); return; }
  $('intro').querySelector('.eyebrow').textContent = '09:00 · VARDİYA TAMAMLANDI';
  $('intro').querySelector('h2').textContent = 'İlk gün tamamlandı.';
  $('intro').querySelector('p').textContent = 'İki dosyayı inceledin. Tam oyunda K4, K5 ve K6 kapsamındaki ek günler, değerlendirme ve iyileştirme kararları yer alacak.';
  $('intro').querySelector('.intro-steps').style.display='none';
  $('startButton').innerHTML='İlk günü yeniden oyna <span>↺</span>';
  $('intro').classList.remove('hidden');
  $('startButton').onclick=()=>{ cases.forEach(c=>delete c.done); index=0; completed=0; $('completedCount').textContent='0 / 2'; $('progressFill').style.width='0'; $('intro').classList.add('hidden'); renderCase(); };
}

document.querySelectorAll('.stamp').forEach(b => b.addEventListener('click',()=>submit(b.dataset.verdict)));
$('startButton').addEventListener('click',()=>{ $('intro').classList.add('hidden'); renderCase(); },{once:true});
$('nextButton').addEventListener('click',next);
$('rulesButton').addEventListener('click',()=>$('rulesOverlay').classList.remove('hidden'));
$('closeRules').addEventListener('click',()=>$('rulesOverlay').classList.add('hidden'));
renderCase();

$('phoneButton').addEventListener('click',()=>{ $('deskHint').textContent=index===0 ? 'Koordinatör: “Eğitime katılmak ile öğrendiklerini işinde uygulamak aynı iddia mı? Sonuç özetine tekrar bak.”' : 'Koordinatör: “Kapanış talebi ile sorun listesindeki açık ve doğrulanmamış maddeleri karşılaştır.”'; });
$('lampButton').addEventListener('click',()=>{const on=document.body.classList.toggle('reading-light'); $('lampButton').setAttribute('aria-pressed',String(on));});
$('routeButton').addEventListener('click',()=>$('routeOverlay').classList.remove('hidden'));
$('closeRoute').addEventListener('click',()=>$('routeOverlay').classList.add('hidden'));
document.querySelectorAll('.route-stop').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.route-stop').forEach(x=>x.classList.toggle('selected',x===b)); $('routeDescription').textContent=['Bugün eğitim ve akran incelemesi kayıtlarını karşılaştırıyorsun.','Planlanan içerik: organizasyon, süreç entegrasyonu ve işlevsel olmayan test dosyaları. Henüz oynanabilir değil.','Planlanan içerik: toplanan kanıtlarla değerlendirme ve iyileştirme öncelikleri. Henüz oynanabilir değil.'][Number(b.dataset.route)];}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){ $('routeOverlay').classList.add('hidden'); $('rulesOverlay').classList.add('hidden'); }});
