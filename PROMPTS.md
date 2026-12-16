# Prompt Kayıtları (AI Kullanım Beyanı İçin)

Bu dosya, SENG 440 proje yönergesindeki **Declarations (AI use declaration)** gereksinimi için tutulan kronolojik prompt ve yapay zekâ kullanım kaydıdır. Yönerge gereği hangi aracın, nerede ve ne amaçla kullanıldığı burada belgelenir; TMMi eşleştirmesi, kanıtlar, uzman cevapları ve kavram yanılgılarının ekip tarafından doğrulanıp sahiplenilmesi gerekir.

---

## Kayıt #1
- **Tarih:** Bilinmiyor (16.12.2026 öncesi)
- **Araç / Model:** ChatGPT · GPT-6 Sol
- **Prompt (aynen):**
  > şimdi oyunda sen bir testing veznedarısın ve sana stakeholderlar şirket çalışanları tek tek incelemen için dokümanlar getiriyor sabah saat 8 de veznenin başına geçiyorsun her gün 2 doküman incelemen oluyor bunları inceleyip yolluyorsun
- **AI Özeti:** İlk oynanabilir HTML prototipi (`index.html`, `style.css`, `game.js`, `README.md`) hazırlandı. Gün 1 kapsamında K4 eğitim ve K5 akran incelemesi dosyaları, `UYGUN` / `EK KANIT` / `İADE ET` damgaları ve TMMi v2.0 dayanaklı geri bildirim akışı eklendi.

---

## Ara Promptlar (#2 – …)
- *Ara promptlar (#2…): kullanıcı tarafından eklenecek — bu oturumda mevcut değil.*

---

## Kayıt #N (Önceki Oturumun Son Promptu)
- **Tarih:** 16.12.2026 (yaklaşık 21:40 civarı)
- **Araç / Model:** ChatGPT · GPT-6 Astra
- **Prompt (aynen):**
  > OfficeCharacters_Basic_v1.0.1
  > diğer assetleri kullanmamışsın assetlerin hepsi burada var hepsini uygun olacak şekilde kullan
- **AI Özeti:** Klasördeki ofis eşyaları, Paper UI ve Pixel Map paketleri incelendi; `assets/` klasörüne ilk örnek varlıklar kopyalandı, `index.html`, `game.js` ve `style.css` içine ilk masa araçları (telefon, lamba, dosya rotası) yerleştirilmeye başlandı ancak bağlam yoğunlaştırma sırasında kesintiye uğradı.

---

## Kayıt #N+1
- **Tarih:** 16.12.2026 22:03
- **Araç / Model:** Antigravity · Claude Opus 5.5
- **Prompt (aynen):**
  > kaldığı yerden devam et
- **AI Özeti:** Mevcut konuşmada önceki oturum geçmişi bulunamadığı için depo durumu ve eksik teslim bileşenleri özetlenip kullanıcıdan yönerge ve kalınan nokta hakkında netleştirme istendi.

---

## Kayıt #N+2
- **Tarih:** 16.12.2026 22:07
- **Araç / Model:** Antigravity · Claude Opus 5.5
- **Prompt (aynen):**
  > ilk promt: şimdi oyunda sen bir testing veznedarısın ve sana stakeholderlar şirket çalışanları tek tek incelemen için dokümanlar getiriyor sabah saat 8 de veznenin başına geçiyorsun her gün 2 doküman incelemen oluyor bunları inceleyip yolluyorsun
  > En son promt: İlk oynanabilir HTML prototipini hazırladım: [Test Veznesi’ni aç](C:/Users/swind/Documents/ChatGPT/440proj/index.html). Dosyayı tarayıcıda açman yeterli.
  >
  > Saat 08.00’de vezne açılıyor. Meru karakterleriyle iki çalışan sırayla geliyor; her dosyada iki belgeyi inceleyip Uygun, Ek Kanıt veya İade Et damgası seçiyorsun. Kararın ardından TMMi dayanağıyla birlikte gerekçeli geri bildirim gösteriliyor.
  >
  > İlk gün K4 eğitim ve K5 akran incelemesi örneklerini içeriyor. K6 ve kalan görevler henüz eklenmedi; bu başlangıç prototipi. Masaüstü ve dar ekran düzenini kontrol ettim, iki dosyalık akış tamamlanıyor ve tarayıcı hatası oluşmuyor.
  > Test Veznesi — İlk GünWeb sitesiAçAç
  > 4 dosya düzenlendi+162-0Değişiklikleri görüntüleGeri AlDeğişiklikleri görüntüle
  > README.mdREADME.md+7-0
  > game.jsgame.js+106-0
  > index.htmlindex.html+48-0
  > 1 dosya daha göster
  >
  > GPT-6 Sol olan model GPT-6 Astra olarak değiştirildi.
  > OfficeCharacters_Basic_v1.0.1
  > diğer assetleri kullanmamışsın assetlerin hepsi burada var hepsini uygun olacak şekilde kullan
  > 2m 10s çalıştı
  > Klasördeki ofis eşyalarını, kâğıt arayüzünü ve harita setini de inceleyip sahneye uygun yerlerde kullanacağım.
  > Komutlar çalıştırdı
  > 4 görsel görüntülendi
  > Dört paketi de kullanacak düzeni netleştirdim: ofis eşyaları vezne ortamına ve masa araçlarına, Paper UI belge yüzeylerine, Pixel Map ise günleri gösteren etkileşimli dosya rotasına giriyor.
  > Paketleri ürün deneyimine yerleştirme
  > Düzenlendi style.css+2-0
  > Paketleri ürün deneyimine yerleştirme
  > Bağlam yoğunlaştırma kesintiye uğradı
  >
  > ara promtlarda var bundan sonrası için promt içeriklerini de kayıt tut
- **Eklenen Dosya:** SENG 440 – TMMi Learning Material Project yönerge PDF'i (13 sayfa).
- **AI Özeti:** `PROMPTS.md`, `AGENTS.md` ve `docs/YONERGE_OZET.md` oluşturuldu. 4 asset paketi `assets/` altına (`characters`, `office`, `paper`, `map`) düzenlendi; karakter yürüyüş/bekleme/el sallama animasyonları, 20 kare damga animasyonu, kitap görünümlü kural defteri, piksel saat, lamba ampul/titreşimi, sayfa çevirmeli dosya rotası, ilerleme çubuğu ve inceleme notu aracı eklendi. Tarayıcıda (`http://` ve `file://`, masaüstü ve mobil) doğrulandı.

---

## Kayıt #N+3
- **Tarih:** 16.12.2026 22:59
- **Araç / Model:** Antigravity · Gemini 4 Carbon
- **Prompt (aynen):**
  > # UI Improvements – Papers, Please Inspired Office Scene and Interface Cleanup
  >
  > I want to improve the existing game's visual design and UI. The main objective is to transform the NPC interaction area into a front-facing inspection booth inspired by the visual composition of *Papers, Please*, clean up unnecessary desk tools, and fix text overflow issues.
  >
  > Before making any changes, inspect the existing project structure, especially `game.js`, `style.css`, and the relevant asset directories.
  >
  > Use the current rendered game scene as a reference for identifying problems. Do not treat its current furniture arrangement or composition as the desired final design.
  >
  > **IMPORTANT:** This is an existing functional game. Do not rebuild the interface, introduce unrelated changes, or modify the underlying game mechanics. Preserve all existing functionality except for the explicitly requested removal of the Reading Light.
  >
  > ---
  >
  > ## 1. Redesign the NPC Scene – Papers, Please Inspired Inspection Booth
  >
  > The current NPC scene looks like a character standing among randomly positioned office objects. I want to transform it into a coherent inspection counter environment.
  >
  > The intended composition is a visitor standing behind an inspection counter, facing the player, similar to the bureaucratic inspection booths in *Papers, Please*.
  >
  > The scene must have three distinct visual depth layers:
  >
  > 1. Background: Office furniture and wall decorations.
  > 2. Middle layer: NPC standing behind the counter.
  > 3. Foreground: A large inspection counter positioned between the player and the NPC.
  >
  > ### A. Background Furniture
  >
  > Inspect the existing `office_furniture` asset directory and identify the available furniture assets.
  >
  > Use the following objects as the primary background elements:
  >
  > - Bookshelf
  > - Cork board / notice board
  > - Cabinet
  >
  > Requirements:
  >
  > - Remove the current randomly scattered furniture arrangement.
  > - Position the furniture naturally against the rear wall, behind the NPC.
  > - Make the objects face the player/camera directly.
  > - Avoid 3/4 perspective, diagonal rotations, and angled placement. The current diagonal appearance is not desired.
  > - Increase the scale of the furniture. Currently, the objects look too small compared to the NPC.
  > - Ensure that the furniture proportions are visually consistent with the NPC.
  > - Arrange the objects as part of one coherent office environment instead of placing them independently.
  > - Keep the background furniture visually secondary to the NPC and inspection counter.
  >
  > Remove the plant and other decorative objects if they do not contribute to the intended inspection-booth composition.
  >
  > Do not create new furniture assets if suitable existing assets are available.
  >
  > ### B. NPC Positioning
  >
  > The NPC must appear to be standing behind an inspection counter.
  >
  > Requirements:
  >
  > - Keep the NPC horizontally centered within the existing scene.
  > - Position the NPC behind the desk.
  > - The NPC should face directly toward the player.
  > - The NPC's head, shoulders, and upper torso must remain visible above the desk.
  > - The desk must naturally conceal the lower part of the NPC's body.
  > - The character must not look like it is standing in front of or floating above the desk.
  >
  > The final composition should make it immediately clear that the NPC is standing on the opposite side of an inspection counter.
  >
  > Do not change the NPC's existing appearance, sprite, animations, or proportions unnecessarily.
  >
  > ### C. Inspection Desk – Highest Priority
  >
  > The current desk does not create the impression of an actual inspection counter. The thin horizontal element at the bottom of the scene is insufficient.
  >
  > Use the existing office desk asset and evaluate whether it can achieve the desired appearance.
  >
  > Requirements:
  >
  > - Position the desk in the foreground, between the player and the NPC.
  > - Make it considerably larger than its current appearance.
  > - It should occupy most of the available horizontal space within the NPC scene.
  > - The front side of the desk must face the player directly.
  > - Avoid diagonal placement and 3/4 perspective.
  > - The desk must have a clearly visible countertop and front-facing structure.
  > - It should resemble a bureaucratic inspection counter rather than a small office table.
  >
  > **Correct visual layering is essential:**
  >
  > - Background furniture must be behind the NPC.
  > - NPC must be behind the desk.
  > - Desk must overlap the NPC's lower body.
  > - Desk must not cover the NPC's head or upper torso.
  >
  > Use appropriate `z-index` values or the existing rendering-layer mechanism.
  >
  > If the existing office desk asset does not have a suitable front-facing perspective, inspect other available assets before deciding how to achieve the result. Do not simply enlarge an unsuitable asset and assume the problem is solved.
  >
  > ### D. Scene Boundaries
  >
  > All scene elements must remain inside the existing NPC frame (`.glass`).
  >
  > - Furniture must not extend outside the scene.
  > - Desk must not extend outside the scene.
  > - NPC must remain within the scene.
  > - Preserve the existing scene dimensions.
  > - Use appropriate positioning, scaling, and clipping.
  > - Do not solve overflow problems by arbitrarily shrinking all assets.
  >
  > The final scene must remain visually balanced and properly contained within the existing frame.
  >
  > ---
  >
  > ## 2. Remove the Reading Light and Unnecessary Objects
  >
  > In the desk tools section, there are currently several randomly positioned decorative objects between the "İnceleme Notu" (Review Note) and "Okuma Işığı" (Reading Light).
  >
  > I want to simplify this section.
  >
  > ### Required changes
  >
  > - Remove all unnecessary decorative objects positioned between these tools.
  > - Completely remove the Reading Light tool.
  > - Remove its associated visual assets if they are no longer used.
  > - Remove its button, interactions, event listeners, and CSS effects.
  > - Remove brightness changes, glow effects, and associated visual states.
  > - Clean up unused JavaScript and CSS specifically related to the Reading Light.
  >
  > ### Critical functionality preservation
  >
  > Do NOT remove, modify, or break:
  >
  > - "Koordinatörü Ara" (Call the Coordinator)
  > - "İnceleme Notu" (Review Note)
  >
  > Both features must remain fully functional, including their existing interactions and visual behavior.
  >
  > After removing the Reading Light:
  >
  > - Rearrange the remaining tools.
  > - Maintain consistent spacing and alignment.
  > - Remove awkward empty gaps.
  > - Keep the interface visually clean and balanced.
  >
  > Do not modify the actual content or functionality of the Review Note or Call the Coordinator.
  >
  > ---
  >
  > ## 3. Fix Text Overflow Across the Interface
  >
  > There are several places in the interface where text extends beyond the background asset, card, frame, or visual container behind it.
  >
  > Inspect the entire interface and identify these problems.
  >
  > Fix all relevant text overflow issues.
  >
  > Pay particular attention to:
  >
  > - Dialogue boxes
  > - Document cards and document backgrounds
  > - Tool labels and descriptions
  > - Buttons and interactive UI elements
  > - Text placed on image-based backgrounds
  > - NPC-related information panels
  > - Other elements with decorative frames or backgrounds
  >
  > ### Requirements
  >
  > - Text must remain entirely inside its corresponding container.
  > - Text must not overlap borders or extend outside decorative backgrounds.
  > - Long text must wrap naturally.
  > - Horizontal overflow must be prevented.
  > - Padding and internal spacing must be appropriate for each container.
  > - Text alignment must remain visually consistent.
  > - Preserve readability and the existing visual hierarchy.
  >
  > Do not solve these problems by globally reducing font sizes.
  >
  > Instead, adjust the relevant container dimensions, padding, line-height, text wrapping, and overflow behavior individually.
  >
  > Avoid applying global CSS changes that unintentionally break other components.
  >
  > ---
  >
  > ## 4. Technical and Implementation Constraints
  >
  > Before editing:
  >
  > 1. Inspect the existing project structure.
  > 2. Identify how the NPC scene is rendered.
  > 3. Identify the relevant CSS classes and JavaScript elements.
  > 4. Inspect the `office_furniture` assets and determine their actual perspective and dimensions.
  > 5. Identify the Reading Light implementation and its dependencies.
  > 6. Identify the containers responsible for text overflow.
  >
  > During implementation:
  >
  > - Reuse existing assets wherever possible.
  > - Do not generate replacement assets unless absolutely necessary.
  > - Do not introduce unnecessary dependencies.
  > - Do not change game logic, dialogue content, document content, scoring, decision mechanics, or progression.
  > - Do not rename existing IDs, classes, or JavaScript functions unless necessary.
  > - Preserve existing interactions and event listeners unrelated to the Reading Light.
  > - Maintain compatibility with existing desktop and mobile layouts.
  > - Avoid unrelated refactoring.
  >
  > Make actual code changes rather than just suggesting CSS or describing what should be changed.
  >
  > ---
  >
  > ## 5. Verification and Testing
  >
  > After implementing all changes, run the game and inspect the actual rendered result in the browser.
  >
  > Verify the following:
  >
  > ### NPC Scene
  > - [ ] Furniture is arranged naturally in the background.
  > - [ ] Furniture faces the player directly.
  > - [ ] Furniture is proportionate to the NPC.
  > - [ ] NPC stands behind the inspection counter.
  > - [ ] The counter is large enough and faces the player.
  > - [ ] The counter correctly overlaps the NPC's lower body.
  > - [ ] All objects remain within the NPC scene frame.
  > - [ ] No visual overlap or incorrect layering exists.
  >
  > ### Desk Tools
  > - [ ] Reading Light has been completely removed.
  > - [ ] Unnecessary decorative objects have been removed.
  > - [ ] Call the Coordinator still works.
  > - [ ] Review Note still works.
  > - [ ] Remaining tools are properly aligned.
  >
  > ### Text and Layout
  > - [ ] No text overflows its background or container.
  > - [ ] Long text wraps correctly.
  > - [ ] Dialogue boxes remain readable.
  > - [ ] Document cards remain readable.
  > - [ ] Buttons and labels remain properly positioned.
  > - [ ] Desktop and mobile layouts remain functional.
  >
  > Do not consider the task complete just because the code compiles. Inspect the actual visual result.
  >
  > If the first implementation does not achieve the intended Papers, Please-inspired composition, refine the positioning, scaling, and layering until it does.
  >
  > ---
  >
  > ## 6. Final Report
  >
  > When finished, provide a concise summary containing:
  >
  > 1. Files modified.
  > 2. Assets reused or removed.
  > 3. NPC scene and desk improvements.
  > 4. Reading Light removal.
  > 5. Text overflow fixes.
  > 6. Functionality tested.
  > 7. Any remaining visual or technical issues.
  >
  > **Overall priority:**
  >
  > 1. Achieve the correct Papers, Please-inspired inspection booth composition.
  > 2. Correct furniture proportions, perspective, and visual layering.
  > 3. Preserve existing game functionality.
  > 4. Simplify the desk tools section.
  > 5. Fix text overflow throughout the interface.
  >
  > Focus on the actual rendered appearance, not just the underlying code.
- **AI Özeti:** Vezne penceresi (`.glass`) `topdown` mobilyalar (`bookshelf`, `cork_board`, `filing_cabinet`) ve ön cepheli muayene bankosu (`inspection_counter.png`) ile 3 katmanlı *Papers, Please* esinli düz ön cepheli bürokratik kabine dönüştürüldü; `Okuma ışığı` aracı, ilgili görseller/JS/CSS ve dekoratif masa kalabalığı kaldırıldı; diyalog kutusu, belge kartları, geri bildirim banner'ı ve `Dosya rotası` modalındaki tüm metin taşma/çerçeve örtüşme sorunları giderilip masaüstü/mobilde tarayıcıda doğrulandı.

---

## Kayıt #N+4
- **Tarih:** 16.12.2026 22:59
- **Araç / Model:** Antigravity · Gemini 4 Carbon
- **Prompt (aynen):**
  > devam et
- **AI Özeti:** Planlama sonrası uygulamaya geçildi; Kayıt #N+3'teki tüm değişiklikler uygulandı, tarayıcıda masaüstü (`1440×900`) ve mobil (`390×844`) olarak doğrulandı, `README.md`, `prototype-screenshot.png` ve `PROMPTS.md` güncellendi.
