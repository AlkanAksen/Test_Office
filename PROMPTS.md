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

---

## Kayıt #N+5
- **Tarih:** 16.12.2026 23:58
- **Araç / Model:** Antigravity · Gemini 4 Carbon
- **Prompt (aynen):**
  > # Major Game Update – Learning Mechanics, Resource Management, Case Cards, UI Improvements and New Scenarios
  >
  > I want to extend and improve the existing game while preserving its educational purpose, current mechanics, and visual identity.
  >
  > The project is an interactive learning material focused on software testing, test organization, reviews, non-functional testing, assessment, and process improvement.
  >
  > The game should follow this general design philosophy:
  >
  > **Builds situations with cards, manages resources and points.**
  >
  > The objective is to make the player analyze educational materials, compare evidence, identify problems, make decisions, and understand software testing processes through interactive scenarios.
  >
  > IMPORTANT:
  > - Do not introduce unrelated subjects such as passport control, immigration, identity verification, or general security inspection.
  > - All scenarios and mechanics must remain related to the educational subjects described below.
  > - Inspect the existing implementation before making changes.
  > - Reuse the existing architecture and newly added assets.
  > - Implement the features, do not just provide suggestions.
  >
  > ---
  >
  > # 1. Educational Case Card System
  >
  > The current game already uses educational information cards, including:
  >
  > 1. İnceleme Toplantı Kaydı (Review Meeting Record)
  > 2. Sorun Takip Listesi (Issue Tracking List)
  >
  > I want to introduce a third information card type:
  >
  > 3. Test Kanıtı ve Sonuç Kaydı (Test Evidence & Results)
  >
  > This third card should contain relevant testing evidence, test execution results, observations, findings, and assessment information depending on the scenario.
  >
  > ### Card generation rules
  >
  > Each scenario should contain either TWO or THREE information cards.
  >
  > - Some scenarios should contain only two of the three card types.
  > - Other scenarios should contain all three.
  > - The available cards must be determined by the scenario's educational objective.
  > - Do not randomly remove essential information from a scenario.
  > - Missing cards can sometimes be intentional and should be part of the decision-making process.
  > - The player should have to determine whether the available evidence is sufficient to make a decision.
  >
  > Each card should contain meaningful educational information, not generic placeholder text.
  >
  > ### Card visual design
  >
  > - Preserve the existing document/card visual style.
  > - Make all three document types visually distinguishable.
  > - Use appropriate existing assets.
  > - Keep text readable and contained within the document backgrounds.
  > - Preserve the current document interaction and inspection mechanisms.
  >
  > The cards should feel like actual working documents belonging to a software testing organization.
  >
  > ---
  >
  > # 2. Resource Management System
  >
  > Introduce two main resources.
  >
  > These resources must be visible throughout gameplay in the HUD.
  >
  > ## A. Remaining Work Time
  >
  > The player has a limited amount of working time during each day.
  >
  > Requirements:
  >
  > - Display the current day and time.
  > - Introduce a remaining-time progress bar.
  > - Time should decrease as the player performs actions.
  > - Different actions can consume different amounts of time.
  > - Requesting additional evidence through the scanner should consume time.
  > - When time runs out, the working day ends.
  > - Show the remaining time clearly and visually.
  >
  > Use an appropriate asset or visual element for the time display.
  >
  > Do not make the time system unnecessarily complicated.
  >
  > ## B. Scan Credits
  >
  > The player starts each day with a limited number of scan credits.
  >
  > These credits are used when the player requests additional evidence for a case.
  >
  > Requirements:
  >
  > - Display the remaining scan credits in the HUD.
  > - Each additional evidence request consumes one credit.
  > - If the player has no credits remaining, the scanner cannot be used.
  > - The player should consider whether additional evidence is worth spending resources on.
  >
  > The initial resource values and costs should be configurable in a central configuration object.
  >
  > Suggested starting values:
  >
  > - Work time: 100 units.
  > - Scan credits: 3.
  > - Additional evidence scan: 1 credit + a configurable time cost.
  >
  > These values should be easy to balance later.
  >
  > ---
  >
  > # 3. Points and Feedback System
  >
  > Introduce a scoring system based on the correctness and quality of the player's decisions.
  >
  > The total score must remain visible throughout gameplay.
  >
  > ### Suggested scoring rules
  >
  > | Action | Points |
  > |---|---:|
  > | Correct approval decision | +10 |
  > | Correct return/rejection decision | +10 |
  > | Justified additional evidence request | +5 |
  > | Unnecessary evidence request | -3 |
  > | Incorrect approval | -15 |
  > | Incorrect rejection | -10 |
  >
  > The scoring system must evaluate decisions against the scenario's predefined educational answer and evidence.
  >
  > Important rules:
  >
  > - A decision should be evaluated according to the actual scenario.
  > - Do not automatically reward approval or rejection.
  > - The correct answer must depend on the available evidence.
  > - Avoid giving points twice for the same completed decision.
  > - Additional evidence requests should only be rewarded when justified.
  >
  > ### Subtle point feedback
  >
  > When the player earns or loses points, show a small notification.
  >
  > Examples:
  >
  > - `+10 Puan`
  > - `+5 Puan`
  > - `-3 Puan`
  >
  > Use the following visual principle:
  >
  > **Subtle, understated, non-intrusive UI feedback.**
  >
  > Requirements:
  >
  > - Small notification near the score area or relevant interface element.
  > - Brief fade-in and fade-out.
  > - No large modal windows.
  > - No blocking animations.
  > - No unnecessary sound or screen effects.
  > - Do not interrupt gameplay.
  >
  > ### HUD integration
  >
  > Display the following information together in a compact, readable HUD:
  >
  > - Total score.
  > - Remaining work time.
  > - Remaining scan credits.
  > - Current day.
  > - Current time of day.
  >
  > The total score must update immediately after each decision.
  >
  > ---
  >
  > # 4. Archive, Scanner and Return Tray Mechanics
  >
  > The existing Archive, Scanner, and Return Tray elements should become actual functional parts of the game.
  >
  > They must not remain decorative elements.
  >
  > ## A. Archive – Approved Cases
  >
  > When the player correctly approves a case:
  >
  > - Move the completed case/document to the Archive.
  > - Display a visual movement or placement animation.
  > - Mark the case as completed.
  > - Keep the archived case accessible for review if appropriate.
  >
  > The archive represents successfully evaluated and accepted testing records.
  >
  > ## B. Scanner – Additional Evidence
  >
  > The scanner is used when the player needs additional information before making a decision.
  >
  > Workflow:
  >
  > 1. Player selects a case requiring further evidence.
  > 2. Player sends the case to the Scanner.
  > 3. One scan credit is consumed.
  > 4. A configurable amount of working time is consumed.
  > 5. The scanner processes the case.
  > 6. Additional relevant evidence becomes available.
  > 7. The case returns to the player's desk for further evaluation.
  >
  > The additional evidence must be scenario-specific.
  >
  > For example:
  > - Missing test execution results.
  > - Additional peer review findings.
  > - More detailed assessment evidence.
  > - Missing information about test organization or integration.
  >
  > Do not simply display random information.
  >
  > The additional evidence should help the player make a more informed decision.
  >
  > Prevent unnecessary repeated scanning of the same case.
  >
  > ## C. Return Tray – Returned Cases
  >
  > When the player determines that a case should be returned:
  >
  > - Move the case to the Return Tray.
  > - Show an appropriate visual movement animation.
  > - Mark the case as completed.
  > - Preserve the case's decision and score information.
  >
  > The Return Tray represents cases that cannot be accepted in their current state or require corrective action.
  >
  > ### Physical card movement
  >
  > The three destinations must have distinct visual identities:
  >
  > - Archive: Approved cases.
  > - Scanner: Cases awaiting additional evidence.
  > - Return Tray: Returned cases.
  >
  > Use the existing asset structure and animation style wherever possible.
  >
  > The cards should visually move between these areas instead of simply changing their labels.
  >
  > ---
  >
  > # 5. New Educational Scenarios – K4, K5 and K6
  >
  > The game currently contains a limited number of scenarios.
  >
  > I want to expand the scenario library while keeping it strictly aligned with the educational material.
  >
  > Use the PDF included in the project as the primary reference for the educational content.
  >
  > Pay particular attention to the following topics:
  >
  > ## K4 – Organization and Test Process Infrastructure
  >
  > Level 3 topics:
  > - Test Organization
  > - Test Training Program
  > - Test Lifecycle and Integration
  >
  > Create scenarios involving situations such as:
  >
  > - Problems with the organization of testing responsibilities.
  > - Missing or insufficient test training programs.
  > - Problems integrating testing activities into the software development lifecycle.
  > - Unclear responsibilities between testing participants.
  > - Inconsistent test processes across teams.
  >
  > ## K5 – Reviews and Non-functional Testing
  >
  > Level 3 topics:
  > - Peer Reviews
  > - Non-functional Testing
  >
  > Create scenarios involving:
  >
  > - Peer review processes.
  > - Review meeting effectiveness.
  > - Missing review records.
  > - Incomplete issue tracking.
  > - Unresolved review findings.
  > - Non-functional testing activities.
  > - Missing or insufficient evidence of non-functional testing.
  >
  > ## K6 – Assessment and Improvement
  >
  > TAMAR topics:
  > - Planning
  > - Evidence
  > - Rating
  > - Maturity Level Decision
  > - Improvement Recommendation
  >
  > Create scenarios involving:
  >
  > - Planning an assessment.
  > - Collecting and evaluating evidence.
  > - Determining appropriate ratings.
  > - Making maturity-level decisions based on evidence.
  > - Identifying weaknesses in a testing process.
  > - Preparing improvement recommendations.
  >
  > ### Scenario design requirements
  >
  > Create several additional playable scenarios covering K4, K5, and K6.
  >
  > Requirements:
  >
  > - Cover all listed educational topics.
  > - Do not restrict the scenarios to only one type of situation.
  > - Use realistic software testing organization examples.
  > - Maintain the existing game's narrative and document-based gameplay.
  > - Use the three information card types defined in Section 1.
  > - Some cases should contain two cards and others three.
  > - The player must compare information between documents.
  > - Include situations where the available evidence supports a decision.
  > - Include situations where additional evidence is needed.
  > - Include situations where documents contradict each other.
  > - Provide a predefined expected decision and scoring rubric for each case.
  > - Make the educational objective clear through the scenario and its documents, not by revealing the answer immediately.
  >
  > ### Educational accuracy
  >
  > The PDF must be the primary source for terminology and educational concepts.
  >
  > Do not invent technical requirements or maturity criteria that are not supported by the material.
  >
  > You may create fictional organizations, teams, meeting records, and test results to construct realistic scenarios, but the educational principles must remain accurate.
  >
  > Avoid introducing unrelated software engineering topics.
  >
  > ---
  >
  > # 6. Start Screen
  >
  > Introduce a proper application start screen.
  >
  > Currently, the game starts directly in the gameplay interface. I want a dedicated initial screen.
  >
  > The start screen should include:
  >
  > - Game title / logo.
  > - A short description of the educational experience.
  > - A prominent "Oyuna Başla" button.
  > - A brief explanation of the basic mechanics.
  > - A visually appropriate background using the newly added assets.
  >
  > The design should match the existing pixel-art and bureaucratic office aesthetic.
  >
  > Requirements:
  >
  > - Do not make the start screen look like a generic web application landing page.
  > - Use the existing visual identity.
  > - Make the transition into gameplay smooth.
  > - Preserve the existing game progression.
  > - Do not start consuming resources before the player begins the game.
  >
  > ---
  >
  > # 7. Fix and Redesign the File Route Feature
  >
  > The current File Route feature has significant visual problems.
  >
  > Some icons appear in unrelated positions, the layout is inconsistent, and the assets do not form a coherent visual representation.
  >
  > I have added new assets to the project.
  >
  > Inspect the newly added assets and specifically consider using:
  >
  > **Pocket Inventory Series #2 – Pixel Map v1.1**
  >
  > Use this asset as the primary visual reference or base for redesigning the File Route feature.
  >
  > Requirements:
  >
  > - Fix incorrectly positioned icons.
  > - Remove unrelated or floating icons.
  > - Ensure that all icons belong to the correct positions on the map.
  > - Establish a coherent route/map layout.
  > - Make the route visually understandable.
  > - Use consistent pixel-art proportions.
  > - Ensure that icons do not overlap unnecessarily.
  > - Preserve the existing file route functionality and progression.
  > - Make the visual representation match the actual game state.
  >
  > If the icons from Pocket Inventory Series #2 – Pixel Map v1.1 are incompatible with the existing design, use icons from another suitable asset collection.
  >
  > Do not force incompatible assets into the interface.
  >
  > The final result should look like a properly designed pixel-art file progression map, not a collection of randomly placed icons.
  >
  > ---
  >
  > # 8. Redesign the Time and Date HUD
  >
  > The current time section is difficult to read.
  >
  > I want this area to be redesigned using appropriate existing assets.
  >
  > Requirements:
  >
  > - Replace the current unclear time representation.
  > - Make the time-of-day icon significantly larger.
  > - Use an icon that clearly communicates the current time of day.
  > - Improve the visual presentation of the date and time.
  > - Display the current day prominently.
  > - Add a remaining-time progress bar.
  > - Make the remaining time visually understandable at a glance.
  > - Ensure that the progress bar updates as time is consumed.
  > - Use appropriate assets from the newly added asset collections.
  >
  > The time display must be readable without distracting from the main gameplay area.
  >
  > ---
  >
  > # 9. NPC Office Scene – Papers, Please Inspired Inspection Booth
  >
  > Redesign the NPC environment to resemble a front-facing inspection booth inspired by the composition of Papers, Please.
  >
  > The intended composition:
  >
  > 1. Background furniture.
  > 2. NPC standing behind the counter.
  > 3. Large inspection counter in the foreground.
  >
  > ### Background furniture
  >
  > Inspect the `office_furniture` asset directory.
  >
  > Use:
  > - Bookshelf.
  > - Cork board.
  > - Cabinet.
  >
  > Requirements:
  >
  > - Remove the current randomly positioned furniture.
  > - Arrange the furniture naturally against the rear wall.
  > - Position the cork board on the wall behind the bookshelf, so it reads as a wall-mounted background object.
  > - Make the furniture face the player directly.
  > - Avoid the current 3/4 diagonal perspective.
  > - Increase furniture scale to match the NPC.
  > - Keep the arrangement coherent and visually balanced.
  > - Remove unnecessary decorative objects such as the plant if they do not contribute to the composition.
  >
  > ### NPC
  >
  > - Keep the NPC centered.
  > - Position the NPC behind the desk.
  > - Keep the NPC facing the player.
  > - Keep the head, shoulders, and upper torso visible.
  > - Let the desk naturally conceal the NPC's lower body.
  >
  > ### Desk
  >
  > The current desk does not sufficiently resemble an inspection counter.
  >
  > - Use the existing office desk asset if suitable.
  > - Make it considerably larger.
  > - Position it in the foreground.
  > - Make its front side face the player.
  > - Give it a clearly visible countertop and front-facing structure.
  > - Make it span most of the available horizontal space.
  > - Avoid diagonal or 3/4 perspective.
  >
  > ### Layering
  >
  > The correct visual order must be:
  >
  > - Background furniture: behind the NPC.
  > - NPC: behind the desk.
  > - Desk: foreground, overlapping the NPC's lower body.
  >
  > All elements must remain inside the existing NPC scene frame (`.glass`).
  >
  > Do not simply enlarge unsuitable assets. Inspect their actual perspective and proportions before using them.
  >
  > ---
  >
  > # 10. Remove Reading Light and Clean Up Desk Tools
  >
  > In the desk tools section, there are unnecessary decorative objects between "İnceleme Notu" and "Okuma Işığı".
  >
  > Requirements:
  >
  > - Remove unnecessary decorative objects.
  > - Completely remove the Reading Light feature.
  > - Remove its associated button, interactions, event listeners, CSS effects, brightness changes, and glow effects.
  > - Clean up unused code related to this feature.
  >
  > IMPORTANT: Preserve these existing functionalities:
  >
  > - Koordinatörü Ara (Call the Coordinator).
  > - İnceleme Notu (Review Note).
  >
  > Do not modify their content or break their interactions.
  >
  > After removing the Reading Light, rearrange the remaining tools with consistent spacing and alignment.
  >
  > ---
  >
  > # 11. Fix Text Overflow Across the Interface
  >
  > Inspect the entire interface for text extending outside its background assets, cards, or frames.
  >
  > Pay attention to:
  >
  > - Dialogue boxes.
  > - Document cards.
  > - Review Meeting Records.
  > - Issue Tracking Lists.
  > - Test Evidence and Results cards.
  > - Tool labels and descriptions.
  > - Buttons.
  > - NPC information panels.
  > - Other image-based backgrounds.
  >
  > Requirements:
  >
  > - Keep all text inside its corresponding container.
  > - Fix horizontal and vertical overflow.
  > - Implement appropriate text wrapping.
  > - Adjust padding and line-height.
  > - Preserve readability.
  > - Do not globally reduce font sizes to hide the problem.
  > - Fix each component according to its own dimensions.
  >
  > ---
  >
  > # 12. Technical Constraints
  >
  > Before implementing:
  >
  > 1. Inspect the existing project architecture.
  > 2. Inspect all relevant JavaScript and CSS.
  > 3. Identify existing scenario and card structures.
  > 4. Identify how decisions and scoring currently work.
  > 5. Inspect the existing Archive, Scanner, and Return Tray elements.
  > 6. Inspect all newly added assets.
  > 7. Read the educational PDF and use it as the primary reference for new scenarios.
  > 8. Identify the existing File Route implementation.
  >
  > Implementation rules:
  >
  > - Reuse existing architecture wherever possible.
  > - Do not introduce unnecessary dependencies.
  > - Avoid unrelated refactoring.
  > - Preserve existing functionality.
  > - Keep UI labels and educational content in Turkish.
  > - Keep code readable and modular.
  > - Put resource values and scoring rules in configurable structures.
  > - Avoid hardcoding scenario-specific behavior into generic UI components.
  > - Ensure that the scoring and resource systems work for every scenario.
  > - Do not remove existing game content unless explicitly requested.
  >
  > ---
  >
  > # 13. Testing and Verification
  >
  > After implementing the changes, run the actual game in the browser.
  >
  > Verify:
  >
  > ### Educational Content
  > - [ ] All three card types work.
  > - [ ] Cases can contain two or three cards.
  > - [ ] New K4 scenarios work.
  > - [ ] New K5 scenarios work.
  > - [ ] New K6 scenarios work.
  > - [ ] Scenarios are educationally accurate.
  > - [ ] Additional evidence is relevant to the current case.
  >
  > ### Resources and Points
  > - [ ] Remaining work time is displayed.
  > - [ ] Time decreases correctly.
  > - [ ] Scan credits are displayed.
  > - [ ] Scanning consumes the correct resources.
  > - [ ] Total points update correctly.
  > - [ ] Positive and negative score notifications work.
  > - [ ] No decision awards points twice.
  >
  > ### Case Management
  > - [ ] Approved cases move to the Archive.
  > - [ ] Additional evidence requests move cases to the Scanner.
  > - [ ] Scanned cases return to the desk.
  > - [ ] Returned cases move to the Return Tray.
  > - [ ] Case states remain consistent.
  >
  > ### UI
  > - [ ] Start screen works.
  > - [ ] File Route layout is fixed.
  > - [ ] Time/date HUD is readable.
  > - [ ] Remaining-time bar works.
  > - [ ] NPC scene has correct proportions and layering.
  > - [ ] Reading Light is removed.
  > - [ ] Call the Coordinator works.
  > - [ ] Review Note works.
  > - [ ] Text overflow issues are fixed.
  > - [ ] Desktop and mobile layouts remain functional.
  >
  > Do not consider the task complete merely because the code compiles. Inspect the actual rendered game and test the interactions.
  >
  > If a visual implementation does not achieve the intended result, refine it before finishing.
  >
  > ---
  >
  > # 14. Final Implementation Report
  >
  > When finished, provide:
  >
  > 1. Files modified.
  > 2. New assets used.
  > 3. New card types and scenario structures.
  > 4. New K4, K5, and K6 scenarios.
  > 5. Resource management implementation.
  > 6. Scoring implementation.
  > 7. Archive, Scanner, and Return Tray functionality.
  > 8. Start screen implementation.
  > 9. File Route and time HUD improvements.
  > 10. NPC scene improvements.
  > 11. Tests performed.
  > 12. Any remaining issues.
  >
  > **Overall design priority:**
  >
  > The game must remain an educational experience about software testing processes.
  >
  > The card system should be the central gameplay mechanic. Resources should force the player to make meaningful decisions, and points should reward evidence-based decisions.
  >
  > The visual design should support this learning experience without distracting from it.
- **AI Özeti:** Oyun 3 iş günlük ve 9 senaryolu K4/K5/K6 (TMMi v2.0 & TAMAR) yapısına genişletildi; 3 bilgi kartı türü, yapılandırılabilir mesai/kredi kaynak yönetimi, kanıt temelli puanlama ve ince toast bildirimleri, fiziksel kart animasyonlu Arşiv/Tarayıcı/İade Tepsisi akışı, özel başlangıç ekranı, büyük zaman madalyonlu HUD, arka duvarda kitaplık arkasında mantar panolu vezne kabini ve `Pixel Map v1.1` parşömen dosya rotası eklenip masaüstü ve mobilde doğrulandı.


---

## Kayıt #N+6
- **Tarih:** 17.12.2026 01:10
- **Araç / Model:** Antigravity · Gemini 4 Carbon
- **Prompt (aynen):**
  > # UI Improvements – In-Game Menu, Full Turkish/English Localization and File Route Layout Fix
  >
  > I want to implement three improvements in the existing game.
  >
  > Before making changes, inspect the current project structure, especially the game initialization, UI rendering, CSS, scenario data, and File Route components.
  >
  > This is an existing functional educational game. Preserve all existing gameplay mechanics, scenario data, resources, scoring, and visual identity.
  >
  > ## 1. Add an In-Game Menu
  >
  > Currently, the player needs a way to leave the current gameplay screen and return to the main menu.
  >
  > Add an accessible in-game menu.
  >
  > ### Requirements
  >
  > - Add a menu button to the gameplay HUD.
  > - Clicking it should open a small in-game menu.
  > - The menu should visually match the existing pixel-art and bureaucratic office aesthetic.
  > - Do not interrupt gameplay immediately when the menu button is clicked.
  > - The menu should offer:
  >   - Resume Game (Oyuna Devam Et)
  >   - Return to Main Menu (Ana Menüye Dön)
  >   - Language Selection (Dil Seçimi), if appropriate for the existing UI.
  >
  > ### Return to Main Menu behavior
  >
  > When the player selects Return to Main Menu:
  >
  > - Show a confirmation dialog before leaving the current game.
  > - Clearly warn the player that current session progress may be lost.
  > - Provide Confirm and Cancel options.
  > - If confirmed, return to the main menu.
  > - If cancelled, return to the paused gameplay.
  >
  > ### Important state handling
  >
  > - Opening the menu must pause the game timer.
  > - The timer must not continue decreasing while the menu is open.
  > - Closing the menu must resume the game without resetting resources.
  > - Returning to the main menu must not accidentally preserve an incomplete gameplay session as a completed one.
  > - Do not reset or modify existing progression unless the player explicitly starts a new game.
  >
  > The menu should be lightweight and should not cover unnecessary parts of the screen.
  >
  > ## 2. Add Full English Language Support
  >
  > The game currently uses Turkish.
  >
  > I want to add English as a second language while preserving Turkish exactly as it currently works.
  >
  > The player should be able to switch between:
  >
  > - Türkçe
  > - English
  >
  > Add a language selector to the main menu and make the selected language available throughout the entire game.
  >
  > ### Localization requirements
  >
  > Implement a proper centralized localization system instead of manually changing text in individual components.
  >
  > For example, use a translation dictionary or localization module with Turkish and English entries.
  >
  > All visible text must be translated.
  >
  > This includes:
  >
  > **Main menu**
  > - Game title and descriptions where applicable.
  > - Start Game.
  > - Continue.
  > - Settings.
  > - Language selection.
  >
  > **In-game interface**
  > - HUD labels.
  > - Time and date.
  > - Resource names.
  > - Score labels.
  > - Menu buttons.
  > - Dialogues.
  > - Notifications.
  > - Tooltips.
  > - Buttons and instructions.
  >
  > **Educational content**
  > - Review Meeting Records.
  > - Issue Tracking Lists.
  > - Test Evidence and Results.
  > - Scenario titles.
  > - Scenario descriptions.
  > - Test documents.
  > - Additional evidence obtained through the scanner.
  > - Educational explanations.
  > - Case decisions and feedback.
  > - K4, K5, K6 topic names and descriptions.
  > - Assessment and improvement terminology.
  >
  > **Game mechanics**
  > - Archive.
  > - Scanner.
  > - Return Tray.
  > - Resource consumption notifications.
  > - Score notifications.
  > - Success and failure messages.
  > - Day completion screens.
  > - Progression and evaluation messages.
  >
  > Do not leave any Turkish text visible when English is selected, except for proper names or technical terms that should intentionally remain unchanged.
  >
  > ### Educational translation accuracy
  >
  > The English translations must preserve the original educational meaning.
  >
  > Pay particular attention to software testing terminology.
  >
  > Use consistent English terminology throughout the game, especially for:
  >
  > - Test Organization
  > - Test Training Program
  > - Test Lifecycle and Integration
  > - Peer Reviews
  > - Non-functional Testing
  > - Assessment
  > - Evidence
  > - Rating
  > - Maturity Level
  > - Improvement Recommendation
  >
  > Do not translate technical terms inconsistently between scenario documents and UI labels.
  >
  > ### Preserve Turkish completely
  >
  > This is extremely important.
  >
  > - Do not rewrite existing Turkish scenario content unnecessarily.
  > - Do not replace Turkish content with shortened or simplified alternatives.
  > - Do not introduce spelling errors into existing Turkish text.
  > - Keep the current Turkish experience intact.
  > - English must be an additional language, not a replacement for Turkish.
  >
  > ### Technical implementation
  >
  > - Use a centralized translation system.
  > - Avoid hardcoded visible strings inside UI components.
  > - Keep scenario content and translations organized.
  > - Ensure dynamically generated notifications use the selected language.
  > - Ensure dynamically displayed documents use the selected language.
  > - Changing the language must update the interface consistently.
  > - Persist the language preference between page reloads using an appropriate existing storage mechanism.
  > - Default to Turkish for existing users who do not have a saved language preference.
  >
  > ### Language switching behavior
  >
  > - Language selection should be available from the main menu.
  > - It should also be accessible from the in-game menu.
  > - Switching languages must not reset the current scenario.
  > - Do not reset the score, remaining time, scan credits, or current case.
  > - The selected language should apply immediately without requiring a page reload.
  >
  > ## 3. Fix File Route Text and Image Overlap
  >
  > The current File Route screen has a visual alignment problem.
  >
  > In the provided screenshot, some text elements overlap or come too close to decorative background images and frame elements.
  >
  > The title and content layout need better vertical spacing.
  >
  > ### Required changes
  >
  > - Inspect the existing File Route component and its background assets.
  > - Identify the elements responsible for the text/image collision.
  > - Move the content area slightly downward.
  > - Increase the vertical spacing between the decorative header and the actual content.
  > - Ensure the title does not overlap the decorative frame.
  > - Keep all text inside the intended content area.
  > - Adjust the positions of the day cards and scenario cards if necessary.
  > - Preserve the existing route progression and interactions.
  > - Do not remove decorative assets merely to hide the problem.
  >
  > ### Visual requirements
  >
  > - Maintain the existing pixel-art aesthetic.
  > - Keep the decorative frame intact.
  > - Maintain consistent spacing between the three day sections.
  > - Ensure text is readable and properly aligned.
  > - Avoid unnecessary changes to the overall dimensions of the File Route window.
  > - Check the layout at different screen sizes.
  >
  > The content should sit comfortably below the decorative header without overlapping any visual elements.
  >
  > ### Important localization consideration
  >
  > The File Route screen must work correctly in both Turkish and English.
  >
  > English text may have different lengths from Turkish text, so:
  >
  > - Allow flexible text containers.
  > - Avoid fixed widths that cause English text to overflow.
  > - Ensure both languages fit within the available layout.
  > - Test longer English titles and descriptions.
  > - Do not solve localization overflow by globally reducing font sizes.
  >
  > ---
  >
  > ## 4. Implementation Constraints
  >
  > Before editing:
  >
  > 1. Inspect the current menu and game initialization flow.
  > 2. Identify the current timer and pause behavior.
  > 3. Inspect how scenario and document content is stored.
  > 4. Identify all visible hardcoded Turkish strings.
  > 5. Inspect the File Route layout and relevant CSS.
  > 6. Identify the existing language persistence mechanism, if any.
  >
  > During implementation:
  >
  > - Preserve all existing Turkish content.
  > - Do not change educational scenario logic.
  > - Do not modify scoring or resource calculations.
  > - Do not remove existing functionality.
  > - Avoid unnecessary dependencies.
  > - Reuse existing assets and styles.
  > - Keep the code modular and maintainable.
  > - Avoid unrelated refactoring.
  >
  > ## 5. Verification and Testing
  >
  > After implementing all changes, run the game in the browser and test the following.
  >
  > ### In-Game Menu
  > - [ ] Menu button opens correctly.
  > - [ ] Game timer pauses while the menu is open.
  > - [ ] Resume returns to the same gameplay state.
  > - [ ] Return to Main Menu asks for confirmation.
  > - [ ] Cancel returns to the current game.
  > - [ ] Confirm returns to the main menu.
  > - [ ] No accidental resource or score reset occurs.
  >
  > ### Turkish Language
  > - [ ] Turkish remains the default language.
  > - [ ] Existing Turkish scenario content remains unchanged.
  > - [ ] All interface labels display correctly.
  > - [ ] No Turkish text has been accidentally corrupted.
  >
  > ### English Language
  > - [ ] English can be selected from the main menu.
  > - [ ] English can be selected during gameplay.
  > - [ ] All interface labels are translated.
  > - [ ] All scenario cards are translated.
  > - [ ] All educational documents are translated.
  > - [ ] Notifications and dynamic messages are translated.
  > - [ ] No unintended Turkish text remains in English mode.
  > - [ ] Longer English text does not overflow containers.
  >
  > ### File Route
  > - [ ] Header and decorative assets no longer overlap text.
  > - [ ] Main content is positioned correctly.
  > - [ ] Day cards remain aligned.
  > - [ ] Both Turkish and English layouts work.
  > - [ ] Existing route progression remains functional.
  >
  > Do not consider the task complete merely because the code compiles. Inspect the actual rendered result in both languages.
  >
  > ## 6. Final Report
  >
  > After finishing, provide:
  >
  > 1. Files modified.
  > 2. In-game menu implementation.
  > 3. Localization architecture.
  > 4. Translation coverage.
  > 5. Confirmation that Turkish content was preserved.
  > 6. File Route layout improvements.
  > 7. Tests performed.
  > 8. Any remaining untranslated strings or visual issues.
  >
  > **Priority: Preserve the existing Turkish game completely while adding a fully functional English version and improving navigation and layout.**
- **AI Özeti:** Üst HUD'a oyun içi menü (`#inGameMenuButton` / `#pauseMenuOverlay`) eklendi; menü açıldığında mesai ve sprite animasyonları duraklatıldı ve `Ana Menüye Dön` için onay kutusu ile ana ekranda `Devam Et` oturum koruması sağlandı. Tüm arayüz ve 3 günlük 9 K4/K5/K6 senaryosu özgün Türkçe metinler birebir korunarak merkezi [i18n.js](i18n.js) modülüne taşındı, tam TMMi v2.0 & TAMAR İngilizce çevirisi eklendi ve `Pixel Map v1.1` Dosya Rotası (`#routeOverlay`) üst ayraç kurdelesi ile alt pusuladan çakışmasız ayrıldı.


---

## Kayıt #N+7
- **Tarih:** 17.12.2026 01:15
- **Araç / Model:** Antigravity · Gemini 4 Carbon
- **Prompt (aynen):**
  > ## 7. Update README.md – Technical Documentation and Setup Guide
  >
  > I want you to review and comprehensively update the project's existing `README.md`.
  >
  > The README should serve as both:
  > - A project introduction for new users and developers.
  > - A technical setup and installation guide for developers who want to run, inspect, or contribute to the project.
  >
  > Do not simply add a short description. Inspect the actual project structure and implementation before writing the documentation.
  >
  > ### A. Project Overview
  > Include:
  > - Project name and purpose.
  > - Educational objectives.
  > - Main gameplay concept.
  > - Explanation of the card-based learning system.
  > - K4, K5, and K6 educational topics covered.
  > - Main game mechanics, including resources, points, and case management.
  >
  > ### B. Technologies and Architecture
  > Document the actual technologies used in the project.
  >
  > Include:
  > - Programming languages.
  > - Frameworks and libraries.
  > - Frontend architecture.
  > - Main JavaScript modules and their responsibilities.
  > - CSS structure.
  > - Asset organization.
  > - Scenario and educational content structure.
  > - Localization architecture (Turkish and English).
  > - Resource and scoring system architecture.
  >
  > Only document technologies and dependencies that actually exist in the repository. Do not invent a backend, database, framework, or service that the project does not use.
  >
  > ### C. Installation and Running the Project
  >
  > Provide step-by-step instructions for running the project locally.
  >
  > Include:
  >
  > 1. Prerequisites and required software.
  > 2. How to clone the repository.
  > 3. How to install dependencies, if applicable.
  > 4. How to start the development server.
  > 5. Which local URL to open in the browser.
  > 6. How to build the project for production, if supported.
  >
  > Include actual commands based on the project's configuration files, such as `package.json`, rather than guessing commands.
  >
  > If the project can run without installing dependencies, explain that as well.
  >
  > ### D. Project Structure
  >
  > Add a readable directory tree explaining the important folders and files.
  >
  > For each important file or directory, briefly explain its responsibility.
  >
  > Pay particular attention to:
  > - Main entry points.
  > - Game logic.
  > - UI components.
  > - Stylesheets.
  > - Scenario data.
  > - Localization files.
  > - Image and sprite assets.
  > - Configuration files.
  >
  > Do not list every generated or irrelevant file.
  >
  > ### E. Gameplay and Mechanics
  >
  > Explain how the main gameplay loop works:
  >
  > - Scenario initialization.
  > - Displaying case cards.
  > - Reviewing educational documents.
  > - Requesting additional evidence.
  > - Archive, Scanner, and Return Tray behavior.
  > - Resource consumption.
  > - Scoring and feedback.
  > - Day progression.
  > - Returning to the main menu.
  >
  > Also explain how to switch between Turkish and English.
  >
  > ### F. Development and Customization Guide
  >
  > Explain how future developers can:
  >
  > - Add a new educational scenario.
  > - Add or modify case cards.
  > - Add Turkish and English translations.
  > - Modify resource values.
  > - Modify scoring rules.
  > - Add new visual assets.
  > - Modify the File Route.
  > - Change the game UI.
  >
  > Provide actual examples using the project's existing data structures and implementation.
  >
  > ### G. Troubleshooting
  >
  > Include common setup and runtime issues where relevant.
  >
  > For example:
  > - Dependency installation problems.
  > - Development server startup failures.
  > - Missing assets.
  > - Incorrect asset paths.
  > - Localization issues.
  > - Browser console errors.
  >
  > Only include issues relevant to the actual project.
  >
  > ### H. Documentation Requirements
  >
  > - Write the README in English.
  > - Keep the in-game interface and educational content in Turkish and English as already implemented.
  > - Use clear headings and code blocks.
  > - Include working commands.
  > - Keep the documentation consistent with the actual source code.
  > - Do not document planned or unimplemented features as if they already exist.
  > - Do not remove useful information from the existing README.
  > - Update outdated instructions where necessary.
  >
  > ### I. Final Verification
  >
  > After updating README.md:
  >
  > 1. Verify every installation command against the actual project configuration.
  > 2. Verify the directory structure.
  > 3. Verify that documented scripts exist.
  > 4. Verify that the described features are actually implemented.
  > 5. Ensure that a new developer can follow the README to run the project without needing undocumented steps.
  >
  > The README must reflect the final implementation, not the planned implementation.
- **AI Özeti:** [README.md](README.md) mevcut depo gerçekliğine (kurulum/paket yöneticisi/arka uç gerektirmeyen `index.html`, `i18n.js`, `game.js`, `style.css` ve `assets/` mimarisine) uygun biçimde kapsamlı İngilizce teknik dokümantasyon, kurulum/çalıştırma rehberi, K4–K6 senaryo matrisi, geliştirici özelleştirme örnekleri ve sorun giderme kılavuzuyla yenilendi; belgelenen tüm yollar ve komutlar doğrulandı.

## 2026-12-17
- **Kullanıcı promptu (aynen):** [https://github.com/hmelihalan/440](https://github.com/hmelihalan/440) şu gitte değişiklik yapıldı pulla bakalım sonra çalıştır
- **Araç/model:** Codex; PowerShell/Git ve Node syntax check.
- **AI Özeti:** GitHub `main` dalındaki son değişiklikler fast-forward ile yerel projeye çekildi; JavaScript sözdizimi kontrol edildi ve uygulamanın çalıştırılması denendi.

- **Kullanıcı promptu (aynen):** tamam şimdi bi yeni değişiklikleri incele bi eksik var mı bak ona göre bir şeyler ekleyelim
- **Tarih / araç/model:** 2026-12-17; Codex (GPT-6), Git/PowerShell, Node syntax check, Playwright becerisi yönergeleri.
- **AI Özeti:** V3 kodu, senaryo verileri ve yönerge özeti incelendi; oyun kapsamı ile teslim gereksinimleri karşılaştırılarak eksikler ve öncelikler belirlendi.

- **Kullanıcı promptu (aynen):** şimdi damgayı ortaya basıyo onu sağ altına bassın sayfanın
- **Tarih / araç/model:** 2026-12-17; Codex (GPT-6), PowerShell ve apply_patch.
- **AI Özeti:** Belge üzerindeki damga animasyonu merkezden sağ alt köşeye taşındı; son damga izi aynı bölgede bırakıldı.

- **Kullanıcı promptu (aynen):** tam return yazısı falan çıkıyor ya oraya bassın
- **Tarih / araç/model:** 2026-12-17; Codex (GPT-6), PowerShell ve apply_patch.
- **AI Özeti:** Damga animasyonunun merkezi, karar sonrası görünen onay/iade yazısının gerçek ekran konumundan hesaplanarak aynı noktaya hizalandı.

- **Kullanıcı promptu (aynen):** 1. **Ön/son test yok:** Kazanımlara bağlı, cevap anahtarlı en az 8 soru gerekiyor. şundan başla yönergeleri unutma attığım kaynaklardaki
- **Tarih / araç/model:** 2026-12-17; Codex (GPT-6), PowerShell, apply_patch, PDF becerisi ve yönerge özeti.
- **AI Özeti:** Oyuna sekiz soruluk taslak ön/son test, dört kazanım eşleştirmesi, skor karşılaştırması ve cevap anahtarı eklendi. Ders yönergesi uyarınca içerik ve anahtarın ekipçe kaynaklardan doğrulanması gerektiği README'de belirtildi.

- **Kullanıcı promptu (aynen):** 2. **Tasarım ve eşleştirme belgeleri yok:** 3–5 ölçülebilir öğrenme kazanımı, alignment table, kavram yanılgıları tablosu ve pilot kayıtları hazırlanmalı.
- **Tarih / araç/model:** 2026-12-19 (Europe/Istanbul); Codex (GPT-6), PowerShell, apply_patch, yönerge özeti ve mevcut oyun/soru verileri.
- **AI Özeti:** Dört taslak öğrenme kazanımı ve alignment table, TMMi/TAMAR eşleştirme envanteri, kavram yanılgıları alanları ve anonim gerçek pilot şablonu oluşturuldu. Ekipçe doğrulanması gereken içerik ile henüz toplanmamış pilot verileri açıkça işaretlendi; quiz kazanım kodları dersin K ünite kodlarıyla karışmaması için O1–O4 yapıldı.

- **Kullanıcı promptu (aynen):** 3. **Kaynak eşleştirmesi eksik:** İlk iki dosyada sayfa/pratik referansı var; diğer K4–K5 dosyaları ve K6 için dayanaklar aynı ayrıntıda değil. Senaryo içeriklerini ve uzman cevaplarını ekipçe kaynaklardan doğrulamamız önemli.
- **Tarih / araç/model:** 2026-12-19 (Europe/Istanbul); Codex (GPT-6), PowerShell, apply_patch, pypdf ile kullanıcı kaynak PDF'leri.
- **AI Özeti:** Dokuz vakanın TMMi v2.0/TAMAR/ders slaydı kaynak işaretçileri sayfa ve pratik düzeyinde denetlendi; geri bildirim dayanakları iki dilde güncellendi. 3.3 resmi adı düzeltildi, oyun günleri belge tarihlerinden sonraya alındı ve TAMAR zorunluluğu ile dersin iyileştirme önerisi ayrıldı. Nihai eşleştirme/uzman cevabı için ekip onayı tasarım tablosunda açık bırakıldı.

- **Kullanıcı promptu (aynen):** 4. **Teslim paketi henüz yok:** Kullanım kılavuzu, tasarım PDF’i, beyan PDF’i ve en fazla 5 dakikalık demo hazırlanmalı.
- **Kullanıcı yanıtları (aynen):** co8 g15 / Hayri Melih ALAN, Aksen ALKAN
- **Tarih / araç/model:** 2026-12-19 (Europe/Istanbul); Codex (GPT-6), PowerShell, apply_patch, ReportLab/pypdf/Poppler, Chrome ekran yakalama, Windows Speech ve FFmpeg.
- **AI Özeti:** CO8_G15 için kaynak ZIP, ekran görüntülü kullanım kılavuzu PDF taslağı, tasarım PDF taslağı, beyan PDF taslağı ve 1:35 sesli demo önizlemesi üretildi. Ekip katkı görevleri, kaynak/uzman onayı, gerçek pilot ve nihai ekip anlatımlı ekran kaydı eksik olarak açıkça işaretlendi.

- **Kullanıcı promptu (aynen):** tamma pushlasana bunu
- **Tarih / araç/model:** 2026-12-19 (Europe/Istanbul); Codex (GPT-6), PowerShell ve Git.
- **AI Özeti:** Hazırlanan oyun, belge taslakları ve CO8_G15 teslim önizleme dosyaları gözden geçirilip commit edilerek GitHub `main` dalına gönderildi; geçici/çift üretilmiş PDF ve video kopyaları Git dışında tutuldu.

- **Kullanıcı promptu (aynen):** siteyi açsana bi de ilkteki testi niye koyduk
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, Chrome ve computer-use.
- **AI Özeti:** Yerel `index.html` Chrome'da açıldı ve görünen sekme doğrulandı. Ön testin yönergedeki sekiz soruluk ön/son ölçme ve öğrenme değişimini karşılaştırma amacı kullanıcıya açıklandı.

- **Kullanıcı promptu (aynen):** bunu ekleyin diye nerede geçiyo
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell ve pypdf ile kullanıcı proje PDF'i.
- **AI Özeti:** Proje yönergesinin 6. sayfasındaki MR8 ölçme şartı ve 8. sayfasındaki tasarım dosyası içeriği bulundu; ön/son test zorunluluğu ile oyun girişinde testi zorunlu kılma tasarım tercihi ayrıştırıldı.

- **Kullanıcı promptu (aynen):** bu ama zaten bunu söyle yaptık kısmı değil mi zaten pre post test mantıksız geliyor o zaman
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, Chrome ekran yakalama, ReportLab ve FFmpeg.
- **AI Özeti:** Oyunun normal başlangıcı doğrudan vezneye geçirildi; yönergede ayrıca istenen ön/son ölçme, isteğe bağlı pilot akışına alındı. Tarayıcı akışları doğrulanıp kılavuz, PDF/ZIP teslim taslakları ve demo önizlemesi güncellendi.

- **Kullanıcı promptu (aynen):** live demo nasıl olmamlı bu arada seslendirmemiz gerektiği yazıyor mu
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell ve pypdf ile iki ders yönergesi.
- **AI Özeti:** Ana proje yönergesindeki 15 dakikalık canlı gönüllü akışı ile Showcase yönergesindeki 10 dakikalık tasarım sayfası + kayıtlı video sunumunun farkı tespit edildi. Demo videosu için sesli anlatımın açıkça istendiği, ancak ekip üyelerinin kendi sesinin şart koşulmadığı doğrulandı; çekim planı ve teslim durumu düzeltildi.

- **Kullanıcı promptu (aynen):** redeploylasan bi oyunu
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, Git, GitHub CLI ve web.
- **AI Özeti:** Yayın yapılandırması ve GitHub Pages adresi kontrol edildi; repoda otomatik dağıtım ayarı görülmedi. Kullanıcının sonraki açıklamasıyla hedefin yerel açılış olduğu netleşti.

- **Kullanıcı promptu (aynen):** canlı yayın değil local'e al bakayım ben
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell ve computer-use.
- **AI Özeti:** Güncel `index.html` dosyası kullanıcının Chrome penceresinde yerel `file://` adresiyle açıldı; başlık ve başlangıç düğmeleri görünür durumda doğrulandı.

- **Kullanıcı promptu (aynen):** animasyonlar bozuldu ön son testli pilot kısmı çalışmıyor kırdın her şeyi
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, apply_patch, Chrome CDP, ReportLab ve FFmpeg.
- **AI Özeti:** `game.js` dosyasındaki pilot olay bağlayıcısının `quiz.js` yüklenmeden fonksiyon referansına erişerek başlangıç kodunu durdurduğu tespit edildi ve düzeltildi. Normal/pilot akışları ile sprite animasyonunun ilerlemesi Chrome'da doğrulandı; hatalı demo yakalama kontrolü ve teslim önizlemeleri güncellendi.

- **Kullanıcı promptu (aynen):** tamam son halini pushla
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, Git ve apply_patch.
- **AI Özeti:** Yerel `main` ve `origin/main` eşitliği ile temiz çalışma ağacı doğrulandı. Bu prompt kaydı commit edilerek son durum GitHub'a gönderildi.

- **Kullanıcı promptu (aynen):** yeni igt linkimiz bu [https://github.com/AlkanAksen/Test_Office](https://github.com/AlkanAksen/Test_Office)
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, Git ve web.
- **AI Özeti:** Yeni GitHub deposundaki bağımsız `main` geçmişi ve eski oyun kopyası kontrol edildi. Güncel proje sürümü, yeni deponun geçmişi korunarak taşındı; eski depo yedek uzak adres olarak tutuldu.

- **Kullanıcı promptu (aynen):** tamam şimdi repoda oyunun çalışabileceği ve yönerge dosyaları harici dosyalar var mı
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, Git ve rg.
- **AI Özeti:** İzlenen depo dosyaları sayıldı ve çalışma zamanında kullanılan beş web dosyası ile `assets/` ayrıldı. Ham `all-assets/`, Chrome profili `.browser-test/`, geliştirme betikleri, teslim taslakları ve ek referans görselleri belirlendi.

- **Kullanıcı promptu (aynen):** tamam bunları repodan çıkartsana
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, Git ve apply_patch.
- **AI Özeti:** `.browser-test/`, `all-assets/`, `scripts/`, `output/submission/` ve `prototype-screenshot.png` Git takibinden çıkarıldı; yerel kopyalar korundu. `.gitignore`, README ve teslim durumu buna göre güncellenip yeni depoya gönderildi.

- **Kullanıcı promptu (aynen):** Demo video A narrated screen recording showing the material\
in use from start to finish; at most 5 minutes\
MP4 or link şimdi bu videoyu çekicez anlatım akışını nasıl olacağı için bi script çıkartsana
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell ve apply_patch.
- **AI Özeti:** Oyunun pilot girişinden son test sonucuna uzanan, iki ses için zaman kodlu Türkçe demo anlatım metni ve ekran hareketleri hazırlandı. Tam öğrenme döngüsü, K4–K6 kesitleri, açık hızlandırma etiketleri ve gerçek pilot verisini uydurmama uyarısı eklendi.

- **Kullanıcı promptu (aynen):** projenin adı bu arada Test Office oldu test veznesi değil, tarayıcı butonuna gerek yok arşiv ile iade tepsisi arasında.
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, apply_patch, Chrome CDP, ReportLab ve FFmpeg.
- **AI Özeti:** Oyunun Türkçe/İngilizce görünen adı ve belgeleri Test Office olarak güncellendi. Arşiv ile İade Tepsisi arasındaki ayrı Tarayıcı istasyonu kaldırıldı; Ek Kanıt Tara eylemi ve animasyonu korundu, iki dilde oyun akışı doğrulandı ve yerel teslim taslakları yenilendi.

- **Kullanıcı promptu (aynen):** **KIYIPAY FİNANSAL TEKNOLOJİLER A.Ş.**   bu niye yazılı mesela bunu kaldır
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, apply_patch, Chrome CDP, ReportLab ve FFmpeg.
- **AI Özeti:** Kurgusal şirket adının başlangıç başlığı, altbilgi, rota başlığı ve vaka kartından görünen kullanımları kaldırıldı; belgelerde bağlam adı genelleştirildi. Türkçe/İngilizce oyun akışı doğrulandı, ekran görüntüsü ve yerel teslim taslakları yenilendi.

- **Kullanıcı promptu (aynen):** tamam bu değişiklikleri pushla şimdi
- **Tarih / araç/model:** 2026-12-20 (Europe/Istanbul); Codex (GPT-6), PowerShell, Git ve apply_patch.
- **AI Özeti:** Şirket adını kaldıran oyun commitinin yeni depodaki `main` dalında olduğu doğrulandı. Bu yeni prompt kaydı da commit edilip `AlkanAksen/Test_Office` deposuna gönderildi.

- **Kullanıcı promptu (aynen):** [https://github.com/AlkanAksen/Test_Office](https://github.com/AlkanAksen/Test_Office) repoyu pulla seri
- **Tarih / araç/model:** 2026-12-23 (Europe/Istanbul), Codex (GPT-6), Git
- **AI Özeti:** Boş çalışma dizininde origin bağlandı ve main dalı çekildi.

- **Kullanıcı promptu (aynen):**

# Implement a Complete Interactive Guided Walkthrough Tutorial

I want to add a complete interactive onboarding tutorial to the existing game.

The tutorial should resemble guided walkthrough systems commonly found in modern games.

When a player starts a new game for the first time, the game should automatically introduce a step-by-step tutorial explaining how to play and what every important interface element does.

This must be an interactive, visual tutorial rather than a static instruction page.

The desired interaction pattern is:

1. The entire game screen becomes darkened.
2. The UI element currently being explained remains visible and highlighted.
3. A small explanatory dialogue box appears near that element.
4. The player reads the explanation and clicks Next.
5. The spotlight moves to the next element.
6. At selected steps, the player must perform a simple action to demonstrate that they understand the mechanic.
7. The tutorial continues until all important elements have been explained.

The tutorial must match the existing pixel-art and bureaucratic office aesthetic.

---

# 1. Tutorial Overlay and Spotlight System

Create a reusable tutorial overlay component.

### Visual behavior

When a tutorial step begins:

- Add a semi-transparent dark overlay over the entire game interface.
- Highlight the UI element currently being explained.
- Keep the highlighted element clearly visible above the overlay.
- Display a small explanatory dialogue box near the highlighted element.
- Provide navigation controls inside the dialogue box.

The spotlight must use a proper cutout/highlight effect so that the selected element remains visible while the rest of the screen is darkened.

Do not simply add a bright border while leaving the rest of the screen unchanged.

### Visual styling

- Dark translucent overlay.
- Subtle pixel-art border or glow around the highlighted element.
- Compact dialogue box.
- Readable typography.
- Small and unobtrusive navigation buttons.
- Consistent visual style with the existing game.
- Appropriate use of existing assets where suitable.

### Tutorial dialogue box

Each step should include:

- Step title.
- Short explanation.
- Progress indicator (for example, 3 / 15).
- Previous button.
- Next button.
- Skip Tutorial option.

For interactive steps, the Next button should only become available after the required action has been completed.

Example:

**Remaining Work Time**

"This bar shows how much working time you have left today. Some actions consume time, so manage your time carefully."

Buttons:
- Previous
- Next
- Skip Tutorial

---

# 2. Tutorial Walkthrough Sequence

Create a complete walkthrough covering the important gameplay elements.

Inspect the actual interface and use the existing UI elements as spotlight targets. Do not invent UI elements that do not exist.

Follow this suggested sequence:

## Step 1 – Welcome

Introduce the game.

Explain that the player evaluates software testing processes by examining documents, comparing evidence, identifying problems, and making decisions.

Keep the introduction short.

## Step 2 – Day and Progression

Highlight the current day and File Route/progression area.

Explain:
- The game progresses through multiple days.
- Different days introduce different educational topics.
- Completed cases contribute to overall progression.

## Step 3 – Remaining Work Time

Highlight the time display and remaining-time progress bar.

Explain:
- The bar represents the remaining working time.
- Different actions consume time.
- The player must manage time carefully.

## Step 4 – Total Score

Highlight the total score.

Explain:
- Correct decisions award points.
- Incorrect decisions can deduct points.
- The total score is tracked throughout the game.

## Step 5 – Scan Credits

Highlight the scan-credit counter.

Explain:
- Scan credits are limited.
- Requesting additional evidence consumes one credit.
- Players should consider whether additional evidence is necessary.

## Step 6 – Incoming Cases / NPC

Highlight the incoming person or case area.

Explain that each case represents an educational situation related to software testing processes.

## Step 7 – Available Documents

Highlight the document cards.

Introduce the three possible document types:

1. İnceleme Toplantı Kaydı (Review Meeting Record).
2. Sorun Takip Listesi (Issue Tracking List).
3. Test Kanıtı ve Sonuç Kaydı (Test Evidence & Results).

Explain that:
- Not every case contains all three documents.
- Some cases contain two documents, while others contain three.
- The player must compare the available information.
- Documents can complement or contradict one another.

## Step 8 – INTERACTIVE: Open and Inspect a Document

This step must require an actual player interaction.

Highlight one available document card.

Display an explanation such as:

"Click this document to inspect its contents. Important information may be distributed across different documents, so examine the available evidence carefully."

Expected interaction:

1. Player clicks the highlighted document.
2. The document opens using the existing document inspection mechanism.
3. The tutorial recognizes that the document has been opened.
4. The tutorial highlights relevant parts of the document if appropriate.
5. The tutorial explains how to close or return from the document.
6. The player continues to the next step.

Requirements:

- Use a safe demonstration document or an existing tutorial case.
- Do not consume working time.
- Do not consume scan credits.
- Do not award or deduct points.
- Do not advance or complete an actual case.
- Do not trigger any irreversible gameplay action.

If the document viewer already has an open/close interaction, reuse it.

## Step 9 – INTERACTIVE: Review Note

Highlight the Review Note feature.

Explain that the player can use the note to keep track of important observations and findings while evaluating a case.

Expected interaction:

1. Ask the player to open the Review Note.
2. Detect when the note has been opened.
3. Briefly explain its purpose.
4. If the note supports text entry, allow the player to enter a short optional demonstration note.
5. Explain how to close the note.
6. Let the player continue.

The demonstration must not modify real scenario data or create permanent notes unless the player explicitly chooses to do so.

Do not force the player to write anything if the existing note system does not support text entry.

## Step 10 – Call the Coordinator

Highlight the Call the Coordinator feature.

Explain its existing functionality.

Use the actual implementation to determine what happens when the coordinator is contacted.

Do not invent new coordinator functionality or trigger a real gameplay consequence during the tutorial.

## Step 11 – Scanner

Highlight the Scanner.

Explain:
- It is used to request additional evidence.
- Scanning consumes working time and one scan credit.
- Additional evidence is returned for further examination.
- The player should use it strategically.

## Step 12 – INTERACTIVE: Scanner Demonstration

This must be a safe interactive demonstration.

Ask the player to interact with the Scanner.

Example explanation:

"Sometimes the available documents do not provide enough evidence to make a reliable decision. You can request additional evidence using the Scanner."

Expected interaction:

1. Highlight the Scanner.
2. Ask the player to activate the demonstration.
3. Show a simulated scanning animation.
4. Display a sample additional evidence result.
5. Explain that the additional information can help the player evaluate the case.
6. Allow the player to close the demonstration and continue.

IMPORTANT:

This must be a dedicated tutorial demonstration.

It must NOT:
- Consume actual scan credits.
- Consume actual working time.
- Modify the current case.
- Change the player's score.
- Trigger a real case decision.
- Affect day progression.

Use temporary tutorial state or a dedicated demonstration mode.

The sample evidence should be related to software testing, such as an additional test result, review finding, or assessment record.

## Step 13 – Archive

Highlight the Archive.

Explain that approved cases are transferred here.

Explain that it represents completed approval decisions.

## Step 14 – Return Tray

Highlight the Return Tray.

Explain that returned cases are transferred here.

## Step 15 – Decision Controls

Highlight the actual decision controls.

Explain the available decisions and their consequences.

Make it clear that:
- Decisions must be based on evidence.
- Correct decisions award points.
- Incorrect decisions can deduct points.
- Requesting additional evidence may be appropriate when information is insufficient.

Do not execute a real decision during this step.

## Step 16 – Day Completion and Progression

Highlight the relevant progression or day completion area.

Explain:
- How completed cases contribute to progression.
- How resources affect the player's performance.
- How the total score is maintained.

## Final Step – Ready to Play

Display a final message:

"You're ready to begin! Examine the documents carefully, manage your resources, and make evidence-based decisions."

Provide a button:

**Start Playing**

When clicked:
- Close the tutorial overlay.
- Restore normal gameplay interaction.
- Start or resume the actual gameplay.
- Ensure the tutorial does not accidentally modify gameplay state.

---

# 3. Interactive Step Handling

The tutorial must support both informational and interactive steps.

### Informational steps

The player can use Next and Previous to navigate.

### Interactive steps

The player must complete the requested demonstration before continuing.

For example:
- Open a document.
- Open the Review Note.
- Activate the Scanner demonstration.

The tutorial should clearly communicate what the player needs to do.

When the required action is completed:
- Show subtle visual confirmation.
- Update the tutorial state.
- Enable the Next button.

Do not force unnecessary interactions on every tutorial step.

Use only the three interactive demonstrations described above unless another interaction is genuinely necessary.

### Safe demonstration mode

Create an isolated tutorial demonstration mechanism.

The tutorial must not accidentally affect actual gameplay.

During demonstrations:

- Freeze the actual gameplay timer.
- Do not consume actual resources.
- Do not modify the score.
- Do not advance case progression.
- Do not trigger permanent decisions.
- Do not modify scenario completion state.

Temporary demonstration state must be cleaned up when the tutorial finishes, is skipped, or is exited.

---

# 4. Spotlight Positioning and Navigation

The spotlight must move dynamically between UI elements.

Requirements:

- Determine target positions using actual DOM elements.
- Do not hardcode screen coordinates.
- Recalculate positions when the viewport changes.
- Ensure highlighted elements remain visible.
- Scroll relevant containers when necessary.
- Position the explanation box intelligently above, below, or beside the target.
- Prevent the explanation box from unnecessarily covering the highlighted element.
- Handle hidden or unavailable elements gracefully.

The spotlight must work across different screen resolutions.

The overlay should not block the specific interaction required by an interactive tutorial step.

All unrelated gameplay interactions must remain blocked while the tutorial is active.

---

# 5. Tutorial Navigation

Implement:

- Previous: Go to the previous step.
- Next: Go to the next step.
- Skip Tutorial: Immediately exit the tutorial.
- Start Playing: Complete the tutorial and enter normal gameplay.

The Skip Tutorial option must always be accessible.

Skipping must:
- Immediately close the overlay.
- Remove all spotlight effects.
- Remove tutorial-specific event listeners.
- Restore normal gameplay.
- Clean up temporary demonstration state.

The player must never become trapped inside the tutorial.

---

# 6. Automatic Activation and Persistence

The tutorial should automatically appear when the player starts a new game for the first time.

Requirements:

- First-time new game starts the tutorial automatically.
- Continuing an existing game does not automatically restart it.
- Completing the tutorial saves its completion state.
- Skipping the tutorial also saves the decision not to show it automatically again.
- Refreshing the page must not unexpectedly restart a completed tutorial.
- Use the project's existing persistence mechanism where possible.

Do not reset existing gameplay progress when starting or replaying the tutorial.

---

# 7. Add Replay Guide Option to the In-Game Menu

This is an important requirement.

Add a new option to the existing in-game menu:

**Guide'ı Tekrar Oyna / Replay Guide**

This option must be available even after the player has completed or skipped the tutorial.

### Behavior

When the player selects Replay Guide:

1. Pause the current gameplay.
2. Open the tutorial from the beginning.
3. Preserve the current game state.
4. Do not reset the current case.
5. Do not reset the score.
6. Do not reset remaining working time.
7. Do not reset scan credits.
8. Do not change day progression.

The tutorial should run in a safe replay mode.

All interactive demonstrations must use temporary tutorial data rather than real gameplay data.

When the player finishes or skips the replayed tutorial:

- Close the tutorial.
- Restore the exact previous gameplay state.
- Resume the game timer.
- Restore normal gameplay interaction.

### Main Menu

Also provide an option to replay the guide from the main menu if appropriate.

The player should be able to access the tutorial at any time without starting a new game.

---

# 8. Turkish and English Localization

The game supports Turkish and English.

The complete tutorial must support both languages.

Requirements:

- Translate every tutorial title.
- Translate every tutorial description.
- Translate all navigation buttons.
- Translate interactive instructions.
- Translate demonstration messages.
- Translate completion messages.
- Translate progress indicators where necessary.

Use the existing centralized localization system.

Do not hardcode tutorial text directly inside UI components.

Switching languages during the tutorial must update the current step immediately without resetting tutorial progress.

Preserve existing Turkish content and use consistent software testing terminology in English.

---

# 9. Technical Implementation

Before implementation:

1. Inspect the existing game UI.
2. Identify the actual DOM elements that should be highlighted.
3. Inspect the main menu and in-game menu.
4. Inspect the game initialization and new-game flow.
5. Inspect the timer and resource management logic.
6. Inspect document inspection behavior.
7. Inspect Review Note functionality.
8. Inspect Scanner functionality.
9. Inspect localization architecture.
10. Inspect persistence mechanisms.

Implementation requirements:

- Build a reusable tutorial component.
- Store tutorial steps in a structured configuration.
- Use stable element IDs or selectors for spotlight targets.
- Keep tutorial state separate from gameplay state.
- Reuse existing document, note, and scanner interactions where possible.
- Create safe demonstration interactions for tutorial-only actions.
- Avoid unnecessary dependencies.
- Avoid unrelated refactoring.
- Clean up event listeners and temporary UI when the tutorial closes.

Do not duplicate existing game mechanics unnecessarily.

---

# 10. Testing and Verification

Run the actual game in the browser and test the entire tutorial from beginning to end.

### Tutorial flow
- [ ] Tutorial starts automatically on the first new game.
- [ ] All important UI elements are highlighted correctly.
- [ ] Background is darkened.
- [ ] Highlighted elements remain visible.
- [ ] Explanation boxes are positioned correctly.
- [ ] Previous and Next work.
- [ ] Skip Tutorial works.
- [ ] Start Playing works.

### Interactive demonstrations
- [ ] Document inspection demonstration works.
- [ ] Review Note demonstration works.
- [ ] Scanner demonstration works.
- [ ] Next becomes available after required actions.
- [ ] Actual gameplay data is not modified.
- [ ] No real resources are consumed.
- [ ] No points are awarded or deducted.
- [ ] No real case decisions are triggered.

### Replay Guide
- [ ] Replay Guide appears in the in-game menu.
- [ ] Replay Guide starts from the first tutorial step.
- [ ] Current gameplay state is preserved.
- [ ] Current score remains unchanged.
- [ ] Remaining time remains unchanged.
- [ ] Scan credits remain unchanged.
- [ ] Current case remains unchanged.
- [ ] Skipping or completing the replay restores gameplay correctly.

### Persistence
- [ ] Completed tutorials do not automatically restart.
- [ ] Skipped tutorials do not automatically restart.
- [ ] Continuing a game does not restart the tutorial.
- [ ] Replay Guide remains accessible.

### Localization
- [ ] Turkish tutorial is complete.
- [ ] English tutorial is complete.
- [ ] All interactive instructions are translated.
- [ ] Language switching works during the tutorial.

### Visual quality
- [ ] Spotlight works at different resolutions.
- [ ] No explanatory box covers important UI elements.
- [ ] No broken spotlight appears for hidden elements.
- [ ] No overlay remains after closing the tutorial.
- [ ] Visual style matches the existing game.

Do not consider the task complete merely because the code compiles. Test every tutorial step and all three interactive demonstrations in the actual browser.

---

# 11. Final Design Priority

The tutorial must feel like a natural part of the game.

Use the familiar guided walkthrough experience:

**Darkened screen → Highlighted element → Explanatory dialogue → Player interaction where appropriate → Next element.**

The tutorial should teach the player how to use the interface through both explanations and practical demonstrations.

The three required interactive demonstrations are:

1. Open and inspect a document.
2. Open and explore the Review Note.
3. Use the Scanner in a safe simulated demonstration.

The player must always be able to skip the tutorial.

The player must also be able to replay it at any time using the Replay Guide option in the in-game menu.

Preserving the actual gameplay state during tutorial replay is essential.
- **Tarih / araç/model:** 2026-12-23 (Europe/Istanbul), Codex (GPT-6), Playwright, Chrome
- **AI Özeti:** İki dilde 18 adımlı rehber, üç geçici alıştırma, ilk oyun tercihi ve iki menüden tekrar oynatma eklendi. Chrome’da akış, dil değişimi, atlama ve oyun durumunun korunması doğrulandı.

- **Kullanıcı promptu (aynen):** tamam son değişiklikleri pushla
- **Tarih / araç/model:** 2026-12-23 (Europe/Istanbul), Codex (GPT-6), Git
- **AI Özeti:** İnteraktif rehber değişiklikleri ve prompt kayıtları kontrol edilerek main dalında commit edildi ve GitHub deposuna gönderildi.


- **Kullanıcı promptu (aynen):**

# Test Office – Work-Time Balancing, Scenario Standards, and Desk Visual Improvements

Analyze the existing Test Office project and implement the changes described below.

First, read `AGENTS.md` and inspect the current implementation before making changes. The project uses vanilla HTML, CSS, and JavaScript. Preserve the existing architecture and avoid introducing unnecessary frameworks, dependencies, or unrelated systems.

Use the provided screenshot as the visual reference, especially for the employee/counter area on the left side of the screen.

---

## 1. Rebalance Work Time and Resource Management

The current daily work-time allowance is 100 units, but resource consumption does not make time management meaningful enough. The player should have to make decisions about how to spend limited resources.

### Updated resource configuration

Update `GAME_CONFIG.resources` in `game.js` using the following values:

| Resource / Action | New Value |
|---|---:|
| Daily work time | 100 |
| Daily scan credits | 2 |
| First-time opening and reading of a document | 3 work units |
| Reopening a previously read document | 0 work units |
| Evaluating additional evidence | 5 work units |
| Requesting a coordinator hint | 3 work units |
| Scanning for additional evidence | 14 work units + 1 scan credit |
| Making a case decision | 10 work units |

All costs must be managed through the central configuration rather than duplicated as hardcoded values across different functions.

### Document reading and rereading

- Opening and reading a document for the first time must cost 3 work units.
- Reopening a document that has already been read must be free.
- This rule applies to both the initial documents and additional evidence obtained through the Scanner.
- Players must be able to reopen and reread documents as many times as necessary without additional charges.
- Track first-time reading using the existing `opened` Set or an appropriate state mechanism.
- Re-rendering a document, changing the language, or switching between documents must never accidentally trigger another reading charge.

### Additional evidence evaluation cost

Scanning for additional evidence and evaluating that evidence are separate actions.

- When additional evidence is retrieved through the Scanner, opening it for the first time must apply the normal first-time reading cost.
- Evaluating the additional evidence must cost an additional 5 work units.
- This evaluation cost must only be charged once for each piece of additional evidence.
- Reopening or rereading the same additional evidence must not trigger another evaluation charge.
- If there is no explicit evaluation action in the current interface, integrate this cost into the most appropriate existing workflow. Do not create an unnecessarily complicated new screen just for this purpose.

### Prevent players from getting stuck when work time reaches zero

This is particularly important.

Currently, `updateActionButtons()` uses `timeOver` to disable both approval and return actions. The game may also show the end-of-day screen when work time reaches zero while the player is still opening a mandatory document.

Fix this behavior.

1. When work time reaches zero, prevent new resource-consuming optional actions:
   - New optional document reading.
   - New Scanner operations.
   - New coordinator hint requests.
   - New additional-evidence evaluations.

2. Never leave the player unable to finish the current case:
   - Mandatory documents that have not yet been opened must remain accessible, even if work time reaches zero.
   - Previously opened documents must always remain freely accessible.
   - The player must be able to inspect all mandatory evidence.
   - The player must still be able to approve or return the case.
   - If insufficient work time remains for a decision, allow the decision to complete without charging additional time. Work time must never become negative.

3. Do not trigger the end-of-day screen simply because work time reaches zero while a case is still active. Allow the player to finish the current case before evaluating the remaining daily progression.

4. Make sure this behavior does not break the current game state, animations, or case transitions.

### Daily scan credits

Reduce daily scan credits from 3 to 2.

Review the existing nine scenarios:
- Day 1 has one case requiring additional evidence.
- Day 2 has one case requiring additional evidence.
- Day 3 has two cases requiring additional evidence.

Two daily credits should be sufficient for the current scenarios.

Make sure scan credits reset to 2/2 at the beginning of each new day.

---

## 2. Validate Work-Time Balance Against Actual Scenarios

Changing costs alone is not sufficient. Calculate the expected total resource consumption for each day using the actual existing scenarios.

Include:
- The actual number of initial documents in each case.
- First-time document reading costs.
- Free document rereading.
- Required Scanner operations.
- Additional evidence evaluation costs.
- Decision costs for all three cases.
- Optional coordinator hint usage.

Pay particular attention to Day 3, since two of its cases require additional evidence and may consume more resources than the other days.

**Target balance:** Players should have enough time to carefully read and evaluate the documents, retrieve necessary additional evidence, and request coordinator assistance when appropriate. However, using every optional action without considering resource limitations should make work-time management meaningful.

Keep the daily allowance at 100 for now.

If your calculations show that the required actions cannot reasonably fit within the available time, report the issue instead of arbitrarily changing costs just to hide the problem.

Produce a short daily resource-cost table based on the actual scenarios and update the outdated resource descriptions in `README.md`.

---

## 3. Establish Content Standards for New Cases: K4, K5, K6, TMMi, and TAMAR

The game may receive additional cases and scenarios in the future. Inspect the existing scenario structure and establish a clear content standard to ensure that every new case fits the educational scope.

The game's educational scope includes:

- **K4 – Test Organization, Test Training Program, Test Process and Integration**
- **K5 – Peer Reviews, Non-functional Testing**
- **K6 – TAMAR assessment, evidence validation, rating, maturity-level decisions, and improvement recommendations**

### Mandatory content requirements for new scenarios

Every new case must:

1. Clearly belong to a specific topic within K4, K5, or K6.
2. Accurately represent the relevant TMMi v2.0 process area or TAMAR assessment topic.
3. Go beyond simply mentioning the topic name. The player must be able to apply the relevant concept while evaluating the case.
4. Present an evaluable relationship between the employee's claim and the objective evidence in the case.
5. Require the player to compare and interpret the available documents.
6. Avoid unnecessarily encouraging Scanner usage. Recognizing that the existing documents are already sufficient for a decision should also be an important learning outcome.
7. Clearly establish why additional evidence is necessary whenever a case requires a scan.

### Scenario data structure

Preserve the existing `DAYS_I18N` and scenario data structure.

New scenarios should follow the existing structure and include the following fields where appropriate:

- Employee name and role.
- K4/K5/K6 topic label.
- Case title.
- Employee claim (`claim`).
- Employee dialogue (`dialogue`).
- Coordinator hint (`hint`).
- Two or three initial documents.
- Whether additional evidence is required (`needsScan`).
- Additional document retrieved through the Scanner (`scanDocument`).
- Correct decision (`finalCorrect`).
- Decision explanation (`explanation`).
- Relevant TMMi v2.0 or TAMAR reference (`basis`).

### Content accuracy requirements

- Do not confuse TMMi v2.0 process areas with TAMAR assessment concepts.
- Do not present terminology from older TMMi versions as current TMMi v2.0 terminology.
- Never invent page numbers, targets, practices, activities, or references that cannot be verified in the available source material.
- Cover TAMAR in the context of assessment planning, evidence collection and validation, rating, maturity-level decisions, and improvement recommendations.
- When creating new scenarios, inspect the existing educational materials and relevant PDF sources available in the project.
- If the educational accuracy of a scenario cannot be verified, report the uncertainty instead of inventing content.

Turkish and English scenario content must remain consistent. Add new text through the existing centralized localization structure in `i18n.js`.

**Important:** Do not modify the scoring system as part of this task. Preserve all existing correct/incorrect decision points, scan-related points, and score calculation mechanisms. Only change resource and work-time mechanics.

---

## 4. Add Perspective-Compatible Desk Accessories

The current employee area on the left contains a bookshelf, notice board, cabinet, and foreground counter. The counter looks somewhat empty.

Inspect the entire `assets/` directory and reuse existing pixel-art assets that fit the current visual style.

Look for:
- A desk lamp.
- A desk telephone.
- A pen holder or similar small office accessories.
- Suitable document and stationery props.

Some relevant assets may include:
- `assets/office/desk_phone.png`
- `assets/office/clipboard.png`

Inspect these and other available office assets. If a desk lamp is not available in the expected folder, check other asset directories before deciding that one is missing.

### Placement requirements

- Accessories must match the perspective of the existing counter.
- Scale them appropriately relative to the employee and desk.
- They must look like they are resting on the counter surface, not floating above it.
- Place fixed accessories such as the telephone and lamp toward the sides of the counter.
- Keep the center of the counter clear for the employee's documents.
- Do not obstruct the employee, character animation, or existing interaction areas.
- Preserve the existing layer order of the bookshelf, notice board, cabinet, employee, and counter.
- Ensure that accessories remain correctly positioned in responsive layouts.
- Preserve the pixel-art appearance. Do not blur, unnecessarily redraw, or distort the assets.

The goal is not to fill the counter with random objects. It should look like a functional document-review workstation.

---

## 5. Employees Must Place Their Documents on the Counter and Take Them When Leaving

This is an important visual improvement.

Currently, the employee:
1. Walks onto the screen when a new case begins.
2. Waits at the counter while the player handles the case.
3. Walks off-screen after the case is completed.

Preserve this existing animation flow and integrate document movement into it.

### When an employee arrives

- The employee should appear to carry a clipboard, paper, or suitable document object while walking toward the counter.
- Prefer an existing asset such as `assets/office/clipboard.png`, but inspect other suitable document assets as well.
- Once the employee reaches their position, the document should appear to be placed on the center of the counter.
- The document must be clearly visible on the counter surface.
- Its size must be appropriate relative to the character and desk.

### While the employee is waiting

- The document must remain on the counter.
- It should stay visible while the player reviews the case.
- It must not overlap fixed desk accessories such as the lamp or telephone.
- It must not cover the employee's face or body.

### When the employee leaves

- Once the case is completed, the employee should leave using the existing `walkOut` animation.
- The document must not disappear abruptly or remain on the counter after the employee has left.
- Animate the document so that it appears to be picked up and carried away by the employee.
- Synchronize its movement with the direction and duration of the existing `walkOut` animation.
- Once the employee has completely left the screen, the document should also be removed.
- Before the next employee arrives, make sure the previous employee's document has been cleared.

### Technical implementation

The existing character animation uses the following mechanisms in `game.js`:

- `personState`
- `setPersonAnim()`
- `animationLoop()`
- `walkIn`
- `walkOut`

Requirements:

- Do not rewrite or break the existing Canvas-based character animation.
- You may use a separate DOM layer for the document or another lightweight visual layer compatible with the current implementation.
- Synchronize document movement with the employee's `offsetX` or existing animation progress.
- Ensure that no previous document remains when a new employee arrives.
- Handle `prefers-reduced-motion` appropriately for document transitions.
- If an animation is interrupted, the game is paused, or cases transition quickly, keep the visual state consistent.
- If the employee animation stops in the pause menu, the document animation must stop as well.
- Prevent visual overlap between the previous employee's cleanup and the next employee's arrival.

---

## 6. Expected Visual Result

The final counter area should communicate the following sequence naturally:

1. An employee walks toward the counter.
2. The employee appears to place their document on the center of the desk.
3. The document remains on the counter while the player reviews the case.
4. When the case is completed, the employee takes the document and walks away.
5. Fixed accessories such as a desk lamp, telephone, and small office objects create a believable workstation atmosphere.

Integrate these changes naturally into the existing screen design. New animations must not interfere with character movement or case-transition timing.

---

## 7. Testing and Verification

Run the following checks after implementation.

### Work-time tests

- Opening a document for the first time deducts 3 work units.
- Reopening the same document does not deduct any work time.
- Changing the language does not trigger another reading charge.
- Opening additional evidence for the first time applies the reading cost.
- Additional evidence evaluation costs 5 work units only once.
- Daily scan credits reset to 2.
- Requesting a coordinator hint deducts 3 work units.
- Making a decision costs 10 work units when sufficient time is available.
- When work time reaches zero, the player can still read mandatory documents and make a decision.
- Work time never becomes negative.
- The end-of-day flow works correctly after the active case is completed.

### Scenario tests

- The content and correct decisions of all nine existing scenarios remain unchanged.
- K4/K5/K6 labels are preserved.
- Existing additional-evidence requirements remain unchanged.
- The new scenario standard is compatible with the existing data structure.
- Turkish and English content remain consistent.

### Visual tests

- Desk accessories match the counter perspective.
- There is sufficient space in the center for employee documents.
- The document appears on the counter when an employee arrives.
- The document leaves with the employee.
- No previous document remains when the next employee arrives.
- Pause and reduced-motion behavior remain functional.
- Desk accessories do not overlap on smaller screens.

---

## 8. Documentation

- Update the resource-management and gameplay descriptions in `README.md` to reflect the new mechanics.
- Briefly document the content standard for adding new cases.
- Follow `AGENTS.md` instructions regarding prompt history. If required, add a concise summary of this implementation to `PROMPTS.md`.
- Verify that the existing scenarios and scoring system have not been unintentionally modified.

---

## Final Constraints

- Do not modify the scoring system.
- Do not arbitrarily rewrite the content of the existing nine scenarios.
- Keep the educational focus on K4/K5/K6 and TMMi v2.0 / TAMAR.
- Do not rewrite the existing character animation system.
- Prefer existing visual assets over generating new ones.
- Do not introduce unnecessary UI elements or complicated animation systems.
- Do not create visual-only elements that appear functional but have no actual behavior.
- After implementation, report:
  - Which files were modified.
  - Which resource costs were updated.
  - How the daily work-time balance was calculated.
  - Which tests were performed and their results.
  - Any remaining issues or unverified content references.
- **Tarih / araç/model:** 2026-12-23 (Europe/Istanbul); Antigravity (Gemini Carbon).
- **AI Özeti:** Mesai ve tarama kaynak ekonomisi yeniden dengelendi (2 tarama kredisi, 3 birim ilk belge okuma, 0 birim tekrar okuma, 5 birim tek seferlik ek kanıt değerlendirme, 3 birim ipucu, 14 birim tarama, 10 birim karar ve sıfır mesaide kilitlenmeme koruması). Mevcut spin şeritlerinden ön cepheli 5 piksel-art banko görseli (`counter_lamp`, `counter_notes`, `counter_phone`, `counter_pen_cup`, `counter_clipboard`) çıkarılıp vezne bankosuna yerleştirildi ve çalışanın belge getirip/bırakıp/götürme animasyonu `personState` ile senkronize edildi. K4/K5/K6 yeni vaka standardı ve günlük mesai denge tablosu `README.md` ve `i18n.js` içinde belgelendi; mevcut 9 senaryo ve puanlama sistemi korundu.


- **Kullanıcı promptu (aynen):**

# Test Office – Follow-up Improvements: Desk Lamp, Evidence Reading, Workload Balance, and Review Notes

Please inspect the latest project implementation and apply the following corrections. Preserve the existing architecture, visual style, game mechanics, and localization system. Do not make unrelated changes.

## 1. Enlarge the Desk Lamp

The desk lamp added to the counter is currently too small.

- Increase its size moderately so it is more noticeable and visually balanced with the desk telephone and other accessories.
- Preserve its pixel-art appearance and original aspect ratio.
- Keep it positioned naturally on the counter surface.
- Make sure it does not overlap the employee's documents or the central document placement area.
- Check its appearance at different screen sizes.

Do not unnecessarily resize the other desk accessories.

## 2. Remove the Separate Additional Evidence Evaluation Action

The current implementation includes an action similar to:

`Evaluate Additional Evidence (-5 Time)`

I did not request this interaction. Remove it completely.

Additional evidence must work exactly like every other document in the game.

### Required behavior

- When the player uses the Scanner, the additional evidence is retrieved and added to the available document cards.
- The additional evidence appears alongside the other documents.
- The player clicks its card to open and read it, just like any other document.
- Its first opening costs the same amount of work time as opening any other document.
- Reopening it later must be free.
- There must be no separate evaluation button, evaluation confirmation, evaluation state, or additional 5-unit evaluation charge.
- Remove any UI labels, notifications, tooltips, or documentation referring to a separate evidence evaluation action.

The entire additional-evidence workflow should be:

**Scan → Additional evidence appears → Open and read → Use the information to make a decision.**

Do not introduce another step between reading the evidence and making a decision.

Preserve the existing Scanner cost and scan-credit behavior unless a change is explicitly required by the work-time balancing section below.

## 3. Increase the Daily Case Count to Four

The daily workload is currently too small. Increase the number of cases from 3 to **4 cases per day**.

The game currently has three days. Preserve this structure:

- Day 1: 4 cases
- Day 2: 4 cases
- Day 3: 4 cases

This means the game should contain 12 cases in total.

### Scenario requirements

- Preserve all existing nine cases, including their claims, documents, correct decisions, explanations, and educational references.
- Add one new case to each day.
- Each new case must fit the educational scope of the day.
- Day 1 and Day 2 should remain focused on the relevant K4/K5 topics.
- Day 3 should remain focused on K6 and TAMAR.
- Follow the existing scenario data structure in `i18n.js`.
- Provide consistent Turkish and English content.
- New cases must contain realistic documents and evidence that allow the player to make a justified decision.
- Do not create filler cases just to increase the case count.

Update all relevant UI elements and progression logic to reflect four cases per day, including:
- Current case indicators (e.g. `DOSYA 2 / 4`).
- Daily progress indicators.
- Route/progression cards.
- End-of-day summaries.
- Case completion calculations.
- Any other hardcoded references to three daily cases.

Make sure no part of the interface still incorrectly displays a daily total of three.

## 4. Rebalance Work Time for Four Cases

The current 100 work-time units are still too generous. Even after increasing the workload, the player should not be able to perform every optional action without considering the consequences.

Keep the daily work-time allowance at **100**, but adjust the costs to create meaningful resource management.

Use the following initial balancing values:

| Action | Work-time cost |
|---|---:|
| Opening a document for the first time | 3 |
| Reopening an already opened document | 0 |
| Coordinator hint request | 6 |
| Scanner operation | 12 |
| Making a case decision | 8 |
| Separate additional evidence evaluation | Removed |

Daily scan credits should remain at 2.

### Balancing goals

The player must be able to complete all four cases in a day through careful resource management.

However:
- Calling the coordinator repeatedly should make it difficult to finish the day.
- Using unnecessary Scanner operations should create a meaningful resource cost.
- Opening every document for the first time should consume work time.
- Reopening previously read documents should always be free.
- Making decisions should consume work time.
- Players should have to decide when additional evidence is actually necessary.

### Calculate the actual daily costs

Do not simply apply the table without checking the resulting balance.

Calculate the expected work-time consumption for each of the three days using the actual four cases and their document counts.

Include:
- First-time reading costs for all initial documents.
- First-time reading costs for scanned additional evidence.
- Scanner operation costs.
- Decision costs for all four cases.
- Optional coordinator requests.

Use these calculations to verify that:

1. A player who reads the necessary documents, makes all four decisions, and uses only genuinely necessary scans can complete the day.
2. A player who repeatedly requests coordinator hints or performs unnecessary scans can run out of work time.
3. Running out of work time never prevents the player from finishing the currently active case.
4. The balance is reasonably consistent across all three days.

The target is a meaningful distinction between careful and wasteful play. Do not make the game impossible to complete through normal, sensible decisions.

If the actual document counts or scan requirements make the proposed costs unbalanced, adjust the costs slightly and explain why. Do not increase the daily work-time allowance above 100.

### Important: Work-time exhaustion behavior

Preserve the previously requested safety rules:

- Mandatory documents must remain accessible even if work time reaches zero.
- Previously opened documents must always be free to reopen.
- The player must still be able to make a decision on the active case.
- Work time must never become negative.
- Do not trigger the end-of-day screen while the player is still handling an unfinished case.
- Complete the current case before transitioning to the end-of-day flow.

Do not modify the scoring system. Existing score values and score calculations must remain unchanged.

## 5. Preserve Review Notes When Cases Are Archived or Returned

There is an issue with the notes written through the **Review Note** feature.

When the player writes a note for a case and then sends that case to either the Archive or the Return Tray, the note must remain associated with that case.

### Required behavior

- A note written for a case must be saved in that case's state.
- When the player approves a case and sends it to the Archive, the note must be included in the archived case record.
- When the player returns a case and sends it to the Return Tray, the note must also be included in the returned case record.
- The note must appear directly under the relevant case information in the Archive or Return Tray details.
- If the player did not write a note, do not display an empty or misleading note section.
- Notes must remain associated with the correct case even after several cases have been completed.
- Notes must not accidentally appear under another employee's case.
- Preserve the note's original content, language, and formatting as much as the current UI supports.

### Display example

**Case information**
- Employee: Sam
- Case: Load & Reliability
- Decision: Approved
- Date: 26 November

**Review Note**

[The note written by the player]

Place the note below the case information, not in a separate unrelated interface.

Make sure the same behavior works for both the Archive and Return Tray.

Also verify that notes remain available when reopening archived or returned case details.

## 6. Testing and Verification

After implementation, verify the following:

### Desk
- The desk lamp is visibly larger.
- It still matches the pixel-art style.
- It does not overlap the document placement area or other accessories.

### Additional evidence
- Scanner retrieves the additional evidence.
- Additional evidence appears as a normal document card.
- Opening it for the first time has the standard document reading cost.
- Reopening it is free.
- No separate evaluation action or evaluation cost remains anywhere in the interface or code.

### Daily workload
- Each day contains exactly four cases.
- There are 12 cases in total.
- All existing nine cases remain unchanged.
- The three new cases fit the educational scope.
- UI counters and progression indicators show the correct totals.
- Work-time calculations are checked against the actual document counts and scan requirements.
- Sensible play is completable, while wasteful resource usage can exhaust the daily allowance.

### Review notes
- Notes are saved with the correct case.
- Notes appear in the Archive after approval.
- Notes appear in the Return Tray after returning a case.
- Cases without notes do not show empty note sections.
- Notes do not get mixed up between different cases.

### Final constraints
- Do not modify the scoring system.
- Do not rewrite existing scenarios unnecessarily.
- Preserve the K4/K5/K6 and TMMi v2.0 / TAMAR educational focus.
- Preserve the existing character animations and employee document handover behavior.
- Keep Turkish and English localization consistent.
- Update `README.md` to reflect the new daily workload and resource costs.

After implementation, provide a concise report containing:
1. Files modified.
2. Final work-time costs.
3. Daily resource calculations for all three days.
4. The three new cases added and their educational topics.
5. How review notes are stored and displayed.
6. Tests performed and any remaining issues.
- **Tarih / araç/model:** 2026-12-24 (Europe/Istanbul); Antigravity (Gemini Carbon).
- **AI Özeti:** Banko lambası oran korunarak büyütüldü (`64×72` masaüstü / `48×54` mobil), ayrı ek kanıt değerlendirme adımı (`-5` süre, buton, durum ve metinler) tamamen kaldırıldı. Her güne K5/K6 uyumlu birer yeni vaka (`d1-c4`, `d2-c4`, `d3-c4`) eklenerek oyun günlük 4 / toplam 12 vakaya çıkarıldı, mesai maliyetleri yeniden dengelendi (`3/0/6/12/8`, günlük `100` mesai / `2` tarama kredisi) ve İnceleme Notları Arşiv / İade Tepsisi kayıtlarına eklenerek yalnızca dolu olduğunda ilgili vakanın altında gösterilecek şekilde korundu.
