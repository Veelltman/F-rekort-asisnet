/* Банк вопросов: правила и штрафы (trafikkregler og sanksjoner).
   Суммы штрафов — по ставкам forenklet forelegg с 15.02.2026. Они индексируются
   каждый год: если год сменился, сверь цифры с tryggeveier.no или lovdata.no. */

(function () {
  "use strict";

  function q(id, prompt_no, prompt_ru, opts, explanation_no, explanation_ru, tip_ru) {
    return {
      id: "rules-" + id, topic: "rules", type: "single-choice",
      prompt_no, prompt_ru, image: null,
      options: opts.map((o, i) => ({ text_no: o[0], text_ru: o[1], correct: i === 0, why_no: o[2] || null, why_ru: o[3] || null })),
      explanation_no, explanation_ru, tip_ru
    };
  }

  /* Вопрос с несколькими правильными ответами (как «Velg alle riktige» на teoriprøven).
     Каждый вариант: [text_no, text_ru, correct(true/false), why_no, why_ru]. why — только у неверных. */
  function qm(id, prompt_no, prompt_ru, opts, explanation_no, explanation_ru, tip_ru) {
    return {
      id: "rules-" + id, topic: "rules", type: "multi-choice", multi: true,
      prompt_no, prompt_ru, image: null,
      options: opts.map(o => ({ text_no: o[0], text_ru: o[1], correct: !!o[2], why_no: o[3] || null, why_ru: o[4] || null })),
      explanation_no, explanation_ru, tip_ru
    };
  }

  window.QUESTION_DATA = window.QUESTION_DATA || {};
  window.QUESTION_DATA.rules = [

    /* ---------- Скорость ---------- */
    q("001", "Hva er den generelle fartsgrensen i tettbygd strøk i Norge?",
      "Какое общее ограничение скорости в населённом пункте в Норвегии?",
      [["50 km/t", "50 км/ч"], ["30 km/t", "30 км/ч", "30 km/t er en egen sone som må skiltes spesielt, ikke standardgrensen.", "30 км/ч — это отдельная зона со своим знаком, а не стандартный лимит."], ["60 km/t", "60 км/ч", "60 km/t finnes enkelte steder, men er ikke standardgrensen i tettbygd strøk uten skilt.", "60 км/ч встречается на некоторых участках, но это не базовый лимит в населённом пункте без знака."], ["80 km/t", "80 км/ч", "80 km/t gjelder utenfor tettbygd strøk, ikke inni den.", "80 км/ч — это лимит за пределами населённого пункта, а не внутри него."]],
      "Hvis det ikke er skiltet noe annet, er fartsgrensen 50 km/t i tettbygd strøk og 80 km/t utenfor.",
      "Если знаков нет — в населённом пункте 50 км/ч, за его пределами 80 км/ч.",
      "Запомни пару 50/80. Всё остальное (30, 60, 70, 90, 100, 110) всегда обозначено знаками."),

    q("002", "Hva er den generelle fartsgrensen utenfor tettbygd strøk?",
      "Какое общее ограничение скорости вне населённого пункта?",
      [["80 km/t", "80 км/ч"], ["90 km/t", "90 км/ч", "90 km/t finnes ikke som generell fartsgrense i Norge, bare skiltet enkelte steder.", "90 км/ч не существует как общий лимит в Норвегии — только как отдельный знак на некоторых участках."], ["100 km/t", "100 км/ч", "100 km/t er en skiltet grense på motorveg, ikke standardgrensen utenfor tettbygd strøk.", "100 км/ч — это лимит на автомагистрали по знаку, а не базовый лимит вне населённого пункта."], ["70 km/t", "70 км/ч", "70 km/t er lavere enn standardgrensen og gjelder bare der det er skiltet spesielt.", "70 км/ч ниже стандартного лимита и действует только там, где стоит такой знак."]],
      "Utenfor tettbygd strøk er den generelle fartsgrensen 80 km/t. Motorveger har egne skilt, ofte 100 eller 110.",
      "Вне населённого пункта общее ограничение 80 км/ч. На автомагистралях стоят свои знаки, обычно 100 или 110.",
      "Даже если дорога широкая и пустая, без знака выше 80 ехать нельзя."),

    q("003", "Du kjører 26 km/t over fartsgrensen i en 60-sone. Hva risikerer du?",
      "Ты превысил скорость на 26 км/ч в зоне 60. Чем это грозит?",
      [["Tap av førerkort", "Лишением прав"], ["Bare et gebyr", "Только штрафом", "Ved så stort avvik holder det ikke med bare gebyr, du mister også førerkortet.", "При таком большом превышении одним штрафом не отделаешься — заберут ещё и права."], ["Én prikk", "Одним баллом", "Fartsovertredelser gir ikke 1 prikk: små gir bare bot, større gir 2 eller 3 prikker, og 26 km/t over i en 60-sone gir tap av førerkortet.", "За скорость одного балла не дают: за небольшое превышение — только штраф, за большее — 2 или 3 балла, а +26 км/ч в зоне 60 — лишение прав."], ["Ingenting hvis vegen var tom", "Ничем, если дорога была пустая", "Fartsgrensen gjelder uansett trafikkmengde, det finnes ikke noe unntak for tom veg.", "Ограничение скорости действует независимо от трафика — исключения для пустой дороги нет."]],
      "Tapsforskriften § 2-2: der fartsgrensen er 60 km/t eller lavere, mister du normalt førerkortet ved 26 km/t eller mer over grensen. Ved 70 og 80 er terskelen 36 km/t over, og på motorveg med 100 eller 110 er den 41 km/t over.",
      "Tapsforskriften § 2-2: где ограничение 60 и ниже, права обычно отбирают при превышении на 26 км/ч и более. При 70 и 80 порог — 36 км/ч, на автомагистрали со 100 или 110 — 41 км/ч.",
      "В зоне 30 превышение на 26 (то есть 56 км/ч) — уже лишение. Низкие зоны особенно опасны для прав."),

    q("004", "Hva er forelegget for å kjøre 10 km/t for fort i en 50-sone (2026)?",
      "Какой штраф за превышение на 10 км/ч в зоне 50 (2026)?",
      [["3 350 kr", "3 350 крон"], ["1 250 kr", "1 250 крон", "1 250 kr er satsen for inntil 5 km/t over, ikke 10 km/t.", "1 250 крон — это ставка за превышение до 5 км/ч, а не за 10."], ["5 950 kr", "5 950 крон", "5 950 kr gjelder ved 15 km/t over, ikke 10.", "5 950 крон — это за превышение на 15 км/ч, а не на 10."], ["Ingen bot under 15 km/t over", "Штрафа нет, если меньше 15 км/ч", "Boten gjelder fra første km/t over grensen, det finnes ingen nedre terskel på 15.", "Штраф начинается уже с первого км/ч превышения — никакого порога в 15 км/ч нет."]],
      "Satser 2026 der fartsgrensen er 60 eller lavere: til og med 5 over = 1 250 kr, 10 over = 3 350 kr, 15 over = 5 950 kr og 2 prikker, 20 over = 8 650 kr og 3 prikker, 25 over = 13 450 kr og 3 prikker.",
      "Ставки 2026 в зонах 60 и ниже: до 5 км/ч сверх — 1 250 kr, до 10 — 3 350 kr, до 15 — 5 950 kr и 2 балла, до 20 — 8 650 kr и 3 балла, до 25 — 13 450 kr и 3 балла.",
      "Уже с +11 км/ч в городе идут баллы. «Чуть-чуть быстрее» в Норвегии стоит тысячи крон."),

    q("005", "Fra hvor mange km/t over fartsgrensen får du prikker i en 50-sone?",
      "С какого превышения в зоне 50 начисляются штрафные баллы?",
      [["Fra 11 km/t over", "С 11 км/ч сверх лимита"], ["Fra 5 km/t over", "С 5 км/ч", "Ved 5 km/t over får du bare gebyr, prikker starter fra 11 km/t over.", "При превышении на 5 км/ч — только денежный штраф, баллы начинаются с 11 км/ч."], ["Fra 21 km/t over", "С 21 км/ч", "21 km/t over gir 3 prikker, men prikkene begynner tidligere, fra 11.", "21 км/ч сверх — это уже 3 балла, но баллы начинаются раньше, с 11 км/ч."], ["Fart gir aldri prikker", "За скорость баллов не дают", "Fartsovertredelser er tvert imot en av de vanligste årsakene til prikker.", "Наоборот, превышение скорости — одна из самых частых причин получения баллов."]],
      "I 60-sone eller lavere: 11–15 over gir 2 prikker, 16 og mer gir 3 prikker. I 70-sone eller høyere: 16–20 over gir 2 prikker, 21 og mer gir 3.",
      "В зонах 60 и ниже: превышение на 11–15 даёт 2 балла, на 16 и больше — 3. В зонах 70 и выше: 16–20 даёт 2 балла, 21 и больше — 3.",
      "В городе баллы начинаются раньше, чем на трассе. Логика: рядом пешеходы."),

    q("006", "Hvor fort kan du kjøre i et gatetun?",
      "С какой скоростью можно ехать в жилой зоне (gatetun)?",
      [["Gangfart, det vil si like fort som en som går (rundt 5–6 km/t)", "Скорость пешехода — как идущий человек (около 5–6 км/ч)"], ["30 km/t, som i en vanlig boligsone, så lenge det ikke er barn ute og leker", "30 км/ч, как в обычной жилой зоне, если рядом не играют дети", "30 km/t er en vanlig soneskilt-grense, men i gatetun gjelder gangfart, ikke 30.", "30 км/ч — типичный лимит по знаку зоны, но в gatetun действует скорость пешехода, а не 30."], ["20 km/t", "20 км/ч", "20 km/t er fortsatt for fort for et gatetun, der farten skal tilsvare gange.", "20 км/ч всё ещё слишком быстро для gatetun — там скорость должна быть как у пешехода."], ["50 km/t hvis ingen barn er ute", "50 км/ч, если детей нет", "Regelen gjelder uansett om barn er synlige der og da, gatetun har alltid gangfart.", "Правило действует независимо от того, видны ли дети рядом — в gatetun всегда скорость пешехода."]],
      "I gatetun skal du kjøre i gangfart og vike for gående. Gående kan bruke hele gaten.",
      "В gatetun едешь со скоростью пешехода и уступаешь пешеходам. Они могут ходить по всей улице.",
      "Gatetun и gågate: ты гость на территории пешеходов."),

    /* ---------- Алкоголь, телефон, внимание ---------- */
    q("007", "Hva er promillegrensen for bilførere i Norge?",
      "Какой допустимый уровень алкоголя в крови для водителя в Норвегии?",
      [["0,2 promille", "0,2 промилле"], ["0,5 promille", "0,5 промилле", "0,5 er grensen i mange andre land, men i Norge er den lavere, 0,2.", "0,5 — лимит во многих других странах, но в Норвегии он ниже — 0,2."], ["0,8 promille", "0,8 промилле", "0,8 er fire ganger den norske grensen på 0,2. Over 0,5 promille mister du førerkortet og risikerer fengsel, ikke bare bot.", "0,8 — это в четыре раза выше норвежского лимита 0,2. Свыше 0,5 промилле лишают прав и грозит тюремный срок (условный или реальный), а не только штраф."], ["0,0 promille", "0,0 промилле", "Grensen er ikke null, den er 0,2 promille.", "Лимит не нулевой, а 0,2 промилле."]],
      "Promillegrensen er 0,2. I praksis betyr det at du ikke skal drikke alkohol i det hele tatt før du kjører.",
      "Допустимый предел 0,2 промилле. На практике это означает: перед вождением не пить вообще.",
      "0,2 — одно из самых строгих ограничений в Европе. Одна кружка пива уже риск потерять права."),

    q("008", "Du drakk mye i går kveld. Kan du kjøre til jobb klokka 7 neste morgen?",
      "Ты много выпил вчера вечером. Можно ли ехать на работу в 7 утра?",
      [["Ikke sikkert: kroppen bryter ned omtrent 0,1–0,15 promille i timen", "Не факт: организм выводит примерно 0,1–0,15 промилле в час"], ["Ja, etter søvn er alkoholen borte", "Да, после сна алкоголь выходит", "Søvn i seg selv bryter ikke ned alkohol raskere, det er bare tiden som teller.", "Сон сам по себе не ускоряет распад алкоголя, важно только количество прошедшего времени."], ["Ja, hvis du spiser frokost", "Да, если позавтракать", "Mat kan bremse opptaket før du drikker, men fjerner ikke alkoholen som allerede er i blodet.", "Еда может замедлить всасывание до того, как выпьешь, но не убирает уже попавший в кровь алкоголь."], ["Ja, to kopper sterk kaffe og en dusj nøytraliserer alkoholen i blodet", "Да, две чашки крепкого кофе и душ нейтрализуют алкоголь в крови", "Kaffe gjør deg bare mer våken, det påvirker ikke promillen i det hele tatt.", "Кофе лишь бодрит, на промилле в крови он никак не влияет."]],
      "Etter en fuktig kveld kan du fortsatt ha promille neste morgen. Verken søvn, kaffe eller mat gjør deg edru raskere.",
      "После обильного вечера утром в крови ещё может быть алкоголь. Ни сон, ни кофе, ни еда не ускоряют отрезвление.",
      "«Dagen derpå»-kjøring — частая причина лишения прав. Если сомневаешься, не садись за руль."),

    q("009", "Hva skjer hvis du bruker håndholdt mobiltelefon under kjøring (2026)?",
      "Что будет за использование мобильного телефона в руке во время вождения (2026)?",
      [["10 750 kr i gebyr og 3 prikker", "Штраф 10 750 крон и 3 балла"], ["Bare en advarsel første gang", "Только предупреждение в первый раз", "Det finnes ikke noe unntak for første gang, boten gjelder fra første brudd.", "Никакого исключения для первого раза нет — штраф действует сразу."], ["Ingenting hvis bilen står i kø", "Ничего, если стоишь в пробке", "Regelen gjelder også i kø, bilen trenger ikke bevege seg for at det skal telle som brudd.", "Правило действует и в пробке — машине не обязательно двигаться, чтобы это считалось нарушением."], ["Gebyr, men ingen prikker", "Штраф без баллов", "Håndholdt mobilbruk gir både gebyr og 3 prikker samtidig.", "За телефон в руке дают и штраф, и 3 балла одновременно."]],
      "Håndholdt mobilbruk koster 10 750 kr og 3 prikker. Gjelder også i kø og ved rødt lys. Det er håndholdt bruk som er forbudt: bruk handsfree, og sett telefonen i en holder hvis du må trykke på den.",
      "Телефон в руке — 10 750 крон и 3 балла. Действует и в пробке, и на красном. Запрещён именно телефон в руке: пользуйся hands-free, а если нужно нажать на экран — телефон должен стоять в держателе.",
      "Телефон в держателе с hands-free — ок. В руке — нет, даже «просто посмотреть карту»."),

    q("010", "Hva er forelegget for å kjøre på rødt lys (2026)?",
      "Какой штраф за проезд на красный (2026)?",
      [["10 750 kr og 3 prikker", "10 750 крон и 3 балла"], ["4 100 kr", "4 100 крон", "4 100 kr er satsen for manglende lys, ikke for kjøring på rødt lys.", "4 100 крон — это ставка за отсутствие света, а не за проезд на красный."], ["1 250 kr og 1 prikk", "1 250 крон и 1 балл", "1 250 kr er satsen for inntil 5 km/t for fort, og den gir ingen prikker. Rødt lys gir 10 750 kr og 3 prikker.", "1 250 крон — это штраф за превышение до 5 км/ч, и баллов за него нет. Красный свет — 10 750 крон и 3 балла."], ["Bare prikker, ingen bot", "Только баллы, без штрафа", "Overtredelsen gir alltid både gebyr og prikker samtidig, ikke bare det ene.", "Нарушение всегда даёт и штраф, и баллы вместе, а не что-то одно."]],
      "Kjøring på rødt lys, brudd på vikeplikt, ulovlig forbikjøring og for kort avstand koster alle 10 750 kr og 3 prikker.",
      "Проезд на красный, невыполнение обязанности уступить, незаконный обгон и слишком короткая дистанция — по 10 750 крон и 3 балла каждый.",
      "Четыре нарушения «по 10 750 и 3 балла»: красный, vikeplikt, обгон, дистанция. Два таких за два года у новичка — прощай, права."),

    q("011", "Hva er forelegget for å kjøre uten lys (2026)?",
      "Какой штраф за езду без света (2026)?",
      [["4 100 kr", "4 100 крон"], ["10 750 kr", "10 750 крон", "10 750 kr gjelder de groveste bruddene som rødt lys eller mobilbruk, ikke manglende lys.", "10 750 крон — это за самые серьёзные нарушения вроде красного света или телефона, не за отсутствие света."], ["1 250 kr", "1 250 крон", "1 250 kr er satsen for en liten fartsovertredelse, ikke for manglende lys.", "1 250 крон — это за небольшое превышение скорости, а не за отсутствие света."], ["Ingen bot om dagen", "Днём штрафа нет", "Lys er påbudt hele døgnet, også om dagen, så boten gjelder uansett tidspunkt.", "Свет обязателен круглосуточно, включая день, так что штраф действует в любое время."]],
      "Manglende eller feil bruk av lys koster 4 100 kr. Nærlys eller kjørelys er påbudt hele døgnet.",
      "Отсутствие или неправильное использование света — 4 100 крон. Ближний свет или ходовые огни обязательны круглосуточно.",
      "Проверь перед выездом: свет включён? Парковочных огней недостаточно."),

    q("012", "Må du kjøre med lys på om dagen i Norge?",
      "Нужно ли в Норвегии ездить днём с включённым светом?",
      [["Ja, alltid: nærlys eller kjørelys, også i dagslys", "Да, всегда: ближний свет или дневные ходовые огни, даже днём"], ["Nei, bare i mørket og når det er dårlig sikt, for eksempel tåke", "Нет, только в темноте и при плохой видимости, например в тумане", "Regelen gjelder hele døgnet, ikke bare når det er mørkt.", "Правило действует круглые сутки, а не только в темноте."], ["Bare om vinteren", "Только зимой", "Kravet gjelder hele året, ikke bare vintermånedene.", "Требование действует весь год, а не только зимой."], ["Bare utenfor byen", "Только за городом", "Lys er påbudt både i byen og utenfor, det er ingen forskjell.", "Свет обязателен и в городе, и за городом — разницы нет."]],
      "Trafikkreglene § 15 nr 1: under kjøring skal nærlys, fjernlys eller godkjent kjørelys alltid være på – hele døgnet, hele året.",
      "В Норвегии обязательно ехать с ближним светом или ходовыми огнями круглосуточно, круглый год.",
      "На экзамене это первое, на что смотрят при выезде."),

    q("013", "Når må du slå av fjernlyset?",
      "Когда нужно выключать дальний свет?",
      [["Ved møtende trafikk, bak en annen bil og der vegen er godt opplyst", "При встречном транспорте, позади другой машины и на освещённой дороге"], ["Bare i byen", "Только в городе", "Regelen handler om møtende trafikk og biler foran deg, ikke om by eller land.", "Правило касается встречного транспорта и машин впереди, а не города или сельской местности."], ["Aldri, fjernlys er tryggest og du bør ha det på så mye som mulig hele natten", "Никогда, дальний безопаснее всего, и его нужно держать включённым как можно больше всю ночь", "Fjernlys blender andre sjåfører og må slås av i flere situasjoner.", "Дальний свет слепит других водителей, и его нужно выключать в ряде ситуаций."], ["Bare når det regner", "Только в дождь", "Regn er ikke avgjørende, det viktige er møtende trafikk og biler foran deg.", "Дождь тут ни при чём — важно наличие встречных машин и машин впереди."]],
      "Fjernlys blender andre. Slå det av i god tid før møtende, når du ligger bak en bil, og på opplyst veg.",
      "Дальний свет слепит. Выключай заранее перед встречными, когда едешь за машиной и на освещённой дороге.",
      "Переключай на ближний, когда видишь фары встречного — не когда он уже рядом."),

    /* ---------- Баллы и права ---------- */
    q("014", "Hvor mange prikker fører til at du mister førerkortet?",
      "Сколько штрафных баллов приводят к лишению прав?",
      [["8 prikker i løpet av 3 år", "8 баллов за 3 года"], ["5 prikker i løpet av 1 år", "5 баллов за 1 год", "Både antallet og tidsrommet er feil, det korrekte er 8 prikker på 3 år.", "И число, и срок неверны — правильно 8 баллов за 3 года."], ["10 prikker i løpet av 5 år", "10 баллов за 5 лет", "Både antallet og tidsrommet er feil sammenlignet med den faktiske regelen.", "И количество, и срок здесь неверны по сравнению с реальным правилом."], ["12 prikker totalt", "12 баллов всего", "Det finnes ingen regel om et fast totaltall uten tidsbegrensning, prikkene telles over 3 år.", "Правила про фиксированное общее число без срока нет — баллы считаются за 3 года."]],
      "8 prikker på 3 år gir tap av førerkort i 6 måneder. Prikkene slettes 3 år etter at de ble registrert.",
      "8 баллов за 3 года — лишение прав на 6 месяцев. Баллы стираются через 3 года после регистрации.",
      "Для новичка это значит: два серьёзных нарушения (по 3 балла ×2) — и ты уже без прав."),

    q("015", "Hva er prøveperioden for nye førere?",
      "Что такое испытательный срок для новых водителей?",
      [["2 år: prikker telles dobbelt, og mister du førerkortet må du ta full prøve på nytt", "2 года: баллы удваиваются, при лишении прав экзамен сдаётся заново"], ["1 år uten spesielle regler", "1 год без особых правил", "Prøveperioden varer 2 år, ikke 1, og den har spesielle regler.", "Испытательный срок длится 2 года, а не 1, и у него есть особые правила."], ["5 år med lavere fartsgrense og ekstra kontroller av politiet i hele perioden, uten rett til å kjøre på motorveg", "5 лет с пониженным ограничением скорости и дополнительными проверками полиции, без права ездить по автомагистрали", "Perioden er 2 år, og særtrekket er dobbel prikkbelastning, ikke en egen fartsgrense.", "Срок — 2 года, и особенность в удвоенных баллах, а не в отдельном лимите скорости."], ["Det finnes ingen prøveperiode", "Испытательного срока нет", "Prøveperioden finnes definitivt og gjelder alle nye førere de første 2 årene.", "Испытательный срок точно существует и действует для всех новых водителей первые 2 года."]],
      "De første 2 årene er prøveperiode uansett alder. Hver overtredelse gir dobbelt antall prikker, og ved tap av førerkort må du ta både teori og oppkjøring på nytt.",
      "Первые 2 года — испытательный период независимо от возраста. Баллы за каждое нарушение удваиваются, а при лишении прав заново сдаёшь и теорию, и практику.",
      "Испытательный срок действует и для взрослых, кто получил права впервые. Первые два года — время быть особенно аккуратным."),

    q("016", "Hvor lenge mister du normalt førerkortet ved 8 prikker?",
      "На сколько обычно лишают прав при 8 баллах?",
      [["6 måneder", "6 месяцев"], ["1 måned", "1 месяц", "Tapet varer lenger enn én måned, standardperioden er 6 måneder.", "Лишение длится дольше месяца — стандартный срок 6 месяцев."], ["1 år", "1 год", "Ett år er lengre enn den vanlige perioden på 6 måneder.", "Год — это дольше обычного срока в 6 месяцев."], ["For alltid", "Навсегда", "Førerkortet inndras midlertidig, ikke for alltid, du kan ta det tilbake etter perioden.", "Права изымают на время, а не навсегда — их можно вернуть после срока."]],
      "Standard er 6 måneder. Prikker som er eldre enn 3 år teller ikke.",
      "Стандарт — 6 месяцев. Баллы старше 3 лет не считаются.",
      "6 месяцев без машины в Норвегии, где всё далеко, — серьёзно. Баллы стоит беречь."),

    /* ---------- Ремни, дети, оборудование ---------- */
    q("017", "Barn under hvilken høyde må bruke godkjent barnesikring i bil?",
      "Дети ниже какого роста должны использовать специальное детское кресло или бустер?",
      [["135 cm", "135 см"], ["120 cm", "120 см", "Grensen er høyere enn 120 cm, den riktige høyden er 135 cm.", "Порог выше 120 см — правильная цифра 135 см."], ["150 cm", "150 см", "150 cm er høyere enn den faktiske grensen på 135 cm.", "150 см выше реального порога в 135 см."], ["100 cm", "100 см", "100 cm er lavere enn den faktiske grensen, mange barn over denne høyden trenger fortsatt sikring.", "100 см ниже реального порога — многие дети выше этого роста всё равно должны сидеть в кресле."]],
      "Barn under 135 cm skal bruke godkjent sikringsutstyr. Føreren har ansvaret.",
      "Дети ростом до 135 см должны сидеть в одобренном кресле или бустере. Ответственность на водителе.",
      "Ответственность за непристёгнутых детей несёт водитель, а не родитель-пассажир."),

    q("018", "Hvem har ansvaret for at passasjerer over 15 år bruker bilbelte?",
      "Кто отвечает за пристёгнутость пассажиров старше 15 лет?",
      [["Passasjeren selv", "Сам пассажир"], ["Føreren", "Водитель", "Føreren har ansvar for passasjerer under 15 år, ikke for voksne passasjerer.", "Водитель отвечает за пассажиров младше 15 лет, а не за взрослых."], ["Bileieren", "Владелец машины", "Eierskap til bilen har ingenting med belteplikten å gjøre.", "Владение машиной вообще не связано с обязанностью пристёгиваться."], ["Ingen, det er frivillig", "Никто, это добровольно", "Bruk av bilbelte er lovpålagt for alle, ikke frivillig.", "Ремень безопасности обязателен по закону для всех, это не добровольно."]],
      "Passasjerer over 15 år er selv ansvarlige for å bruke belte. For barn under 15 år er det føreren som har ansvaret.",
      "Пассажиры старше 15 лет сами отвечают за ремень. За детей младше 15 отвечает водитель.",
      "Граница 15 лет — важная деталь на теории."),

    q("019", "Hvilket utstyr er påbudt å ha i bilen?",
      "Какое оборудование обязательно должно быть в машине?",
      [["Varseltrekant og refleksvest", "Знак аварийной остановки и светоотражающий жилет"], ["Brannslukker, som skal ligge innen rekkevidde for føreren", "Огнетушитель, который должен лежать в пределах досягаемости водителя", "Brannslukker anbefales, men er ikke lovpålagt i en vanlig personbil.", "Огнетушитель рекомендуется, но по закону не обязателен для обычной легковушки."], ["Førstehjelpsskrin", "Аптечка", "Førstehjelpsskrin er en god idé, men ikke et lovkrav i Norge.", "Аптечка — хорошая идея, но по норвежским законам не требуется."], ["Reservehjul", "Запасное колесо", "Reservehjul er ikke påbudt, mange biler har i stedet et reparasjonssett.", "Запасное колесо не обязательно — во многих машинах вместо него ремкомплект."]],
      "Varseltrekant er påbudt, og refleksvest skal ligge lett tilgjengelig for føreren. Førstehjelpsskrin og brannslukker anbefales, men er ikke påbudt i personbil.",
      "Знак аварийной остановки обязателен, жилет должен лежать в зоне досягаемости водителя. Аптечка и огнетушитель рекомендуются, но для легковых не обязательны.",
      "Жилет — в салоне, не в багажнике: надеть его нужно до того, как выйдешь на дорогу."),

    q("020", "Hvor langt bak bilen skal varseltrekanten settes ved nødstans på landeveg?",
      "На каком расстоянии позади машины ставить знак аварийной остановки при вынужденной остановке на загородной дороге?",
      [["I god avstand, om mulig minst 150 meter", "На хорошем расстоянии, по возможности не менее 150 м"], ["10 meter", "10 метров", "10 meter er alt for kort. Forskriften sier i god avstand, om mulig minst 150 meter.", "10 м — слишком мало. Предписание требует хорошего расстояния, по возможности не менее 150 м."], ["30 meter", "30 метров", "30 meter gir ikke andre tid til å reagere i høy fart. Kravet er om mulig minst 150 meter.", "30 м не дают другим времени среагировать на скорости. Требование — по возможности не менее 150 м."], ["Rett bak bilen, slik at andre ser at den står der", "Прямо за машиной, чтобы другие видели, что она там стоит", "Rett bak bilen ser ingen trekanten i tide. Den skal stå i god avstand, om mulig minst 150 meter.", "Прямо за машиной треугольник никто не увидит вовремя. Он должен стоять далеко, по возможности не менее 150 м."]],
      "Forskrift om bruk av kjøretøy § 1-6: varseltrekanten skal plasseres i god avstand, om mulig minst 150 meter fra kjøretøyet, slik at andre kjørende ser den i tide. Sett på nødblink og ta på refleksvest først.",
      "Forskrift om bruk av kjøretøy § 1-6: треугольник ставят на хорошем расстоянии, по возможности не менее 150 м от машины, чтобы другие увидели его вовремя. Сначала аварийка и жилет.",
      "Порядок: аварийка → жилет → треугольник (150 м) → сам за отбойник."),

    /* ---------- Шины ---------- */
    q("021", "Hva er minste tillatte mønsterdybde på dekk om vinteren?",
      "Какая минимальная глубина протектора шин зимой?",
      [["3 mm", "3 мм"], ["1,6 mm", "1,6 мм", "1,6 mm er minstekravet om sommeren, om vinteren er kravet høyere, 3 mm.", "1,6 мм — это минимум летом, зимой требование выше — 3 мм."], ["5 mm", "5 мм", "5 mm er mer enn det faktiske kravet på 3 mm.", "5 мм больше реального требования в 3 мм."], ["2 mm", "2 мм", "2 mm er mindre enn vinterkravet på 3 mm.", "2 мм меньше зимнего требования в 3 мм."]],
      "I vinterperioden (1. november til og med første søndag etter 2. påskedag, i Nordland, Troms og Finnmark 16. oktober til 30. april) er kravet 3 mm. Ellers 1,6 mm.",
      "В зимний период (с 1 ноября по первое воскресенье после второго дня Пасхи, в Nordland, Troms и Finnmark с 16 октября по 30 апреля) требование 3 мм. В остальное время 1,6 мм.",
      "Зима 3 мм, лето 1,6 мм. Новая шина имеет около 8 мм."),

    q("022", "Når er det lov å bruke piggdekk i Sør-Norge?",
      "Когда разрешены шипованные шины на юге Норвегии?",
      [["Fra 1. november til og med første søndag etter 2. påskedag", "С 1 ноября до первого воскресенья после второго дня Пасхи включительно"], ["Fra 1. oktober til 1. mai i hele landet, uansett hvor du bor", "С 1 октября до 1 мая по всей стране, где бы ты ни жил", "Datoene er feil, piggdekk-perioden i Sør-Norge starter 1. november, ikke 1. oktober.", "Даты неверны, период шипов на юге начинается 1 ноября, а не 1 октября."], ["Hele året", "Круглый год", "Piggdekk er forbudt fra første mandag etter 2. påskedag til 31. oktober, med mindre føret krever det.", "Шипы запрещены с первого понедельника после второго дня Пасхи до 31 октября, если только этого не требуют дорожные условия."], ["Fra 1. desember til 1. mars", "С 1 декабря до 1 марта", "Perioden starter tidligere, fra 1. november, og varer til søndagen etter 2. påskedag, ikke til 1. mars.", "Период начинается раньше, с 1 ноября, и длится до воскресенья после второго дня Пасхи, а не до 1 марта."]],
      "Forskrift om bruk av kjøretøy § 1-4: piggdekk må ikke brukes fra og med første mandag etter 2. påskedag til og med 31. oktober, om ikke føreforholdene gjør det nødvendig. I Nordland, Troms og Finnmark er forbudsperioden 1. mai til 15. oktober.",
      "Forskrift om bruk av kjøretøy § 1-4: шипы нельзя использовать с первого понедельника после второго дня Пасхи по 31 октября, если этого не требуют дорожные условия. В Nordland, Troms и Finnmark запрет — с 1 мая по 15 октября.",
      "В Oslo, Bergen и Trondheim за шипы платят piggdekkgebyr: дневной билет или сезонный абонемент. Stavanger и Kristiansand отменили сбор в 2023 году."),

    q("023", "Er det påbudt med vinterdekk på personbil?",
      "Обязательны ли зимние шины на легковом автомобиле?",
      [["Nei, men dekkene må passe føret, og om vinteren kreves minst 3 mm mønster", "Нет, но шины должны соответствовать условиям, зимой минимум 3 мм протектора"], ["Ja, fra 1. november", "Да, с 1 ноября", "Det finnes ingen fast dato for påbudte vinterdekk på personbil, kravet er at dekkene passer føret.", "Фиксированной даты обязательных зимних шин для легковушки нет — требование в том, чтобы шины подходили условиям."], ["Ja, alltid piggdekk", "Да, всегда шипованные", "Piggdekk er ett av flere alternativer, ikke et krav, det finnes også gode piggfrie vinterdekk.", "Шипы — лишь один из вариантов, а не обязательное требование, есть и хорошие нешипованные зимние шины."], ["Nei, sommerdekk er alltid lov, uansett føre, så lenge de har minst 1,6 mm", "Нет, летние шины всегда разрешены, при любых условиях, если протектор не меньше 1,6 мм", "Sommerdekk er ikke alltid lov, de må passe føret, og på snø og is holder de ikke kravet.", "Летние шины не всегда разрешены — они должны подходить условиям, а на снегу и льду не соответствуют требованию."]],
      "Loven krever at dekkene er egnet for føret. Kjører du på sommerdekk på snø og is, kan du få gebyr og bli stoppet. For tunge kjøretøy er vinterdekk påbudt.",
      "Закон требует, чтобы шины подходили условиям. Езда на летних по снегу и льду — штраф и запрет продолжать движение. Для тяжёлых ТС зимние шины обязательны.",
      "Правило здравого смысла закреплено законом: на летних по льду ехать нельзя, даже если календарь ещё «летний»."),

    /* ---------- Остановка и парковка ---------- */
    q("024", "Hvor nær et gangfelt kan du parkere?",
      "Как близко к пешеходному переходу можно парковаться?",
      [["Ikke nærmere enn 5 meter foran gangfeltet", "Не ближе 5 м перед переходом"], ["Ikke nærmere enn 2 meter", "Не ближе 2 м", "2 meter er for lite, regelen krever minst 5 meter foran gangfeltet.", "2 м слишком мало, правило требует минимум 5 м перед переходом."], ["Rett inntil, hvis du ikke står på stripene", "Вплотную, если не на зебре", "Det holder ikke å unngå selve stripene, avstanden på 5 meter gjelder uansett.", "Недостаточно просто не стоять на самой зебре — требование в 5 м действует в любом случае."], ["Ikke nærmere enn 20 meter", "Не ближе 20 м", "20 meter er mer enn nødvendig, riktig avstand foran gangfeltet er 5 meter.", "20 м — больше, чем нужно, правильное расстояние перед переходом — 5 м."]],
      "Det er forbudt å stanse på gangfelt eller nærmere enn 5 meter foran det. Bak gangfeltet er det tillatt.",
      "Запрещено останавливаться на переходе или ближе 5 м перед ним. Позади перехода можно.",
      "5 м перед переходом — чтобы водители видели пешеходов. За переходом машина обзор не закрывает."),

    q("025", "Hvor nær et vegkryss er det forbudt å stanse?",
      "На каком расстоянии от перекрёстка запрещена остановка?",
      [["Nærmere enn 5 meter", "Ближе 5 метров"], ["Nærmere enn 10 meter", "Ближе 10 метров", "10 meter er mer enn det faktiske kravet, som er 5 meter fra krysset.", "10 м больше реального требования — оно составляет 5 м от перекрёстка."], ["Nærmere enn 15 meter", "Ближе 15 метров", "15 meter er langt mer enn den faktiske grensen på 5 meter.", "15 м намного больше реального порога в 5 м."], ["I krysset, men ikke ved siden", "На перекрёстке, но не рядом", "Forbudet gjelder ikke bare selve krysset, men også 5 meter rundt det.", "Запрет действует не только на самом перекрёстке, но и в радиусе 5 м вокруг него."]],
      "Det er forbudt å stanse i vegkryss eller nærmere enn 5 meter fra krysset, målt fra der fortauskanten begynner å runde.",
      "Запрещено останавливаться на перекрёстке или ближе 5 м от него, считая от начала закругления бордюра.",
      "Число 5 м повторяется: и от перекрёстка, и перед переходом."),

    q("026", "Hvor nær et busstopp-skilt er det forbudt å stanse?",
      "Как близко к знаку автобусной остановки запрещено останавливаться?",
      [["Nærmere enn 20 meter", "Ближе 20 метров"], ["Nærmere enn 5 meter", "Ближе 5 метров", "5 meter er for lite, kravet ved busstopp er 20 meter.", "5 м слишком мало, требование у автобусной остановки — 20 м."], ["Nærmere enn 50 meter", "Ближе 50 метров", "50 meter er mer enn det faktiske kravet på 20 meter.", "50 м больше реального требования в 20 м."], ["Nærmere enn 10 meter", "Ближе 10 метров", "10 meter er for lite, grensen ved holdeplass er 20 meter.", "10 м мало — у остановки предел 20 м."]],
      "Stans er forbudt nærmere enn 20 meter fra skilt for holdeplass for buss, drosje eller sporvogn. Unntak: kort av- eller påstigning er lov når det ikke hindrer buss, drosje eller sporvogn (trafikkreglene § 17 nr 1 h).",
      "Остановка запрещена ближе 20 м от знака остановки автобуса, такси или трамвая. Исключение: короткая посадка или высадка пассажира, если она не мешает автобусу, такси или трамваю (trafikkreglene § 17 nr 1 h).",
      "20 м — примерно 4 машины. Автобусу нужно место, чтобы подъехать к бордюру."),

    q("027", "Hva er forskjellen på «stans» og «parkering»?",
      "В чём разница между «stans» (остановка) и «parkering» (парковка)?",
      [["Stans er kortest mulig stopp for av- eller påstigning eller av- og pålessing; parkering er all annen hensetting", "Остановка (stans) — кратчайшая, для посадки/высадки людей или погрузки/выгрузки; парковка (parkering) — любое другое оставление машины"], ["Stans er under 5 minutter, parkering er over", "Остановка — меньше 5 минут, парковка — больше", "Skillet handler ikke om et bestemt tidspunkt som 5 minutter, men om formålet med stoppet.", "Разница не в конкретном времени вроде 5 минут, а в цели остановки."], ["Det er det samme", "Это одно и то же", "Begrepene har ulik juridisk betydning og ulike regler, de er ikke det samme.", "У этих понятий разное юридическое значение и разные правила — это не одно и то же."], ["Parkering er bare på P-plass", "Парковка — только на парковочной площадке", "Parkering kan skje hvor som helst du lovlig setter fra deg bilen, ikke bare på P-plass.", "Парковкой считается оставление машины где угодно по правилам, а не только на официальной стоянке."]],
      "Stans: kortvarig stopp for av- eller påstigning eller lasting. Parkering: enhver hensetting som ikke er stans, uansett om føreren sitter i bilen.",
      "Stans: кратковременная остановка для посадки, высадки или погрузки. Parkering: любое другое оставление машины, даже если водитель сидит внутри.",
      "Сидеть в машине и ждать друга 10 минут — это уже parkering, а не stans."),

    q("028", "Kan du parkere på venstre side av en toveis veg, mot kjøreretningen?",
      "Можно ли парковаться на левой стороне двусторонней дороги, против направления движения?",
      [["Ja, det er ikke forbudt i Norge, så lenge det ikke er til fare eller hinder", "Да, в Норвегии это не запрещено, если не создаёт опасности или помехи"], ["Nei, du må alltid parkere på høyre side i kjøreretningen, ellers får du bot og kan bli tauet", "Нет, всегда нужно парковаться справа по ходу движения, иначе штраф и эвакуация", "Trafikkreglene § 17 har ingen regel om høyre side. Mange andre land forbyr det, men ikke Norge.", "В Trafikkreglene § 17 нет правила про правую сторону. Во многих странах это запрещено, но не в Норвегии."], ["Bare i envegskjørt gate", "Только на односторонней улице", "Det er lov også på toveis veg. Envegskjøring er ikke et vilkår i norske regler.", "Разрешено и на двусторонней дороге. Одностороннее движение — не условие по норвежским правилам."], ["Bare om natten", "Только ночью", "Tidspunktet spiller ingen rolle. Det avgjørende er at bilen ikke står til fare eller hinder.", "Время суток не имеет значения. Важно только, чтобы машина не создавала опасности или помехи."]],
      "Norske trafikkregler forbyr ikke parkering mot kjøreretningen, og Parkeringsklagenemnda har slått fast at det ikke er ulovlig. Du må likevel krysse motgående felt inn og ut, så gjør det bare der det er trygt og oversiktlig, og følg skilt og de vanlige stansforbudene.",
      "Норвежские правила не запрещают парковку против направления движения, и Parkeringsklagenemnda подтвердила, что это законно. Но при въезде и выезде придётся пересекать встречную полосу — делай это только там, где безопасно и хороший обзор, и соблюдай знаки и обычные запреты остановки.",
      "Это одно из отличий Норвегии от Швеции и Дании: там парковка «против шерсти» запрещена, здесь — нет."),

    /* ---------- Обгон, дистанция, полосы ---------- */
    q("029", "Du nærmer deg et gangfelt. Bilen foran deg har bremset ned og skjuler en del av gangfeltet. Kan du kjøre forbi den?",
      "Ты подъезжаешь к пешеходному переходу. Машина впереди притормозила и закрывает часть перехода. Можно её обогнать?",
      [["Nei, det er forbudt å kjøre forbi et kjøretøy som hindrer sikten til gangfeltet", "Нет: запрещено обгонять машину, которая закрывает обзор перехода"],
       ["Ja, hvis jeg ikke ser noen fotgjengere", "Да, если я не вижу пешеходов", "Poenget er at du ikke kan se alt: bilen skjuler nettopp den delen av gangfeltet der en fotgjenger kan være.", "В том и дело, что всё ты не видишь: машина закрывает именно ту часть перехода, где может быть пешеход."],
       ["Ja, i 30-sone er farten så lav at det er greit å kjøre forbi, hvis jeg bremser litt ned", "Да, в зоне 30 скорость низкая, так что обгонять можно, если немного притормозить", "Fartsgrensen spiller ingen rolle: forbudet i § 12 nr 6 gjelder overalt der et kjøretøy skjuler gangfeltet.", "Ограничение скорости тут ни при чём: запрет из § 12 nr 6 действует везде, где машина закрывает переход."],
       ["Ja, hvis det er to kjørefelt i min retning", "Да, если в моём направлении две полосы", "Nettopp på veg med flere felt er faren størst: bilen som har stanset i nabofeltet, kan skjule en fotgjenger. Forbudet gjelder også der.", "Именно на дороге с несколькими полосами опаснее всего: остановившаяся в соседнем ряду машина может закрывать пешехода. Запрет действует и там."]],
      "Trafikkreglene § 12 nr 6: den som nærmer seg gangfelt, må ikke kjøre forbi kjøretøy eller sporvogn som hindrer noen del av sikten til gangfeltet.",
      "Trafikkreglene § 12 nr 6: подъезжая к переходу, нельзя обгонять машину или трамвай, которые закрывают хоть часть обзора перехода.",
      "Классический сценарий ДТП: сосед притормозил у зебры, ты обгоняешь — и сбиваешь пешехода."),

    q("030", "Hva er tresekundersregelen?",
      "Что такое правило трёх секунд?",
      [["Anbefalt minsteavstand til bilen foran: 3 sekunder", "Рекомендуемая минимальная дистанция до машины впереди: 3 секунды"], ["Du må stoppe i minst 3 sekunder ved stoppskilt før du kjører videre", "У знака STOP нужно стоять не меньше 3 секунд, прежде чем ехать дальше", "Tresekundersregelen handler om avstand til bilen foran, ikke om hvor lenge du skal stå ved et stoppskilt.", "Правило трёх секунд — про дистанцию до машины впереди, а не про время стояния у знака STOP."], ["Blinklys skal være på i 3 sekunder før sving", "Поворотник включать за 3 секунды до поворота", "Regelen handler ikke om blinklys, men om å måle avstanden til bilen foran deg.", "Правило не про поворотник, а про измерение дистанции до машины впереди."], ["Du har 3 sekunder på å vike", "У тебя 3 секунды, чтобы уступить", "Regelen er en metode for å sjekke avstand, ikke en tidsfrist for å vike.", "Это способ проверить дистанцию, а не срок на то, чтобы уступить."]],
      "Velg et fast punkt bilen foran passerer, og tell «tusen-og-en, tusen-og-to, tusen-og-tre». Passerer du punktet før du er ferdig, ligger du for nær.",
      "Выбери ориентир, который проехала машина впереди, и считай «тысяча один, тысяча два, тысяча три». Проехал ориентир раньше — дистанция мала.",
      "На мокрой или зимней дороге увеличивай до 4–5 секунд. Слишком короткая дистанция — 10 750 kr и 3 балла."),

    q("031", "Hvor skal du kjøre på en veg med to felt i samme retning?",
      "В какой полосе ехать на дороге с двумя полосами в одну сторону?",
      [["I høyre felt; venstre felt brukes til forbikjøring", "В правой; левая для обгона"], ["I venstre felt, det er raskest og høyre felt er for de som kjører sakte", "В левой, там быстрее, а правая — для тех, кто едет медленно", "Venstre felt skal brukes til forbikjøring, ikke som fast kjørefelt selv om det føles raskere.", "Левая полоса предназначена для обгона, а не для постоянной езды, даже если кажется быстрее."], ["Hvor som helst", "Где угодно", "Trafikkreglene § 5 krever høyre felt. Fritt feltvalg gjelder bare der skilt 528 «Valgfritt kjørefelt» er satt opp.", "Trafikkreglene § 5 требуют правую полосу. Свободный выбор — только там, где стоит знак 528 «Valgfritt kjørefelt»."], ["I midten av begge", "Посередине", "Å kjøre midt mellom feltene er farlig og bryter med kravet om å holde til høyre.", "Ехать посередине между полосами опасно и нарушает требование держаться правой стороны."]],
      "Trafikkreglene § 5: på veg med to eller flere felt i samme retning skal høyre felt brukes når ikke reglene påbyr eller tillater felt til venstre. Venstre felt er for forbikjøring, og du skal tilbake til høyre etterpå. Unntak: der skilt 528 «Valgfritt kjørefelt» står, og i tett kø der alle felt er fylt (§ 12).",
      "Trafikkreglene § 5: на дороге с двумя и более полосами в одну сторону едут в правой, если правила не предписывают или не разрешают левую. Левая — для обгона, после него возвращайся направо. Исключения: знак 528 «Valgfritt kjørefelt» и плотная пробка, когда заняты все полосы (§ 12).",
      "«Висеть» в левой полосе на трассе — нарушение и раздражитель для всех."),

    q("032", "Hva er fletteregelen (glidelåsprinsippet)?",
      "Что такое правило «молнии» при слиянии полос?",
      [["Bilene fletter annenhver bil fra hvert felt der et felt slutter", "Машины из двух полос сливаются по очереди, через одну"], ["Den som ligger i venstre felt har forrang, fordi han kjører raskest og har mest fart", "У левой полосы приоритет, потому что она быстрее и едет с большей скоростью", "Ingen av feltene har automatisk forrang, begge har plikt til å slippe til hverandre.", "У полосы автоматического приоритета нет — обе стороны обязаны пропускать друг друга."], ["Den som kom først kjører først", "Кто первый приехал, тот и едет", "Fletteregelen handler ikke om rekkefølge i tid, men om å veksle annenhver bil.", "Правило молнии не про то, кто приехал раньше, а про чередование через одну машину."], ["Den største bilen kjører først", "Большая машина едет первой", "Kjøretøyets størrelse har ingen betydning for fletteregelen.", "Размер машины никак не влияет на правило слияния."]],
      "Der et kjørefelt slutter og trafikken flettes sammen, skal bilene skifte på: én fra hvert felt. Begge har gjensidig plikt til å legge til rette.",
      "Там, где полоса заканчивается и потоки сливаются, машины чередуются: по одной из каждой полосы. Обе стороны обязаны помогать слиянию.",
      "Не «прижимайся» к обочине заранее и не блокируй — езжай до конца полосы и вливайся через одного."),

    /* ---------- Приоритет и особые случаи ---------- */
    q("033", "Hvem skal du gi fri veg for, også når du selv kommer fra høyre i et kryss uten skilt og lys?",
      "Кому ты обязан уступить, даже если сам подъезжаешь справа к перекрёстку без знаков и светофора?",
      [["Sporvogn (trikk)", "Трамваю"], ["Busser, hvis de kjører i rute med passasjerer", "Автобусам, если они идут по маршруту с пассажирами", "Busser har ikke automatisk forkjørsrett overalt, det er sporvogn som har spesialregelen.", "У автобусов нет автоматического приоритета везде — особое правило именно для трамвая."], ["Lastebiler", "Грузовикам", "Kjøretøyets størrelse gir ikke forkjørsrett. Det er sporvogn (og tog) som trafikkreglene § 10 nr 2 gir fri veg.", "Размер машины приоритета не даёт. По trafikkreglene § 10 nr 2 уступают трамваю (и поезду)."], ["Taxier", "Такси", "Taxier har ingen spesiell forkjørsrett, det gjelder sporvogn.", "У такси нет особого приоритета — он у трамвая."]],
      "Trafikkreglene § 10 nr 2: trafikanter skal gi fri veg og om nødvendig stanse for sporvogn og jernbanetog. Sporvognen kan ikke svinge unna, og bremselengden er lang. I lyskryss gjelder likevel lyssignalet (§ 3 nr 1).",
      "Trafikkreglene § 10 nr 2: все участники движения обязаны уступать дорогу трамваю и поезду и при необходимости останавливаться. Трамвай не может свернуть, а тормозной путь у него длинный. Но на перекрёстке со светофором действует светофор (§ 3 nr 1).",
      "Актуально в Oslo, Bergen и Trondheim: трамвай едет первым, даже если ты справа."),

    q("034", "Hva betyr blinkende gult lys i et trafikklys?",
      "Что означает мигающий жёлтый сигнал светофора?",
      [["Vis særlig aktsomhet: lyset regulerer ikke, så skilt og vikepliktsregler gjelder", "Особая осторожность: светофор не регулирует, действуют знаки и правила приоритета"], ["Stopp og vent på grønt", "Остановись и жди зелёного", "Blinkende gult betyr at lyset ikke fungerer normalt, det kommer ikke noe grønt å vente på.", "Мигающий жёлтый значит, что светофор работает нештатно — зелёного, которого можно ждать, не будет."], ["Kjør, du har forrang", "Езжай, у тебя преимущество", "Blinkende gult gir ingen automatisk forrang, du må følge skilt eller høyreregelen.", "Мигающий жёлтый не даёт автоматического приоритета — нужно следовать знакам или правилу правой руки."], ["Kun for busser", "Только для автобусов", "Signalet gjelder alle trafikanter, ikke bare busser.", "Сигнал касается всех участников движения, а не только автобусов."]],
      "Skiltforskriften, signal 1098 gult blinksignal: trafikantene må vise særlig aktpågivenhet og varsomhet. Signalanlegget regulerer ikke krysset, så skiltene gjelder, eller høyreregelen hvis det ikke er skilt.",
      "Skiltforskriften, сигнал 1098 (мигающий жёлтый): участники движения должны проявлять особую внимательность и осторожность. Светофор перекрёсток не регулирует — действуют знаки, а если их нет, правило правой руки.",
      "Мигающий жёлтый — не «можно ехать», а «думай сам»."),

    q("035", "Hva gjelder hvis politiet dirigerer trafikken og gir andre signaler enn lyset?",
      "Что действует, если полицейский регулирует движение и его сигналы противоречат светофору?",
      [["Politiets tegn gjelder foran både lys og skilt", "Сигналы полицейского важнее и светофора, и знаков"], ["Lyset gjelder, for politiet kan ikke overstyre et trafikklys", "Действует светофор: полиция не может отменить его сигнал", "Politiets tegn har høyere prioritet enn trafikklyset, ikke omvendt.", "Сигналы полицейского важнее светофора, а не наоборот."], ["Skiltene gjelder", "Действуют знаки", "Skilt kommer lavere i rangordningen enn både politiets tegn og trafikklys.", "Знаки стоят ниже в иерархии, чем сигналы полицейского и светофор."], ["Du velger selv", "Выбираешь сам", "Det finnes en fast rangordning, du kan ikke velge fritt hvilket signal du følger.", "Есть чёткая иерархия, свободно выбирать, какому сигналу следовать, нельзя."]],
      "Rangordningen er: politiets tegn, deretter trafikklys, deretter skilt, deretter de generelle reglene som høyreregelen.",
      "Иерархия: сигналы полицейского, затем светофор, затем знаки, затем общие правила вроде правила правой руки.",
      "Полицейский > светофор > знаки > правило правой руки."),

    q("036", "Er det lov å stanse på motorveg?",
      "Можно ли останавливаться на автомагистрали?",
      [["Nei, bare ved nødstilfelle på vegskulderen", "Нет, только в аварийной ситуации на обочине"], ["Ja, hvis du setter på nødblink og står helt ytterst på vegskulderen", "Да, если включить аварийку и встать на самый край обочины", "Nødblink alene gjør ikke stans lovlig, forbudet gjelder uansett unntatt ved reell nødsituasjon.", "Одна аварийка не делает остановку законной — запрет действует, кроме реальной аварийной ситуации."], ["Ja, i inntil 5 minutter", "Да, до 5 минут", "Det finnes ikke noe unntak basert på tid, stans er forbudt uansett hvor kort.", "Исключения по времени нет — остановка запрещена, даже если совсем ненадолго."], ["Ja, for å ta bilder", "Да, чтобы сделать фото", "Å ta bilder er ikke en nødsituasjon og gir ikke rett til å stanse på motorveg.", "Фотографирование — не аварийная ситуация и не даёт права останавливаться на автомагистрали."]],
      "På motorveg er det forbudt å stanse, rygge, snu og å gå. Stans kun ved nød, og da så langt ut på skulderen som mulig.",
      "На автомагистрали запрещено останавливаться, сдавать назад, разворачиваться, ходить пешком. Остановка только при аварии, максимально на обочине.",
      "Если пришлось остановиться: аварийка, жилет, треугольник по возможности за 150 м, и сам — за отбойник."),

    q("037", "Hvilke kjøretøy har ikke lov på motorveg?",
      "Какому транспорту запрещено на автомагистраль?",
      [["Kjøretøy som ikke kan holde minst 40 km/t, gående og syklende", "ТС, не способным держать 40 км/ч, пешеходам и велосипедистам"], ["Bare lastebiler", "Только грузовикам", "Lastebiler kan kjøre på motorveg, forbudet gjelder kjøretøy som ikke klarer minst 40 km/t.", "Грузовикам на автомагистраль можно — запрет касается транспорта, не способного держать 40 км/ч."], ["Bare elbiler", "Только электромобилям", "Elbiler har ingen begrensning på motorveg, regelen handler om fartsevne, ikke drivstofftype.", "У электромобилей нет ограничения на автомагистрали — правило касается скорости, а не типа двигателя."], ["Alle kan kjøre på motorveg, også syklister og gående, hvis de holder seg til kanten", "По автомагистрали можно ехать всем, в том числе велосипедистам и пешеходам, если держаться края", "Langsomme kjøretøy, syklende og gående har nettopp ikke adgang.", "Медленному транспорту, велосипедистам и пешеходам как раз нельзя."]],
      "Motorveg og motortrafikkveg er bare for motorvogn som kan holde minst 40 km/t. Moped, traktor, sykkel og gående har ikke adgang.",
      "Автомагистраль и motortrafikkveg только для моторных ТС, способных держать 40 км/ч. Мопеды, тракторы, велосипеды и пешеходы не допускаются.",
      "Мопед на автомагистрали — нельзя, даже если «быстро проехать»."),

    q("038", "Hva må du gjøre før du rygger?",
      "Что нужно сделать перед движением задним ходом?",
      [["Forsikre deg om at det er fri bane; du har vikeplikt for alle", "Убедиться, что путь свободен; ты уступаешь всем"], ["Tute først", "Сначала посигналить", "Å tute fritar deg ikke fra ansvaret, du har uansett vikeplikt og må selv sikre at det er klart.", "Гудок не снимает ответственности — уступать и убеждаться в безопасности всё равно нужно самому."], ["Sette på nødblink", "Включить аварийку", "Nødblink er ikke et krav ved rygging og erstatter ikke plikten til å forsikre deg om fri bane.", "Аварийка не обязательна при движении задним ходом и не заменяет обязанность убедиться, что путь свободен."], ["Ingenting, for andre har selv ansvar for å holde avstand til bilen som rygger", "Ничего: другие сами отвечают за то, чтобы держаться подальше от машины, которая едет назад", "Det er nettopp føreren som rygger som har hele ansvaret og vikeplikten, ikke de andre.", "Наоборот, именно тот, кто сдаёт назад, несёт всю ответственность и обязан уступать."]],
      "Den som rygger har vikeplikt for all annen trafikk og alt ansvar for at det er klart. Bruk speil, snu deg og be om hjelp hvis sikten er dårlig.",
      "Тот, кто сдаёт назад, уступает всем и полностью отвечает за безопасность манёвра. Зеркала, поворот головы, помощник при плохом обзоре.",
      "Rygging — одна из самых частых причин мелких ДТП на парковках. Не торопись."),

    /* ---------- ДТП и экстренные службы ---------- */
    q("039", "Hva er du forpliktet til å gjøre hvis du er innblandet i en trafikkulykke?",
      "Что ты обязан сделать, если участвовал в ДТП?",
      [["Stoppe, hjelpe skadde og utveksle opplysninger", "Остановиться, помочь пострадавшим и обменяться данными"], ["Kjøre videre hvis skaden er liten og ingen er skadet, det er ingen plikt å stoppe", "Ехать дальше, если ущерб небольшой и никто не пострадал: останавливаться не обязательно", "Plikten til å stoppe gjelder uansett hvor liten skaden virker, å kjøre fra stedet er ulovlig.", "Обязанность остановиться действует независимо от размера ущерба — уехать с места незаконно."], ["Bare ringe forsikringsselskapet", "Только позвонить в страховую", "Det holder ikke å bare ringe forsikringen, du må også stoppe og hjelpe på stedet.", "Одного звонка в страховую недостаточно — нужно ещё остановиться и помочь на месте."], ["Vente på politiet uansett", "В любом случае ждать полицию", "Politiet trenger ikke tilkalles ved enhver ulykke, bare i bestemte tilfeller som personskade.", "Полицию вызывают не при любой аварии, а только в определённых случаях, например при травмах."]],
      "Du har plikt til å stoppe, hjelpe skadde og gi navn og adresse til andre involverte. Ved kun materielle skader fyller dere ut skademelding sammen.",
      "Ты обязан остановиться, помочь пострадавшим и дать свои данные другим участникам. Если только повреждения авто — вместе заполняете skademelding.",
      "Уехать с места ДТП — уголовное дело, даже если «просто царапина»."),

    q("040", "Hvilket nummer ringer du ved en alvorlig ulykke med personskade?",
      "По какому номеру звонить при серьёзной аварии с пострадавшими?",
      [["113 (ambulanse)", "113 (скорая)"], ["112 (politi), det er det eneste nødnummeret du trenger", "112 (полиция) — единственный экстренный номер, который тебе нужен", "112 er politiet, ved personskade ringer du ambulansen på 113.", "112 — это полиция, при травмах нужно звонить скорой по 113."], ["110 (brann)", "110 (пожарные)", "110 er brannvesenet, ikke ambulansen, som har nummer 113.", "110 — это пожарные, а не скорая, у которой номер 113."], ["911", "911", "911 er det amerikanske nødnummeret. Fra mobil blir det som regel koblet videre til 112, men i Norge skal du lære 110, 112 og 113, og ved personskade ringer du 113.", "911 — американский номер. С мобильного его обычно переадресуют на 112, но в Норвегии надо знать 110, 112 и 113, а при травмах звонить 113."]],
      "110 er brann, 112 er politi, 113 er ambulanse. Ved personskade ringer du 113; operatøren varsler de andre.",
      "110 — пожарные, 112 — полиция, 113 — скорая. При травмах звони 113, оператор вызовет остальных.",
      "Запомни: 110 огонь, 112 полиция, 113 медицина. Норвежский номер 911 не работает как в США."),

    q("041", "Når har du plikt til å varsle politiet etter en trafikkulykke?",
      "Когда после ДТП ты обязан уведомить полицию?",
      [["Når noen er skadet, og skaden ikke er ubetydelig", "Когда кто-то пострадал и травма не пустяковая"], ["Alltid, uansett skade, også ved små skrammer på parkeringsplassen", "Всегда, при любом ущербе, даже при мелких царапинах на парковке", "Ved bare materiell skade og enighet om det som skjedde holder det å fylle ut skademelding. Politiet må ikke varsles.", "При только материальном ущербе и согласии о случившемся достаточно заполнить skademelding. Уведомлять полицию не обязательно."], ["Aldri, det ordnes via forsikringen", "Никогда, всё через страховую", "Vegtrafikkloven § 12 pålegger å varsle politiet ved personskade som ikke er ubetydelig. Forsikringen erstatter ikke den plikten.", "Vegtrafikkloven § 12 обязывает уведомить полицию при травмах, которые не пустяковые. Страховая эту обязанность не заменяет."], ["Bare hvis en bil må slepes", "Только если нужен эвакуатор", "Behovet for sleping avgjør ikke plikten. Det avgjørende er om noen er skadet.", "Необходимость эвакуатора обязанность не определяет. Решает то, пострадал ли кто-то."]],
      "Vegtrafikkloven § 12: har ulykken medført død eller personskade som ikke er ubetydelig, skal de innblandede sørge for at politiet varsles snarest mulig, og ikke forlate stedet uten samtykke. Har du skadet noe og ingen er til stede for å vareta eierens interesser, må du varsle eieren eller politiet. Ved små materielle skader holder det å fylle ut skademelding. Det er også lurt å ringe politiet ved mistanke om rus eller ved uenighet.",
      "Vegtrafikkloven § 12: если авария повлекла смерть или травму, которая не пустяковая, участники обязаны как можно скорее уведомить полицию и не покидать место без её согласия. Если ты что-то повредил и рядом нет никого, кто представляет владельца, нужно уведомить владельца или полицию. При мелком материальном ущербе достаточно skademelding. Полицию также разумно вызвать при подозрении на опьянение или разногласиях.",
      "Держи бланк skademelding (или приложение страховой) в машине: заполнять его нужно на месте."),

    /* ---------- Прицеп и категория B ---------- */
    q("042", "Hvor tung tilhenger kan du trekke med førerkort klasse B?",
      "Какой прицеп можно буксировать с правами категории B?",
      [["Inntil 750 kg, eller tyngre hvis bil og henger sammen ikke overstiger 3 500 kg", "До 750 кг, или тяжелее, если машина и прицеп вместе не больше 3 500 кг"], ["Ingen tilhenger", "Никакой", "Klasse B tillater faktisk tilhenger, det er ikke et fullstendig forbud.", "Категория B как раз разрешает прицеп — это не полный запрет."], ["Alle tilhengere inntil 3 500 kg, uansett hvor tung bilen er med last og passasjerer", "Любой прицеп до 3 500 кг, независимо от того, сколько весит машина с грузом и пассажирами", "Grensen på 3 500 kg gjelder samlet vekt for bil og henger, ikke hengeren alene.", "Лимит 3 500 кг — это суммарная масса машины и прицепа, а не прицепа отдельно."], ["Bare tilhenger uten brems", "Только без тормозов", "Regelen handler om vekt, ikke om hengeren har brems eller ikke.", "Правило про массу, а не про наличие тормозов у прицепа."]],
      "Klasse B: tilhenger med tillatt totalvekt inntil 750 kg, eller tyngre så lenge samlet tillatt totalvekt for bil og henger ikke overstiger 3 500 kg. Trenger du mer: kode 96 (inntil 4 250 kg) eller klasse BE.",
      "Категория B: прицеп с разрешённой полной массой до 750 кг, или тяжелее, пока суммарная разрешённая масса авто и прицепа не превышает 3 500 кг. Нужно больше — код 96 (до 4 250 кг) или категория BE.",
      "Считай по «tillatt totalvekt» (разрешённая полная масса) из документов, а не по фактическому весу."),

    q("043", "Hvem har ansvaret for at bilen er i forsvarlig stand før kjøring?",
      "Кто отвечает за то, что машина технически исправна перед поездкой?",
      [["Føreren", "Водитель"], ["Bileieren alene", "Только владелец", "Eieren har ansvar for EU-kontroll og forsikring og skal sørge for at et kjøretøy som ikke er i forsvarlig stand, ikke brukes. Men det er føreren som har ansvar rett før og under kjøringen.", "Владелец отвечает за техосмотр и страховку, но именно водитель отвечает непосредственно перед поездкой и во время неё."], ["Verkstedet", "Автосервис", "Verkstedet reparerer bilen, men har ikke ansvaret for tilstanden rett før en konkret kjøretur.", "Автосервис чинит машину, но не отвечает за её состояние непосредственно перед конкретной поездкой."], ["Statens vegvesen", "Statens vegvesen", "Statens vegvesen fastsetter regler og fører tilsyn, men har ikke ansvar for den enkelte bilens stand før kjøring.", "Statens vegvesen устанавливает правила и контролирует, но не отвечает за состояние конкретной машины перед поездкой."]],
      "Føreren er ansvarlig for at kjøretøyet er i forsvarlig stand: lys, bremser, dekk, sikt. Eieren er ansvarlig for EU-kontroll og forsikring.",
      "Водитель отвечает за исправность машины перед поездкой: свет, тормоза, шины, обзор. Владелец отвечает за техосмотр (EU-kontroll) и страховку и не должен допускать использования неисправной машины.",
      "Взял чужую машину со сломанным светом и поехал — штраф твой."),

    q("044", "Kan du kjøre med snø på taket og is på rutene?",
      "Можно ли ехать со снегом на крыше и льдом на стёклах?",
      [["Nei, alle ruter og lys skal være fri, og snø på taket må fjernes", "Нет: все стёкла и фары должны быть чистыми, снег с крыши убран"], ["Ja, hvis frontruta er skrapt klar og du ser godt nok framover og til sidene", "Да, если лобовое стекло очищено и ты хорошо видишь вперёд и по сторонам", "Alle ruter må være fri for is og snø, ikke bare frontruta.", "Свободны от льда и снега должны быть все стёкла, а не только лобовое."], ["Ja, snøen blåser av", "Да, снег сдует", "Å stole på at snøen blåser av er farlig, den kan treffe bilen bak, så den må fjernes før avreise.", "Надеяться, что снег сдует, опасно — он может попасть в машину сзади, поэтому его нужно убрать перед выездом."], ["Ja, i under 50 km/t", "Да, если меньше 50 км/ч", "Fartsgrensen har ingen betydning her, snø og is skal fjernes uansett hastighet.", "Скорость тут ни при чём — снег и лёд нужно убрать независимо от того, как быстро едешь."]],
      "Du skal ha fri sikt gjennom alle ruter, og lys og skilt skal være synlige. Snø fra taket kan fly av og treffe bilen bak.",
      "Обзор через все стёкла должен быть свободен, фары и номера видны. Снег с крыши может слететь на машину сзади.",
      "«Танковый люк» в лобовом стекле — штраф и опасность. Чисти всё, это 3 минуты."),

    /* ---------- Сигналы, полосы, разное ---------- */
    q("045", "Må syklister bruke sykkelfeltet når det finnes langs vegen?",
      "Обязаны ли велосипедисты ехать по велополосе, если она есть на этой дороге?",
      [["Nei, i Norge kan syklister velge å sykle i kjørebanen", "Нет, в Норвегии велосипедист может ехать и по проезжей части"], ["Ja, sykkelfelt er påbudt der det er anlagt, ellers kan politiet gi bot", "Да, велополоса обязательна там, где она проложена, иначе полиция может оштрафовать", "Det finnes ingen bruksplikt for sykkelfelt i Norge, syklister kan velge kjørebanen.", "В Норвегии обязанности пользоваться велополосой нет — велосипедист может ехать по проезжей части."], ["Bare om sommeren", "Только летом", "Regelen om fritt valg gjelder hele året, ikke bare sommeren.", "Правило свободного выбора действует круглый год, а не только летом."], ["Bare hvis det er mer enn 5 syklister", "Только если велосипедистов больше 5", "Antall syklister har ingen betydning for retten til å velge kjørebanen.", "Количество велосипедистов никак не влияет на право ехать по проезжей части."]],
      "Norge har ingen bruksplikt for sykkelfelt eller sykkelveg. Syklister kan sykle i kjørebanen, og du må regne med dem der selv om det finnes sykkelfelt.",
      "В Норвегии нет обязанности пользоваться велополосой или велодорожкой. Велосипедисты могут ехать по проезжей части, и ты должен быть к этому готов, даже если рядом есть велополоса.",
      "Не сигналь велосипедисту на дороге «иди на велополосу»: он имеет право ехать здесь. Обгоняй с запасом не меньше 1,5 м."),

    q("046", "Når har du lov til å bruke horn (lydsignal) i trafikken?",
      "Когда разрешено использовать звуковой сигнал (клаксон) в дорожном движении?",
      [["Bare for å varsle om fare", "Только чтобы предупредить об опасности"], ["For å hilse på kjente", "Чтобы поприветствовать знакомых", "Lydsignal skal bare brukes for å varsle om fare, ikke som hilsen.", "Звуковой сигнал только для предупреждения об опасности, а не как приветствие."], ["For å få trafikken foran til å skynde seg", "Чтобы поторопить машину впереди", "Å tute av utålmodighet er ikke lovlig bruk av hornet.", "Гудеть от нетерпения — это не разрешённое использование клаксона."], ["Når som helst, det er ingen begrensning", "Когда угодно, ограничений нет", "Det finnes en klar begrensning: bare ved fare, ikke fritt.", "Ограничение есть, и чёткое: только при опасности, а не когда угодно."]],
      "Trafikkreglene § 14 nr 1: unødig eller hensynsløs bruk av lyd- eller lyssignal er forbudt. I praksis bruker du hornet bare når det trengs for å varsle om fare, ikke for å uttrykke irritasjon eller hilse.",
      "Trafikkreglene § 14 nr 1: ненужное или бесцеремонное использование звукового и светового сигнала запрещено. На практике сигналишь, только когда нужно предупредить об опасности, а не чтобы выразить раздражение или поздороваться.",
      "Гудеть от нетерпения в пробке — это не «предупреждение об опасности», такое использование сигнала не по правилам."),

    q("047", "Du oppdager en bilkø rett bak en sving på motorveien. Hva bør du gjøre for å varsle bilene bak deg?",
      "Ты замечаешь затор сразу за поворотом на автомагистрали. Как предупредить машины позади себя?",
      [["Sette på nødblink en kort stund", "На короткое время включить аварийную сигнализацию"], ["Blinke med fjernlys flere ganger", "Несколько раз мигнуть дальним светом", "Fjernlysblink varsler ikke om kø bakover, riktig signal her er nødblink.", "Мигание дальним не предупреждает о заторе сзади, правильный сигнал тут — аварийка."], ["Tute lenge", "Долго сигналить", "Lydsignal hjelper ikke bilene lenger bak deg, de trenger et visuelt varsel.", "Звуковой сигнал не поможет машинам далеко позади — им нужен визуальный сигнал."], ["Stoppe midt i feltet uten varsel", "Остановиться посреди полосы без предупреждения", "Å stoppe uten å varsle øker faren for påkjørsel bakfra i stedet for å redusere den.", "Остановка без предупреждения увеличивает риск удара сзади, а не снижает его."]],
      "Nødblink brukes for å varsle andre trafikanter om fare forut, for eksempel en uventet kø. Slå det av igjen når faren er over.",
      "Аварийная сигнализация используется, чтобы предупредить остальных участников об опасности впереди, например о неожиданном заторе. Выключи её, когда опасность миновала.",
      "Аварийка на пару секунд при внезапном заторе на трассе может предотвратить ДТП сзади — это стандартная практика в Норвегии."),

    q("048", "Du kjører forbi en buss som har stoppet ved en holdeplass for av- og påstigning. Hva skal du gjøre?",
      "Ты проезжаешь мимо автобуса, который остановился на остановке для посадки и высадки. Что нужно сделать?",
      [["Kjøre særlig forsiktig og senke farten, passasjerer kan krysse veien", "Ехать особенно осторожно и снизить скорость — пассажиры могут переходить дорогу"], ["Kjøre forbi i vanlig fart, bussen står stille og passasjerene ser seg for selv", "Проезжать с обычной скоростью: автобус стоит, а пассажиры сами смотрят по сторонам", "At bussen står stille er nettopp grunnen til at passasjerer kan krysse veien, du må senke farten.", "Именно то, что автобус стоит, значит, что пассажиры могут переходить дорогу — скорость нужно снизить."], ["Tute for å varsle passasjerene", "Посигналить, чтобы предупредить пассажиров", "Signalhorn erstatter ikke redusert fart og økt oppmerksomhet.", "Гудок не заменяет снижение скорости и повышенное внимание."], ["Stoppe helt til bussen kjører videre", "Полностью остановиться, пока автобус не поедет", "Full stopp er ikke nødvendig, det holder å senke farten og være klar til å stoppe.", "Полная остановка не обязательна, достаточно снизить скорость и быть готовым остановиться."]],
      "Passasjerer som går av bussen kan komme til å krysse veien uten å se seg godt for. Reduser farten og vær klar til å stoppe.",
      "Пассажиры, выходящие из автобуса, могут перейти дорогу, не посмотрев внимательно по сторонам. Снизь скорость и будь готов остановиться.",
      "Особенно актуально там, где выходят дети или пожилые — они не всегда оценивают скорость машин."),

    q("049", "Du ser et rødt rundt skilt med en hvit vannrett strek i midten ved innkjørselen til en gate. Hva betyr det?",
      "У въезда на улицу висит красный круглый знак с белой горизонтальной полосой посередине. Что он означает?",
      [["Innkjøring forbudt", "Въезд запрещён"], ["Forbudt å stoppe", "Остановка запрещена", "Stoppforbud vises med et helt annet skilt, ikke med rød sirkel og hvit strek.", "Запрет остановки обозначается совсем другим знаком, а не красным кругом с белой полосой."], ["Enveiskjøring startet her", "Начало одностороннего движения", "Dette skiltet forbyr innkjøring helt, det viser ikke bare start på enveiskjøring.", "Этот знак полностью запрещает въезд, а не просто обозначает начало одностороннего движения."], ["Gjennomkjøring forbudt for tunge kjøretøy", "Проезд запрещён для тяжёлого транспорта", "Skiltet gjelder alle kjøretøy, ikke bare tunge, det finnes egne skilt for vektbegrensninger.", "Знак действует для всех ТС, а не только тяжёлых — для весовых ограничений есть отдельные знаки."]],
      "Skiltet «innkjøring forbudt» forbyr kjøretøy å kjøre inn fra den siden. Gaten kan være envegskjørt fra motsatt retning.",
      "Знак «въезд запрещён» запрещает въезд транспорту именно с этой стороны. Улица может быть с односторонним движением, открытым с другой стороны.",
      "Красный круг с белой полосой — единственный полностью красный круглый знак, «кирпич». Не путай с белым кругом с красной каймой: тот запрещает движение всем транспортным средствам (в обе стороны)."),

    q("050", "Hva er piggdekkgebyr?",
      "Что такое piggdekkgebyr (сбор за шипованные шины)?",
      [["En avgift for å kjøre med piggdekk i enkelte storbyer som Oslo, Bergen og Trondheim", "Сбор за использование шипованных шин в некоторых крупных городах, например Осло, Бергене и Тронхейме"], ["En bot for å ikke ha piggdekk om vinteren", "Штраф за отсутствие шипованных шин зимой", "Det er ingen bot for å mangle piggdekk, gebyret er tvert imot for å bruke piggdekk i bestemte byer.", "Штрафа за отсутствие шипов нет — сбор наоборот берут за использование шипов в определённых городах."], ["En avgift alle bileiere betaler hvert år uansett dekktype, for å dekke vedlikehold av vegene", "Сбор, который все владельцы машин платят каждый год независимо от типа шин, на содержание дорог", "Gebyret gjelder bare biler med piggdekk i noen byer, ikke alle bileiere.", "Сбор касается только машин на шипах в некоторых городах, а не всех автовладельцев."], ["Et gebyr for å bytte dekk på verksted", "Плата за замену шин в автосервисе", "Dette har ingenting med verkstedtjenester å gjøre, det er en avgift for å kjøre med piggdekk i sonen.", "К услугам автосервиса это отношения не имеет — это плата за езду на шипах в зоне сбора."]],
      "I Oslo, Bergen og Trondheim må du betale piggdekkgebyr for å kjøre med piggdekk i gebyrsonen. Stavanger og Kristiansand avviklet ordningen i 2023.",
      "В Осло, Бергене и Тронхейме за езду на шипованных шинах в зоне сбора нужно платить piggdekkgebyr. Ставангер и Кристиансанн отменили сбор в 2023 году.",
      "Если часто ездишь на шипах, купи сезонный талон заранее онлайн — обычно это дешевле, чем покупать дневные."),

    q("051", "Hvor stor avstand bør du minst holde til en syklist når du kjører forbi?",
      "Какое минимальное расстояние нужно соблюдать при обгоне велосипедиста?",
      [["Minst 1,5 meter", "Не менее 1,5 метра"], ["Minst 0,5 meter", "Не менее 0,5 метра", "0,5 meter er for lite, anbefalingen er minst 1,5 meter.", "0,5 м слишком мало, рекомендация — минимум 1,5 м."], ["Det finnes ingen anbefalt avstand", "Рекомендованной дистанции не существует", "Det finnes en klar anbefaling på minst 1,5 meter fra Statens vegvesen og Trygg Trafikk.", "Чёткая рекомендация есть — минимум 1,5 м от Statens vegvesen и Trygg Trafikk."], ["Minst 3 meter", "Не менее 3 метров", "3 meter er mer enn den vanlige anbefalingen på 1,5 meter.", "3 м больше обычной рекомендации в 1,5 м."]],
      "Trafikkreglene har ingen fast meteravstand, men du skal kjøre forbi uten å volde fare. Statens vegvesen og Trygg Trafikk anbefaler minst 1,5 meter, slik at syklisten ikke kommer i fare hvis vedkommende vingler eller vinden tar tak.",
      "В правилах нет точного числа метров, но обгонять нужно, не создавая опасности. Statens vegvesen и Trygg Trafikk рекомендуют не менее 1,5 м, чтобы велосипедист не оказался в опасности, если его качнёт или подхватит ветер.",
      "Даже если дорога кажется широкой, не «срезай» рядом с велосипедистом — порыв ветра от твоей машины может его качнуть."),

    q("052", "Kan du krysse en heltrukket midtlinje for å kjøre forbi en syklist eller moped?",
      "Можно ли пересечь сплошную осевую линию, чтобы обогнать велосипедиста или мопед?",
      [["Nei, sperrelinje må ikke krysses; vent til linjen blir stiplet eller sikten tillater forbikjøring på egen side", "Нет, сплошную (sperrelinje) пересекать нельзя; жди, пока линия станет прерывистой или обгон будет возможен в своей полосе"], ["Ja, hvis sikten er god og det ikke er farlig", "Да, если хороший обзор и это не опасно", "God sikt gir ikke unntak, sperrelinjen skal ikke krysses uansett siktforhold.", "Хороший обзор не даёт исключения — сплошную нельзя пересекать при любой видимости."], ["Ja, men bare for syklister, ikke for moped", "Да, но только ради велосипедиста, не мопеда", "Forbudet gjelder likt for både syklister og moped, det finnes ikke noe unntak for den ene.", "Запрет действует одинаково и для велосипедистов, и для мопедов — исключения ни для кого нет."], ["Bare hvis syklisten gir tegn om at det er greit", "Только если велосипедист сам разрешит жестом", "Et tegn fra syklisten endrer ikke loven, sperrelinjen skal ikke krysses uansett.", "Жест велосипедиста закон не меняет — сплошную нельзя пересекать в любом случае."]],
      "Skiltforskriften er klar: «Det må ikke kjøres på eller over sperrelinje.» Norge har ikke noe unntak for forbikjøring av syklister, i motsetning til enkelte andre land. Kravet om god avstand til syklisten gir ikke rett til å bryte sperrelinjen; er det ikke plass, må du vente.",
      "Skiltforskriften однозначна: «по сплошной линии и через неё ехать нельзя». В Норвегии нет исключения для обгона велосипедистов, в отличие от некоторых стран. Требование держать дистанцию до велосипедиста не даёт права пересекать сплошную: если места нет, нужно ждать.",
      "Частая ошибка: думать, что ради велосипедиста сплошную можно пересечь. В Норвегии — нельзя. Сплошная = ждёшь."),

    q("053", "Har en vanlig personbil med bare føreren om bord normalt lov til å kjøre i kollektivfelt?",
      "Имеет ли обычный легковой автомобиль, в котором едет только водитель, право ехать по полосе для общественного транспорта?",
      [["Nei, med mindre eget skilt sier noe annet", "Нет, если только отдельный знак не разрешает иное"], ["Ja, alltid, kollektivfelt er åpent for alle biler", "Да, всегда — полоса для общественного транспорта открыта для всех машин", "Kollektivfelt er forbeholdt bestemte kjøretøy, det er ikke åpent for alle biler.", "Полоса для общественного транспорта предназначена для определённых ТС, а не открыта для всех машин."], ["Ja, men bare etter klokken 18", "Да, но только после 18:00", "Adgangen avhenger av skilting, ikke av klokkeslettet.", "Разрешение зависит от знака, а не от времени суток."], ["Ja, hvis det ikke er buss i sikte", "Да, если поблизости не видно автобуса", "Om en buss er synlig eller ikke har ingen betydning, regelen gjelder uansett.", "Видно автобус или нет — не важно, правило действует в любом случае."]],
      "Trafikkreglene § 5 nr. 2: kjøring i kollektivfelt er bare tillatt som angitt på skilt. Likevel kan elbil og hydrogenbil, tohjuls motorsykkel og moped, sykkel, liten elektrisk motorvogn og utrykningskjøretøy bruke feltet. En vanlig bensin- eller dieselbil med bare fører skal holde seg i det ordinære feltet, hvis ikke skiltet åpner for det (for eksempel underskilt som tillater drosje). Felt for biler med passasjerer heter sambruksfelt (skilt 509).",
      "Trafikkreglene § 5 nr. 2: ехать по kollektivfelt можно только так, как указано на знаке. Исключения: электромобили и водородные машины, двухколёсные мотоциклы и мопеды, велосипеды, электросамокаты и спецтранспорт. Обычная бензиновая или дизельная машина с одним водителем остаётся в обычной полосе, если знак не разрешает иное (например, табличка, разрешающая такси). Полоса для машин с пассажирами — это другой знак: sambruksfelt (509).",
      "Проверяй табличку под знаком «Kollektivfelt» — там бывает исключение, например для такси. Не путай с «Sambruksfelt» (509): туда можно с нужным числом людей в машине."),

    q("054", "Du kjører ut av en rundkjøring, og fotgjengere står klare til å krysse gangfeltet ved utkjørselen. Hvem har vikeplikt?",
      "Ты выезжаешь с круга, и пешеходы готовы перейти дорогу по переходу на выезде. У кого обязанность уступить?",
      [["Du har vikeplikt for fotgjengerne i gangfeltet", "Ты обязан уступить пешеходам на переходе"], ["Fotgjengerne må vente til alle biler har kjørt ut", "Пешеходы должны ждать, пока все машины не выедут", "Det er tvert imot bilføreren som har vikeplikt for fotgjengerne, ikke omvendt.", "Наоборот, именно водитель обязан уступить пешеходам, а не они машине."], ["Den som kommer først har forrang", "Преимущество у того, кто подошёл первым", "Ved gangfelt uten lys eller politi gjelder ikke «først til mølla»: du har vikeplikt for gående som er i eller på veg ut i gangfeltet (§ 9 nr 2).", "На нерегулируемом переходе принцип «кто первый» не действует: ты уступаешь пешеходам, которые на переходе или выходят на него (§ 9 nr 2)."], ["Vikeplikten avhenger av hvor fort du kjører", "Обязанность уступить зависит от того, с какой скоростью ты едешь", "Farten din endrer ikke vikeplikten, den gjelder uansett hastighet.", "Скорость не меняет обязанность уступить — она действует независимо от того, как быстро ты едешь."]],
      "Gangfelt ved utkjørsel fra rundkjøring fungerer som alle andre gangfelt: bilister har vikeplikt for fotgjengere som er i ferd med å krysse eller står klare til det.",
      "Переход на выезде с круга работает так же, как любой другой переход: водители обязаны уступать пешеходам, которые переходят или готовы перейти дорогу.",
      "Не расслабляйся сразу после круга — переход на выезде такой же «настоящий», как и любой другой."),

    q("055", "Bilen har ABS-bremser. Hva bør du gjøre med bremsepedalen ved en nødbrems?",
      "В машине есть ABS. Что нужно делать с педалью тормоза при экстренном торможении?",
      [["Trykke hardt ned og holde bremsen inne, ABS regulerer automatisk", "Резко и сильно нажать и удерживать педаль, ABS сработает автоматически"], ["Pumpe bremsepedalen raskt selv for å etterligne ABS", "Самому быстро «качать» педаль тормоза, имитируя работу ABS", "Å pumpe selv forstyrrer systemet, du skal bare holde pedalen nede og la ABS gjøre jobben.", "Самостоятельное «качание» мешает системе — нужно просто держать педаль и дать ABS сделать своё дело."], ["Trykke forsiktig og jevnt, ellers blir bremsingen for kraftig og bilen sklir", "Нажимать осторожно и плавно, иначе торможение будет слишком сильным и машину занесёт", "Ved nødbrems skal du trykke hardt, forsiktig bremsing gir lengre bremselengde.", "При экстренном торможении нужно жать сильно — осторожное торможение увеличивает тормозной путь."], ["Slippe bremsen med jevne mellomrom", "Периодически отпускать педаль", "Å slippe bremsen med jevne mellomrom øker bremselengden, med ABS skal du holde den inne kontinuerlig.", "Периодическое отпускание педали увеличивает тормозной путь — с ABS её нужно держать нажатой непрерывно."]],
      "Med ABS skal du trykke bremsepedalen hardt i bunn og holde den nede. Systemet pulserer bremsetrykket automatisk slik at hjulene ikke låser seg, og du beholder styreevnen.",
      "С ABS нужно резко нажать педаль тормоза до упора и удерживать её. Система сама пульсирует тормозное давление, чтобы колёса не блокировались, и ты сохраняешь управляемость.",
      "Не пытайся «помогать» ABS, качая педаль сама — система делает это быстрее и лучше тебя."),

    q("056", "Hva skjer med lufttrykket i dekkene når temperaturen synker mye om vinteren, og hva bør du gjøre?",
      "Что происходит с давлением воздуха в шинах при сильном похолодании зимой, и что нужно делать?",
      [["Trykket synker, så du bør sjekke og fylle på lufttrykket jevnlig", "Давление падает, поэтому нужно регулярно проверять и подкачивать шины"], ["Trykket øker, så du bør slippe ut luft", "Давление растёт, поэтому нужно спускать воздух", "Trykket synker når det blir kaldere, det øker ikke, så du skal fylle på, ikke slippe ut.", "При похолодании давление падает, а не растёт, — значит, нужно подкачивать, а не спускать."], ["Trykket er upåvirket av temperatur", "Давление не зависит от температуры", "Lufttrykket i dekk endrer seg tydelig med temperaturen, det er ikke upåvirket.", "Давление в шинах заметно меняется от температуры, оно не остаётся постоянным."], ["Du trenger bare å sjekke trykket om sommeren, når det er varmt og dekkene utvider seg", "Давление нужно проверять только летом, когда тепло и шины расширяются", "Trykket faller mest om vinteren, så det er nettopp da kontroll er viktigst.", "Сильнее всего давление падает именно зимой, поэтому проверять его важнее всего в это время."]],
      "Lufttrykket i dekk synker når temperaturen faller. For lavt dekktrykk gir dårligere veigrep og økt slitasje, så sjekk trykket regelmessig gjennom vinteren.",
      "Давление воздуха в шинах падает при понижении температуры. Слишком низкое давление ухудшает сцепление с дорогой и увеличивает износ, поэтому зимой стоит регулярно проверять давление.",
      "Хорошая привычка — проверять давление в шинах при каждой заправке зимой, особенно после резкого похолодания."),

    q("057", "Betyr en gul linje langs fortauskanten i Norge at det er forbudt å stanse der?",
      "Жёлтая линия вдоль бордюра в Норвегии означает, что там запрещена остановка?",
      [["Nei, en slik gul linje finnes ikke i norsk vegoppmerking. Stans og parkering forbys av trafikkreglene § 17 (for eksempel ved gangfelt og kryss) og av skilt, for eksempel 370 og 372", "Нет, такой жёлтой линии в норвежской разметке нет. Остановку и стоянку запрещают правила (§ 17 — например, у перехода и перекрёстка) и знаки, например 370 и 372"], ["Ja, gul linje langs kanten betyr alltid stans forbudt, akkurat som i Sverige", "Да, жёлтая линия вдоль края всегда значит «остановка запрещена», как в Швеции", "Dette er en svensk regel. I norsk vegoppmerking finnes det ingen slik gul kantlinje med denne betydningen.", "Это шведское правило. В норвежской разметке такой жёлтой линии с этим значением нет."], ["Ja, men bare i tettbygd strøk", "Да, но только в населённых пунктах", "Regelen finnes ikke i det hele tatt i Norge, verken i eller utenfor tettbygd strøk.", "Такого правила в Норвегии нет вообще — ни в населённых пунктах, ни за их пределами."], ["Ja, den gule linjen erstatter skiltet «stans forbudt»", "Да, жёлтая линия заменяет знак «остановка запрещена»", "Stans og parkering forbys av skilt og av de generelle reglene i trafikkreglene § 17, ikke av en gul kantlinje.", "Остановку и стоянку запрещают знаки и общие правила § 17, а не жёлтая линия у бордюра."]],
      "I norsk vegoppmerking finnes ikke en gul kantlinje med betydningen «stans forbudt». Stans og parkering er forbudt der trafikkreglene § 17 sier det (for eksempel nærmere enn 5 meter fra kryss og foran gangfelt), og der skilt 370 (stans forbudt) eller 372 (parkering forbudt) står, eventuelt som sone.",
      "В норвежской дорожной разметке нет жёлтой линии у бордюра со значением «остановка запрещена». Остановка и стоянка запрещены там, где это говорит § 17 правил (например, ближе 5 м от перекрёстка и перед переходом), и там, где стоят знаки 370 (остановка запрещена) или 372 (стоянка запрещена), в том числе как зона.",
      "Жёлтая линия у бордюра в Норвегии ничего не значит. Смотри на знаки и помни общие запреты § 17: 5 м у перекрёстка и перехода, 20 м у остановки."),

    q("058", "Du dobler farten fra 40 til 80 km/t. Hva skjer omtrent med bremselengden?",
      "Ты увеличил скорость вдвое, с 40 до 80 км/ч. Что примерно происходит с тормозным путём?",
      [["Den blir omtrent fire ganger så lang", "Он увеличивается примерно в четыре раза"], ["Den blir omtrent dobbelt så lang, akkurat som farten", "Он увеличивается примерно вдвое, так же, как скорость", "Bremselengden øker med kvadratet av farten, ikke rett proporsjonalt. Dobbel fart gir omtrent firedobbel bremselengde, ikke dobbel.", "Тормозной путь растёт пропорционально квадрату скорости, а не самой скорости. Скорость вдвое — тормозной путь примерно вчетверо, а не вдвое."], ["Den er uendret, bare reaksjonstiden øker", "Он не меняется, увеличивается только время реакции", "Reaksjonslengden øker riktignok med farten, men bremselengden endres også, og øker enda mer.", "Расстояние за время реакции действительно растёт со скоростью, но тормозной путь тоже меняется, причём сильнее."], ["Den blir omtrent tre ganger så lang", "Он увеличивается примерно в три раза", "Sammenhengen er kvadratisk (fart²), så en dobling av farten gir en firedobling, ikke en tredobling.", "Зависимость квадратичная (от скорости в квадрате), поэтому удвоение скорости даёт учетверение, а не утроение."]],
      "Bremselengden avhenger av farten i andre potens. Dobler du farten, blir bremselengden omtrent fire ganger så lang, gitt samme friksjon.",
      "Тормозной путь зависит от скорости во второй степени. При удвоении скорости тормозной путь увеличивается примерно в четыре раза при том же сцеплении с дорогой.",
      "Скорость ×2 → тормозной путь ×4. Это одна из самых частых числовых ловушек на экзамене."),

    q("059", "Du får motorstopp på en landevei utenfor tettbygd strøk og må gå ut av bilen. Hva er du pålagt å gjøre?",
      "У тебя заглох двигатель на загородной дороге вне населённого пункта, и нужно выйти из машины. Что ты обязан сделать?",
      [["Ta på refleksvest før du går ut av bilen", "Надеть светоотражающий жилет перед тем как выйти из машины"], ["Det holder å slå på nødblink, refleksvest er bare anbefalt", "Достаточно включить аварийку, жилет — это только рекомендация", "Nødblink er riktig, men refleksvest er pålagt, ikke bare anbefalt, når du går ut av bilen ved nødstans langs veg.", "Аварийку включить правильно, но жилет обязателен, а не просто желателен, когда выходишь из машины при вынужденной остановке у дороги."], ["Refleksvest trengs bare om natten", "Жилет нужен только ночью", "Kravet gjelder uansett tid på døgnet når du går utenfor bilen ved nødstans langs veg.", "Требование действует в любое время суток, когда ты выходишь из машины при вынужденной остановке у дороги."], ["Bare føreren trenger refleksvest, passasjerer slipper", "Жилет нужен только водителю, пассажирам — нет", "Alle som går ut av bilen og oppholder seg på eller ved vegen skal bruke refleksvest, ikke bare føreren.", "Жилет нужен всем, кто выходит из машины и находится на дороге или рядом с ней, а не только водителю."]],
      "Forskrift om bruk av kjøretøy § 1-6: refleksvest skal brukes når en person beveger seg utenfor kjøretøyet ved nødstans langs veg. Det gjelder føreren og passasjerene, både i og utenfor tettbygd strøk.",
      "Forskrift om bruk av kjøretøy § 1-6: жилет надевает каждый, кто выходит из машины при вынужденной остановке у дороги, — и водитель, и пассажиры, в населённом пункте и за его пределами.",
      "Жилет должен лежать под рукой в салоне, а не в багажнике — надевать его нужно до того, как выйдешь из машины."),

    q("060", "Hva kjennetegner et fareskilt sammenlignet med et forbudsskilt?",
      "Чем предупреждающий знак (fareskilt) отличается от запрещающего (forbudsskilt)?",
      [["Fareskilt er trekantet med rød kant, forbudsskilt er rundt", "Предупреждающий знак треугольный с красной каймой, запрещающий — круглый"], ["Begge er runde, men fareskilt er gult og forbudsskilt er hvitt", "Оба круглые, но предупреждающий жёлтый, а запрещающий белый", "Fareskilt er trekantet, ikke rundt. Formen, ikke bare fargen, skiller dem.", "Предупреждающий знак треугольный, а не круглый. Их различает форма, а не только цвет."], ["Fareskilt er blått, forbudsskilt er rødt", "Предупреждающий знак синий, запрещающий — красный", "Blå skilt er påbudsskilt, ikke fareskilt. Fareskilt er hvitt med rød kant.", "Синие знаки — это предписывающие, а не предупреждающие. Предупреждающий знак белый с красной каймой."], ["Det er ingen forskjell, begge advarer om det samme", "Разницы нет, оба предупреждают об одном и том же", "Fareskilt varsler om en fare forut, mens forbudsskilt forbyr noe helt konkret. De har ulik funksjon og ulik form.", "Предупреждающий знак сообщает об опасности впереди, а запрещающий прямо что-то запрещает. У них разная функция и разная форма."]],
      "Skiltforskriften deler skilt i kategorier etter form og farge: fareskilt (100) er trekantet med rød kant, forbudsskilt (300) er runde, som regel hvite med rød kant, og forbyr en bestemt handling.",
      "Skiltforskriften делит знаки по форме и цвету: предупреждающие (100) — треугольные с красной каймой, запрещающие (300) — круглые, обычно белые с красной каймой, и прямо что-то запрещают.",
      "Треугольник значит «осторожно, впереди опасность». Круг с красным — конкретный запрет."),

    q("061", "Du kjører forbi fotgjengere som går langs kjørebanen fordi det ikke finnes fortau. Hva gjelder?",
      "Ты проезжаешь мимо пешеходов, которые идут по проезжей части, потому что тротуара нет. Что нужно делать?",
      [["Vise særlig hensyn, senke farten og gi god plass", "Проявить особую осторожность, снизить скорость и дать побольше места"], ["Kjøre som normalt, fotgjengere uten fortau har ikke krav på ekstra hensyn", "Ехать как обычно — пешеходы без тротуара не вправе рассчитывать на что-то особенное", "Trafikkreglene § 9 nr. 1 krever at kjørende gir gående tilstrekkelig plass på vegen, og gående i kjørebanen er dårlig beskyttet.", "По § 9 nr 1 водитель обязан дать пешеходам достаточно места на дороге, а на проезжей части они плохо защищены."], ["Bruke lydsignal for å få dem til å gå til side", "Посигналить, чтобы они отошли в сторону", "Unødig bruk av lydsignal er forbudt (§ 14 nr. 1); signalet er ikke en måte å be fotgjengere flytte seg på.", "Ненужный звуковой сигнал запрещён (§ 14 nr 1); им не просят пешеходов посторониться."], ["Det er fotgjengernes eget ansvar å passe seg, du trenger ikke endre kjøringen", "За безопасность отвечают сами пешеходы, тебе не нужно менять манеру езды", "Ansvaret for å vise hensyn ligger hos deg som kjørende, ikke bare hos fotgjengeren.", "Обязанность проявить осторожность лежит на водителе, а не только на самом пешеходе."]],
      "Der det ikke finnes fortau, har gående lov til å bruke kjørebanen, og kjørende skal etter trafikkreglene vise dem særlig hensyn, senke farten og holde god avstand ved forbikjøring.",
      "Там, где нет тротуара, пешеходам разрешено идти по проезжей части, и по правилам водитель обязан проявлять к ним особую осторожность — снижать скорость и держать хорошую дистанцию при проезде мимо.",
      "Нет тротуара — значит, пешеход на твоей полосе законно. Притормози и объезжай с запасом."),

    q("062", "Du parkerer langs en landevei uten gatelys, i mørket, utenfor tettbygd strøk. Hva må du huske?",
      "Ты паркуешься вдоль загородной дороги без уличного освещения, в темноте, вне населённого пункта. Что нужно помнить?",
      [["Ha parkeringslys tent, slik at bilen er synlig for andre", "Включить стояночные огни, чтобы машину было видно другим"], ["Ingen lys trengs, det holder at bilen står helt i veikanten", "Свет не нужен, достаточно того, что машина стоит у самого края", "Uten lys er en mørk bil svært vanskelig å oppdage for andre trafikanter, selv om den står i kanten.", "Без света тёмную машину очень трудно заметить другим участникам движения, даже если она стоит у самого края."], ["Du må bruke fjernlys slik at bilen synes på lang avstand", "Нужно включить дальний свет, чтобы машину было видно издалека", "Fjernlys på en parkert bil blender møtende trafikk. Det er svake parkeringslys som skal brukes, ikke fjernlys.", "Дальний свет на припаркованной машине слепит встречных. Нужен слабый стояночный свет, а не дальний."], ["Kravet gjelder bare om vinteren", "Это требование действует только зимой", "Kravet om lys på parkert bil når det er mørkt, gjelder hele året, ikke bare om vinteren.", "Требование к свету на припаркованной машине в темноте вне населённого пункта действует круглый год, а не только зимой."]],
      "Trafikkreglene § 15 nr 4: parkeringslys skal være tent under stans eller parkering på veg når lys- eller siktforholdene gjør det påkrevd for at kjøretøyet skal være synlig. På en mørk landeveg uten gatelys er det påkrevd.",
      "Trafikkreglene § 15 nr 4: стояночные огни включаются при остановке или стоянке на дороге, когда освещение или видимость этого требуют, чтобы машину было видно. На тёмной загородной дороге без фонарей это обязательно.",
      "За городом в темноте припаркованная машина без света — ловушка для встречных. Включай стояночные огни."),

    q("063", "Du dobler farten, fra 40 til 80 km/t. Hva skjer omtrent med reaksjonslengden (strekningen du kjører før du rekker å bremse)?",
      "Ты удваиваешь скорость — с 40 до 80 км/ч. Что примерно происходит с длиной реакции (расстоянием, которое проезжаешь, прежде чем успеваешь затормозить)?",
      [["Den dobles omtrent, siden reaksjonstiden er den samme uansett fart", "Она примерно удваивается, потому что время реакции одинаковое независимо от скорости"], ["Den firedobles, akkurat som bremselengden, siden begge avhenger av farten", "Она увеличивается вчетверо — так же, как тормозной путь, ведь обе зависят от скорости", "Det er bremselengden som firedobles ved dobbel fart, ikke reaksjonslengden. Reaksjonslengden følger farten rett fram, ikke i annen potens.", "Вчетверо увеличивается именно тормозной путь при удвоении скорости, а не длина реакции. Длина реакции растёт прямо пропорционально скорости, а не в квадрате."], ["Den er uendret, reaksjonstiden justerer seg etter farten", "Она не меняется — время реакции подстраивается под скорость", "Reaksjonstiden er omtrent den samme (rundt ett sekund) uansett fart, derfor øker reaksjonslengden når farten øker.", "Время реакции примерно одинаковое (около секунды) при любой скорости, поэтому с ростом скорости растёт и длина реакции."], ["Den halveres, fordi du rekker å reagere raskere i høy fart", "Она уменьшается вдвое, потому что на высокой скорости реагируешь быстрее", "Høyere fart gjør deg ikke raskere til å reagere, reaksjonstiden er den samme, så lengden du rekker å kjøre øker.", "На высокой скорости реакция быстрее не становится — время реакции то же самое, поэтому и расстояние, которое успеваешь проехать, растёт."]],
      "Reaksjonslengden er farten multiplisert med reaksjonstiden (omtrent ett sekund), så den øker rett proporsjonalt med farten. Bremselengden, derimot, øker med farten i annen potens og firedobles når farten dobles.",
      "Длина реакции — это скорость, умноженная на время реакции (около секунды), поэтому она растёт прямо пропорционально скорости. А вот тормозной путь растёт пропорционально квадрату скорости и увеличивается вчетверо при удвоении скорости.",
      "Запомни разницу: длина реакции растёт линейно (×2), тормозной путь — квадратично (×4)."),

    q("064", "I en gitt fart er reaksjonslengden 14 meter og bremselengden 14 meter. Hvor lang er stopplengden?",
      "На определённой скорости длина реакции — 14 метров, а тормозной путь — тоже 14 метров. Чему равен остановочный путь?",
      [["28 meter, siden stopplengde er reaksjonslengde pluss bremselengde", "28 метров, ведь остановочный путь — это длина реакции плюс тормозной путь"], ["14 meter, det er den lengste av de to, og bare den teller når du skal stoppe", "14 метров — это большее из двух значений, и при остановке учитывается только оно", "Stopplengden er ikke den lengste enkeltstrekningen, den er summen av begge strekningene til sammen.", "Остановочный путь — это не наибольший из отрезков по отдельности, а сумма обоих отрезков вместе."], ["7 meter, gjennomsnittet av de to", "7 метров — среднее из двух значений", "Stopplengden er ikke et gjennomsnitt, bilen kjører gjennom begge strekningene etter hverandre, så de legges sammen.", "Остановочный путь — не среднее значение: машина проезжает оба отрезка один за другим, поэтому их складывают."], ["196 meter, de to strekningene multipliseres", "196 метров — отрезки нужно перемножить", "Reaksjonslengde og bremselengde er to strekninger etter hverandre, de skal legges sammen, ikke multipliseres.", "Длина реакции и тормозной путь — это два отрезка друг за другом, их нужно складывать, а не перемножать."]],
      "Stopplengde = reaksjonslengde + bremselengde. Bilen kjører først reaksjonslengden mens du oppfatter faren og flytter foten til bremsen, deretter bremselengden mens bilen bremser ned til stopp.",
      "Остановочный путь = длина реакции + тормозной путь. Сначала машина проезжает длину реакции, пока ты замечаешь опасность и переносишь ногу на тормоз, затем — тормозной путь, пока машина тормозит до полной остановки.",
      "Stopplengde — это сумма, а не среднее и не максимум. Складывай оба числа."),

    q("065", "Hva kjennetegner et påbudsskilt?",
      "Что характерно для предписывающего знака (påbudsskilt)?",
      [["Det er rundt og blått, og viser noe du er pålagt å gjøre", "Он круглый и синий, показывает то, что тебе предписано сделать"], ["Det er trekantet med rød kant", "Он треугольный с красной каймой", "Trekantet med rød kant er formen på et fareskilt, ikke et påbudsskilt.", "Треугольная форма с красной каймой — это предупреждающий знак, а не предписывающий."], ["Det viser bare et forslag, ikke noe du må følge", "Он только предлагает, а не обязывает", "Påbudsskilt er bindende, ikke en anbefaling. Du er pålagt å følge det.", "Предписывающий знак обязателен, а не рекомендация — его нужно выполнять."], ["Det er likt et opplysningsskilt, bare med en annen farge", "Он такой же, как информационный знак, просто другого цвета", "Opplysningsskilt gir bare informasjon uten plikt, mens påbudsskilt pålegger deg noe konkret.", "Информационный знак просто информирует без обязательства, а предписывающий требует конкретного действия."]],
      "Påbudsskilt er runde med blå bunnfarge, for eksempel pil som viser påbudt kjøreretning eller påbudt rundkjøring. De forteller hva du MÅ gjøre, i motsetning til fareskilt (advarsel) og forbudsskilt (forbud).",
      "Предписывающие знаки круглые с синим фоном, например стрелка обязательного направления или «Påbudt rundkjøring». Они говорят, что ты ОБЯЗАН сделать — в отличие от предупреждающих (предупреждение) и запрещающих (запрет) знаков.",
      "Синий круг — делай. Белый круг с красным — не делай. Треугольник — берегись."),

    q("066", "Hvilken form og farge har et typisk opplysningsskilt, for eksempel skiltet for motorveg?",
      "Какая форма и цвет у типичного информационного знака, например у знака автомагистрали?",
      [["Firkantet (rektangulært), ofte blått eller hvitt, uten forbud eller påbud", "Прямоугольный, часто синий или белый, без запретов и предписаний"], ["Trekantet med rød kant, som varsler en fare", "Треугольный с красной каймой, предупреждает об опасности", "Det er fareskilt, ikke opplysningsskilt. Opplysningsskilt er firkantet og gir bare informasjon.", "Это предупреждающий знак, а не информационный. Информационный знак прямоугольный и просто информирует."], ["Rundt med rød kant og hvit bunn, som forbyr noe", "Круглый с красной каймой и белым фоном — что-то запрещает", "Det beskriver et forbudsskilt. Opplysningsskilt forbyr ingenting, det bare informerer.", "Это описание запрещающего знака. Информационный ничего не запрещает — он просто сообщает информацию."], ["Det finnes ikke noen egen skiltform for informasjon, alt slås sammen med påbudsskilt", "Отдельной формы для информационных знаков нет, всё объединено с предписывающими", "Opplysningsskilt er en egen kategori (500) og er som regel firkantede, atskilt fra de runde påbudsskiltene.", "Информационные знаки — отдельная категория (500) со своей прямоугольной формой, отдельно от круглых предписывающих."]],
      "Opplysningsskilt (kategori 500) er som regel firkantede og gir informasjon, for eksempel om motorveg, parkering eller stedsnavn. De forbyr eller påbyr ingenting i seg selv, i motsetning til forbuds- og påbudsskilt.",
      "Информационные знаки (категория 500) обычно прямоугольные и дают информацию — например про автомагистраль, парковку или название места. Сами по себе они ничего не запрещают и не предписывают, в отличие от запрещающих и предписывающих знаков.",
      "Форма — главная подсказка: круг решает (запрет/предписание), треугольник предупреждает, прямоугольник просто информирует."),

    q("067", "Er det lov å bruke tåkelys sammen med nærlys?",
      "Можно ли использовать противотуманные фары одновременно с ближним светом?",
      [["Nei, tåkelys skal ikke brukes sammen med nærlys", "Нет, противотуманки нельзя использовать вместе с ближним светом"], ["Ja, det er alltid greit å kombinere dem", "Да, их всегда можно сочетать", "Trafikkreglene § 15 nr. 5 tillater ikke at tåkelys brukes sammen med nærlys.", "Trafikkreglene § 15 nr. 5 не разрешает использовать противотуманные фары вместе с ближним светом."], ["Ja, men bare om vinteren", "Да, но только зимой", "Årstiden endrer ikke regelen, kombinasjonen er ikke tillatt uansett sesong.", "Время года тут ни при чём — сочетание не разрешено в любой сезон."], ["Nei, tåkelys er forbudt å bruke i det hele tatt", "Нет, противотуманки вообще запрещено использовать", "Tåkelys er lov å bruke i tåke eller kraftig nedbør, det er kombinasjonen med nærlys som ikke er tillatt.", "Противотуманки разрешено использовать в тумане или сильных осадках — не разрешено именно сочетать их с ближним светом."]],
      "Trafikkreglene § 15 nr. 5: tåkelys skal ikke brukes sammen med nærlys. De er ment som et alternativ ved dårlig sikt, ikke som en kombinasjon.",
      "Trafikkreglene § 15 nr. 5: противотуманные фары нельзя использовать вместе с ближним светом. Они задуманы как альтернатива при плохой видимости, а не как дополнение к ближнему.",
      "Туманки — это «или/или» с ближним, а не «плюс» к нему."),

    q("068", "Gjelder plikten til å bruke refleksvest ved nødstans bare utenfor tettbygd strøk?",
      "Обязанность надевать светоотражающий жилет при вынужденной остановке действует только за пределами населённого пункта?",
      [
        ["Nei, plikten gjelder for alle som går ut av bilen ved nødstans, uansett hvilken vei det er", "Нет, обязанность касается всех, кто выходит из машины при вынужденной остановке, независимо от того, какая это дорога"],
        ["Ja, i tettbygd strøk er det ikke nødvendig siden det er gatelys", "Да, в населённом пункте это не нужно — там есть уличное освещение", "Bruksforskriften § 1-6 skiller ikke på gatelys eller ikke, plikten gjelder på alle veier, også i tettbygd strøk.", "Bruksforskriften § 1-6 не делает исключений из-за уличного освещения — обязанность действует на всех дорогах, включая населённые пункты."],
        ["Ja, kun på motorveg er det påbudt", "Да, обязательно только на автомагистрали", "Regelen er ikke begrenset til motorveg, den gjelder ved nødstans langs enhver veg.", "Правило не ограничено автомагистралью — оно действует при вынужденной остановке на любой дороге."],
        ["Nei, det gjelder bare føreren, ikke passasjerene", "Нет, это касается только водителя, а не пассажиров", "Plikten gjelder alle som går ut av kjøretøyet ved nødstans, ikke bare føreren.", "Обязанность касается всех, кто выходит из машины при вынужденной остановке, а не только водителя."]
      ],
      "Bruksforskriften § 1-6: enhver som går ut av kjøretøyet ved nødstans langs vei, skal bruke refleksvest. Regelen gjelder på alle veier, ikke bare utenfor tettbygd strøk.",
      "Bruksforskriften § 1-6: каждый, кто выходит из машины при вынужденной остановке на дороге, обязан надеть светоотражающий жилет. Правило действует на всех дорогах, а не только за пределами населённого пункта.",
      "Жилет — правило «для любой дороги», не только для «глухой трассы за городом»."),

    q("069", "Hva bør du være ekstra oppmerksom på når du kjører forbi et vogntog i sterk sidevind?",
      "На что стоит обратить особое внимание, обгоняя фуру в сильный боковой ветер?",
      [
        ["Bilen kan bli utsatt for et kraftig vindkast idet du passerer forbi eller ut av le for vogntoget, hold godt i rattet", "Машину может резко качнуть порывом ветра, когда ты проезжаешь мимо фуры или выходишь из-под её защиты от ветра, — крепко держи руль"],
        ["Vogntoget skjermer deg fullstendig for vinden under hele forbikjøringen", "Фура полностью защищает от ветра на протяжении всего обгона", "Le-sonen bak og ved siden av vogntoget forsvinner brått idet du kommer forbi det, og da kan vinden treffe bilen din med full kraft.", "Зона затишья за фурой и рядом с ней резко исчезает, как только ты её обгоняешь, и тогда ветер может ударить в машину в полную силу."],
        ["Sidevind påvirker bare vogntoget, ikke en vanlig personbil", "Боковой ветер влияет только на фуру, а не на обычную легковушку", "En lettere personbil kan faktisk bli mer påvirket av et vindkast enn det tunge vogntoget, nettopp fordi den veier mindre.", "Более лёгкая легковая машина может пострадать от порыва ветра даже сильнее тяжёлой фуры — именно из-за меньшего веса."],
        ["Det er trygt å kjøre nærmere vogntoget for å redusere luftmotstanden", "Безопаснее держаться ближе к фуре, чтобы снизить сопротивление воздуха", "Å ligge tett inntil et stort kjøretøy gir dårligere sikt og mindre tid til å reagere på vindkast eller bevegelser fra vogntoget.", "Держаться близко к крупной машине означает худший обзор и меньше времени на реакцию при порыве ветра или манёврах фуры."]
      ],
      "Store kjøretøy skjermer for vind. Når du kommer ut av le-sonen ved forbikjøring, kan bilen din plutselig bli truffet av et kraftig sidevindkast. Hold godt i rattet og vær forberedt på å korrigere retningen.",
      "Крупные машины создают зону затишья от ветра. Когда при обгоне ты выходишь из этой зоны, машину может внезапно качнуть сильным порывом бокового ветра. Крепко держи руль и будь готов подправить направление.",
      "Готовься к рывку ветра ЗАРАНЕЕ — как только нос твоей машины выходит за кабину фуры."),

    q("070", "Frontruta dugger innvendig mens du kjører. Hva er riktig å gjøre?",
      "Лобовое стекло запотевает изнутри во время движения. Как правильно поступить?",
      [
        ["Skru på defrosteren/klimaanlegget mot frontruta og senk farten til sikten er god igjen", "Включить обдув/кондиционер на лобовое стекло и снизить скорость, пока видимость не восстановится"],
        ["Tørker ruta med hånden mens du fortsetter å kjøre og ser framover gjennom det du får tørket", "Протираю стекло рукой, продолжая ехать и смотря вперёд через протёртое место", "Å tørke ruta med hånden tar oppmerksomheten og en hånd bort fra kjøringen akkurat når sikten allerede er dårlig.", "Протирание рукой отвлекает внимание и убирает руку от управления именно тогда, когда видимость и так плохая."],
        ["Åpner alle vinduene helt og kjører i samme fart", "Полностью открыть все окна и продолжать ехать с той же скоростью", "Full åpning av alle vinduer i fart gir liten og treg effekt på dugg og løser ikke det umiddelbare sikt-problemet raskt nok.", "Полностью открытые окна на скорости слабо и медленно влияют на запотевание — они не решают проблему с видимостью достаточно быстро."],
        ["Ignorerer det siden dugg forsvinner av seg selv etter noen minutter", "Не обращать внимания — запотевание само пройдёт через пару минут", "Å kjøre videre med dårlig sikt i påvente av at det løser seg selv, er farlig, du bør aktivt bedre sikten med det samme.", "Ехать дальше с плохой видимостью в ожидании, что всё само пройдёт, опасно — видимость нужно улучшать сразу же."]
      ],
      "Dårlig sikt gjennom frontruta er farlig. Bruk defrosteren eller klimaanlegget rettet mot ruta, og senk farten eller finn et trygt sted å stoppe til sikten er god nok til å fortsette.",
      "Плохая видимость через лобовое стекло опасна. Направь обдув или кондиционер на стекло и снизь скорость или найди безопасное место для остановки, пока видимость не станет достаточной, чтобы продолжать движение.",
      "Сначала верни себе обзор, потом уже думай о скорости — не наоборот."),

    q("071", "Tresekundersregelen brukes for å måle trygg avstand i tørt vær. Hva bør du gjøre i regn eller på vinterføre?",
      "Правило трёх секунд используется для оценки безопасной дистанции в сухую погоду. Что делать в дождь или на зимней дороге?",
      [
        ["Øke avstanden betydelig, siden bremselengden blir mye lengre på vått eller glatt føre", "Значительно увеличить дистанцию, ведь тормозной путь на мокрой или скользкой дороге намного длиннее"],
        ["Holde nøyaktig samme avstand, tre sekunder er alltid nok", "Держать точно такую же дистанцию — трёх секунд всегда достаточно", "Tre sekunder er beregnet for tørr vei. På vått eller glatt føre trenger bilen mye lengre tid og strekning på å stoppe.", "Три секунды рассчитаны на сухую дорогу. На мокрой или скользкой машине требуется гораздо больше времени и расстояния, чтобы остановиться."],
        ["Redusere avstanden fordi lavere fart uansett gjør stopplengden kortere", "Сократить дистанцию — ведь на меньшей скорости тормозной путь и так короче", "Selv i lavere fart er bremselengden på glatt eller vått føre lengre enn på tørr vei ved samme fart, så avstanden bør økes, ikke reduseres.", "Даже на меньшей скорости тормозной путь на скользкой или мокрой дороге длиннее, чем на сухой при той же скорости, поэтому дистанцию нужно увеличивать, а не сокращать."],
        ["Bruke tresekundersregelen bare på motorvei, ikke på andre veier i dårlig vær", "Применять правило трёх секунд только на автомагистрали, а не на других дорогах в плохую погоду", "Prinsippet om økt avstand i dårlig føre gjelder på alle typer vei, ikke bare motorvei.", "Принцип увеличенной дистанции в плохих условиях действует на любых дорогах, а не только на автомагистрали."]
      ],
      "Tresekundersregelen er et minimum for tørr vei. På vått føre, snø eller is øker bremselengden mye, så du bør øke avstanden tilsvarende, gjerne til dobbelt så mange sekunder eller mer.",
      "Правило трёх секунд — это минимум для сухой дороги. На мокром покрытии, снегу или льду тормозной путь сильно увеличивается, поэтому дистанцию стоит соразмерно увеличить — например, вдвое или больше.",
      "Плохая погода — это сигнал считать не «тысяча один, тысяча два, тысяча три», а гораздо дольше."),

    q("073", "Du nærmer deg et vegkryss om vinteren der brøytet snø har lagt seg i høye hauger langs sidene, uten at krysset har skilt eller lys. Hva bør du tenke på?",
      "Зимой ты подъезжаешь к перекрёстку без знаков и светофора, где по краям навалены высокие сугробы от уборки снега. О чём стоит помнить?",
      [
        ["Snøhaugene kan skjule sikten til kryssende trafikk, så jeg senker farten ekstra og er forberedt på å stoppe", "Сугробы могут закрывать обзор на перекрёстное движение, поэтому я снижаю скорость сильнее и готов остановиться"],
        ["Snøhauger endrer ikke noe, jeg kjører i vanlig fart siden høyreregelen uansett avgjør", "Сугробы ничего не меняют, еду с обычной скоростью — правило правой руки всё равно решит", "Selv om høyreregelen avgjør hvem som viker, hjelper den ikke hvis du ikke rekker å se trafikken i tide på grunn av dårlig sikt fra snøhaugene.", "Даже если правило правой руки определяет, кто уступает, оно не поможет, если из-за сугробов ты просто не успеешь вовремя заметить машину."],
        ["Kjører nærmere midten av krysset for å se bedre rundt haugene", "Еду ближе к середине перекрёстка, чтобы лучше видеть в объезд сугробов", "Å kjøre unormalt langt ut i krysset for å se bedre, øker faren for kollisjon med kryssende trafikk i stedet for å redusere den.", "Заезжать необычно далеко на перекрёсток ради лучшего обзора увеличивает риск столкновения с перекрёстным движением, а не снижает его."],
        ["Regner med at andre bilister automatisk kjører saktere på grunn av snøhaugene", "Рассчитываю, что другие водители сами поедут медленнее из-за сугробов", "Du kan ikke være sikker på at andre reduserer farten, det er din egen aktsomhet og fart du har kontroll over.", "Нельзя быть уверенным, что другие снизят скорость, — контролировать можно только собственную осторожность и скорость."]
      ],
      "Brøytekanter og snøhauger kan blokkere sikten i kryss selv om det ikke er noe formelt skilt om det. Senk farten, vær klar til å stoppe, og krype forsiktig fram til du har fri sikt før du kjører videre.",
      "Снежные брустверы от уборки могут перекрывать обзор на перекрёстке, даже если формально знаков про это нет. Снизь скорость, будь готов остановиться и аккуратно продвигайся вперёд, пока не появится свободный обзор, прежде чем ехать дальше.",
      "Не видишь дорогу за сугробом — веди себя так, будто там точно кто-то есть."),

    qm("m16", "Hvem har normalt lov til å kjøre i kollektivfelt, i tillegg til buss? Velg alle riktige.", "Кому, помимо автобусов, обычно разрешено ехать по полосе для общественного транспорта? Выбери все верные.", [
      ["Elbil (elektrisk bil)", "Электромобиль", true],
      ["Motorsykkel og moped", "Мотоцикл и мопед", true],
      ["Utrykningskjøretøy med blålys i tjeneste", "Спецтранспорт с включённой мигалкой при исполнении", true],
      ["Vanlig bensin- eller dieselbil med bare føreren om bord", "Обычная бензиновая или дизельная машина только с водителем", false, "En vanlig bensin- eller dieselbil uten passasjerer har ikke generell adgang til kollektivfelt, med mindre lokal skilting sier noe annet.", "Обычная бензиновая или дизельная машина без пассажиров по умолчанию не имеет права ехать по полосе для общественного транспорта, если местные знаки не разрешают иное."]
    ],
    "Trafikkreglene § 5 nr. 2 åpner kollektivfeltet, i tillegg til buss, også for elbil, hydrogenbil, motorsykkel og moped, vanlig sykkel, elsparkesykkel og utrykningskjøretøy i tjeneste. En vanlig fossilbil med bare føreren har ikke generell adgang. Taxi med taklykt kan bruke feltet når skiltet sier «for buss og drosje» (skilt 508.2).",
    "Trafikkreglene § 5 nr. 2, помимо автобусов, разрешает ехать по полосе для общественного транспорта электромобилям, машинам на водороде, мотоциклам и мопедам, обычным велосипедам, электросамокатам и спецтранспорту при исполнении. Обычная машина на бензине или дизеле только с водителем такого права не имеет.",
    "Запоминай списком: элбиль, водород, мото/мопед, велосипед/самокат, спецслужбы — и автобус, конечно. Такси — только если на знаке «buss og drosje»."),

    /* ---------- Несколько правильных ответов ---------- */
    qm("m01", "Hvilket utstyr er lovpålagt å ha i en personbil? Velg alle riktige.", "Какое оборудование обязательно по закону в легковой машине? Выбери все верные.", [
      ["Varseltrekant", "Знак аварийной остановки", true],
      ["Refleksvest", "Светоотражающий жилет", true],
      ["Førstehjelpsskrin", "Аптечка", false, "Førstehjelpsskrin anbefales, men står ikke i forskriften som krav for personbil.", "Аптечка рекомендуется, но в предписании как обязательное для легковой не значится."],
      ["Brannslukker", "Огнетушитель", false, "Brannslukker er påbudt i buss og enkelte spesialkjøretøy, ikke i vanlig personbil.", "Огнетушитель обязателен в автобусах и спецтранспорте, но не в обычной легковой."]
    ],
    "Forskrift om bruk av kjøretøy § 1-6: bilen skal ha minst én varseltrekant og minst én refleksvest som er lett tilgjengelig for føreren.",
    "Forskrift om bruk av kjøretøy § 1-6: в машине должны быть как минимум один знак аварийной остановки и один светоотражающий жилет, легко доступный водителю.",
    "Запомни пару «треугольник + жилет». Всё остальное — по желанию."),

    qm("m02", "Hvilke overtredelser gir 3 prikker i førerkortet (2026)? Velg alle riktige.", "За какие нарушения дают 3 балла (2026)? Выбери все верные.", [
      ["Bruk av håndholdt mobiltelefon", "Телефон в руке за рулём", true],
      ["Kjøring på rødt lys", "Проезд на красный", true],
      ["Kjøring uten lys om dagen", "Езда без света днём", false, "Manglende lys gir gebyr på 4 100 kr, men ingen prikker.", "За отсутствие света штраф 4 100 kr, но без баллов."],
      ["5 km/t over i 50-sone", "+5 км/ч в зоне 50", false, "Inntil 5 km/t over gir bare 1 250 kr og ingen prikker; prikker starter fra 11 km/t over.", "До +5 км/ч — только 1 250 kr без баллов; баллы начинаются с +11."]
    ],
    "Mobil, rødt lys, brudd på vikeplikt, for kort avstand og ulovlig forbikjøring gir 10 750 kr og 3 prikker.",
    "Телефон, красный свет, непропуск, короткая дистанция и незаконный обгон — 10 750 kr и 3 балла.",
    "Группа «10 750 kr + 3 балла»: телефон, красный, vikeplikt, дистанция, обгон."),

    qm("m03", "Hvor er det forbudt å stanse? Velg alle riktige.", "Где запрещена остановка? Выбери все верные.", [
      ["Nærmere enn 5 meter foran gangfelt", "Ближе 5 м перед пешеходным переходом", true],
      ["Nærmere enn 20 meter fra skilt for bussholdeplass", "Ближе 20 м от знака автобусной остановки", true],
      ["I vegkryss og nærmere enn 5 meter fra krysset", "На перекрёстке и ближе 5 м от него", true],
      ["På alle veger med fartsgrense 50 km/t", "На всех дорогах с лимитом 50", false, "Fartsgrensen bestemmer ikke om stans er forbudt; det avgjøres av skilt og de faste avstandsreglene.", "Лимит скорости не определяет запрет остановки — его задают знаки и правила дистанций."]
    ],
    "Trafikkreglene § 17: stans er forbudt i vegkryss og nærmere enn 5 meter fra krysset, nærmere enn 5 meter foran gangfelt og innenfor 20 meter fra holdeplasskilt (unntatt kort av- eller påstigning som ikke hindrer bussen).",
    "Trafikkreglene § 17: остановка запрещена на перекрёстке и ближе 5 м от него, ближе 5 м перед переходом и в пределах 20 м от знака остановки транспорта (кроме короткой посадки или высадки, если она не мешает автобусу).",
    "Две цифры: 5 м (переход, перекрёсток) и 20 м (остановка автобуса/трамвая)."),

    qm("m04", "Hvem har du vikeplikt for når du kjører ut fra en parkeringsplass? Velg alle riktige.", "Кому ты уступаешь, выезжая с парковки? Выбери все верные.", [
      ["Kjørende på vegen", "Транспорту на дороге", true],
      ["Gående på fortauet", "Пешеходам на тротуаре", true],
      ["Syklende på sykkelveg langs vegen", "Велосипедистам на велодорожке вдоль дороги", true],
      ["Ingen: høyreregelen gjelder", "Никому: действует правило правой руки", false, "Høyreregelen gjelder ikke ved utkjøring fra parkeringsplass, gårdsveg eller lignende. Der viker du for alle.", "Правило правой руки не работает при выезде с парковки, двора и т.п. — там уступаешь всем."]
    ],
    "Trafikkreglene § 7 nr 4: den som kommer fra parkeringsplass, eiendom, bensinstasjon, gårdsveg eller annen veg som ikke er åpen for alminnelig ferdsel, har vikeplikt for annen trafikant, også gående og syklende.",
    "Trafikkreglene § 7 nr 4: выезжающий с парковки, участка, заправки, двора и т.п. уступает всем — и машинам, и пешеходам, и велосипедистам.",
    "Выезд с «не-дороги» = уступи всем без исключения."),

    qm("m05", "I hvilke situasjoner gjelder IKKE høyreregelen? Velg alle riktige.", "В каких случаях правило правой руки НЕ действует? Выбери все верные.", [
      ["Når krysset er regulert med trafikklys som virker", "Когда перекрёсток регулируется работающим светофором", true],
      ["Når du har vikepliktskilt eller stoppskilt", "Когда у тебя знак «уступи» или STOP", true],
      ["Når du kjører ut fra gårdsveg eller parkeringsplass", "Когда выезжаешь со двора или парковки", true],
      ["I et vanlig kryss uten skilt og lys", "На обычном перекрёстке без знаков и светофора", false, "Det er nettopp der høyreregelen gjelder: uten skilt og lys viker du for trafikk fra høyre.", "Именно там правило правой руки и действует: без знаков и светофора уступаешь тому, кто справа."]
    ],
    "Rangordningen er: politiets tegn, trafikklys, skilt, og til slutt de generelle reglene som høyreregelen. Ved utkjøring fra gårdsveg og lignende har du vikeplikt for alle.",
    "Порядок: указания полиции, светофор, знаки, и только потом общие правила вроде правила правой руки. При выезде со двора уступаешь всем.",
    "Правило правой руки — «запасное»: работает, только когда нет ничего другого."),

    qm("m06", "Hva er riktig om sikring av barn i bil? Velg alle riktige.", "Что верно про перевозку детей? Выбери все верные.", [
      ["Barn under 135 cm skal bruke godkjent barnesikring", "Дети ниже 135 см — в одобренном детском удерживающем устройстве", true],
      ["Føreren har ansvaret for at barn under 15 år er sikret", "За детей младше 15 лет отвечает водитель", true],
      ["Barn over 135 cm kan bruke bilens vanlige belte", "Дети выше 135 см могут пользоваться обычным ремнём", true],
      ["Barn kan sitte på fanget hvis turen er kort", "На короткую поездку ребёнка можно взять на колени", false, "Det finnes ikke noe unntak for korte turer. Alle skal være sikret hele tiden.", "Исключений для коротких поездок нет — все должны быть пристёгнуты всегда."]
    ],
    "Grensen er 135 cm: under den skal barn ha godkjent barnesikring, over den holder bilbelte. Fører har ansvaret for passasjerer under 15 år.",
    "Порог 135 см: ниже — детское устройство, выше — достаточно ремня. За пассажиров младше 15 отвечает водитель.",
    "135 см и 15 лет — две цифры, которые надо помнить."),

    qm("m07", "Hva er riktig om alkohol og bilkjøring i Norge? Velg alle riktige.", "Что верно про алкоголь и вождение в Норвегии? Выбери все верные.", [
      ["Promillegrensen er 0,2", "Лимит — 0,2 промилле", true],
      ["Du kan fortsatt ha promille morgenen etter en fest", "Утром после вечеринки в крови ещё может быть алкоголь", true],
      ["Kaffe og dusj senker promillen", "Кофе и душ снижают промилле", false, "Bare tid bryter ned alkoholen, omtrent 0,1–0,15 promille i timen. Kaffe gjør deg bare mer våken.", "Алкоголь выводит только время, примерно 0,1–0,15 промилле в час. Кофе лишь бодрит."],
      ["Grensen er 0,5 som i mange andre land", "Лимит 0,5, как во многих странах", false, "Norge har en strengere grense enn mange land: 0,2 promille.", "В Норвегии лимит строже, чем во многих странах: 0,2 промилле."]
    ],
    "Vegtrafikkloven § 22: promillegrensen er 0,2. Kroppen bryter ned alkohol sakte, så «dagen derpå» kan du fortsatt være over grensen.",
    "Vegtrafikkloven § 22: лимит 0,2 промилле. Организм расщепляет алкоголь медленно, поэтому «на следующий день» можно всё ещё быть над лимитом.",
    "0,2 — это практически ноль. Если пил вечером, утром — не за руль без проверки."),

    qm("m08", "I hvilke byer må du betale piggdekkgebyr (2026)? Velg alle riktige.", "В каких городах платят сбор за шипованные шины (2026)? Выбери все верные.", [
      ["Oslo", "Осло", true],
      ["Bergen", "Берген", true],
      ["Trondheim", "Тронхейм", true],
      ["Stavanger", "Ставангер", false, "Stavanger avviklet piggdekkgebyret i 2023.", "Ставангер отменил сбор за шипы в 2023 году."]
    ],
    "Piggdekkgebyr kreves i Oslo, Bergen og Trondheim. Stavanger avviklet ordningen i 2023.",
    "Сбор за шипы действует в Осло, Бергене и Тронхейме. Ставангер отменил его в 2023.",
    "Три города: Oslo, Bergen, Trondheim."),

    qm("m09", "Hva er riktig om bruk av lys? Velg alle riktige.", "Что верно про использование света? Выбери все верные.", [
      ["Nærlys eller kjørelys skal være på hele døgnet, også om dagen", "Ближний свет или дневные ходовые огни обязательны круглосуточно, и днём", true],
      ["Fjernlys skal slås av ved møtende trafikk", "Дальний свет выключают при встречном транспорте", true],
      ["Fjernlys skal slås av når du ligger bak en annen bil", "Дальний свет выключают, когда едешь за другой машиной", true],
      ["Tåkelys kan brukes når som helst", "Противотуманные фары можно включать когда угодно", false, "Tåkelys skal bare brukes ved tåke, snøvær eller annen dårlig sikt, ellers blender de.", "Противотуманки — только в туман, снегопад или другую плохую видимость, иначе они слепят."]
    ],
    "Trafikkreglene § 15: nærlys eller kjørelys hele døgnet; fjernlys skal ikke brukes slik at det blender møtende eller bilen foran. Tåkelys bare ved dårlig sikt.",
    "Trafikkreglene § 15: ближний свет или ходовые огни всегда; дальний нельзя использовать так, чтобы слепить встречных или машину впереди. Противотуманки только при плохой видимости.",
    "Дальний свет = «никого впереди и навстречу». Иначе ближний."),

    qm("m10", "Hva er riktig om dekk om vinteren? Velg alle riktige.", "Что верно про зимние шины? Выбери все верные.", [
      ["Minste mønsterdybde i vinterperioden er 3 mm", "Минимальная глубина протектора зимой — 3 мм", true],
      ["Piggdekk er tillatt i Sør-Norge fra 1. november", "Шипы разрешены на юге Норвегии с 1 ноября", true],
      ["Piggdekk kan brukes hele året", "Шипы можно использовать круглый год", false, "Piggdekk er bare tillatt i vinterperioden (til første mandag etter 2. påskedag), eller når føret krever det.", "Шипы разрешены только в зимний период (до первого понедельника после 2. påskedag) или когда этого требуют дорожные условия."],
      ["Sommerdekk er alltid lov, uansett føre", "Летние шины разрешены всегда, при любых условиях", false, "Dekkene skal passe føret. På snø og is oppfyller sommerdekk ikke kravet til veggrep.", "Шины должны соответствовать условиям. На снегу и льду летняя резина не отвечает требованию к сцеплению."]
    ],
    "Fra 1. november til første søndag etter 2. påskedag (Nord-Norge 16. oktober–30. april) er kravet minst 3 mm mønster. Piggdekk kan brukes i samme periode.",
    "С 1 ноября до первого воскресенья после 2. påskedag (север: 16 октября – 30 апреля) требуется минимум 3 мм протектора. Шипы — в тот же период.",
    "Зимой 3 мм, летом 1,6 мм. Шипы — с 1 ноября."),

    qm("m11", "Hvilke kjøretøy og trafikanter har ikke lov til å bruke motorveg? Velg alle riktige.", "Кому нельзя на автомагистраль? Выбери все верные.", [
      ["Gående", "Пешеходам", true],
      ["Syklende", "Велосипедистам", true],
      ["Kjøretøy som ikke kan holde minst 40 km/t", "Транспорту, не способному ехать 40 км/ч", true],
      ["Elbiler", "Электромобилям", false, "Elbiler er vanlige biler og kan kjøre på motorveg. Regelen handler om fartsevne, ikke drivstoff.", "Электромобили — обычные машины и ездят по автомагистрали. Правило про способность держать скорость, а не про тип двигателя."]
    ],
    "På motorveg er det forbudt for gående, syklende og kjøretøy som ikke kan eller får kjøre minst 40 km/t. Det er også forbudt å stanse, rygge, snu og parkere.",
    "На автомагистрали запрещены пешеходы, велосипеды и транспорт, который не может ехать минимум 40 км/ч. Также запрещены остановка, движение задним ходом, разворот и парковка.",
    "Автомагистраль — только для тех, кто держит 40+ км/ч, и без остановок."),

    qm("m12", "Hva er riktig om tilhenger med førerkort klasse B? Velg alle riktige.", "Что верно про прицеп с категорией B? Выбери все верные.", [
      ["Tilhenger med tillatt totalvekt inntil 750 kg kan alltid trekkes", "Прицеп с разрешённой полной массой до 750 кг можно тянуть всегда", true],
      ["Tyngre tilhenger er lov hvis bil og henger til sammen ikke overstiger 3 500 kg", "Прицеп тяжелее можно, если сумма масс машины и прицепа не превышает 3 500 кг", true],
      ["Med kode 96 kan samlet vekt være inntil 4 250 kg", "С кодом 96 суммарная масса может быть до 4 250 кг", true],
      ["Alle tilhengere inntil 3 500 kg er lov uansett bil", "Любой прицеп до 3 500 кг можно тянуть с любой машиной", false, "3 500 kg er grensen for bil og henger til sammen, ikke for hengeren alene.", "3 500 кг — предел для машины и прицепа вместе, а не для прицепа отдельно."]
    ],
    "Klasse B: henger inntil 750 kg, eller tyngre henger så lenge bil + henger ≤ 3 500 kg. Kode 96 utvider til 4 250 kg samlet, klasse BE til henger inntil 3 500 kg.",
    "Категория B: прицеп до 750 кг, либо тяжелее при условии машина + прицеп ≤ 3 500 кг. Код 96 расширяет до 4 250 кг суммарно, категория BE — до прицепа 3 500 кг.",
    "Считай сумму: машина + прицеп ≤ 3 500 кг. Прицеп ≤ 750 кг — считать не надо."),

    qm("m13", "Hva er riktig om prikker i førerkortet? Velg alle riktige.", "Что верно про штрафные баллы? Выбери все верные.", [
      ["8 prikker i løpet av 3 år gir tap av førerkort i 6 måneder", "8 баллов за 3 года — лишение прав на 6 месяцев", true],
      ["I prøveperioden (første 2 år) teller hver prikk dobbelt", "В испытательный срок (первые 2 года) каждый балл считается вдвойне", true],
      ["Prikker slettes 3 år etter at de ble gitt", "Баллы сгорают через 3 года после получения", true],
      ["Prikkene forsvinner hvis du betaler boten med en gang", "Баллы исчезают, если сразу оплатить штраф", false, "Betaling av boten endrer ikke prikkene. De står i 3 år uansett.", "Оплата штрафа на баллы не влияет — они висят 3 года в любом случае."]
    ],
    "Prikkbelastning: 8 prikker på 3 år gir 6 måneders tap. Nye førere får dobbelt antall prikker de første 2 årene. Prikkene slettes etter 3 år.",
    "Система баллов: 8 баллов за 3 года — лишение на 6 месяцев. Новички первые 2 года получают двойные баллы. Баллы сгорают через 3 года.",
    "Цифры: 8 баллов, 3 года, 6 месяцев, ×2 первые 2 года."),

    qm("m14", "Hva plikter du å gjøre hvis du er innblandet i en trafikkulykke? Velg alle riktige.", "Что ты обязан сделать, если попал в ДТП? Выбери все верные.", [
      ["Stanse straks og hjelpe skadde", "Немедленно остановиться и помочь пострадавшим", true],
      ["Oppgi navn og adresse til de andre involverte", "Сообщить другим участникам своё имя и адрес", true],
      ["Varsle politiet hvis noen er skadet, og skaden ikke er ubetydelig", "Уведомить полицию, если кто-то пострадал и травма не пустяковая", true],
      ["Kjøre videre hvis du mener skaden er liten", "Уехать, если считаешь, что ущерб небольшой", false, "Plikten til å stanse og utveksle opplysninger gjelder uansett hvor liten skaden virker. Å kjøre fra stedet er straffbart.", "Обязанность остановиться и обменяться данными действует при любом, даже пустяковом ущербе. Уехать с места — наказуемо."]
    ],
    "Vegtrafikkloven § 12: alle som er innblandet skal straks stanse, hjelpe skadde, og oppgi navn og adresse. Ved personskade som ikke er ubetydelig skal politiet varsles, og du skal ikke forlate stedet uten samtykke. Ved bare materiell skade fyller partene ut skademelding.",
    "Vegtrafikkloven § 12: все участники обязаны немедленно остановиться, помочь пострадавшим и сообщить имя и адрес. При травмах, которые не пустяковые, уведомляют полицию и не покидают место без её согласия. При только материальном ущербе стороны заполняют skademelding.",
    "Три обязанности: остановиться, помочь, назваться. Травма — плюс полиция."),

    qm("m15", "Hvor er forbikjøring forbudt, uansett fartsgrense? Velg alle riktige.", "Где обгон запрещён независимо от ограничения скорости? Выбери все верные.", [
      ["Ved uoversiktlig bakketopp", "На вершине подъёма с плохим обзором", true],
      ["I uoversiktlig sving", "В повороте с плохим обзором", true],
      ["Forbi en bil som skjuler sikten til et gangfelt", "Обгон машины, которая закрывает обзор пешеходного перехода", true],
      ["I en 30-sone, selv om vegen er rett og oversiktlig", "В зоне 30, даже если дорога прямая и просматривается", false, "En lav fartsgrense alene forbyr ikke forbikjøring, det er sikten og situasjonen som avgjør.", "Само по себе низкое ограничение не запрещает обгон — решает видимость и ситуация."]
    ],
    "Forbikjøring er forbudt der sikten er for dårlig til å vurdere om det er trygt, for eksempel ved bakketopp og uoversiktlig sving, (trafikkreglene § 12 nr 5), og forbi et kjøretøy som skjuler sikten til et gangfelt (§ 12 nr 6). Fartsgrensen alene avgjør ikke dette.",
    "Обгон запрещён там, где видимость слишком плохая, чтобы оценить безопасность — например на вершине подъёма, в непросматриваемом повороте (trafikkreglene § 12 nr 5), а также обгон машины, которая закрывает обзор перехода (§ 12 nr 6). Само по себе ограничение скорости на это не влияет.",
    "Спроси себя: вижу ли я достаточно далеко вперёд? Если нет — обгона нет, независимо от знака скорости."),

    q("074", "Du kjører ut fra en bensinstasjon og må krysse et sykkelfelt for å komme ut på vegen. En syklist kommer langs sykkelfeltet i vanlig fart. Hvem har vikeplikt?",
      "Ты выезжаешь с заправки и должен пересечь велополосу, чтобы попасть на дорогу. Велосипедист едет по велополосе с обычной скоростью. Кто уступает?",
      [
        ["Du har vikeplikt for syklisten", "Уступаю я — водитель, выезжающий с заправки"],
        ["Syklisten har vikeplikt for deg, siden du kommer fra en bensinstasjon", "Уступает велосипедист, раз я еду с заправки", "Det er motsatt: den som kjører ut fra en bensinstasjon, parkeringsplass eller lignende sted har vikeplikt for dem som allerede er på vegen eller sykkelfeltet.", "Наоборот: тот, кто выезжает с заправки, парковки и подобного места, уступает тем, кто уже едет по дороге или велополосе."],
        ["De har lik rett, så den som kommer først bestemmer", "У нас равные права, кто первый — тот и едет", "Ved utkjøring fra en bensinstasjon gjelder ikke rekkefølgen, det er den som kjører ut som har vikeplikt uansett.", "При выезде с заправки очерёдность роли не играет — уступает именно выезжающий, независимо от того, кто подъехал первым."],
        ["Vikeplikten avhenger av hvem som har høyest fart", "Кто уступает, зависит от того, у кого скорость выше", "Farten til de involverte avgjør ikke hvem som har vikeplikt her, det er selve situasjonen (utkjøring fra bensinstasjon) som avgjør.", "Скорость участников тут ни при чём — кто уступает, определяет сама ситуация выезда с заправки, а не скорость."]
      ],
      "Trafikkreglene § 7 nr 4: den som kjører ut fra en bensinstasjon, parkeringsplass, gårdsplass, gatetun eller lignende sted, har vikeplikt for all trafikk på vegen og sykkelfeltet, inkludert syklister som kjører langs det.",
      "Trafikkreglene § 7 nr 4: тот, кто выезжает с заправки, парковки, двора, из жилой зоны или похожего места, обязан уступить всему транспорту на дороге и велополосе, включая велосипедистов, которые по ней едут.",
      "Заправка, двор, парковка — отовсюду, откуда ты выезжаешь на дорогу, уступать должен ты."),

    q("075", "Du parkerer bilen langs en vei i mørket, utenfor tettbygd strøk, uten gatelys i nærheten. Hva sier reglene om lys på bilen mens den står parkert?",
      "Ты паркуешь машину вдоль дороги в темноте, за городом, без уличного освещения поблизости. Что говорят правила про свет на машине, пока она стоит?",
      [
        ["Bilen skal ha parkeringslys tent, siden sikten uten gatelys er for dårlig", "Должны гореть стояночные огни — без уличного освещения видимость слишком плохая"],
        ["Det holder at refleksene bak lyser opp i møtende lys, lys trengs ikke", "Достаточно, что светоотражатели сзади отражают свет фар — огни не нужны", "Refleksene alene er ikke nok i mørket uten gatelys, da kreves det tent parkeringslys for at bilen skal være synlig i god tid.", "Одних отражателей в темноте без уличного освещения недостаточно — нужны включённые стояночные огни, чтобы машину было видно заранее."],
        ["Lys er bare påkrevd om natten etter klokken 24, ikke tidligere på kvelden", "Свет нужен только после полуночи, не раньше вечером", "Kravet avhenger av siktforholdene der du parkerer, ikke av et bestemt klokkeslett.", "Требование зависит от условий видимости на месте стоянки, а не от конкретного времени суток."],
        ["Det holder med nærlys slått på mens bilen står parkert", "Достаточно включить ближний свет, пока машина стоит", "Nærlys er beregnet på kjøring og vil blende møtende trafikk når bilen står stille, riktig løsning er svakere parkeringslys.", "Ближний свет рассчитан на движение и будет слепить встречных, пока машина стоит — правильное решение именно слабые стояночные огни."]
      ],
      "Trafikkreglene § 15 nr 4: en parkert bil skal ha parkeringslys tent når sikten er dårlig, for eksempel i mørket uten gatelys. Er det godt gatelys eller lyst nok, trengs det ikke.",
      "Trafikkreglene § 15 nr 4: у припаркованной машины должны гореть стояночные огни, если видимость плохая — например, в темноте без уличного освещения. Если освещение хорошее или светло, огни не нужны.",
      "Правило простое: видно тебя и так — огни не нужны, темно и глухо — включай стояночные."),

    q("076", "Bilen foran deg har lagt seg til venstre i kjørefeltet og blinker til venstre for å svinge inn på en sidevei. Vegen er bred nok, og det er ikke sperrelinje. Hvordan kjører du forbi?",
      "Машина впереди сместилась влево в своей полосе и включила левый поворотник, чтобы свернуть на боковую дорогу. Дорога достаточно широкая, сплошной линии нет. Как её обгонять?",
      [
        ["Kjører forbi på høyre side, med forsvarlig avstand", "Обгоняю справа, на безопасной дистанции"],
        ["Kjører forbi på venstre side, som ved vanlig forbikjøring", "Обгоняю слева, как при обычном обгоне", "Når bilen foran tydelig skal svinge til venstre, skal du kjøre forbi på høyre side, ikke venstre, siden den ikke kommer til å krysse din bane til høyre.", "Когда машина впереди явно собирается повернуть налево, обгонять нужно справа, а не слева — она не пересечёт твою полосу справа."],
        ["Venter bak til bilen har svingt ferdig, siden forbikjøring her er helt forbudt", "Жду сзади, пока машина не закончит поворот — обгон здесь вообще запрещён", "Forbikjøring på høyre side av en venstresvingende bil er tillatt når det er plass og forsvarlig, det er ikke forbudt i denne situasjonen.", "Обгон справа машины, поворачивающей налево, разрешён, если есть место и это безопасно — в этой ситуации он не запрещён."],
        ["Blinker venstre og legger meg tett inntil bilen foran før jeg kjører forbi til høyre", "Включаю левый поворотник и прижимаюсь к машине впереди перед обгоном справа", "Å blinke venstre når du skal forbi på høyre side gir feil signal om hvor du skal, og å legge deg tett inntil øker faren unødig.", "Включать левый поворотник, когда обгоняешь справа, даёт неверный сигнал другим о твоих намерениях, а слишком плотное сближение без нужды повышает риск."]
      ],
      "Trafikkreglene § 12 nr 1 a: en bil som har lagt seg til venstre og tydelig skal svinge til venstre, skal kjøres forbi på høyre side, når det er plass og forsvarlig.",
      "Trafikkreglene § 12 nr 1 a: машину, которая сместилась влево и явно собирается повернуть налево, обгоняют справа (так требует закон), если есть место и это безопасно.",
      "Левый поворотник впереди — значит обгоняй справа, а не слева."),

    q("077", "Du blir stoppet i en kontroll og blåser 0,3 i promille, altså over grensen på 0,2 men under 0,5. Hva er riktig om dette?",
      "Тебя остановили на проверке, и промилле у тебя 0,3 — выше лимита 0,2, но ниже 0,5. Что здесь верно?",
      [
        ["Det er uansett straffbart å kjøre, selv om promillen er under 0,5", "Это всё равно наказуемо, даже если промилле ниже 0,5"],
        ["Det er helt lovlig å kjøre så lenge promillen er under 0,5", "Это совершенно законно, пока промилле ниже 0,5", "Promillegrensen for å kjøre lovlig er 0,2, ikke 0,5. Alt over 0,2 er straffbart, uansett hvor mye under 0,5 det er.", "Законный предел для вождения — 0,2, а не 0,5. Всё, что выше 0,2, наказуемо, даже если это намного ниже 0,5."],
        ["Det straffes bare med en muntlig advarsel fra politiet", "За это только устно предупреждают — и всё", "Kjøring i alkoholpåvirket tilstand er straffbart etter vegtrafikkloven, ikke noe som avgjøres med en muntlig advarsel alene.", "Вождение в состоянии опьянения наказуемо по vegtrafikkloven — это не вопрос устного предупреждения."],
        ["Det har ingen konsekvenser så lenge du kjører pent og ikke lager ulykke", "Это не влечёт последствий, если ты едешь аккуратно и не попал в ДТП", "Straffbarheten avhenger av promillen i blodet på kjøretidspunktet, ikke av hvordan du kjørte eller om det skjedde en ulykke.", "Наказуемость зависит от уровня промилле в момент вождения, а не от того, как ты ехал и случилось ли ДТП."]
      ],
      "Promillegrensen i Norge er 0,2. Alt over 0,2 er straffbart og medfører reaksjon fra politiet. Fra rundt 0,5 og oppover blir reaksjonen normalt strengere, med tap av førerkort og risiko for fengsel, avhengig av promillenivået.",
      "Лимит промилле в Норвегии — 0,2. Всё, что выше 0,2, наказуемо и влечёт реакцию со стороны полиции. Примерно от 0,5 и выше реакция обычно строже — лишение прав и риск тюрьмы, в зависимости от уровня промилле.",
      "0,2 — это уже красная черта, а не «ещё чуть-чуть можно»."),

    q("078", "Du skal kjøre inn på motorveien via påkjøringsfeltet. Trafikken på motorveien er tett, men det er fortsatt luker du kan bruke. Hva er riktig fremgangsmåte?",
      "Ты выезжаешь на автомагистраль по полосе разгона. Движение плотное, но просветы всё же есть. Как правильно действовать?",
      [
        ["Bruker hele påkjøringsfeltet til å øke farten og flette inn i en luke uten å stoppe", "Использую всю полосу разгона, чтобы набрать скорость и влиться в просвет, не останавливаясь"],
        ["Stopper ved slutten av påkjøringsfeltet og venter til veien er helt fri", "Останавливаюсь в конце полосы разгона и жду, пока дорога не станет совсем свободной", "Å stoppe i påkjøringsfeltet er farlig og unødvendig, feltet er laget for at du skal øke farten og flette inn, ikke for å vente stillestående.", "Останавливаться на полосе разгона опасно и не нужно — она сделана для разгона и слияния с потоком, а не для стоянки в ожидании."],
        ["Kjører inn i lav fart med en gang og lar bilene på motorveien bremse for meg", "Сразу выезжаю на низкой скорости и жду, что машины на магистрали притормозят ради меня", "Trafikken på motorveien har som regel forkjørsrett, og lav fart ved innkjøring tvinger andre til brå oppbremsing, noe som øker faren.", "У транспорта на магистрали, как правило, преимущество, а низкая скорость при въезде вынуждает остальных резко тормозить — это повышает риск."],
        ["Krysser rett over i venstre felt med en gang for å unngå å flette inn i høyre felt", "Сразу пересекаю в левую полосу, чтобы не вливаться в правую", "Du skal flette inn i feltet nærmest påkjøringsfeltet først, ikke krysse rett over flere felt uten å forsikre deg om at det er trygt.", "Сначала нужно влиться в ближайшую к полосе разгона полосу, а не сразу пересекать несколько полос, не убедившись, что это безопасно."]
      ],
      "Bruk hele påkjøringsfeltet til å tilpasse farten din til trafikken på motorveien, og flett inn i en luke i feltet nærmest deg uten å stoppe. Å stoppe i påkjøringsfeltet skaper fare for bilene bak deg.",
      "Используй всю полосу разгона, чтобы подстроить скорость под поток на магистрали, и влейся в просвет в ближайшей полосе, не останавливаясь. Остановка на полосе разгона создаёт опасность для машин позади тебя.",
      "Полоса разгона существует, чтобы ты подстроился под поток, а не чтобы упираться и ждать в ней."),

    qm("m17", "Du kjører i tett tåke. Velg alle riktige.", "Ты едешь в густом тумане. Выбери все верные.", [
      ["Senker farten tydelig, siden du ser kortere enn vanlig", "Заметно снижаю скорость — видимость короче обычной", true],
      ["Bruker nærlys, ikke fjernlys", "Использую ближний свет, не дальний", true],
      ["Kan bruke tåkelys foran i stedet for nærlys, og tåkelys bak", "Могу включить передние противотуманки вместо ближнего и задний противотуманный", true],
      ["Slår på fjernlys for å se lengst mulig fremover", "Включаю дальний свет, чтобы видеть как можно дальше", false, "Fjernlys reflekteres i tåkedråpene og blender deg selv, det gir dårligere sikt, ikke bedre.", "Дальний свет отражается от капель тумана и слепит самого водителя — видимость от этого становится хуже, а не лучше."]
    ],
    "I tett tåke skal du senke farten og kjøre med nærlys, eller med tåkelys foran i stedet for nærlys — trafikkreglene § 15 nr 5 tillater ikke tåkelys sammen med nærlys. Tåkebaklys gjør deg synlig bakfra. Fjernlys reflekteres i tåken og blender deg selv.",
    "В густом тумане снижай скорость и езжай с ближним светом или с передними противотуманками вместо ближнего — trafikkreglene § 15 nr 5 не разрешает включать их вместе. Задний противотуманный делает тебя заметным сзади. Дальний отражается в тумане и слепит тебя самого.",
    "В тумане дальний свет — это свет самому себе в глаза."),

    q("079", "Du kjører på landevei og kolliderer med en elg som springer ut i vegen. Elgen blir skadd og springer inn i skogen. Hva er du pliktig til å gjøre?",
      "Ты едешь по дороге, и в машину выбегает лось — ты сталкиваешься с ним. Лось получает травму и убегает в лес. Что ты обязан сделать?",
      [
        ["Varsler politiet og merker stedet der elgen forsvant inn i skogen, slik at den kan bli funnet", "Уведомляю полицию и отмечаю место, где лось скрылся в лесу, чтобы его смогли найти"],
        ["Kjører videre siden elgen selv løp ut i vegen og det ikke er mitt ansvar", "Еду дальше — лось сам выбежал на дорогу, это не моя ответственность", "Plikten til å varsle og merke stedet gjelder uansett hvem sin «feil» sammenstøtet var, det handler om dyrevelferd, ikke skyld.", "Обязанность уведомить и отметить место действует независимо от того, чья «вина» в столкновении — дело в благополучии животного, а не в виновности."],
        ["Ringer bare veterinær, politiet trenger ikke varsles ved viltpåkjørsel", "Звоню только ветеринару, полицию при сбитом звере уведомлять не нужно", "Politiet skal alltid varsles ved påkjørsel av hjortevilt som elg, slik at ettersøk kan settes i gang, en veterinær alene er ikke nok.", "При сбитом копытном звере, таком как лось, всегда уведомляют полицию, чтобы организовать поиск, одного ветеринара недостаточно."],
        ["Trenger bare å merke stedet dersom elgen døde på stedet med en gang", "Отмечать место нужно только если лось погиб на месте сразу", "Plikten til å merke stedet og varsle gjelder også når dyret er skadd og springer videre, ikke bare når det dør med en gang.", "Обязанность отметить место и уведомить действует и когда зверь ранен и убегает, а не только когда он умирает сразу на месте."]
      ],
      "Ved påkjørsel av hjortevilt som elg, hjort eller rådyr skal du varsle politiet (02800) og om mulig merke stedet der dyret forsvant, slik at ettersøkspersonell kan finne og avlive det skadde dyret.",
      "При столкновении с копытным зверем — лосем, оленем или косулей — нужно уведомить полицию (02800) и, если возможно, отметить место, где зверь скрылся, чтобы поисковая группа могла найти и, если нужно, усыпить раненое животное.",
      "Сбил лося — звони в полицию и отмечай место, даже если зверь убежал сам."),

    q("080", "Du kjører på en vanlig vei. Bak deg nærmer et utrykningskjøretøy seg raskt med blålys og sirene. Vegen er ikke bred nok til at det kan kjøre forbi deg der du er nå. Hva gjør du?",
      "Ты едешь по обычной дороге. Сзади быстро приближается спецтранспорт с мигалкой и сиреной. Дорога там, где ты сейчас, недостаточно широка, чтобы он мог тебя объехать. Что делаешь?",
      [
        ["Kjører mot siden av vegen så snart det er trygt og senker farten, eventuelt stopper, for å gi fri veg", "Как только безопасно, прижимаюсь к краю дороги и снижаю скорость, при необходимости останавливаюсь, чтобы дать дорогу"],
        ["Øker farten for å finne et sted å svinge av raskere", "Увеличиваю скорость, чтобы быстрее найти место для съезда", "Å øke farten med et utrykningskjøretøy tett bak øker faren, du skal heller senke farten og gi plass så snart det er trygt.", "Увеличивать скорость, когда спецтранспорт едет прямо за тобой, повышает риск — нужно, наоборот, снизить скорость и уступить место, как только это безопасно."],
        ["Bremser brått rett der jeg er, siden jeg har forkjørsrett i eget felt", "Резко торможу прямо на месте — у меня преимущество в своей полосе", "Utrykningskjøretøy med blålys og sirene har forkjørsrett over deg, og brå bremsing uten å flytte deg til siden gir det ikke plass til å passere.", "У спецтранспорта с мигалкой и сиреной преимущество перед тобой, а резкое торможение без смещения к краю не даёт ему места для проезда."],
        ["Fortsetter i samme fart og felt, siden det er utrykningskjøretøyets ansvar å finne en vei forbi", "Продолжаю ехать в том же темпе и той же полосе — найти способ объехать это задача спецтранспорта", "Alle andre trafikanter skal aktivt gi fri veg for utrykningskjøretøy, det er ikke bare opp til dem å finne en løsning selv.", "Все остальные участники движения обязаны активно уступать дорогу спецтранспорту — найти проезд не только его собственная задача."]
      ],
      "Når et utrykningskjøretøy nærmer seg med blålys og sirene, skal du gi fri veg: kjør mot siden så snart det er trygt, senk farten og stopp om nødvendig, uten brå oppbremsing.",
      "Когда приближается спецтранспорт с мигалкой и сиреной, нужно уступить дорогу: как только это безопасно — прижаться к краю, снизить скорость и при необходимости остановиться, без резкого торможения.",
      "Мигалка сзади — сигнал прижаться и сбросить скорость, а не искать запасной выход на бегу."),

    q("081", "Du holder mobiltelefonen i hånden mens du kjører, men ser bare raskt på skjermen for å sjekke klokken, uten å ringe eller skrive. Er dette lovlig?",
      "Ты держишь телефон в руке за рулём, но лишь быстро смотришь на экран, чтобы узнать время, не звонишь и не пишешь. Это законно?",
      [
        ["Nei, det er forbudt å holde mobiltelefonen i hånden mens du kjører, uansett hva du bruker den til", "Нет, держать телефон в руке за рулём запрещено независимо от того, для чего ты его используешь"],
        ["Ja, forbudet gjelder bare å ringe eller skrive meldinger, ikke å bare se på skjermen", "Да, запрет касается только звонков и сообщений, а не просто взгляда на экран", "Forbudet gjelder å holde telefonen i hånden, uavhengig av om du ringer, skriver eller bare sjekker klokken på skjermen.", "Запрет касается самого факта держания телефона в руке, независимо от того, звонишь ты, пишешь или просто смотришь на время."],
        ["Ja, så lenge bilen står i ro et kort sekund i kø", "Да, если машина на секунду остановилась в пробке", "Så lenge du kjører bilen, altså er en del av trafikken og ikke har parkert, gjelder forbudet mot å holde telefonen også i korte stopp i kø.", "Пока ты ведёшь машину, то есть участвуешь в движении и не припарковался, запрет на держание телефона действует и в короткие остановки в пробке."],
        ["Ja, det er bare forbudt dersom det fører til at du kjører uforsvarlig", "Да, запрет действует только если это приводит к неосторожному вождению", "Forbudet mot å holde kommunikasjonsutstyr i hånden gjelder i seg selv, det er ikke avhengig av om kjøringen din faktisk blir uforsvarlig av det.", "Запрет на держание средства связи в руке действует сам по себе, независимо от того, стала ли твоя езда из-за этого реально неосторожной."]
      ],
      "Det er forbudt å holde mobiltelefon eller annet kommunikasjonsutstyr i hånden mens du kjører, uansett om du ringer, skriver eller bare ser på skjermen. Bruk håndfri-utstyr i stedet.",
      "Держать телефон или другое устройство связи в руке за рулём запрещено независимо от того, звонишь ты, пишешь или просто смотришь на экран. Используй устройства hands-free.",
      "Телефон в руке за рулём — запрещено само по себе, даже если ты просто смотришь время."),

    q("082", "Du kommer til stedet for en trafikkulykke. Politi og ambulanse er allerede der og har full kontroll, og det er ikke behov for flere hjelpere. Er du pliktig til å stoppe og hjelpe?",
      "Ты подъезжаешь к месту ДТП. Полиция и скорая уже на месте и всё контролируют, помощников больше не нужно. Обязан ли ты остановиться и помогать?",
      [
        ["Nei, hjelpeplikten gjelder ikke når nødvendig hjelp allerede er gitt, men jeg kjører forsiktig forbi", "Нет, обязанность помогать не действует, если необходимая помощь уже оказана, но мимо я проезжаю осторожно"],
        ["Ja, alle som passerer en ulykke er alltid pliktig til å stoppe og bistå", "Да, все, кто проезжает мимо ДТП, всегда обязаны остановиться и помочь", "Plikten til å stoppe og hjelpe gjelder når det er behov for hjelp, ikke når nødvendig hjelp allerede er gitt av politi og ambulanse.", "Обязанность остановиться и помочь действует, когда помощь нужна, а не когда необходимая помощь уже оказана полицией и скорой."],
        ["Nei, og da kan jeg kjøre forbi i vanlig fart uten å ta ekstra hensyn", "Нет, и значит мимо можно проезжать в обычном темпе без особой осторожности", "Selv uten hjelpeplikt skal du senke farten og være ekstra oppmerksom forbi en ulykkessted, blant annet for utrykningspersonell og andre som beveger seg der.", "Даже без обязанности помогать, мимо места ДТП нужно проезжать медленнее и внимательнее — там могут находиться спасатели и другие люди."],
        ["Ja, men bare dersom jeg kjenner noen av de involverte i ulykken", "Да, но только если я знаю кого-то из участников ДТП", "Hjelpeplikten, der den gjelder, er ikke avhengig av om du kjenner de involverte eller ikke.", "Обязанность помочь, когда она действует, не зависит от того, знаком ли ты с участниками ДТП."]
      ],
      "Plikten til å stanse og hjelpe ved en trafikkulykke gjelder ikke dersom nødvendig hjelp allerede er gitt av andre, for eksempel politi og ambulanse. Du skal likevel kjøre forsiktig forbi.",
      "Обязанность остановиться и помочь при ДТП не действует, если необходимая помощь уже оказана другими, например полицией и скорой. Но мимо всё равно нужно проезжать осторожно.",
      "Если место ДТП уже под контролем спасателей — твоя задача просто аккуратно проехать, а не обязательно останавливаться."),

    q("083", "Hvordan påvirker alkohol og sterk trøtthet reaksjonstiden din bak rattet?",
      "Как алкоголь и сильная усталость влияют на время твоей реакции за рулём?",
      [
        ["Begge gjør reaksjonstiden lengre og svekker vurderingsevnen, selv i lave mengder eller moderat trøtthet", "И то и другое увеличивает время реакции и ухудшает оценку ситуации, даже при небольших дозах или умеренной усталости"],
        ["Bare alkohol påvirker reaksjonstiden, trøtthet påvirker bare konsentrasjonen", "На время реакции влияет только алкоголь, усталость влияет только на концентрацию", "Sterk trøtthet gir også lengre reaksjonstid, ikke bare dårligere konsentrasjon, effekten kan være like stor som ved alkohol.", "Сильная усталость тоже увеличивает время реакции, а не только снижает концентрацию — эффект может быть не меньше, чем от алкоголя."],
        ["Reaksjonstiden påvirkes merkbart bare ved promille over 0,5", "Время реакции заметно страдает только при промилле выше 0,5", "Reaksjonstiden kan påvirkes allerede ved lave promillenivåer, ikke først ved 0,5, det er derfor grensen i Norge er satt så lavt som 0,2.", "Время реакции может ухудшаться уже при небольшом уровне промилле, не только с 0,5, именно поэтому в Норвегии лимит установлен таким низким — 0,2."],
        ["Trøtthet gjør deg tregere, men gjør samtidig vurderingene dine sikrere og mer nøye", "Усталость делает тебя медленнее, но зато делает твои решения более надёжными и обдуманными", "Trøtthet svekker både reaksjonstid og vurderingsevne samtidig, den gjør deg ikke mer nøye eller sikker i avgjørelser.", "Усталость одновременно ухудшает и время реакции, и качество принятия решений — она не делает решения более надёжными."]
      ],
      "Alkohol og sterk trøtthet gir begge lengre reaksjonstid og dårligere vurderingsevne, selv ved lave promillenivåer eller moderat trøtthet. Derfor er promillegrensen lav og det er viktig å stoppe og hvile ved trøtthet.",
      "Алкоголь и сильная усталость оба увеличивают время реакции и ухудшают способность оценивать ситуацию, даже при небольшом промилле или умеренной усталости. Поэтому лимит промилле такой низкий, а при усталости важно вовремя остановиться и отдохнуть.",
      "Алкоголь и усталость бьют по реакции одинаково опасно — скидок ни тому, ни другому нет."),

    q("084", "Du kjører i mørket utenfor tettbygd strøk, og nærlyset slukner plutselig på begge sider. Hva bør du gjøre?",
      "Ты едешь в темноте за городом, и ближний свет вдруг гаснет с обеих сторон. Что тебе следует сделать?",
      [
        ["Senker farten, slår på varsellysene og kjører forsiktig til et trygt sted å stoppe og sjekke feilen", "Снижаю скорость, включаю аварийку и осторожно доезжаю до безопасного места, чтобы остановиться и проверить неисправность"],
        ["Fortsetter i samme fart til neste tettbygde strøk hvor det er gatelys", "Продолжаю ехать в том же темпе до следующего населённого пункта, где есть уличное освещение", "Å fortsette i vanlig fart uten lys i mørket er svært farlig, du ser ikke vegen og andre ser ikke deg, du må senke farten og stoppe trygt så snart som mulig.", "Продолжать ехать в обычном темпе без света в темноте очень опасно — ты не видишь дорогу, а тебя не видят другие, нужно снизить скорость и как можно скорее безопасно остановиться."],
        ["Stopper med en gang midt i kjørebanen siden det er tryggest å stå helt stille", "Сразу останавливаюсь прямо на проезжей части, потому что стоять на месте безопаснее всего", "Å stoppe midt i kjørebanen uten lys i mørket gjør deg til en skjult hindring for andre, du skal heller kjøre forsiktig til siden eller et trygt sted.", "Останавливаться прямо на проезжей части без света в темноте делает тебя невидимым препятствием для других — лучше осторожно доехать до края или безопасного места."],
        ["Slår på fjernlyset i stedet, siden det er sterkere enn nærlyset", "Включаю дальний свет вместо ближнего — он сильнее", "Hvis nærlyset har sluknet, er det usikkert om fjernlyset virker i det hele tatt, og uansett løser det ikke at bilen er uten lovpålagt lys, du må stoppe og sjekke feilen.", "Если погас ближний свет, неизвестно, работает ли дальний вообще, и в любом случае это не решает проблему отсутствия обязательного света — нужно остановиться и проверить неисправность."]
      ],
      "Slukner lysene i mørket, er bilen ikke lenger forsvarlig å kjøre. Senk farten, bruk varsellys om nødvendig, og kjør forsiktig til et trygt sted å stoppe og undersøke feilen før du fortsetter.",
      "Если свет гаснет в темноте, машина перестаёт быть безопасной для движения. Снизь скорость, при необходимости включи аварийку и осторожно доедь до безопасного места, чтобы остановиться и проверить неисправность, прежде чем продолжать путь.",
      "Погас свет в темноте — это сигнал остановиться и проверить, а не ехать на ощупь до следующего города."),

    q("085", "Du ser skiltet 210 Forkjørskryss (trekantet, i gruppen vikeplikt- og forkjørsskilt). Hva betyr det?",
      "Ты видишь знак 210 Forkjørskryss (треугольный, из группы знаков приоритета). Что он означает?",
      [
        ["I krysset som kommer har trafikken fra sidevegene vikeplikt for meg, men jeg må likevel kjøre aktsomt", "На ближайшем перекрёстке транспорт с боковых дорог уступает мне, но ехать всё равно нужно внимательно"],
        ["Det betyr at du må stoppe helt opp før krysset, som ved et stoppskilt", "Это значит, что нужно полностью остановиться перед перекрёстком, как у знака «Стоп»", "Skiltet varsler om et kryss der du har forkjørsrett, det krever ikke full stopp slik som skilt 204 Stopp.", "Этот знак предупреждает о перекрёстке, где у тебя преимущество, он не требует полной остановки, как знак 204 «Стоп»."],
        ["Det betyr at du nå har vikeplikt for trafikk fra sideveien", "Это значит, что теперь ты уступаешь транспорту с боковой дороги", "Det er stikk motsatt: det er trafikken fra sidevegene som har vikeplikt (skilt 202 eller 204), ikke du.", "Ровно наоборот: уступают те, кто едет с боковых дорог (у них знак 202 или 204), а не ты."],
        ["Det er et forbudsskilt som betyr at krysset er stengt for gjennomkjøring", "Это запрещающий знак, означающий, что перекрёсток закрыт для проезда", "Skilt 210 hører til vikeplikt- og forkjørsskiltene (200-serien), ikke forbudsskiltene (300-serien), og har ingenting med stengt veg å gjøre.", "Знак 210 относится к знакам приоритета (серия 200), а не к запрещающим знакам (серия 300), и никак не связан с закрытой дорогой."]
      ],
      "Skilt 210 Forkjørskryss står foran et kryss der kjørende fra sideveg eller kryssende veg har vikeplikt med skilt 202 Vikeplikt eller 204 Stopp. Du har forkjørsrett i dette krysset, men skal likevel være oppmerksom: krysset er ofte uoversiktlig, og ikke alle overholder vikeplikten.",
      "Знак 210 Forkjørskryss стоит перед перекрёстком, где водители с боковой или пересекающей дороги должны уступать (у них знак 202 «Уступи дорогу» или 204 «Стоп»). На этом перекрёстке у тебя преимущество, но внимательность нужна всё равно: перекрёсток часто плохо просматривается, и не все соблюдают обязанность уступить.",
      "210 — это не «уступи», а «на ближайшем перекрёстке уступают тебе, но смотри в оба»."),

    q("086", "Ved innkjøringen til et boligområde står skilt 376 Parkeringssone med parkeringssymbol og teksten «Maks 2 t». Hva betyr dette skiltet?",
      "На въезде в жилой район стоит знак 376 Parkeringssone с символом стоянки и надписью «Maks 2 t». Что означает этот знак?",
      [
        ["Tidsbegrensningen på skiltet gjelder for all parkering i hele området, helt til jeg passerer skilt 378 Slutt på parkeringssone, med mindre andre skilt i sonen sier noe annet", "Ограничение по времени со знака действует для любой стоянки по всей зоне, пока я не проеду знак 378 «Конец парковочной зоны», если другие знаки внутри зоны не говорят иное"],
        ["Skiltet gjelder bare der det akkurat står, ikke resten av gatene i området", "Знак действует только в том самом месте, где он стоит, а не на остальных улицах района", "Et soneskilt gjelder nettopp motsatt: det setter reglene for hele området inntil skilt 378 viser slutt på sonen.", "Знак зоны действует ровно наоборот — он задаёт правила для всей территории, пока знак 378 не покажет конец зоны."],
        ["Skiltet betyr at parkering er helt forbudt i hele området", "Знак означает полный запрет стоянки по всему району", "Med parkeringssymbol og «Maks 2 t» er parkering tillatt i inntil 2 timer. Parkeringssone med totalt forbud ser annerledes ut: der er symbolet for parkering forbudt.", "С символом стоянки и «Maks 2 t» парковаться можно до 2 часов. Зона с полным запретом выглядит иначе: на ней символ «стоянка запрещена»."],
        ["Skiltet gjelder bare for kjøretøy over 3 500 kg", "Знак действует только для транспорта тяжелее 3 500 кг", "Sonen gjelder generelt for parkering i området, den er ikke knyttet til en bestemt kjøretøyvekt.", "Зона распространяется на парковку в целом по территории, она не привязана к какой-то конкретной массе транспорта."]
      ],
      "Skilt 376 Parkeringssone (300-serien) betyr at reglene på skiltet, for eksempel tidsbegrensning eller avgift, gjelder for all parkering i hele området, helt til du passerer skilt 378 Slutt på parkeringssone. Egne skilt inne i sonen kan likevel gi andre regler på et bestemt sted.",
      "Знак 376 Parkeringssone (серия 300) означает, что правила со знака — например, ограничение по времени или плата — действуют для любой стоянки по всей зоне, пока не проедешь знак 378 «Конец парковочной зоны». Отдельные знаки внутри зоны всё же могут задавать другие правила в конкретном месте.",
      "Знак зоны действует «по всей территории», а не только в точке, где ты его увидел."),

    q("087", "Under et skilt for parkering forbudt henger et ekstra, mindre skilt med klokkeslett og ukedager. Hva kaller vi denne typen tilleggsskilt, og hva gjør det?",
      "Под знаком «стоянка запрещена» висит маленькая дополнительная табличка с временем и днями недели. Как называется такая дополнительная табличка и что она делает?",
      [
        ["Det er et underskilt (800-serien), det presiserer eller avgrenser hovedskiltet, for eksempel når forbudet faktisk gjelder", "Это underskilt (серия 800), она уточняет или сужает действие основного знака — например, когда именно действует запрет"],
        ["Det er et eget opplysningsskilt som gjelder helt uavhengig av skiltet over", "Это отдельный информационный знак, действующий совершенно независимо от знака над ним", "Et underskilt står aldri alene, det hører sammen med og presiserer hovedskiltet det er montert under.", "Underskilt никогда не стоит сам по себе — он всегда относится к основному знаку над ним и уточняет его."],
        ["Det er et vikepliktskilt som gjelder i tillegg til forbudet", "Это знак приоритета, действующий в дополнение к запрету", "Underskiltet tilhører 800-serien og presiserer hovedskiltet, det er ikke en egen vikepliktkategori (200-serien).", "Underskilt относится к серии 800 и уточняет основной знак, это не отдельная категория знаков приоритета (серия 200)."],
        ["Det betyr at forbudet bare gjelder for tunge kjøretøy", "Это значит, что запрет действует только для тяжёлого транспорта", "Et underskilt med klokkeslett og dager presiserer tidspunktet forbudet gjelder, ikke hvilken kjøretøytype det gjelder for.", "Табличка с временем и днями уточняет, когда действует запрет, а не для каких типов транспорта он действует."]
      ],
      "Underskilt (800-serien) henger sammen med skiltet over og presiserer eller avgrenser det, for eksempel tidsrom, dager, kjøretøytype eller avstand. Et klokkeslett- og dagsskilt under et parkeringsforbud viser nøyaktig når forbudet gjelder.",
      "Underskilt (серия 800) всегда связан со знаком над ним и уточняет или ограничивает его действие — например, по времени, дням, типу транспорта или расстоянию. Табличка с часами и днями под знаком запрета стоянки показывает, когда именно он действует.",
      "Если под знаком висит табличка — читай её, она меняет смысл знака сверху."),

    q("088", "Du ser varselskiltet 118 Bevegelig bru før en bro. Hva varsler dette skiltet?",
      "Перед мостом ты видишь предупреждающий знак 118 Bevegelig bru. О чём он предупреждает?",
      [
        ["At broen kan åpnes eller heves for båttrafikk, så jeg må være forberedt på at bommen er nede eller broen ikke er på plass", "О том, что мост может открываться или подниматься для прохода судов, так что надо быть готовым к опущенному шлагбауму или разведённому мосту"],
        ["At brua er svak og bare tåler lette kjøretøy", "О том, что мост слабый и выдерживает только лёгкий транспорт", "Skiltet handler om at broen kan bevege seg for å slippe båter forbi, ikke om vektbegrensning.", "Знак говорит о том, что мост может двигаться, пропуская суда, а не об ограничении по весу."],
        ["At brua svinger i vinden og jeg bør senke farten på grunn av dette", "О том, что мост раскачивается на ветру, и из-за этого нужно снизить скорость", "«Bevegelig» viser til at selve brukonstruksjonen kan åpnes mekanisk for skipstrafikk, ikke at den svaier i vinden.", "«Подвижный» означает, что сама конструкция моста механически открывается для судов, а не что мост раскачивается от ветра."],
        ["At det er planovergang med jernbane rett etter brua", "О том, что сразу за мостом железнодорожный переезд", "Jernbaneovergang har sitt eget skilt, 118 Bevegelig bru handler spesifikt om en bro som kan åpnes for båter.", "У железнодорожного переезда свой отдельный знак, а 118 Bevegelig bru именно про мост, который может открываться для судов."]
      ],
      "Skilt 118 Bevegelig bru varsler om en bro som kan åpnes eller heves for å slippe skip og båter forbi. Vær forberedt på stans, bom eller at broen ikke er lagt ned igjen.",
      "Знак 118 Bevegelig bru предупреждает о мосте, который может открываться или подниматься, пропуская корабли и лодки. Нужно быть готовым к остановке, шлагбауму или тому, что мост ещё не опущен обратно.",
      "«Bevegelig» — значит мост сам двигается (открывается), а не просто качается на ветру."),

    q("089", "Ved innkjøringen til en smal bygate står forbudsskilt 310 med teksten «3,5 t». Du kjører en vanlig personbil med tillatt totalvekt 2 000 kg. Gjelder forbudet for deg?",
      "На въезде в узкую городскую улицу стоит запрещающий знак 310 с надписью «3,5 t». Ты едешь на обычной легковой машине с разрешённой полной массой 2 000 кг. Распространяется ли запрет на тебя?",
      [
        ["Nei, skiltet gjelder motorvogn med totalvekt over 3,5 tonn, og bilen min er lettere", "Нет, знак касается машин с полной массой больше 3,5 тонны, а моя легче"],
        ["Ja, skiltet forbyr all motorvogn med flere enn to hjul å kjøre inn", "Да, знак запрещает въезд всем машинам с более чем двумя колёсами", "Tallet på skiltet er en vektgrense: forbudet gjelder bare motorvogn som er tyngre enn det som står der.", "Число на знаке — это предел массы: запрет касается только машин тяжелее указанного."],
        ["Nei, skiltet gjelder bare lastebiler, uansett hvor tunge de er", "Нет, знак касается только грузовиков, независимо от их массы", "Svaret «nei» er riktig, men begrunnelsen er feil: skiltet gjelder all motorvogn over vektgrensen, også for eksempel en stor bobil, og ikke lette lastebiler under grensen.", "Ответ «нет» верный, но причина неверная: знак касается любой машины тяжелее предела, например большого автодома, и не касается лёгких грузовиков ниже предела."],
        ["Ja, «3,5 t» betyr at bilen ikke kan være høyere enn 3,5 meter", "Да, «3,5 t» означает, что машина не может быть выше 3,5 метра", "«t» står for tonn, altså vekt. Høydegrense har et eget skilt med høyden oppgitt i meter.", "«t» — это тонны, то есть масса. Для ограничения высоты есть отдельный знак, где высота указана в метрах."]
      ],
      "Skilt 310 forbyr motorvogn med flere enn to hjul og tillatt totalvekt høyere enn angitt. Det gjelder ikke bare lastebiler, men alle slike kjøretøy over grensen, for eksempel en tung bobil. En vanlig personbil ligger godt under 3,5 tonn.",
      "Знак 310 запрещает въезд машинам с более чем двумя колёсами и разрешённой полной массой выше указанной. Он касается не только грузовиков, а любого такого транспорта тяжелее предела, например тяжёлого автодома. Обычная легковая машина весит намного меньше 3,5 тонны.",
      "«t» на знаке — это тонны. Легковая машина под знак 310 «3,5 t» не попадает."),

    q("090", "Du nærmer deg et skilt med symbolet for kai, strand eller ferjeleie (skilt 120). Hva bør du være spesielt oppmerksom på her?",
      "Ты подъезжаешь к знаку с символом «причал, пляж или паромная пристань» (знак 120). На что здесь стоит обратить особое внимание?",
      [
        ["At vegen kan ende rett ut i vannet, så jeg senker farten og er forberedt på å stoppe i god tid", "На то, что дорога может прямо обрываться в воду, поэтому я снижаю скорость и готов остановиться заранее"],
        ["At det er forbudt å kjøre forbi andre kjøretøy her", "На то, что здесь запрещён обгон", "Skiltet handler om faren for å kjøre rett ut i vannet ved kai eller ferjeleie, ikke om et forbikjøringsforbud.", "Знак про риск съехать прямо в воду у причала или паромной пристани, а не про запрет обгона."],
        ["At vegen blir smalere og bare har plass til ett kjøretøy", "На то, что дорога сужается и там проедет только одна машина", "Det er en annen type skilt (vegen blir smalere), skiltet for kai, strand eller ferjeleie varsler spesifikt om vann rett ved eller på vegen.", "Это другой знак (сужение дороги), а знак причала, пляжа или паромной пристани специально предупреждает о воде прямо у дороги или на ней."],
        ["At det er en brattkant med stup ned i en dal", "На то, что там крутой обрыв в долину", "Skiltet gjelder spesifikt nærhet til vann, som kai, strand eller ferjeleie, ikke stup eller skrenter i terrenget generelt.", "Знак именно про близость воды — причал, пляж, паромную пристань — а не про обрывы или скалы в рельефе в целом."]
      ],
      "Skilt 120 Kai, strand eller ferjeleie varsler at vegen går nær eller rett ut i vann, for eksempel ved en kai eller et ferjeleie. Senk farten og vær forberedt på å stoppe, slik at du ikke kjører rett ut i vannet.",
      "Знак 120 Kai, strand eller ferjeleie предупреждает, что дорога проходит рядом с водой или прямо к ней выходит — например, у причала или паромной пристани. Снижай скорость и будь готов остановиться, чтобы не съехать прямо в воду.",
      "Если видишь этот знак — впереди может быть вода прямо на пути, тормози заранее."),

    q("091", "Du kjører i en by der fartsgrensen er 50, og vegen har to kjørefelt i din retning uten noe spesielt skilt om kjørefelt. Kan du fritt velge hvilket av de to feltene du vil kjøre i?",
      "Ты едешь по городу с ограничением 50, на дороге две полосы в твоём направлении, никакого специального знака про полосы нет. Можно ли свободно выбирать, по какой из двух полос ехать?",
      [
        ["Nei, fri valgfrihet mellom kjørefelt gjelder bare der skilt 528 Valgfritt kjørefelt er satt opp, ikke automatisk i byer med lav fartsgrense", "Нет, свободный выбор полосы действует только там, где стоит знак 528 «Valgfritt kjørefelt», а не автоматически в городах с низким ограничением скорости"],
        ["Ja, i tettbygd strøk med fartsgrense 50 eller lavere har du alltid fri valgfrihet mellom kjørefelt", "Да, в населённом пункте с ограничением 50 или ниже у тебя всегда свободный выбор полосы", "Det finnes ingen generell regel om fri valgfrihet basert på fartsgrense, dette gjelder bare der skilt 528 står.", "Общего правила про свободный выбор полосы в зависимости от ограничения скорости нет — это действует только там, где стоит знак 528."],
        ["Ja, siden begge feltene går i samme retning, kan du bytte fritt når du vil, uansett skilting", "Да, обе полосы ведут в одну сторону, так что можно перестраиваться свободно в любой момент, независимо от знаков", "Å kjøre i samme retning i to felt betyr ikke automatisk fri valgfrihet, vanlige regler for feltbytte og filvalg gjelder uten skilt 528.", "То, что обе полосы ведут в одном направлении, не даёт автоматического свободного выбора — без знака 528 действуют обычные правила перестроения и выбора полосы."],
        ["Nei, fordi det alltid er forbudt å bruke venstre kjørefelt i by uten eget skilt", "Нет, потому что левую полосу в городе всегда запрещено использовать без отдельного знака", "Det er ikke forbudt å bruke venstre felt i by, du kan bruke det til forbikjøring eller venstresving, det handler bare ikke om fri valgfrihet uten skilt 528.", "Левую полосу в городе использовать не запрещено — её можно использовать для обгона или поворота налево, просто без знака 528 это не «свободный выбор», а обычные правила."]
      ],
      "Fri valgfrihet mellom kjørefelt som går samme vei, krever skilt 528 Valgfritt kjørefelt. Uten dette skiltet gjelder vanlige regler for kjørefelt og forbikjøring, uavhengig av fartsgrensen.",
      "Свободный выбор между полосами, идущими в одном направлении, возможен только там, где стоит знак 528 «Valgfritt kjørefelt». Без этого знака действуют обычные правила выбора полосы и обгона — независимо от ограничения скорости.",
      "Низкая скорость в городе не даёт права выбора полосы — ищи именно знак 528."),

    q("092", "Bilen foran deg har lagt seg ut og blinket til venstre for å kjøre forbi en annen bil. Kan du kjøre forbi denne bilen akkurat nå?",
      "Машина перед тобой уже выехала и включила левый поворотник, чтобы обогнать другую машину впереди. Можешь ли ты в этот момент обогнать эту машину?",
      [
        ["Nei, jeg kan ikke kjøre forbi en bil som selv har varslet at den skal kjøre forbi en annen, jeg må vente", "Нет, нельзя обгонять машину, которая сама только что показала, что собирается обгонять другую — нужно подождать"],
        ["Ja, siden den andre bilen uansett skal flytte seg ut i mitt felt, kan jeg presse forbi på innsiden", "Да, та машина всё равно выезжает в мою полосу, так что можно проскочить мимо с внутренней стороны", "Å presse forbi på innsiden mens bilen foran manøvrerer ut for forbikjøring, er nettopp det regelen skal forhindre, det er svært farlig.", "Проскакивать мимо, пока машина впереди выезжает для обгона, — именно то, что это правило запрещает: это очень опасно."],
        ["Ja, hvis jeg rekker å kjøre forbi før den andre bilen fullfører forbikjøringen sin", "Да, если успею обогнать до того, как та машина закончит свой обгон", "Det er ikke et spørsmål om å være rask nok, det er direkte forbudt å kjøre forbi et kjøretøy som selv har signalisert forbikjøring.", "Дело не в скорости реакции — обгонять машину, которая сама сигнализировала обгон, прямо запрещено, независимо от того, успеешь ли ты."],
        ["Ja, men bare dersom jeg bruker lyshorn for å varsle at jeg kommer", "Да, но только если я подам световой сигнал, предупреждая о себе", "Lyshorn endrer ikke regelen, det er fortsatt forbudt å kjøre forbi en bil som har varslet forbikjøring av en annen.", "Световой сигнал ничего не меняет — обгонять машину, которая сама сигнализировала обгон другой, всё равно запрещено."]
      ],
      "Du har ikke lov til å kjøre forbi et kjøretøy som selv har varslet at det skal kjøre forbi et annet kjøretøy. Vent til forbikjøringen foran deg er fullført før du eventuelt kjører forbi selv.",
      "Нельзя обгонять машину, которая сама только что показала, что собирается обгонять другую машину впереди. Дождись, пока обгон перед тобой закончится, и только потом думай о своём обгоне.",
      "Машина впереди уже обгоняет кого-то — жди, не лезь мимо неё тоже."),

    q("093", "Du kjører med et barn på 8 år og en passasjer på 16 år i baksetet. Hvem har ansvaret for at de bruker riktig sikkerhetsutstyr (barnesete, boostersete eller bilbelte)?",
      "Ты везёшь в машине восьмилетнего ребёнка и 16-летнего пассажира на заднем сиденье. Кто отвечает за то, что они используют нужное оборудование (детское кресло, бустер или ремень)?",
      [
        ["Jeg som fører er ansvarlig for barnet under 15 år, mens 16-åringen selv har ansvar for å bruke bilbeltet riktig", "Я как водитель отвечаю за ребёнка младше 15 лет, а 16-летний сам отвечает за то, чтобы правильно пристегнуться"],
        ["Jeg som fører er ansvarlig for begge, uansett alder, så lenge de er i min bil", "Я как водитель отвечаю за обоих, независимо от возраста, пока они в моей машине", "Ansvaret for beltebruk deles etter alder, fra og med 15 år er passasjeren selv ansvarlig, ikke føreren.", "Ответственность за ремень делится по возрасту: с 15 лет пассажир сам отвечает за себя, а не водитель."],
        ["Foreldrene til begge ungdommene er juridisk ansvarlige, ikke jeg som fører", "Юридически отвечают родители обоих детей, а не я как водитель", "Ansvaret ligger på føreren for barn under 15 år og på passasjeren selv fra 15 år, ikke på foreldrene som ikke er i bilen.", "Ответственность лежит на водителе за детей младше 15 лет и на самом пассажире с 15 лет — а не на родителях, которых в машине нет."],
        ["Ingen av oss har et formelt ansvar, det er bare en anbefaling å bruke sikkerhetsutstyr", "Формально ни у кого из нас нет обязанности — использование оборудования это просто рекомендация", "Bruk av bilbelte og egnet sikkerhetsutstyr for barn er en lovpålagt plikt, ikke bare en anbefaling.", "Использование ремня и детского удерживающего устройства — это обязанность по закону, а не просто рекомендация."]
      ],
      "Føreren er ansvarlig for at barn under 15 år bruker riktig sikkerhetsutstyr, som barnesete eller boostersete under 135 cm. Fra og med 15 år er passasjeren selv ansvarlig for å bruke bilbeltet.",
      "Водитель отвечает за то, чтобы дети младше 15 лет использовали нужное удерживающее устройство — кресло или бустер, если рост меньше 135 см. С 15 лет пассажир сам отвечает за то, что пристёгнут.",
      "До 15 лет — ответственность на водителе, с 15 лет — каждый сам за свой ремень."),

    q("095", "Du kjører 15 km/t for fort. I en sone med fartsgrense 50 gir dette 2 prikker i førerkortet, men i en sone med fartsgrense 80 gir samme overtredelse ingen prikker. Hvorfor er det slik?",
      "Ты едешь на 15 км/ч быстрее разрешённого. В зоне с ограничением 50 за это дают 2 балла, а в зоне с ограничением 80 за то же превышение баллов не дают. Почему так?",
      [
        ["Satsene for bot og prikker er bygget opp forskjellig for lave fartsgrenser (opp til 60) og høyere fartsgrenser (fra 70), ikke bare etter hvor mange km/t du kjørte for fort", "Таблицы штрафов и баллов для низких ограничений (до 60) и более высоких (от 70) построены по-разному — зависит не только от того, на сколько км/ч ты превысил"],
        ["Det er en feil i systemet, egentlig skal samme overtredelse alltid gi samme reaksjon uansett fartsgrense", "Это ошибка в системе — на самом деле одно и то же нарушение всегда должно давать одну реакцию независимо от ограничения", "Dette er ikke en feil, det er et bevisst system der lave og høye fartsgrenser har hver sin skala for bot og prikker.", "Это не ошибка — так и задумано: для низких и высоких ограничений действуют разные таблицы штрафов и баллов."],
        ["Det kommer av at du kjørte i tettbygd strøk i det første tilfellet, og det er alltid strengere der enn utenfor", "Это потому, что первый случай был в населённом пункте, а там всегда строже, чем за городом", "Det avgjørende her er selve fartsgrensen (opp til 60 mot fra 70), ikke om stedet er tettbygd eller ikke.", "Решающий фактор здесь — само ограничение скорости (до 60 или от 70), а не то, в населённом пункте это место или нет."],
        ["Prikker gis bare ved fartsovertredelser i fartsgrense 50, aldri ved høyere fartsgrenser", "Баллы начисляются только при превышении в зоне с ограничением 50, никогда при более высоких ограничениях", "Også i høyere fartsgrenser gir større overtredelser prikker, for eksempel +20 km/t i en 70-sone gir 2 prikker, det er bare terskelen som ligger høyere.", "И при высоких ограничениях крупные превышения дают баллы — например, +20 км/ч в зоне 70 даёт 2 балла, просто порог там выше."]
      ],
      "Bøtesatsene for fart er delt i to skalaer: en for fartsgrenser opp til 60, der allerede 11–15 km/t over gir 2 prikker, og en for fartsgrenser fra 70, der prikkene først starter ved 16–20 km/t over (2 prikker). Det er derfor samme antall km/t for fort kan gi forskjellig reaksjon.",
      "Таблица штрафов за скорость разделена на две шкалы: для ограничений до 60, где уже +11…15 км/ч дают 2 балла, и для ограничений от 70, где баллы начинаются только с +16…20 км/ч (2 балла). Поэтому одно и то же превышение в км/ч может давать разную реакцию.",
      "До 60 и от 70 — разные таблицы штрафов, не только разные числа."),

    qm("m18", "Hva er riktig om forenklet forelegg og prikker i 2026? Velg alle riktige.", "Что верно про упрощённые штрафы и баллы в 2026 году? Выбери все верные.", [
      ["Bruk av mobiltelefon i hånden under kjøring gir 10 750 kroner og 3 prikker", "Использование телефона в руке за рулём даёт 10 750 крон и 3 балла", true],
      ["Kjøring uten påbudt lys gir en bot, men ingen prikker", "Езда без обязательного света даёт штраф, но без баллов", true],
      ["De to første årene etter at du fikk førerkortet, telles prikker dobbelt", "Первые два года после получения прав баллы считаются в двойном размере", true],
      ["Åtte prikker på tre år gir permanent tap av førerkortet", "Восемь баллов за три года дают навсегда лишение прав", false, "Åtte prikker på tre år gir tap av førerkortet i 6 måneder, ikke permanent, du får det tilbake etter perioden.", "Восемь баллов за три года дают лишение прав на 6 месяцев, а не навсегда — права возвращаются после этого срока."]
    ],
    "Mobilbruk i hånden gir 10 750 kroner og 3 prikker, mens kjøring uten lys bare gir bot uten prikker. De første to årene telles prikker dobbelt, og åtte prikker på tre år gir tap av førerkortet i 6 måneder, ikke for alltid.",
    "Телефон в руке даёт 10 750 крон и 3 балла, а езда без света — только штраф без баллов. Первые два года баллы считаются вдвое, а восемь баллов за три года дают лишение прав на 6 месяцев, а не навсегда.",
    "8 баллов за 3 года — это пауза на полгода, а не прощание с правами навсегда."),

    q("098", "I hvilken periode gjelder kravet om minst 3 mm mønsterdybde på dekkene i Sør-Norge?",
      "В какой период в Южной Норвегии действует требование минимум 3 мм протектора на шинах?",
      [
        ["Fra 1. november til og med første søndag etter 2. påskedag", "С 1 ноября до первого воскресенья после второго пасхального дня включительно"],
        ["Hele året, i hele Norge", "Круглый год по всей Норвегии", "3 mm-kravet gjelder bare i vinterperioden. Resten av året er minstekravet 1,6 mm.", "Требование 3 мм действует только в зимний период. В остальное время года минимум — 1,6 мм."],
        ["Fra 1. oktober til 1. mai", "С 1 октября по 1 мая", "Datoene stemmer ikke. I Sør-Norge starter perioden 1. november og varer til første søndag etter 2. påskedag.", "Даты неверные. В Южной Норвегии период начинается 1 ноября и длится до первого воскресенья после второго пасхального дня."],
        ["Fra 16. oktober til 30. april", "С 16 октября по 30 апреля", "Dette er perioden i Nordland, Troms og Finnmark, ikke i Sør-Norge.", "Это период для Nordland, Troms и Finnmark, а не для Южной Норвегии."]
      ],
      "I vinterperioden må dekkene ha minst 3 mm mønsterdybde: i Sør-Norge fra 1. november til og med første søndag etter 2. påskedag, i Nordland, Troms og Finnmark fra 16. oktober til 30. april. Vinterdekk er ikke påbudt for personbil, men dekkene må passe føret.",
      "В зимний период протектор должен быть не меньше 3 мм: в Южной Норвегии с 1 ноября до первого воскресенья после второго пасхального дня включительно, в Nordland, Troms и Finnmark — с 16 октября по 30 апреля. Зимние шины для легковой машины не обязательны, но шины должны подходить к дорожным условиям.",
      "Юг: 1 ноября — Пасха. Север: 16 октября — 30 апреля. Требование — к протектору (3 мм), а не к «зимней резине»."),

    q("100", "Kan en skolepatrulje stoppe bilen din ved et gangfelt?",
      "Может ли школьный патруль остановить твою машину у пешеходного перехода?",
      [
        ["Nei, en skolepatrulje har ikke rett til å stoppe biler, men du skal kjøre spesielt sakte og stoppe om nødvendig for fotgjengerne på gangfeltet", "Нет, школьный патруль не имеет права останавливать машины, но ты обязан ехать особенно медленно и остановиться при необходимости — ради пешеходов на переходе"],
        ["Ja, skiltet eller tegnet fra skolepatruljen fungerer juridisk akkurat som rødt lys", "Да, знак или сигнал школьного патруля юридически действует точно как красный свет", "Skolepatruljen har ikke en slik formell myndighet som et lyssignal, plikten din følger av at du skal vike for fotgjengere på gangfeltet, ikke av at patruljen «stopper» deg som et lys.", "У школьного патруля нет такой же формальной силы, как у светофора — твоя обязанность вытекает из уступки пешеходам на переходе, а не из того, что патруль «останавливает» тебя как светофор."],
        ["Ja, men bare hvis patruljemedlemmet er en voksen, ikke et barn", "Да, но только если в патруле стоит взрослый, а не ребёнок", "Det spiller ingen rolle om patruljemedlemmet er barn eller voksen, ingen av dem har formell myndighet til å stoppe biler, plikten din gjelder uansett.", "Не важно, ребёнок там или взрослый — ни у кого из них нет формального права останавливать машины, твоя обязанность действует в любом случае."],
        ["Nei, skolepatruljen har ingen rolle i trafikken, du kan kjøre som normalt forbi", "Нет, школьный патруль вообще не играет роли в движении, можно ехать как обычно", "Skolepatruljen har en viktig rolle, du skal kjøre ekstra sakte og være forberedt på å stoppe for barna, selv om patruljen ikke formelt kan stoppe deg.", "У школьного патруля важная роль — нужно ехать особенно осторожно и быть готовым остановиться ради детей, хотя формально патруль не может тебя «остановить»."]
      ],
      "En skolepatrulje kan ikke stoppe trafikken med formell myndighet, slik et lyssignal eller politiet kan. Men du har plikt til å kjøre spesielt sakte forbi skolepatruljer og stoppe hvis det er nødvendig, siden du uansett skal vike for fotgjengere på gangfeltet.",
      "Школьный патруль не может формально останавливать движение, как светофор или полиция. Но ты обязан проезжать мимо школьного патруля особенно медленно и останавливаться при необходимости — ведь ты всё равно уступаешь пешеходам на переходе.",
      "Патруль не «командует» тобой официально, но пешеходов на переходе ты всё равно обязан пропустить."),

    q("101", "Hvem er ansvarlig for at lasten i og på bilen er sikret, slik at den ikke flytter seg eller faller av under kjøring?",
      "Кто отвечает за то, чтобы груз в машине и на ней был закреплён и не сдвигался или не выпадал во время движения?",
      [
        ["Føreren er ansvarlig for at lasten er sikret forsvarlig, uansett om det er føreren selv som har lastet bilen", "Водитель отвечает за то, чтобы груз был надёжно закреплён — независимо от того, сам он грузил машину или нет"],
        ["Bare den som fysisk lastet bilen er ansvarlig, ikke føreren hvis det er en annen person", "Отвечает только тот, кто физически грузил машину, а не водитель, если это был другой человек", "Ansvaret for sikker last ligger hos føreren når bilen kjører, uavhengig av hvem som pakket den.", "Ответственность за безопасный груз лежит на водителе во время движения, независимо от того, кто его укладывал."],
        ["Det er bare et problem hvis lasten er synlig fra utsiden av bilen", "Это проблема только если груз виден снаружи машины", "Usikret last inni bilen, for eksempel løse gjenstander i bagasjerommet, kan også bli farlig ved bråbrems eller kollisjon, ikke bare last som er synlig utenpå.", "Незакреплённый груз внутри машины, например вещи в багажнике, тоже может стать опасным при резком торможении или столкновении — не только видимый снаружи груз."],
        ["Lastesikring er bare pålagt for lastebiler og vogntog, ikke for personbiler", "Крепление груза обязательно только для грузовиков и фур, а не для легковых машин", "Kravet om sikret last gjelder alle kjøretøy som frakter last, også personbiler, ikke bare tyngre kjøretøy.", "Требование закреплять груз действует для любых машин с грузом, включая легковые, а не только для тяжёлого транспорта."]
      ],
      "Føreren har ansvaret for at all last, både inni og utenpå bilen, er sikret så den ikke flytter seg, faller av eller påvirker kjøreegenskapene og bremselengden under kjøring.",
      "Водитель отвечает за то, чтобы весь груз — и внутри, и снаружи машины — был закреплён так, чтобы он не сдвигался, не выпадал и не влиял на управляемость и тормозной путь во время движения.",
      "Груз в багажнике при торможении может «полететь» вперёд не хуже камня — закрепляй всё, не только то, что видно снаружи."),

    q("102", "Du kjører på en forkjørsveg utenfor byen med fartsgrense 80 km/t. Kan du parkere bilen på kjørebanen?",
      "Ты едешь по главной дороге (forkjørsveg) за городом, лимит 80 км/ч. Можно поставить машину на парковку прямо на проезжей части?",
      [
        ["Nei, på forkjørsveg med fartsgrense over 50 km/t er det forbudt å parkere på kjørebanen", "Нет, на главной дороге с лимитом выше 50 км/ч парковаться на проезжей части запрещено"],
        ["Ja, hvis du slår på parkeringslys", "Да, если включить стояночные огни", "Parkeringslys gjør bilen synlig, men endrer ikke forbudet i § 17 nr 3.", "Стояночные огни делают машину заметной, но запрет из § 17 nr 3 не отменяют."],
        ["Ja, forbudet mot å parkere på kjørebanen gjelder bare på motorveg", "Да, запрет парковки на проезжей части действует только на автомагистрали", "På motorveg er det til og med forbudt å stanse, men også på forkjørsveg med fartsgrense over 50 km/t er parkering på kjørebanen forbudt (§ 17 nr 3).", "На автомагистрали запрещена даже остановка, но и на главной дороге с лимитом выше 50 км/ч парковка на проезжей части запрещена (§ 17 nr 3)."],
        ["Ja, forbudet gjelder bare når fartsgrensen er 90 km/t eller mer", "Да, запрет действует только при лимите 90 км/ч и выше", "Grensen i loven er «høyere fartsgrense enn 50 km i timen», så den gjelder allerede fra 60 km/t.", "В законе граница — «лимит выше 50 км/ч», то есть запрет действует уже с 60 км/ч."]
      ],
      "Trafikkreglene § 17 nr 3: på forkjørsveg med høyere fartsgrense enn 50 km/t er det forbudt å parkere på kjørebanen. Kortest mulig stans for av- eller påstigning er ikke parkering (§ 1 k).",
      "Trafikkreglene § 17 nr 3: на главной дороге (forkjørsveg) с лимитом выше 50 км/ч парковаться на проезжей части запрещено. Кратчайшая остановка для посадки или высадки — это не парковка (§ 1 k).",
      "Главная + быстрее 50 = машину на проезжей части не оставляешь. Ищи карман или парковку."),

    q("103", "Du kjører personbil med tilhenger som ikke er godkjent for 100 km/t (ikke Tempo 100). Vegen har fartsgrense 90 km/t. Hvor fort kan du kjøre?",
      "Ты едешь на легковой машине с прицепом, который не допущен к 100 км/ч (не Tempo 100). Лимит на дороге — 90 км/ч. С какой скоростью можно ехать?",
      [
        ["Høyst 80 km/t", "Не быстрее 80 км/ч"],
        ["90 km/t, det som står på skiltet", "90 км/ч — сколько написано на знаке", "Med tilhenger gjelder en egen grense på 80 km/t der skiltet viser mer enn 80 (§ 13 nr 4), så du kan ikke følge skiltet her.", "С прицепом действует свой предел 80 км/ч там, где знак разрешает больше 80 (§ 13 nr 4), так что ехать по знаку нельзя."],
        ["100 km/t, så lenge bilen er en vanlig personbil", "100 км/ч, раз машина обычная легковая", "100 km/t med tilhenger krever at både bil og tilhenger oppfyller kravene til Tempo 100, og fartsgrensen her er uansett 90.", "100 км/ч с прицепом можно, только если и машина, и прицеп отвечают требованиям Tempo 100 — а лимит на этой дороге и так 90."],
        ["Høyst 60 km/t", "Не быстрее 60 км/ч", "60 km/t er ikke grensen i trafikkreglene for personbil med tilhenger. Grensen er 80 km/t.", "60 км/ч — не тот предел, что в trafikkreglene для легковой машины с прицепом. Предел — 80 км/ч."]
      ],
      "Trafikkreglene § 13 nr 4: der fartsgrensen er høyere enn 80 km/t, må motorvogn med tilhenger ikke kjøres fortere enn 80 km/t. Unntak: når både bil og tilhenger oppfyller kravene i bruksforskriften § 4-4 og § 4-5 (Tempo 100), da høyst 100 km/t.",
      "Trafikkreglene § 13 nr 4: там, где лимит выше 80 км/ч, машина с прицепом не должна ехать быстрее 80 км/ч. Исключение — если и машина, и прицеп отвечают требованиям bruksforskriften § 4-4 и § 4-5 (Tempo 100): тогда до 100 км/ч.",
      "С прицепом — 80, даже если знак показывает 90 или 110. 100 — только с допуском Tempo 100."),

    qm("m19", "Hvor er det forbudt å parkere? Velg alle riktige.", "Где запрещено парковаться? Выбери все верные.", [
      ["Foran en inn- eller utkjørsel", "Перед въездом или выездом (например, во двор или гараж)", true],
      ["På en møteplass på en smal veg", "На разъезде (møteplass) узкой дороги", true],
      ["I en gågate", "На пешеходной улице (gågate)", true],
      ["10 meter foran et gangfelt, når det ikke er noe skilt", "В 10 метрах перед пешеходным переходом, если знаков нет", false, "Den faste avstanden ved gangfelt er 5 meter (§ 17 nr 1 d). 10 meter foran er ikke forbudt hvis ikke et skilt sier det.", "Установленное расстояние у перехода — 5 метров (§ 17 nr 1 d). В 10 метрах парковаться можно, если знак не запрещает."]
    ],
    "Trafikkreglene § 17 nr 2: det er forbudt å parkere foran inn- eller utkjørsel, på møteplass i hele bredden der kjørebanen er utvidet, i gågate og i gatetun utenom anviste plasser. Ved gangfelt er det forbudt å stanse nærmere enn 5 meter foran (§ 17 nr 1 d).",
    "Trafikkreglene § 17 nr 2: запрещено парковаться перед въездом или выездом, на разъезде (møteplass) на всём расширенном участке, на пешеходной улице (gågate) и в жилой зоне (gatetun) вне отведённых мест. У пешеходного перехода нельзя останавливаться ближе 5 метров перед ним (§ 17 nr 1 d).",
    "Парковка запрещена там, где машина мешает: выезд, разъезд, пешеходная улица. У перехода считай 5 м, не 10."),

    q("104", "Du venter ti minutter på en venn utenfor en boligblokk. Kan du la motoren gå på tomgang hele tiden?",
      "Ты десять минут ждёшь друга у жилого дома. Можно всё это время держать двигатель включённым на холостом ходу?",
      [
        ["Nei, ved bebyggelse er tomgang som gir unødig støy eller eksos forbudt", "Нет, у жилых домов холостой ход, от которого лишний шум или выхлоп, запрещён"],
        ["Ja, forbudet gjelder bare om natta", "Да, запрет действует только ночью", "Regelen i § 16 nr 1 gjelder hele døgnet, ikke bare om natta.", "Правило § 16 nr 1 действует круглые сутки, а не только ночью."],
        ["Ja, så lenge bilen står lovlig parkert", "Да, если машина стоит на разрешённом месте", "Lovlig parkering er én ting, men selve tomgangen er forbudt når den gir unødig støy eller eksos ved bebyggelse.", "Разрешённая парковка — это одно, а холостой ход у жилых домов запрещён сам по себе, если от него лишний шум или выхлоп."],
        ["Ja, forbudet gjelder bare dieselbiler", "Да, запрет касается только дизельных машин", "Loven skiller ikke mellom bensin og diesel. Den gjelder all bruk av motorvogn som gir unødig støy eller utslipp.", "Закон не делит машины на бензиновые и дизельные: речь о любой машине, которая без нужды шумит или дымит."]
      ],
      "Trafikkreglene § 16 nr 1: i eller ved bebyggelse må det ikke være bruk av motor på tomgang eller annen bruk av motorvogn som gir unødig støy eller unødig utslipp av røyk eller gass. Skal du vente, slår du av motoren.",
      "Trafikkreglene § 16 nr 1: в населённых местах и рядом с домами нельзя держать двигатель на холостом ходу или иначе использовать машину так, чтобы был лишний шум или выхлоп. Ждёшь — глуши мотор.",
      "Стоишь и ждёшь у домов — выключи двигатель."),

    q("105", "Du svinger inn på en veg som har to kjørefelt i din nye kjøreretning. Hvilket felt kan du svinge inn i?",
      "Ты поворачиваешь на дорогу, где в твоём новом направлении две полосы. На какую полосу можно повернуть?",
      [
        ["Det feltet som passer best, for eksempel ut fra hvor du skal videre", "На ту, что удобнее, например, с учётом того, куда ты едешь дальше"],
        ["Bare feltet lengst til høyre, og så kan du skifte felt etterpå", "Только на крайнюю правую, а перестроиться можно потом", "Ved sving inn på veg med to eller flere felt i samme retning kan du velge det feltet som passer best (§ 6 nr 3). Du må ikke først inn i høyre felt.", "При повороте на дорогу с двумя и более полосами в одну сторону можно выбрать удобную полосу (§ 6 nr 3). Сначала в правую заезжать не обязательно."],
        ["Ved venstresving bare i feltet lengst til venstre", "При левом повороте — только на крайнюю левую", "Det er bare før svingen at du skal ligge i feltet lengst til venstre (§ 6 nr 1). Inn på den nye vegen kan du velge felt (§ 6 nr 3).", "Крайнюю левую полосу занимаешь до поворота (§ 6 nr 1). А на новой дороге полосу можно выбрать (§ 6 nr 3)."],
        ["Bare feltet lengst til venstre, fordi høyre felt er for busser", "Только на левую: правая полоса для автобусов", "Et felt er bare kollektivfelt når det er skiltet slik. Uten skilt er høyre felt et vanlig kjørefelt.", "Полоса для общественного транспорта — только там, где стоит знак. Без знака правая полоса обычная."]
      ],
      "Trafikkreglene § 6 nr 3: ved sving inn på kjørebane med to eller flere kjørefelt i kjøreretningen kan det kjøres inn i det av feltene som passer best. Før svingen skal du likevel ligge i feltet lengst til høyre ved høyresving og lengst til venstre ved venstresving (§ 6 nr 1). Kjørefeltpiler og skilt går foran.",
      "Trafikkreglene § 6 nr 3: поворачивая на проезжую часть с двумя и более полосами в твоём направлении, можно въехать на ту полосу, которая удобнее. Но до поворота занимаешь крайнюю правую при правом повороте и крайнюю левую при левом (§ 6 nr 1). Стрелки на полосах и знаки важнее.",
      "До поворота — крайняя полоса, после поворота — та, что удобнее для дальнейшего пути."),

    qm("m20", "Hvor er det forbudt å rygge eller vende? Velg alle riktige.", "Где запрещено сдавать назад или разворачиваться? Выбери все верные.", [
      ["På motorveg", "На автомагистрали (motorveg)", true],
      ["På motortrafikkveg", "На скоростной дороге (motortrafikkveg)", true],
      ["På avkjøringsvegen fra en motorveg", "На съезде с автомагистрали", true],
      ["På en vanlig gate i et boligområde uten skilt, når du har god sikt og ingen kommer", "На обычной улице в жилом районе без знаков, когда хороший обзор и никого нет", false, "Her er det ikke noe forbud. Du har vikeplikt for alle mens du rygger eller vender (§ 11 nr 1), men det er lov.", "Здесь запрета нет. Пока сдаёшь назад или разворачиваешься, ты уступаешь всем (§ 11 nr 1), но делать это можно."]
    ],
    "Trafikkreglene § 11 nr 2: rygging og vending er forbudt på motorveg og motortrafikkveg og på inn- eller utkjøringsveg til slike veger. Ellers er det lov, men den som rygger eller vender, har vikeplikt for annen trafikant (§ 11 nr 1).",
    "Trafikkreglene § 11 nr 2: задний ход и разворот запрещены на motorveg и motortrafikkveg, а также на въездах и съездах с них. В остальных местах можно, но тот, кто сдаёт назад или разворачивается, уступает всем (§ 11 nr 1).",
    "Проехал съезд на автомагистрали — едешь до следующего. Назад и разворот там нельзя, даже на самом съезде."),

    q("106", "Du kjører på en veg med to felt i din retning. Det er tett kø i begge felt, og alle kjører i den farten bilen foran bestemmer. Høyre felt, der du er, går litt fortere enn venstre felt. Er det lov at du kommer forbi bilene i venstre felt?",
      "Ты едешь по дороге с двумя полосами в твою сторону. В обеих плотная пробка, все едут со скоростью, которую задаёт машина впереди. Твоя правая полоса движется чуть быстрее левой. Можно ли так проезжать мимо машин в левой полосе?",
      [
        ["Ja, i tett kø der alle felt er fulle, kan ett felt komme forbi et annet på høyre side", "Да: в плотной пробке, когда заняты все полосы, одна полоса может обгонять другую справа"],
        ["Nei, forbikjøring skal alltid skje til venstre, så du må holde samme fart som venstre felt", "Нет, обгон только слева, поэтому нужно ехать со скоростью левой полосы", "Hovedregelen er forbikjøring til venstre, men § 12 nr 1 c gjør unntak når trafikken er så tett at bilene fyller alle feltene.", "Основное правило — обгон слева, но § 12 nr 1 c делает исключение, когда поток такой плотный, что машины заняли все полосы."],
        ["Ja, men bare på motorveg", "Да, но только на автомагистрали", "Unntaket i § 12 nr 1 c gjelder på alle veger med flere felt i samme retning, ikke bare på motorveg.", "Исключение из § 12 nr 1 c действует на любой дороге с несколькими полосами в одну сторону, не только на автомагистрали."],
        ["Ja, men bare når venstre felt står helt stille", "Да, но только если левая полоса совсем стоит", "Loven krever ikke at venstre felt står stille. Det holder at alle felt er fulle og farten bestemmes av bilen foran.", "Закон не требует, чтобы левая полоса стояла. Достаточно, что все полосы заняты и скорость задаёт машина впереди."]
      ],
      "Trafikkreglene § 12 nr 1 c: er trafikken så tett at kjøretøyene fyller alle feltene i kjøreretningen, og farten bestemmes av kjøretøyet foran, kan kjøretøy i ett felt kjøre forbi til høyre for kjøretøy i et annet felt. Utenom slik kø gjelder hovedregelen: forbikjøring skjer til venstre.",
      "Trafikkreglene § 12 nr 1 c: если поток такой плотный, что машины заняли все полосы в одном направлении и скорость задаёт впереди идущий, машины в одной полосе могут проезжать справа от машин в другой. Вне такой пробки действует основное правило: обгон слева.",
      "Пробка во всех полосах — каждая полоса едет как едет, это не обгон справа. На свободной дороге — обгон только слева."),

    q("107", "Du står i kø foran et rødt lys. En syklist sykler forbi køen på høyre side, mellom bilene og fortauskanten. Er det lov for syklisten?",
      "Ты стоишь в пробке перед красным светом. Велосипедист проезжает мимо очереди справа, между машинами и бордюром. Ему это можно?",
      [
        ["Ja, syklister kan kjøre forbi biler på høyre side", "Да, велосипедисты могут обгонять машины справа"],
        ["Nei, all forbikjøring skal skje til venstre", "Нет, любой обгон — только слева", "For syklister er det et eget unntak: de kan kjøre forbi andre kjøretøy enn sykkel og elsparkesykkel til høyre (§ 18 nr 1).", "Для велосипедистов есть отдельное исключение: они могут обгонять справа любые транспортные средства, кроме велосипедов и электросамокатов (§ 18 nr 1)."],
        ["Bare hvis det er sykkelfelt langs vegen", "Только если вдоль дороги есть велополоса", "Retten til å kjøre forbi til høyre i § 18 nr 1 krever ikke sykkelfelt.", "Право обгонять справа по § 18 nr 1 не зависит от наличия велополосы."],
        ["Nei, syklisten skal vente i køen som en vanlig bil", "Нет, велосипедист должен стоять в очереди, как обычная машина", "Loven gir syklister lov til å kjøre forbi til høyre (§ 18 nr 1). Derfor må du være klar over at det kan komme en syklist på høyre side.", "Закон разрешает велосипедистам обгонять справа (§ 18 nr 1). Поэтому нужно помнить, что справа может появиться велосипедист."]
      ],
      "Trafikkreglene § 18 nr 1: syklende kan kjøre forbi til høyre for andre kjøretøy enn sykkel og elsparkesykkel. Derfor må du sjekke speil og blindsone før du svinger til høyre, og før du åpner døra mot høyre.",
      "Trafikkreglene § 18 nr 1: велосипедист может обгонять справа любые транспортные средства, кроме велосипедов и электросамокатов. Поэтому перед правым поворотом и перед тем как открыть правую дверь смотри в зеркало и в слепую зону.",
      "В пробке справа может проскочить велосипедист — это законно. Зеркало и плечо перед поворотом направо."),

    qm("m21", "Du har lov til å kjøre inn i en gågate for å levere varer. Hva gjelder? Velg alle riktige.", "Тебе разрешено въехать на пешеходную улицу (gågate), чтобы доставить товар. Что действует? Выбери все верные.", [
      ["Du må ikke kjøre fortere enn i gangfart", "Ехать можно не быстрее пешехода", true],
      ["Du har vikeplikt for de gående", "Ты уступаешь пешеходам", true],
      ["Når du kjører ut av gågata, har du vikeplikt for trafikken på vegen", "Выезжая с gågate, ты уступаешь транспорту на дороге", true],
      ["De gående skal gå til side, fordi du har lov til å kjøre der", "Пешеходы должны отойти в сторону: тебе же разрешено там ехать", false, "Lov til å kjøre inn gir ingen forrang. På gågate har kjørende vikeplikt for gående (§ 9 nr 2).", "Разрешение на въезд не даёт преимущества. На gågate водитель уступает пешеходам (§ 9 nr 2)."]
    ],
    "Trafikkreglene § 13 nr 3: på gågate må det ikke kjøres fortere enn i gangfart. § 9 nr 2: den som kjører på gågate, har vikeplikt for gående. § 7 nr 4: den som kommer fra gågate, har vikeplikt for annen trafikant. Parkere i gågate er forbudt (§ 17 nr 2 c).",
    "Trafikkreglene § 13 nr 3: по gågate можно ехать не быстрее пешехода. § 9 nr 2: на gågate водитель уступает пешеходам. § 7 nr 4: выезжающий с gågate уступает всем. Парковаться на gågate запрещено (§ 17 nr 2 c).",
    "Gågate — улица пешеходов: шагом, уступая всем, а на выезде снова уступаешь."),

    q("108", "Du har vært innblandet i en trafikkulykke og har kjørt hjem. Du forstår at politiet kan komme til å etterforske ulykken. Kan du drikke alkohol hjemme samme kveld?",
      "Ты попал в ДТП и доехал домой. Ты понимаешь, что полиция может начать расследование. Можно дома в тот же вечер выпить?",
      [
        ["Nei, ikke de første seks timene etter kjøringen, med mindre politiet har tatt prøve eller sagt at prøve ikke skal tas", "Нет, не в первые шесть часов после поездки, если только полиция уже не взяла пробу или не решила, что проба не нужна"],
        ["Ja, så lenge jeg ikke skal kjøre mer i dag", "Да, раз я сегодня больше не сяду за руль", "Forbudet gjelder selv om du ikke skal kjøre igjen. Det handler om kjøringen du allerede har gjort (vegtrafikkloven § 22 femte ledd).", "Запрет действует, даже если ты больше не поедешь. Он касается поездки, которая уже была (vegtrafikkloven § 22, пятый абзац)."],
        ["Ja, når bilen står parkert hjemme", "Да, когда машина уже стоит дома", "Forbudet begynner nettopp når du er ferdig med kjøringen, og varer i seks timer.", "Запрет начинается как раз тогда, когда поездка закончена, и длится шесть часов."],
        ["Nei, ikke på 24 timer", "Нет, сутки нельзя", "Loven sier seks timer, ikke 24. Forbudet slutter også før, hvis politiet har tatt prøve eller avgjort at prøve ikke skal tas.", "В законе шесть часов, а не сутки. И запрет кончается раньше, если полиция взяла пробу или решила, что она не нужна."]
      ],
      "Vegtrafikkloven § 22 femte ledd: føreren må ikke drikke alkohol eller ta andre rusmidler de første seks timene etter at kjøringen er slutt, når han forstår at det kan bli politietterforskning på grunn av kjøringen. Forbudet gjelder ikke etter at politiet har tatt blåseprøve eller blodprøve, eller har avgjort at prøve ikke skal tas.",
      "Vegtrafikkloven § 22, пятый абзац: водителю нельзя пить алкоголь или принимать другие одурманивающие вещества в первые шесть часов после поездки, если он понимает, что из-за неё может быть полицейское расследование. Запрет снимается, когда полиция взяла пробу (дыхание или кровь) или решила, что проба не нужна.",
      "После ДТП — шесть часов ни капли, пока полиция не разберётся. Иначе нельзя доказать, что ты был трезвым за рулём."),

    q("109", "Du har kjørt forbi en bil på en toveis landeveg. Når kan du svinge inn til høyre igjen?",
      "Ты обогнал машину на двусторонней загородной дороге. Когда можно вернуться в правую полосу?",
      [
        ["Når jeg kan gjøre det uten å skape fare for eller hindre bilen jeg kjørte forbi", "Когда это не создаст опасности и помехи машине, которую я обогнал"],
        ["Med en gang fronten min er forbi fronten på den andre bilen", "Сразу, как только мой передний бампер окажется впереди её бампера", "Da er du altfor nær. Du kan tvinge den andre til å bremse, og det forbyr § 12 nr 3.", "Тогда ты слишком близко и можешь заставить её тормозить, а § 12 nr 3 это запрещает."],
        ["Jeg kan bli i venstre felt til neste kryss", "Можно оставаться слева до следующего перекрёстка", "§ 12 nr 3 sier at du skal svinge til høyre igjen når forbikjøringen er avsluttet. Du skal også holde til høyre på vegen (§ 5 nr 1).", "§ 12 nr 3 требует вернуться вправо, когда обгон закончен. И вообще нужно держаться правой стороны (§ 5 nr 1)."],
        ["Først når bilen jeg kjørte forbi, blinker med lyset", "Только когда обогнанная машина мигнёт фарами", "Ingen regel krever et slikt tegn. Det er du som må vurdere avstanden, for eksempel i speilet.", "Никакое правило не требует такого сигнала. Дистанцию оцениваешь ты сам, например по зеркалу."]
      ],
      "Trafikkreglene § 12 nr 3: den som har kjørt forbi til venstre, skal svinge til høyre igjen når forbikjøringen er avsluttet, uten å skape fare for, hindre eller unødig forstyrre den som ble forbikjørt. Sjekk i speilet at det er god avstand før du svinger inn.",
      "Trafikkreglene § 12 nr 3: кто обогнал слева, после обгона возвращается вправо, не создавая опасности, помехи и лишнего беспокойства обогнанному. Перед возвратом проверь в зеркале, что дистанция хорошая.",
      "Ориентир из автошколы: видишь обогнанную машину во внутреннем зеркале целиком — можно возвращаться."),

    qm("m22", "Hvor er det forbudt å kjøre langs med bil? (Å krysse for å komme inn eller ut er noe annet.) Velg alle riktige.", "Где запрещено ехать на машине вдоль? (Пересечь, чтобы въехать или выехать, — другое дело.) Выбери все верные.", [
      ["På fortau", "По тротуару", true],
      ["På gangveg", "По пешеходной дорожке (gangveg)", true],
      ["I sykkelfelt", "По велополосе", true],
      ["I gatetun", "В жилой зоне (gatetun)", false, "I gatetun er det lov å kjøre, men bare i gangfart og med vikeplikt for gående (§ 13 nr 3 og § 9 nr 2).", "В gatetun ездить можно, но только со скоростью пешехода и уступая пешеходам (§ 13 nr 3 и § 9 nr 2)."]
    ],
    "Trafikkreglene § 4 nr 1: kjørende skal bruke kjørebanen. Det er forbudt å kjøre på fortau eller gangveg, og andre enn syklende (og liten elektrisk motorvogn) må ikke bruke sykkelveg eller sykkelfelt. Du kan krysse fortau eller sykkelfelt for å svinge inn eller ut, men da har du vikeplikt (§ 7 nr 3, § 9 nr 2). Å stanse i sykkelfelt er også forbudt (§ 17 nr 1 g).",
    "Trafikkreglene § 4 nr 1: водитель едет по проезжей части. По тротуару и gangveg ездить запрещено, а велодорожкой и велополосой могут пользоваться только велосипедисты (и электросамокаты). Пересекать тротуар или велополосу при повороте можно, но тогда ты уступаешь (§ 7 nr 3, § 9 nr 2). Останавливаться на велополосе тоже нельзя (§ 17 nr 1 g).",
    "Машина — только на проезжей части. Тротуар и велополосу можно лишь пересечь, уступая тем, кто на них."),

    q("110", "Du har fått punktering og har satt på det lille nødhjulet (plass-sparende reservehjul) som lå i bilen. Hva gjelder for bruken av det?",
      "У тебя прокол, и ты поставил маленькую докатку (компактное запасное колесо), которая лежала в машине. Как можно на ней ездить?",
      [
        ["Jeg kan bare bruke det til å kjøre til nærmeste verksted, og ikke fortere enn farten som er merket på hjulet", "Только до ближайшей мастерской и не быстрее скорости, указанной на колесе"],
        ["Jeg kan kjøre med det som vanlig til neste dekkskift", "Можно ездить как обычно до следующей смены шин", "Nødhjulet må bare brukes på nødvendig transport til nærmeste reparasjonssted (bruksforskriften § 1-4 (6) nr 2).", "Докатку можно использовать только для поездки до ближайшего места ремонта (bruksforskriften § 1-4 (6) nr 2)."],
        ["Det finnes ingen fartsgrense for nødhjul, bare kjør forsiktig", "Для докатки нет ограничения скорости, просто езжай аккуратно", "Dekket eller felgen er merket med høyeste fart, og den må du holde deg under. Hvordan hjulet skal brukes, står også i instruksjonsboka.", "На шине или диске указана максимальная скорость, превышать её нельзя. Как пользоваться колесом, написано и в инструкции к машине."],
        ["Nødhjul er forbudt i Norge, så jeg må ringe etter bergingsbil", "Докатки в Норвегии запрещены, надо вызывать эвакуатор", "På personbil er plass-sparende reservehjul tillatt (bruksforskriften § 1-4 (6) nr 2).", "На легковой машине компактное запасное колесо разрешено (bruksforskriften § 1-4 (6) nr 2)."]
      ],
      "Bruksforskriften § 1-4 (6) nr 2: på personbil er plass-sparende eller lett reservehjul tillatt. Dekket eller felgen skal være merket med høyeste fart, og bruken skal være beskrevet i en anvisning eller i instruksjonsboka. Hjulet må bare brukes under nødvendig transport til nærmeste reparasjonssted.",
      "Bruksforskriften § 1-4 (6) nr 2: на легковой машине компактное или облегчённое запасное колесо разрешено. На шине или диске указана максимальная скорость, а как им пользоваться — в инструкции. Ехать на таком колесе можно только до ближайшего места ремонта.",
      "Докатка — чтобы доехать до шиномонтажа, а не чтобы на ней жить. И смотри цифру скорости на колесе."),

    q("111", "Du frakter noen lange planker i bilen. De stikker 1,5 meter ut bak bilen. Hva må du gjøre?",
      "Ты везёшь в машине длинные доски. Они торчат сзади на 1,5 метра. Что нужно сделать?",
      [
        ["Merke enden av lasten tydelig, og i mørket også med en lykt med rødt lys", "Чётко пометить конец груза, а в темноте ещё и фонарём с красным светом"],
        ["Ingenting, så lenge lasten er godt festet", "Ничего, если груз хорошо закреплён", "Feste er ikke nok. Last som stikker ut mer enn 1 meter bak, skal også merkes (bruksforskriften § 3-4 nr 3).", "Закрепить мало. Груз, который торчит сзади больше чем на 1 метр, нужно ещё и пометить (bruksforskriften § 3-4 nr 3)."],
        ["Slå på nødblinken hele turen", "Всю дорогу ехать с аварийкой", "Nødblinken erstatter ikke merking. Regelen krever merking ytterst på lasten (§ 3-4 nr 3).", "Аварийка не заменяет метку. Правило требует пометить сам конец груза (§ 3-4 nr 3)."],
        ["Ikke kjøre: last kan ikke stikke ut bak bilen", "Не ехать: груз вообще не может торчать сзади", "Last kan stikke ut bak, men når det er mer enn 1 meter, må den merkes (§ 3-4 nr 3).", "Груз может торчать сзади, но если больше чем на 1 метр — его нужно пометить (§ 3-4 nr 3)."]
      ],
      "Bruksforskriften § 3-4 nr 3: last som stikker ut mer enn 1,00 meter bak kjøretøyet, skal merkes ytterst med noe rødt og hvitt (det røde skal reflektere lys). Ved tilfeldig transport kan merkingen gjøres på en annen tydelig måte. I mørke eller dårlig sikt skal lasten også ha en lykt med rødt lys bakover og til sidene. Lasten må heller ikke dekke lys eller kjennemerke (§ 3-2 nr 1).",
      "Bruksforskriften § 3-4 nr 3: груз, который торчит сзади больше чем на 1,00 метра, помечают на самом конце чем-то красно-белым (красное должно отражать свет). При разовой перевозке можно пометить и по-другому, лишь бы было хорошо видно. В темноте или при плохой видимости нужен ещё фонарь с красным светом назад и в стороны. И груз не должен закрывать фонари и номер (§ 3-2 nr 1).",
      "Торчит сзади больше метра — повесь красно-белую метку, а в темноте ещё и красный фонарик."),

    qm("m23", "Bilen til en venn har fått motorstopp, og du skal slepe den med bilen din på offentlig veg. Hva gjelder? Velg alle riktige.", "Машина друга заглохла, и ты будешь буксировать её своей машиной по дороге общего пользования. Что верно? Выбери все верные.", [
      ["Du kan bare slepe én bil om gangen", "Буксировать можно только одну машину за раз", true],
      ["Bilen som slepes, må kunne bremses på en trygg måte", "Буксируемую машину должно быть можно надёжно затормозить", true],
      ["Slepetauet eller slepestanga skal være tydelig merket", "Трос или жёсткая сцепка должны быть хорошо заметны", true],
      ["Virker ikke bremsene på bilen som slepes, går det bra så lenge dere kjører sakte", "Если у буксируемой машины не работают тормоза, ничего страшного, если ехать медленно", false, "Loven krever at bilen som slepes, kan bremses forsvarlig (bruksforskriften § 4-1 nr 2). Lav fart gjør ikke dette unødvendig.", "Закон требует, чтобы буксируемую машину можно было надёжно тормозить (bruksforskriften § 4-1 nr 2). Малая скорость этого не отменяет."]
    ],
    "Bruksforskriften § 4-1: på offentlig veg er det bare lov å slepe én motorvogn om gangen. Motorvogna som slepes, må kunne bremses på forsvarlig måte. Stang, tau eller lignende som brukes til slep, skal være tydelig merket, så andre ser at bilene henger sammen.",
    "Bruksforskriften § 4-1: на дороге общего пользования можно буксировать только одну машину за раз. Буксируемую машину должно быть можно надёжно тормозить. Жёсткая сцепка, трос и т. п. должны быть хорошо заметно помечены, чтобы другие видели, что машины связаны.",
    "Буксир: одна машина, у неё рабочие тормоза, трос хорошо заметен (например, с флажком)."),

    q("112", "Du har passert skiltet 362 Fartsgrense med 60. Litt senere kjører du rett fram gjennom et vegkryss, og etter krysset står det ikke noe nytt skilt. Hvilken fartsgrense gjelder nå?",
      "Ты проехал знак 362 «Ограничение скорости» 60. Чуть позже ты проезжаешь прямо через перекрёсток, и после него нового знака нет. Какое ограничение действует теперь?",
      [
        ["Fortsatt 60 km/t, til et nytt skilt viser noe annet", "По-прежнему 60 км/ч, пока новый знак не покажет другое"],
        ["50 km/t, fordi fartsgrensen slutter i hvert kryss", "50 км/ч: ограничение заканчивается на каждом перекрёстке", "I Norge slutter ikke fartsgrensen i et kryss. Den gjelder til nytt skilt 362, 364, 366, 540 eller 548 (skiltforskriften, skilt 362).", "В Норвегии ограничение не заканчивается на перекрёстке. Оно действует до нового знака 362, 364, 366, 540 или 548 (skiltforskriften, знак 362)."],
        ["80 km/t, fordi den generelle grensen utenfor tettbygd strøk gjelder igjen", "80 км/ч: снова действует общее ограничение вне населённого пункта", "Den generelle grensen gjelder ikke igjen bare fordi du har kjørt gjennom et kryss. Skiltet 362 gjelder videre til det blir opphevet av et nytt skilt.", "Общее ограничение не возвращается только потому, что ты проехал перекрёсток. Знак 362 действует дальше, пока его не отменит новый знак."],
        ["Skiltet gjelder bare de første 500 meterne", "Знак действует только первые 500 метров", "Skiltet har ingen fast lengde. Det gjelder til en annen fartsgrense er skiltet eller skilt 364 «Slutt på særskilt fartsgrense» kommer.", "У знака нет фиксированной длины. Он действует, пока не будет другого ограничения или знака 364 «Конец особого ограничения скорости»."]
      ],
      "Skiltforskriften, skilt 362 Fartsgrense: forbudet gjelder på vegstrekningen fram til annen fartsgrense er angitt med nytt skilt 362 eller skilt 366 Fartsgrensesone, eller til skilt 364 Slutt på særskilt fartsgrense, 540 Gatetun eller 548 Gågate. Et vegkryss opphever ikke fartsgrensen. Hvis du svinger inn på en annen veg, er det skiltene på den vegen som gjelder.",
      "Skiltforskriften, знак 362: ограничение действует на участке дороги, пока другое ограничение не будет указано новым знаком 362 или знаком 366 «Зона ограничения скорости», либо до знака 364 «Конец особого ограничения скорости», 540 «Жилая зона» или 548 «Пешеходная улица». Перекрёсток ограничение не отменяет. Если же поворачиваешь на другую дорогу, действуют знаки той дороги.",
      "Едешь прямо — ограничение едет с тобой, пока не увидишь новый знак. Перекрёсток его не сбрасывает."),

    q("113", "Bilen din er registrert for 5 personer. Dere er 6 voksne venner som skal en kort tur i byen. Kan den sjette sitte på fanget til en annen eller i bagasjerommet?",
      "Твоя машина зарегистрирована на 5 человек. Вас шестеро взрослых друзей, и надо проехать немного по городу. Может шестой сесть кому-нибудь на колени или в багажник?",
      [
        ["Nei, bilen må ikke ha flere personer enn den er registrert for, og alle skal sitte på registrerte plasser", "Нет: в машине не может быть больше людей, чем она зарегистрирована, и все должны сидеть на зарегистрированных местах"],
        ["Ja, på korte turer i byen er det lov", "Да, на короткие поездки по городу можно", "Regelen gjelder uansett hvor kort turen er. Bruksforskriften § 3-1 har ikke noe unntak for korte turer.", "Правило действует, как бы коротко ни ехать. В bruksforskriften § 3-1 нет исключения для коротких поездок."],
        ["Ja, hvis personen i bagasjerommet holder seg fast", "Да, если человек в багажнике крепко держится", "Under kjøring er det bare lov å oppholde seg på registrerte plasser (§ 3-1). Bagasjerommet er ikke en registrert plass.", "Во время езды можно находиться только на зарегистрированных местах (§ 3-1). Багажник — не зарегистрированное место."],
        ["Ja, hvis alle andre bruker bilbelte", "Да, если все остальные пристёгнуты", "Belte på de andre gjør ikke den sjette plassen lovlig. Bilen må ikke brukes med flere personer enn den er registrert for (§ 3-1).", "То, что остальные пристёгнуты, не делает шестое место законным. Машину нельзя использовать с большим числом людей, чем она зарегистрирована (§ 3-1)."]
      ],
      "Bruksforskriften § 3-1 (1): et kjøretøy må ikke brukes med flere personer enn det er registrert for. Under kjøring er det bare lov å oppholde seg på registrerte plasser. Hvor mange plasser bilen har, står i vognkortet. Den sjette må ta en annen bil, buss eller taxi.",
      "Bruksforskriften § 3-1 (1): машину нельзя использовать с большим числом людей, чем она зарегистрирована. Во время езды можно находиться только на зарегистрированных местах. Сколько мест у машины, написано в свидетельстве о регистрации (vognkort). Шестому придётся ехать на другой машине, автобусе или такси.",
      "Сколько мест в vognkort — столько людей в машине. Ни колени, ни багажник не считаются."),

    qm("m24", "Du skal gå fra bilen og inn i en butikk. Hva sier reglene? Velg alle riktige.", "Ты выходишь из машины и идёшь в магазин. Что говорят правила? Выбери все верные.", [
      ["Du skal sørge for at bilen ikke kan komme i gang eller rulle av seg selv", "Нужно позаботиться, чтобы машина не могла сама тронуться или покатиться", true],
      ["Du skal gjøre noe for å hindre at andre kan bruke bilen, for eksempel ta med nøkkelen og låse", "Нужно помешать чужим воспользоваться машиной, например забрать ключ и запереть её", true],
      ["Reglene gjelder bare hvis du er borte i mer enn fem minutter", "Правила действуют, только если уходишь больше чем на пять минут", false, "Bruksforskriften § 1-7 har ingen tidsgrense. Den gjelder hver gang føreren forlater bilen.", "В bruksforskriften § 1-7 нет ограничения по времени. Оно действует каждый раз, когда водитель отходит от машины."],
      ["Det er nok å slå på nødblinken, så kan nøkkelen stå i", "Достаточно включить аварийку, а ключ можно оставить в машине", false, "Nødblinken hindrer ikke at bilen ruller eller at noen kjører av gårde med den. Du skal sikre bilen mot begge deler (§ 1-7).", "Аварийка не помешает машине покатиться или кому-то на ней уехать. Защитить машину нужно и от того, и от другого (§ 1-7)."]
    ],
    "Bruksforskriften § 1-7: fører som forlater kjøretøy, skal sørge for at det ikke kommer i gang av seg selv. Fører av motorvogn skal også treffe hensiktsmessige tiltak for å hindre uvedkommende bruk. I praksis: sett på parkeringsbremsen, ta med nøkkelen og lås bilen.",
    "Bruksforskriften § 1-7: водитель, который оставляет машину, должен позаботиться, чтобы она сама не тронулась с места. Водитель автомобиля должен ещё и принять разумные меры, чтобы машиной не воспользовались посторонние. На практике: ставишь стояночный тормоз, забираешь ключ и запираешь машину.",
    "Уходишь от машины даже на минуту: ручник, ключ с собой, замок."),

    q("114", "Du har en registrert campingvogn som du trekker etter personbilen. Hva sier forskriften om brannslokkingsapparat?",
      "У тебя зарегистрированный жилой прицеп (campingvogn), который ты возишь за легковой машиной. Что говорит предписание об огнетушителе?",
      [
        ["Campingvogna skal ha minst ett pulverapparat på minst 2 kg, plassert sikkert og lett tilgjengelig", "В прицепе должен быть хотя бы один порошковый огнетушитель не меньше 2 кг, надёжно закреплённый и легко доступный"],
        ["Det er ikke noe krav, brannslokker er bare påbudt i buss", "Никаких требований нет, огнетушитель обязателен только в автобусе", "Bruksforskriften § 1-5 nr 6 nevner campingbil og registrert campingvogn særskilt. Kravet gjelder ikke bare buss.", "В bruksforskriften § 1-5 nr 6 отдельно названы автодом (campingbil) и зарегистрированный жилой прицеп. Требование касается не только автобусов."],
        ["Bare hvis campingvogna har gassanlegg", "Только если в прицепе есть газовое оборудование", "Forskriften stiller ikke krav om gassanlegg. Kravet gjelder alle registrerte campingvogner, uansett når de ble registrert (§ 1-5 nr 6).", "Предписание не ставит условия про газ. Требование касается всех зарегистрированных жилых прицепов, когда бы их ни зарегистрировали (§ 1-5 nr 6)."],
        ["Apparatet skal være på minst 6 kg", "Огнетушитель должен быть не меньше 6 кг", "6 kg gjelder buss med over 22 sitteplasser (§ 1-5 nr 2). For campingvogn er kravet minst 2 kg.", "6 кг — это для автобуса больше чем на 22 места (§ 1-5 nr 2). Для жилого прицепа — не меньше 2 кг."]
      ],
      "Bruksforskriften § 1-5 nr 6: campingbil og registrert campingvogn skal under bruk ha minst ett håndslokkeapparat med minst 2 kg pulver, plassert sikkert og lett tilgjengelig. Apparatet skal være av en type som er godkjent i Norge eller et annet EU/EØS-land. I en vanlig personbil er brannslokker ikke påbudt, men anbefalt.",
      "Bruksforskriften § 1-5 nr 6: в автодоме и зарегистрированном жилом прицепе во время использования должен быть хотя бы один ручной огнетушитель минимум на 2 кг порошка, надёжно закреплённый и легко доступный. Тип огнетушителя должен быть одобрен в Норвегии или другой стране ЕС/ЕЭЗ. В обычной легковой машине огнетушитель не обязателен, но рекомендуется.",
      "Campingvogn и campingbil — огнетушитель 2 кг обязателен. Обычная легковушка — по желанию."),

    qm("m25", "Når kan politiet ta alkotest (blåseprøve) av deg som bilfører? Velg alle riktige.", "Когда полиция может проверить тебя, водителя, алкотестером (дыхнуть в трубку)? Выбери все верные.", [
      ["Når du blir stanset i en vanlig trafikkontroll, også uten mistanke", "Когда тебя остановили на обычной проверке, даже без подозрений", true],
      ["Når du er innblandet i et trafikkuhell, også om det ikke var din skyld", "Когда ты участник ДТП, даже если ты не виноват", true],
      ["Bare når politiet har sett deg kjøre farlig eller kjenner lukt av alkohol", "Только когда полиция видела опасную езду или чувствует запах алкоголя", false, "Politiet trenger ingen mistanke. Det er nok at du er stanset i trafikkontroll eller innblandet i et uhell (vegtrafikkloven § 22 a nr 3 og 4).", "Подозрение полиции не нужно. Достаточно того, что тебя остановили на проверке или ты попал в ДТП (vegtrafikkloven § 22 a nr 3 и 4)."],
      ["Bare hvis du sier ja, ellers må politiet la deg kjøre videre", "Только с твоего согласия, иначе полиция должна тебя отпустить", false, "Nekter du alkotest, blir du som regel tatt med til utåndingsprøve eller blodprøve (vegtrafikkloven § 22 a annet ledd).", "Если откажешься от алкотестера, тебя, как правило, отвезут на точную проверку выдыхаемого воздуха или анализ крови (vegtrafikkloven § 22 a, второй абзац)."]
    ],
    "Vegtrafikkloven § 22 a: politiet kan ta alkotest av fører av motorvogn når det er grunn til å tro at han har kjørt ruspåvirket, når han er innblandet i et trafikkuhell med eller uten egen skyld, og når han er stanset i trafikkontroll. Nekter føreren å blåse, blir han i alminnelighet fremstilt for utåndingsprøve eller blodprøve.",
    "Vegtrafikkloven § 22 a: полиция может проверить водителя алкотестером, если есть основания думать, что он ехал пьяным, если он участник ДТП (виноват он или нет) и если его остановили на проверке. Если водитель отказывается дышать в трубку, его, как правило, направляют на точную проверку выдыхаемого воздуха или на анализ крови.",
    "Остановили на проверке — дышать в трубку придётся, даже если ты ничего не нарушал."),

    q("115", "Du kjører en elbil (personbil med tillatt totalvekt 2 100 kg). Et felt er skiltet med 506 Tungtrafikkfelt «3,5 t». Kan du kjøre i dette feltet?",
      "Ты едешь на электромобиле (легковая, разрешённая полная масса 2 100 кг). Полоса обозначена знаком 506 «Полоса для тяжёлого транспорта» с табличкой «3,5 t». Можно ехать по этой полосе?",
      [
        ["Nei, feltet er for motorvogn med tillatt totalvekt over det som står på skiltet", "Нет, полоса для машин с разрешённой полной массой больше указанной на знаке"],
        ["Ja, elbil kan bruke alle slike spesialfelt", "Да, электромобиль может ездить по всем таким особым полосам", "Unntaket for elbil gjelder kollektivfelt og sambruksfelt. I tungtrafikkfelt er det bare utrykningskjøretøy som har et slikt unntak (§ 5 nr 2).", "Исключение для электромобилей касается полос для общественного транспорта и полос для машин с пассажирами. В полосе для тяжёлого транспорта такое исключение есть только у экстренных служб (§ 5 nr 2)."],
        ["Ja, hvis jeg har med meg minst én passasjer", "Да, если со мной есть хотя бы один пассажир", "Antall personer i bilen har betydning i sambruksfelt (skilt 509), ikke i tungtrafikkfelt. Her er det vekten som teller.", "Число людей в машине важно для полосы 509 «Sambruksfelt», а не для полосы тяжёлого транспорта. Здесь считается масса."],
        ["Ja, hvis det er kø i det vanlige feltet", "Да, если в обычной полосе пробка", "Kø gir ingen rett til å bruke tungtrafikkfelt. Kjøring der er bare tillatt som skiltet sier (§ 5 nr 2).", "Пробка не даёт права ехать по полосе для тяжёлого транспорта. Ездить по ней можно только так, как указано на знаке (§ 5 nr 2)."]
      ],
      "Trafikkreglene § 5 nr 2: kjøring i tungtrafikkfelt er bare tillatt som angitt på offentlig trafikkskilt, men uniformert utrykningskjøretøy kan alltid bruke feltet. Skilt 506 Tungtrafikkfelt viser et felt for motorvogn med tillatt totalvekt høyere enn angitt. Elbilens unntak i § 5 nr 2 gjelder bare kollektivfelt og sambruksfelt.",
      "Trafikkreglene § 5 nr 2: ездить по полосе для тяжёлого транспорта можно только так, как указано на знаке; униформированные машины экстренных служб могут пользоваться ею всегда. Знак 506 Tungtrafikkfelt обозначает полосу для машин с разрешённой полной массой больше указанной. Исключение для электромобилей в § 5 nr 2 касается только kollektivfelt и sambruksfelt.",
      "Электромобилю можно в kollektivfelt, но не в tungtrafikkfelt — там решает вес на знаке."),

    q("116", "Du skal kjøre en kort tur til butikken og oppdager at du ikke har førerkortet med deg. Hva sier vegtrafikkloven?",
      "Ты собираешься съездить в магазин недалеко и замечаешь, что прав с собой нет. Что говорит vegtrafikkloven?",
      [
        ["Under kjøring skal føreren alltid ha førerkortet med seg, også på korte turer", "Во время езды водитель всегда должен иметь права при себе, даже на короткой поездке"],
        ["Det holder at politiet kan sjekke førerretten min i registeret", "Достаточно того, что полиция может проверить мои права по базе", "Loven sier at føreren skal ha førerkortet med seg under kjøring (vegtrafikkloven § 24). At politiet kan finne opplysninger i et register, endrer ikke plikten.", "Закон требует иметь права при себе во время езды (vegtrafikkloven § 24). То, что полиция может найти данные в базе, эту обязанность не отменяет."],
        ["Kravet gjelder bare på lange turer eller utenfor egen kommune", "Требование действует только в дальних поездках или за пределами своей коммуны", "Plikten gjelder all kjøring. Loven skiller ikke mellom korte og lange turer (vegtrafikkloven § 24).", "Обязанность касается любой езды. Закон не делит поездки на короткие и дальние (vegtrafikkloven § 24)."],
        ["Kravet gjelder bare i prøveperioden de to første årene", "Требование действует только в испытательный срок, первые два года", "Prøveperioden har betydning for prikker, ikke for denne plikten. Alle førere skal ha førerkortet med seg (vegtrafikkloven § 24).", "Испытательный срок влияет на штрафные баллы, а не на эту обязанность. Права при себе должен иметь каждый водитель (vegtrafikkloven § 24)."]
      ],
      "Vegtrafikkloven § 24: den som skal føre motorvogn, må ha førerett og førerkort for denne gruppen av motorvogner. Under kjøring skal føreren alltid ha førerkortet med seg. Ved trafikkontroll skal du vise fram offentlige dokumenter som det er påbudt å ha med under kjøringen (forskrift om bruk av kjøretøy § 1-8 c).",
      "Vegtrafikkloven § 24: чтобы управлять машиной, нужны право управления и водительское удостоверение на эту категорию. Во время езды водитель всегда должен иметь права при себе. На проверке нужно показать официальные документы, которые положено возить с собой (forskrift om bruk av kjøretøy § 1-8 c).",
      "Ключи от машины и права — в одном кармане. Нет прав с собой — не садись за руль, даже «только до магазина»."),

    q("117", "Du ser en syklist som sykler på fortauet. Hva sier trafikkreglene om sykling på fortau?",
      "Ты видишь велосипедиста, который едет по тротуару. Что говорят правила про езду на велосипеде по тротуару?",
      [
        ["Det er lov når det er lite gangtrafikk og ikke er til fare eller hinder for gående. Forbi gående skal syklisten kjøre i gangfart, ikke over 6 km/t", "Можно, когда пешеходов мало и это не опасно и не мешает им. Мимо пешеходов велосипедист едет со скоростью шага, не быстрее 6 км/ч"],
        ["Det er alltid forbudt å sykle på fortauet", "Ездить на велосипеде по тротуару запрещено всегда", "Trafikkreglene § 18 nr 3 tillater sykling på fortau når gangtrafikken er liten og syklingen ikke gir fare eller hinder for gående.", "Trafikkreglene § 18 nr 3 разрешает ездить по тротуару, когда пешеходов мало и велосипедист не создаёт им опасности и помех."],
        ["Det er lov i hvilken som helst fart, bare syklisten ringer med bjella", "Можно с любой скоростью, лишь бы велосипедист звонил в звонок", "Bjella gir ingen ekstra rett. Forbi gående skal syklisten holde god avstand og kjøre i tilnærmet gangfart, ikke over 6 km/t (§ 18 nr 3).", "Звонок никаких особых прав не даёт. Мимо пешеходов велосипедист держит хорошую дистанцию и едет почти со скоростью шага, не быстрее 6 км/ч (§ 18 nr 3)."],
        ["Det er bare lov for barn under 12 år", "Можно только детям младше 12 лет", "Trafikkreglene har ingen aldersgrense for sykling på fortau. Det som avgjør, er hvor mye gangtrafikk det er, og at gående ikke utsettes for fare (§ 18 nr 3).", "В правилах нет возрастного ограничения для езды по тротуару. Решает то, сколько там пешеходов и не создаётся ли для них опасность (§ 18 nr 3)."]
      ],
      "Trafikkreglene § 18 nr 3: sykling på gangveg, fortau eller i gangfelt er tillatt når gangtrafikken er liten og syklingen ikke medfører fare eller er til hinder for gående. Ved passering av gående skal syklisten holde god avstand, kjøre i tilnærmet gangfart og uansett ikke fortere enn 6 km/t. Som bilfører må du regne med syklister på fortauet, for eksempel når du krysser fortauet ved en innkjørsel.",
      "Trafikkreglene § 18 nr 3: ездить на велосипеде по пешеходной дорожке, тротуару или переходу можно, когда пешеходов мало и это не опасно и не мешает им. Проезжая мимо пешеходов, велосипедист держит хорошую дистанцию, едет почти со скоростью шага и в любом случае не быстрее 6 км/ч. Водителю стоит помнить, что на тротуаре бывают велосипедисты, например когда пересекаешь тротуар у въезда во двор.",
      "Велосипед на тротуаре — законно, если пешеходов мало. Мимо людей — не быстрее 6 км/ч."),

    qm("m26", "Hva må du forvisse deg om før du begynner å kjøre forbi? Velg alle riktige.", "В чём нужно убедиться, прежде чем начать обгон? Выбери все верные.", [
      ["At vegen er fri for hinder langt nok framover", "Что дорога впереди свободна на достаточно длинном участке", true],
      ["At du helt sikkert kan komme inn i trafikkstrømmen igjen uten å forstyrre den", "Что ты точно сможешь вернуться в поток, никому не помешав", true],
      ["At bilen foran kjører minst 10 km/t under fartsgrensen", "Что машина впереди едет как минимум на 10 км/ч медленнее лимита", false, "Trafikkreglene har ingen slik regel. § 12 nr 2 handler om fri veg, signal fra bilen foran og bak deg og om du kommer trygt inn igjen, ikke om farten til den du kjører forbi.", "В правилах такого нет. § 12 nr 2 говорит о свободной дороге, сигналах машин впереди и сзади и о том, сможешь ли ты безопасно вернуться, а не о скорости того, кого обгоняешь."],
      ["At du har blinket i minst 5 sekunder før du legger deg ut", "Что ты мигал поворотником не меньше 5 секунд, прежде чем выехать", false, "Du skal gi tegn før du endrer plass i sideretning (§ 14 nr 2), men det finnes ikke noe krav om et bestemt antall sekunder.", "Сигнал перед смещением в сторону подать нужно (§ 14 nr 2), но никакого требования о точном числе секунд нет."]
    ],
    "Trafikkreglene § 12 nr 2: før forbikjøring skal du forvisse deg om at a) vegen er fri for hinder på tilstrekkelig lang strekning framover, b) den forankjørende ikke har gitt tegn om forbikjøring, c) ingen bakenforkjørende har begynt å kjøre forbi deg, og d) det åpenbart lar seg gjøre å komme inn i trafikkstrømmen igjen uten å forstyrre den.",
    "Trafikkreglene § 12 nr 2: перед обгоном нужно убедиться, что а) дорога впереди свободна на достаточно длинном участке, б) машина впереди не показала, что сама идёт на обгон, в) тебя сзади никто уже не начал обгонять и г) ты явно сможешь вернуться в поток, никому не помешав.",
    "Перед обгоном четыре вопроса: впереди свободно? передний не обгоняет? меня сзади не обгоняют? есть куда вернуться?"),

    q("118", "Du vil spare penger og setter piggdekk bare på forhjulene. Bak har du piggfrie vinterdekk. Er dette lov på en vanlig personbil?",
      "Хочешь сэкономить и ставишь шипованную резину только на передние колёса, а сзади — зимние шины без шипов. Так можно на обычной легковой машине?",
      [
        ["Nei. Har personbilen piggdekk, skal den ha piggdekk på alle hjul. Unntaket er piggdekk på én aksel og kjetting på de andre hjulene", "Нет. Если на легковушке шипы, они должны быть на всех колёсах. Исключение — шипы на одной оси и цепи на остальных колёсах"],
        ["Ja, så lenge forhjulene er drivhjul", "Да, если передние колёса ведущие", "Forskriften skiller ikke mellom drivhjul og andre hjul. Piggdekk skal være på alle hjul (bruksforskriften § 1-4 (4) nr 2).", "Правила не делят колёса на ведущие и неведущие. Шипы должны стоять на всех колёсах (bruksforskriften § 1-4 (4) nr 2)."],
        ["Ja, alle fire dekkene er vinterdekk, og det er nok", "Да, все четыре шины зимние, этого достаточно", "Det holder ikke at alle dekkene er vinterdekk. Med pigger på bare én aksel får bilen ulikt veggrep foran og bak, og derfor krever forskriften pigger på alle hjul.", "Того, что все шины зимние, мало. С шипами только на одной оси сцепление спереди и сзади разное, поэтому правила требуют шипы на всех колёсах."],
        ["Nei, piggdekk skal bare sitte på bakhjulene", "Нет, шипы ставят только на задние колёса", "Det finnes ingen slik regel. Kravet er piggdekk på alle hjul, ikke bare foran eller bare bak.", "Такого правила нет. Требование — шипы на всех колёсах, а не только спереди или только сзади."]
      ],
      "Forskrift om bruk av kjøretøy § 1-4 (4) nr 2: dersom bil med tillatt totalvekt ikke over 3 500 kg utstyres med piggdekk, skal kjøretøyet ha piggdekk på alle hjul. Bil kan likevel ha piggdekk på én aksel og kjetting ellers. I tillegg skal det være tilnærmet like mange pigger i alle piggdekk (nr 5).",
      "Forskrift om bruk av kjøretøy § 1-4 (4) nr 2: если на машину с разрешённой полной массой до 3 500 кг ставят шипованную резину, шипы должны быть на всех колёсах. Можно, правда, шипы на одной оси и цепи на остальных. И во всех шинах должно быть примерно одинаковое число шипов (nr 5).",
      "Шипы — все четыре или ни одного. Единственный вариант «наполовину» — шипы на одной оси плюс цепи на другой."),

    q("119", "Det er 20. oktober i Sør-Norge. På en fjellovergang har det kommet snø, og vegen er dekket av is. Kan du bruke kjetting på personbilen?",
      "20 октября, юг Норвегии. На горном перевале выпал снег, дорога покрыта льдом. Можно поставить цепи на легковую машину?",
      [
        ["Ja, kjetting er lov også før 1. november når føret gjør det nødvendig", "Да, цепи можно и до 1 ноября, если этого требуют дорожные условия"],
        ["Nei, kjetting er først lov fra 1. november", "Нет, цепи разрешены только с 1 ноября", "Forbudsperioden har et unntak: kjetting kan brukes når føreforholdene gjør det nødvendig (bruksforskriften § 1-4 (5) nr 1). Snø og is er nettopp et slikt føre.", "У запретного периода есть исключение: цепи можно, когда этого требуют условия на дороге (bruksforskriften § 1-4 (5) nr 1). Снег и лёд — как раз тот случай."],
        ["Ja, kjetting kan brukes hele året, også på bar og tørr veg", "Да, цепи можно круглый год, даже на сухом голом асфальте", "Fra første mandag etter 2. påskedag til og med 31. oktober er kjetting forbudt om ikke føret gjør det nødvendig. På bar veg er det ikke nødvendig, og kjettingen skader vegen.", "С первого понедельника после второго дня Пасхи по 31 октября цепи запрещены, если только их не требуют условия. На сухом асфальте они не нужны и только портят дорогу."],
        ["Nei, kjetting er bare lov på tunge kjøretøy over 3 500 kg", "Нет, цепи разрешены только тяжёлым машинам больше 3 500 кг", "Tunge kjøretøy har plikt til å ha med kjetting om vinteren, men personbiler har også lov til å bruke kjetting når føret krever det.", "Тяжёлые машины обязаны возить с собой цепи зимой, но и легковым цепи можно ставить, когда этого требует дорога."]
      ],
      "Forskrift om bruk av kjøretøy § 1-4 (5) nr 1: kjetting må ikke brukes fra og med første mandag etter 2. påskedag til og med 31. oktober om ikke føreforholdene gjør det nødvendig. I Nordland, Troms og Finnmark er perioden 1. mai til 15. oktober. På snø og is i oktober er kjetting altså lov. Den samme regelen med unntak gjelder piggdekk (§ 1-4 (4) nr 1).",
      "Forskrift om bruk av kjøretøy § 1-4 (5) nr 1: цепи нельзя использовать с первого понедельника после второго дня Пасхи по 31 октября, если этого не требуют условия на дороге. В Nordland, Troms и Finnmark этот период — с 1 мая по 15 октября. Так что на снегу и льду в октябре цепи можно. То же правило с тем же исключением действует для шипов (§ 1-4 (4) nr 1).",
      "Даты для шипов и цепей — не замок, а правило «по умолчанию». Лёг снег раньше — можно раньше."),

    qm("m27", "Forbikjøring er som hovedregel forbudt like foran eller i vegkryss. Når gjelder ikke dette forbudet? Velg alle riktige.",
      "Как правило, обгон прямо перед перекрёстком или на нём запрещён. Когда этот запрет не действует? Выбери все верные.", [
      ["Når kjørebanen har to eller flere kjørefelt i din kjøreretning", "Когда в твою сторону две полосы или больше", true],
      ["Når trafikken i krysset reguleres av trafikklys eller politi", "Когда движение на перекрёстке регулирует светофор или полиция", true],
      ["Når trafikken på den kryssende vegen har vikeplikt etter skilt, for eksempel fordi du kjører på forkjørsveg", "Когда движение на пересекаемой дороге по знаку должно уступать — например, ты едешь по главной (forkjørsveg)", true],
      ["Når vegen har ett felt i hver retning og krysset er uten skilt og lys, men du ser at det ikke kommer noen fra sidevegene", "Когда на дороге по одной полосе в каждую сторону, перекрёсток без знаков и светофора, но ты видишь, что с боковых дорог никто не едет", false, "I et kryss uten skilt gjelder høyreregelen, og forbudet mot forbikjøring gjelder fullt ut. En bil fra sidevegen kan dukke opp på et øyeblikk og ha forrang (§ 12 nr 5 og § 7 nr 2).", "На перекрёстке без знаков действует правило правой руки, и запрет обгона действует полностью. Машина с боковой дороги может появиться в любую секунду, и уступать придётся тебе (§ 12 nr 5 и § 7 nr 2)."]
    ],
    "Trafikkreglene § 12 nr 5: forbikjøring er forbudt like foran eller i vegkryss. Dette gjelder ikke a) på kjørebane med to eller flere kjørefelt i kjøreretningen, b) ved forbikjøring til høyre av en bil som svinger til venstre, c) når trafikken i krysset reguleres av trafikklyssignal eller politi, d) når trafikken på kryssende veg har vikeplikt ved skilt. Forbikjøring er likevel forbudt der sikten er hindret, og du må alltid forvisse deg om at det er trygt (§ 12 nr 2).",
    "Trafikkreglene § 12 nr 5: обгон прямо перед перекрёстком или на нём запрещён. Это не действует а) на дороге с двумя и более полосами в твою сторону, б) при обгоне справа машины, которая поворачивает налево, в) когда движение на перекрёстке регулирует светофор или полиция, г) когда пересекаемая дорога по знаку уступает. Но там, где обзор закрыт, обгон всё равно запрещён, и убедиться в безопасности нужно всегда (§ 12 nr 2).",
    "Обгон у перекрёстка можно, только если сбоку тебе точно уступят: светофор, полиция, знак «уступи» у них или отдельная полоса у тебя."),

    q("120", "Ved utkjøringen fra en brannstasjon står et lyssignal over vegen med to røde lys som blinker vekselvis. Du ser ingen brannbil. Hva gjør du?",
      "У выезда из пожарной части над дорогой висит сигнал: два красных огня мигают по очереди. Пожарной машины не видно. Что делаешь?",
      [
        ["Stanser ved stopplinjen eller i trygg avstand foran signalet og kjører ikke forbi så lenge det blinker", "Останавливаюсь у стоп-линии или на безопасном расстоянии перед сигналом и не проезжаю, пока он мигает"],
        ["Kjører forsiktig forbi: blinkende lys betyr bare at jeg skal være ekstra oppmerksom", "Осторожно проезжаю: мигающий свет значит только «будь внимательнее»", "Det gjelder gult blinksignal (1098). Rødt stoppblinksignal (1094) betyr at du ikke må passere i det hele tatt.", "Это про мигающий жёлтый (сигнал 1098). Красный мигающий стоп-сигнал (1094) значит, что проезжать нельзя вообще."],
        ["Kjører forbi hvis jeg ikke ser noen utrykningskjøretøy", "Проезжаю, если не вижу машин экстренных служб", "Forbudet gjelder uansett hva du ser. Brannbilen kan komme ut av garasjen i neste sekund.", "Запрет действует независимо от того, что ты видишь. Пожарная машина может выехать из гаража в следующую секунду."],
        ["Stanser helt, ser meg godt for og kjører videre, som ved et stoppskilt", "Полностью останавливаюсь, внимательно смотрю по сторонам и еду дальше, как у знака «Стоп»", "Ved stoppskilt kan du kjøre etter at du har stanset. Rødt stoppblinksignal kan du ikke passere før det har sluttet å blinke.", "У знака «Стоп» после остановки можно ехать. А мимо красного мигающего сигнала нельзя проезжать, пока он не перестанет мигать."]
      ],
      "Skiltforskriften § 24, signal 1094 Rødt stoppblinksignal: trafikant må ikke passere signalet. Stans skal skje ved stopplinjen eller i betryggende avstand foran signalet. Signalet viser ett eller to vekselvis blinkende røde lys. Det brukes der trafikken av og til må stanses helt, for eksempel ved utkjøring for utrykningskjøretøy.",
      "Skiltforskriften § 24, сигнал 1094 «Rødt stoppblinksignal» (красный мигающий стоп-сигнал): проезжать сигнал нельзя. Останавливаться нужно у стоп-линии или на безопасном расстоянии перед сигналом. Сигнал — один красный огонь или два, мигающих по очереди. Его ставят там, где движение иногда нужно полностью остановить, например у выезда машин экстренных служб.",
      "Мигает красный — стоишь, как на обычном красном. Мигает жёлтый — едешь, но очень внимательно."),

    q("121", "Du vil bruke telefonen som kart og fester en mobilholder midt på frontruta. Telefonen skjuler nå en del av utsikten framover. Hva sier reglene?",
      "Ты хочешь использовать телефон как навигатор и крепишь держатель посреди лобового стекла. Теперь телефон закрывает часть обзора вперёд. Что говорят правила?",
      [
        ["Det er ikke lov: føreren skal passe på at ingen gjenstand hindrer sikten. Holderen må flyttes dit den ikke skjuler vegen", "Так нельзя: водитель следит, чтобы никакой предмет не мешал обзору. Держатель надо переставить туда, где он не закрывает дорогу"],
        ["Det er lov, så lenge telefonen sitter i holderen og jeg ikke holder den i hånden", "Можно, раз телефон в держателе и я не беру его в руку", "At telefonen er håndfri, handler om bruken av telefonen. Kravet om fri sikt er et eget krav (bruksforskriften § 1-3), og det gjelder også her.", "То, что телефон в держателе, — это про пользование телефоном. Требование свободного обзора — отдельное (bruksforskriften § 1-3), и оно действует и здесь."],
        ["Reglene om sikt gjelder bare snø, is og dugg på rutene", "Правила об обзоре касаются только снега, льда и запотевания стёкол", "§ 1-3 nevner også «merke eller annen gjenstand». En telefon på ruta er nettopp en slik gjenstand.", "В § 1-3 названы и «наклейка или другой предмет». Телефон на стекле — как раз такой предмет."],
        ["Det er lov hvis holderen er godkjent og sitter godt fast", "Можно, если держатель сертифицирован и хорошо закреплён", "Det hjelper ikke at holderen sitter godt. Det som teller, er om den hindrer sikten eller forstyrrer deg.", "Хорошее крепление тут не помогает. Важно одно: мешает ли он обзору или отвлекает ли тебя."]
      ],
      "Forskrift om bruk av kjøretøy § 1-3: føreren skal sørge for å ha tilstrekkelig utsyn til alle sider, og skal passe på at snø, is, dugg eller merke eller annen gjenstand ikke hindrer sikten eller virker forstyrrende. Plasser holderen lavt eller ved siden, der den ikke skjuler vegen, og still inn kartet før du kjører.",
      "Forskrift om bruk av kjøretøy § 1-3: водитель должен обеспечить себе достаточный обзор во все стороны и следить, чтобы снег, лёд, запотевание, наклейки или другие предметы не мешали видеть дорогу и не отвлекали. Ставь держатель пониже или сбоку, где он не закрывает дорогу, а маршрут настраивай до поездки.",
      "Всё, что на стекле, — проверь из водительского кресла: если за этим может спрятаться пешеход, держателю там не место."),

    qm("m28", "En politibetjent dirigerer trafikken i et kryss. Hva betyr tegnene? Velg alle riktige.",
      "Полицейский регулирует движение на перекрёстке. Что значат его сигналы? Выбери все верные.", [
      ["Armen rett opp: alle skal stanse, og den som allerede er i krysset, skal kjøre ut av det", "Рука поднята вверх: все должны остановиться, а кто уже на перекрёстке, должен его покинуть", true],
      ["Armen rett ut til siden: den som kommer forfra eller bakfra, skal stanse, mens den som kommer fra siden, kan kjøre", "Рука вытянута в сторону: кто едет к полицейскому спереди или сзади, останавливается, а кто подъезжает сбоку, может ехать", true],
      ["En lykt med rødt lys som svinges fram og tilbake: den som kjører mot lyset, skal stanse", "Фонарь с красным светом, которым машут из стороны в сторону: кто едет в сторону этого света, должен остановиться", true],
      ["Armen rett ut til siden: alle trafikanter i krysset skal stanse", "Рука вытянута в сторону: все участники движения на перекрёстке останавливаются", false, "Det er armen rett opp som stanser alle. Når armen er rettet ut, skal bare de som kommer forfra eller bakfra stanse. De som kommer fra siden, kan kjøre.", "Всех останавливает поднятая вверх рука. Когда рука вытянута в сторону, стоят только те, кто едет спереди или сзади, а кто подъезжает сбоку — едет."]
    ],
    "Skiltforskriften § 25: a) er armen rettet utad, skal trafikant som nærmer seg forfra eller bakfra stanse, mens den som kommer fra siden, kan passere. b) Er armen rettet oppad, skal alle stanse. Den som er kommet så langt fram at bilen ikke kan stanse uten fare, kan fortsette, og den som er i krysset, skal kjøre ut av det. c) Når en lykt med rødt lys svinges fram og tilbake, skal den som ferdes mot lyset stanse. Politiets tegn gjelder foran trafikklys og skilt (trafikkreglene § 3 nr 2).",
    "Skiltforskriften § 25: а) рука вытянута в сторону — останавливаются те, кто приближается спереди или сзади, а кто едет сбоку, может проезжать. б) Рука поднята вверх — останавливаются все. Кто подъехал так близко, что не может остановиться без опасности, может продолжить движение, а кто уже на перекрёстке, должен его покинуть. в) Машут фонарём с красным светом — останавливается тот, кто едет в сторону этого света. Сигналы полиции важнее светофора и знаков (trafikkreglene § 3 nr 2).",
    "Видишь грудь или спину полицейского — стой (как красный). Видишь его бок — едь (как зелёный). Рука вверх — как жёлтый: стоят все."),

    q("122", "En venn vil gi deg en radarvarsler, et apparat som piper når politiet måler farten med radar. Er det lov å ha den i bilen?",
      "Друг хочет подарить тебе антирадар — прибор, который пищит, когда полиция меряет скорость радаром. Можно держать его в машине?",
      [
        ["Nei. Det er forbudt både å ha og å bruke utstyr som varsler om trafikkontroller i en motorvogn", "Нет. В машине запрещено и иметь, и использовать прибор, который предупреждает о проверках на дороге"],
        ["Ja, det er lov å ha den i bilen, bare ikke å slå den på", "Да, возить можно, нельзя только включать", "Loven forbyr også å besitte slikt utstyr i motorvogn, ikke bare å bruke det (vegtrafikkloven § 13 a).", "Закон запрещает и само наличие такого прибора в машине, а не только его использование (vegtrafikkloven § 13 a)."],
        ["Ja, så lenge du holder fartsgrensen", "Да, если соблюдаешь ограничение скорости", "Forbudet gjelder selve utstyret. Det spiller ingen rolle om du kjører lovlig fort.", "Запрет касается самого прибора. Неважно, нарушаешь ли ты скорость."],
        ["Ja, hvis apparatet er kjøpt lovlig i et annet land", "Да, если прибор законно куплен в другой стране", "Det avgjørende er bruk og besittelse i motorvogn i Norge. Hvor apparatet er kjøpt, endrer ikke forbudet.", "Важно, что прибор находится в машине в Норвегии. Где его купили, роли не играет."]
      ],
      "Vegtrafikkloven § 13 a: i motorvogn er det forbudt å besitte eller bruke utstyr som har til formål å varsle om eller forstyrre trafikkontroller. Forbudet gjelder også utstyr som blokkerer eller skjuler signaler fra utstyr for kontroll og overvåkning av trafikk. En radarvarsler hører altså ikke hjemme i bilen, selv om den er avslått.",
      "Vegtrafikkloven § 13 a: в машине запрещено иметь или использовать устройства, которые предупреждают о проверках на дороге или мешают им. Это касается и приборов, которые глушат или скрывают сигналы аппаратуры контроля движения. Антирадару в машине не место, даже выключенному.",
      "Антирадар в Норвегии — не «серая зона»: нельзя даже просто возить его в бардачке."),

    q("123", "Du setter et sykkelstativ på hengerfestet og to sykler på det. Syklene skjuler bilens kjennemerke (nummerskiltet) og baklysene. Hva krever reglene?",
      "Ты ставишь велобагажник на фаркоп и вешаешь на него два велосипеда. Велосипеды закрывают номерной знак и задние фонари. Что требуют правила?",
      [
        ["En lysbjelke med baklys, bremselys, blinklys og refleks, merket med bilens registreringsnummer", "Световую панель с габаритами, стоп-сигналами, поворотниками и катафотом, на которой написан номер машины"],
        ["Ingenting, hvis du bare kjører i dagslys", "Ничего, если ездишь только днём", "Kravet gjelder hele tiden. Andre må se bremselys og blinklys også om dagen, og politiet skal kunne lese nummeret (bruksforskriften § 3-4 nr 7 b).", "Требование действует всегда. Стоп-сигналы и поворотники должны быть видны и днём, а номер — читаться (bruksforskriften § 3-4 nr 7 b)."],
        ["Å kjøre med nødblink på hele turen", "Ехать всю дорогу с аварийкой", "Nødblinken er for fare og nødstans. Den erstatter ikke bremselys, blinklys og kjennemerke som syklene skjuler.", "Аварийка — для опасности и вынужденной остановки. Она не заменяет закрытые велосипедами стоп-сигналы, поворотники и номер."],
        ["Å legge en lapp med bilnummeret i bakruta", "Положить записку с номером машины в заднее стекло", "En lapp i ruta er ikke nok, og den gir ikke lys. Reglene krever en lysbjelke med lys, refleks og tydelig merking med nummeret (§ 3-4 nr 7 b og c).", "Записки в стекле мало, и она не светит. Нужна световая панель с фонарями, катафотом и чётко нанесённым номером (§ 3-4 nr 7 b и c)."]
      ],
      "Bruksforskriften § 3-4 nr 7 b: skjuler sykkelen bilens lys eller kjennemerke, skal det brukes en lysbjelke merket med bilens bokstav- og tallkombinasjon. Lysbjelken skal ha baklys, stopplys, retningssignallys og refleks. Nr 7 c: merkingen er svart på hvit eller aluminiumsfarget bunn, omtrent like stor som på kjennemerket, godt synlig og holdbar.",
      "Bruksforskriften § 3-4 nr 7 b: если велосипед закрывает фонари или номер машины, нужна световая панель с буквами и цифрами номера. На ней должны быть габариты, стоп-сигналы, поворотники и катафот. Nr 7 c: номер — чёрный на белом или серебристом фоне, примерно того же размера, что на номерном знаке, хорошо видный и прочный.",
      "Велосипеды закрыли зад машины — повесь «новый зад»: панель с фонарями и номером."),

    qm("m29", "Du skal frakte noen brede plater på takstativet til en vanlig personbil. Hva er riktig om last som stikker ut på sidene? Velg alle riktige.",
      "Ты везёшь на багажнике на крыше обычной легковушки широкие листы. Что верно про груз, который выступает по бокам? Выбери все верные.", [
      ["Uten tillatelse fra Statens vegvesen må lasten ikke stikke mer enn 15 cm ut på sidene av bilen", "Без разрешения Statens vegvesen груз не может выступать за борта машины больше чем на 15 см", true],
      ["Last som stikker 15 cm eller mer ut på sidene, skal merkes foran og bak med skrå røde og gule striper", "Груз, выступающий по бокам на 15 см и больше, помечают спереди и сзади косыми красно-жёлтыми полосами", true],
      ["Last kan stikke inntil en halv meter ut på hver side, så lenge den er godt festet", "Груз может выступать до полуметра с каждой стороны, если хорошо закреплён", false, "Grensen uten tillatelse er 15 cm (bruksforskriften § 3-4 nr 1 a). God festing er et eget krav og gir ikke rett til bredere last.", "Без разрешения предел — 15 см (bruksforskriften § 3-4 nr 1 a). Хорошее крепление — отдельное требование, оно не даёт права на более широкий груз."],
      ["I mørket holder det at bilens vanlige lys er på", "В темноте достаточно обычных фар и фонарей машины", false, "Last som stikker ut på sidene, skal i mørke eller dårlig sikt også ha lykter ytterst på lasten: hvitt lys forover og rødt lys bakover (§ 3-4 nr 2).", "Груз, выступающий по бокам, в темноте и при плохой видимости ещё и подсвечивают по краям: белый свет вперёд, красный назад (§ 3-4 nr 2)."]
    ],
    "Bruksforskriften § 3-4 nr 1 a: for transport med bredde inntil 2,55 meter, last medregnet, må lasten ikke stikke mer enn 15 cm utenfor kjøretøyets sider uten tillatelse fra Statens vegvesen (det finnes et eget unntak for båt). Nr 2: last som stikker 15 cm eller mer ut på sidene, skal merkes foran og bak med skrå røde og gule striper, minst 50 cm høyt og 25 cm bredt. I mørke eller usiktbart vær skal den også ha lykter ytterst: minst to med hvitt lys forover og to med rødt lys bakover på hver side.",
    "Bruksforskriften § 3-4 nr 1 a: при ширине транспорта до 2,55 м вместе с грузом груз не может выступать за борта больше чем на 15 см без разрешения Statens vegvesen (для лодки есть отдельное исключение). Nr 2: груз, выступающий по бокам на 15 см и больше, помечают спереди и сзади косыми красно-жёлтыми полосами, не меньше 50 см в высоту и 25 см в ширину. В темноте и при плохой видимости по краям груза ещё нужны фонари: с каждой стороны минимум два белых вперёд и два красных назад.",
    "Сбоку: больше 15 см — уже нужно разрешение и полосатая метка. Сзади: больше 1 метра — красно-белая метка."),

    /* ---------- Темы официального списка (temaliste): первая помощь, здоровье, регистрация, экология, тоннель и др. (19.12.2026) ---------- */
    q("124", "Du kommer til en ulykke og finner en voksen person som ligger urørlig. Hva gjør du først for å vurdere tilstanden?",
      "Ты подъехал к месту аварии и видишь неподвижно лежащего взрослого. Что делаешь сначала, чтобы оценить его состояние?", [
      ["Rister i personen og roper høyt, åpner luftveiene og kjenner og ser etter pust", "Трясёшь человека и громко зовёшь, открываешь дыхательные пути и проверяешь дыхание"],
      ["Løfter personen opp i sittende stilling og gir noe å drikke, slik at vedkommende våkner", "Усаживаешь человека и даёшь попить, чтобы он очнулся", "En bevisstløs person kan ikke drikke, og det kan gå galt for luftveiene. Du må først sjekke respons og pust.", "Человек без сознания не может пить, это опасно для дыхательных путей. Сначала проверь реакцию и дыхание."],
      ["Kjenner etter puls på håndleddet i minst ett minutt før du gjør noe annet med personen", "Минуту ищешь пульс на запястье и только потом что-то делаешь", "Pulsen er vanskelig å finne for legfolk og tar for lang tid. Du skal i stedet se, lytte og kjenne etter pust i 10 sekunder.", "Неспециалисту трудно найти пульс, и это долго. Нужно проверять дыхание 10 секунд."],
      ["Venter ved bilen til ambulansen kommer, for å unngå å gjøre skaden verre ved et uhell", "Ждёшь у машины скорую, чтобы случайно не навредить", "Å vente uten å gjøre noe kan koste liv. Du skal sjekke pusten og ringe 113.", "Ожидание без действий может стоить жизни. Нужно проверить дыхание и позвонить 113."]
      ],
      "Plan BLÅS: bevissthet, luftveier, åndedrett, sirkulasjon. Rist og rop «Hallo, kan du høre meg?», løft haken og bøy hodet litt bakover, og lytt, kjenn og se etter pust i 10 sekunder.",
      "План «БЛОС»: сознание, дыхательные пути, дыхание, кровообращение. Потряси и позови, приподними подбородок и слегка запрокинь голову, 10 секунд слушай, чувствуй и смотри, дышит ли человек.",
      "Сначала «тряхни и позови», потом «открой дыхательные пути», потом 10 секунд проверь дыхание. Пульс не ищи."),

    q("125", "Hvordan er forholdet mellom brystkompresjoner og innblåsninger ved hjerte-lungeredning på en voksen?",
      "Каково соотношение надавливаний на грудную клетку и вдохов при сердечно-лёгочной реанимации взрослого?", [
      ["30 kompresjoner, deretter 2 innblåsninger, og så gjentas dette", "30 надавливаний, затем 2 вдоха, и так по кругу"],
      ["2 kompresjoner, deretter 30 innblåsninger, så hjertet får tid til å hvile mellom hver serie", "2 надавливания, затем 30 вдохов, чтобы сердце отдыхало между сериями", "Det er omvendt. Hjertet må masseres jevnt, så kompresjonene er det som gjøres mest.", "Наоборот. Сердце нужно массировать непрерывно, поэтому надавливаний больше."],
      ["5 kompresjoner, deretter 1 innblåsning, siden det er viktigst å få luft inn i lungene raskt", "5 надавливаний, затем 1 вдох, главное быстро подать воздух в лёгкие", "Det er for få kompresjoner. Blodsirkulasjonen stopper for ofte, og luften kommer ikke til hjernen.", "Слишком мало надавливаний. Кровообращение часто прерывается, и кислород не доходит до мозга."],
      ["10 kompresjoner, deretter 10 innblåsninger, slik at du holder en rolig og jevn takt hele tiden", "10 надавливаний, затем 10 вдохов, чтобы держать ровный ритм", "Riktig forhold er 30:2. For mange innblåsninger gir for lite sirkulasjon.", "Правильное соотношение 30:2. Слишком много вдохов — слишком мало кровообращения."]
      ],
      "Ved hjerte-lungeredning på voksne gjør du 30 brystkompresjoner og deretter 2 innblåsninger (30:2). Dette gjentas til hjelpen kommer eller personen begynner å puste normalt.",
      "При реанимации взрослого делают 30 надавливаний на грудную клетку и затем 2 вдоха (30:2). Это повторяют, пока не придёт помощь или человек не начнёт нормально дышать.",
      "30:2 — тридцать надавливаний, два вдоха."),

    q("126", "Hvor dypt og hvor raskt skal du trykke på brystkassen når du gir hjerte-lungeredning til en voksen?",
      "Насколько глубоко и в каком темпе нужно надавливать на грудную клетку взрослого при реанимации?", [
      ["5–6 cm dypt og 100–120 trykk i minuttet", "На 5–6 см и 100–120 надавливаний в минуту"],
      ["1–2 cm dypt og 40–60 trykk i minuttet, for ellers kan du knekke ribbein", "На 1–2 см и 40–60 в минуту, иначе можно сломать рёбра", "Det er for svakt til å presse blod rundt i kroppen. Brudd på ribbein kan skje, men det er ikke grunn til å trykke svakt.", "Слишком слабо, кровь не пойдёт по телу. Рёбра могут пострадать, но это не повод давить слабо."],
      ["10 cm dypt og over 200 trykk i minuttet, så hardt og fort du bare orker", "На 10 см и больше 200 в минуту, как можно сильнее и быстрее", "Det er for dypt og for raskt. Du blir fort sliten, og hjertet rekker ikke å fylle seg mellom trykkene.", "Слишком глубоко и быстро. Устанешь, а сердце не успеет наполняться между нажатиями."],
      ["2–3 cm dypt og 60–80 trykk i minuttet, i takt med pulsen til personen som ligger der", "На 2–3 см и 60–80 в минуту, в такт пульсу лежащего", "Det er for svakt og for sakte. Takten skal være jevn og rask uansett hva pulsen er.", "Слишком слабо и медленно. Ритм должен быть быстрым и ровным независимо от пульса."]
      ],
      "Trykk midt på brystet 5–6 cm ned med et tempo på 100–120 trykk i minuttet og la brystet løftes helt opp mellom hvert trykk. 30 kompresjoner tar omtrent 18 sekunder.",
      "Надавливай посередине груди на 5–6 см в темпе 100–120 раз в минуту и давай груди полностью подниматься между нажатиями. 30 надавливаний занимают около 18 секунд.",
      "Глубина 5–6 см, темп 100–120 в минуту."),

    q("127", "Hvor plasserer du hendene når du gir brystkompresjoner til en voksen?",
      "Куда ставишь руки при надавливаниях на грудную клетку взрослого?", [
      ["Midt på brystet, med håndbaken og strake albuer", "Посередине груди, основанием ладони, локти прямые"],
      ["Øverst på brystet like under halsgropen, med fingertuppene og lett bøyde albuer", "Вверху груди под ямкой шеи, кончиками пальцев, локти чуть согнуты", "Det er for høyt oppe, og fingertuppene gir for lite kraft. Trykket skal ligge midt på brystet.", "Слишком высоко, а кончики пальцев дают мало силы. Давить нужно посередине груди."],
      ["På venstre side av brystet rett over hjertet, med flat hånd og bøyde albuer for å spare kreftene", "С левой стороны груди над сердцем, плоской ладонью, локти согнуты", "Hjertet ligger under brystbenet midt på brystet, ikke på siden. Strake armer gir best kraft.", "Сердце под грудиной посередине груди, а не сбоку. Прямые руки дают больше силы."],
      ["På magen like under brystbenet, så trykket kommer nedenfra og opp mot hjertet", "На животе под грудиной, чтобы давление шло снизу вверх к сердцу", "Trykk på magen hjelper ikke hjertet og kan skade organer. Trykket skal være midt på brystet.", "Давление на живот не помогает сердцу и может повредить органы. Давить нужно посередине груди."]
      ],
      "Legg håndbaken midt på brystet, legg den andre hånden oppå, hold albuene strake og trykk rett ned ved å bruke overkroppens tyngde.",
      "Положи основание ладони посередине груди, вторую руку сверху, держи локти прямыми и дави строго вниз весом корпуса.",
      "Центр груди, руки прямые, вес корпуса."),

    q("128", "Mens du gir hjerte-lungeredning, henger det en hjertestarter på veggen i nærheten. Hva er riktig?",
      "Пока ты делаешь реанимацию, неподалёку на стене висит дефибриллятор. Что правильно?", [
      ["Be noen hente den mens du fortsetter, og følg stemmeveiledningen når den er festet", "Попросить кого-то принести его, пока ты продолжаешь, и следовать голосовым подсказкам после подключения"],
      ["Slutte med kompresjonene og hente den selv, for hjertestarteren er viktigere enn massasjen", "Прекратить надавливания и принести самому, дефибриллятор важнее массажа", "Hver pause i kompresjonene skader. Er du alene, kan du starte HLR først og hente den hvis du har noen andre.", "Каждая пауза в надавливаниях вредна. Если помощник есть, пусть принесёт он, а ты продолжай."],
      ["La den henge, for en hjertestarter kan bare brukes av helsepersonell med særskilt opplæring", "Оставить, ведь дефибриллятором может пользоваться только медик со спецподготовкой", "Hjertestartere er laget for vanlige folk. Apparatet gir tale- og skjermveiledning steg for steg.", "Дефибрилляторы рассчитаны на обычных людей. Прибор сам ведёт по шагам голосом и на экране."],
      ["Vente med å bruke den til ambulansen er kommet, så du ikke gjør noe galt med apparatet", "Подождать скорую и только тогда использовать, чтобы не ошибиться", "Tidlig støt øker sjansen for å overleve. Apparatet vurderer selv om støt trengs.", "Ранний разряд повышает шанс выжить. Аппарат сам решает, нужен ли разряд."]
      ],
      "Hjertestarteren gir deg veiledning med tale og skjerm. Hent den raskt (la andre gjøre det hvis noen er der), fest elektrodene og følg instruksjonene. Etter et støt fortsetter du HLR straks.",
      "Дефибриллятор ведёт тебя голосом и на экране. Принеси его быстро (пусть это сделает другой, если рядом кто-то есть), прикрепи электроды и следуй инструкциям. После разряда сразу продолжай реанимацию.",
      "Дефибриллятор может использовать любой человек — он сам подскажет."),

    q("129", "Hva er smart å gjøre når du ringer 113 for å få hjelp til en bevisstløs person?",
      "Что разумно сделать, когда звонишь 113 из-за человека без сознания?", [
      ["Sette telefonen på høyttaler, så du får veiledning mens begge hendene er frie", "Включить громкую связь, чтобы получать указания, когда обе руки свободны"],
      ["Legge på så snart du har oppgitt stedet, slik at linjen holdes ledig for andre som ringer", "Положить трубку, как только назвал место, чтобы освободить линию", "Operatøren kan veilede deg og trenger flere opplysninger. Du skal bli på linjen til de sier noe annet.", "Оператор может подсказывать и ему нужны подробности. Оставайся на линии, пока не скажут иначе."],
      ["Be om å bli oppringt litt senere, så du kan konsentrere deg om å hjelpe personen først", "Попросить перезвонить позже, чтобы сначала сосредоточиться на помощи", "Det er ingen grunn til å vente. Operatøren kan hjelpe deg samtidig med at du gir førstehjelp.", "Нет причин ждать. Оператор может помогать, пока ты оказываешь помощь."],
      ["Ringe politiet 112 i stedet, for 113 tar bare imot meldinger om sykdom og ikke ulykker", "Позвонить в полицию 112, потому что 113 принимает только вызовы по болезни, но не по авариям", "113 er nødnummeret til ambulanse og medisinsk nødhjelp, også ved ulykker.", "113 — номер скорой и медицинской помощи, в том числе при авариях."]
      ],
      "Ring 113, sett telefonen på høyttaler og følg veiledningen fra operatøren mens du hjelper personen.",
      "Звони 113, включи громкую связь и выполняй указания оператора, пока помогаешь человеку.",
      "113 — скорая. Громкая связь, не клади трубку."),

    q("130", "En bevisstløs person puster normalt. Hva er riktig førstehjelp?",
      "Человек без сознания дышит нормально. Что правильно?", [
      ["Ringe 113, følge med på pusten og legge personen i stabilt sideleie", "Позвонить 113, следить за дыханием и уложить в устойчивое боковое положение"],
      ["Legge personen flatt på ryggen med et teppe under hodet og la vedkommende hvile uten tilsyn", "Положить плашмя на спину с одеялом под голову и оставить отдыхать без присмотра", "På ryggen kan tungen og oppkast stenge luftveiene. Du må holde tilsyn og bruke sideleie.", "На спине язык или рвота могут закрыть дыхательные пути. Нужно наблюдать и уложить на бок."],
      ["Sette personen opp mot bilen så pusten blir lettere, og gi noe varmt å drikke", "Усадить у машины, чтобы легче дышалось, и дать горячее питьё", "En bevisstløs person kan ikke svelge trygt, og sittende stilling holder ikke luftveiene åpne.", "Человек без сознания не может безопасно глотать, а сидя дыхательные пути не остаются открытыми."],
      ["Starte brystkompresjoner med en gang, siden alle som er bevisstløse trenger hjerte-lungeredning", "Сразу начать надавливания, ведь любой без сознания нуждается в реанимации", "Kompresjoner er for den som ikke puster normalt. Puster personen, er sideleie riktig.", "Надавливания нужны тому, кто не дышит нормально. Если дышит — боковое положение."]
      ],
      "Sideleie holder luftveiene åpne hos en person som er bevisstløs, men puster. Ring 113 og følg med på pusten helt til hjelpen kommer.",
      "Боковое положение держит дыхательные пути открытыми у человека без сознания, который дышит. Позвони 113 и следи за дыханием до приезда помощи.",
      "Дышит — на бок. Не дышит — реанимация."),

    q("131", "En skadet person blør kraftig fra et sår på låret. Hva gjør du?",
      "У пострадавшего сильно кровоточит рана на бедре. Что делаешь?", [
      ["Trykker hardt direkte mot såret med et rent tøystykke og holder trykket", "Сильно давишь прямо на рану чистой тканью и удерживаешь давление"],
      ["Skyller såret rent med vann i flere minutter uten å trykke, så det ikke blir infisert", "Несколько минут промываешь рану водой без давления, чтобы не было инфекции", "Skylling stopper ikke blødningen. Ved kraftig blødning er trykk det viktigste.", "Промывание не останавливает кровь. При сильном кровотечении главное — давление."],
      ["Fjerner klær rundt såret og lar det blø fritt en stund, slik at skitt skylles ut", "Снимаешь одежду вокруг и даёшь крови течь, чтобы смыть грязь", "Blodtap er farlig. Du skal stoppe blødningen så raskt som mulig.", "Потеря крови опасна. Кровотечение нужно остановить как можно скорее."],
      ["Venter på ambulansen uten å røre såret, for å unngå å gjøre skaden verre ved berøring", "Ждёшь скорую, не трогая рану, чтобы не усугубить травму", "Å vente uten å trykke kan gi dødelig blodtap. Trykk direkte mot såret.", "Ожидание без давления может привести к смертельной кровопотере. Дави прямо на рану."]
      ],
      "Ved alvorlig blødning trykker du hardt mot såret med en steril bandasje, rent tøy eller et klesplagg (om nødvendig med hånden) og holder trykket. Ring 113.",
      "При сильном кровотечении надави на рану стерильной повязкой, чистой тканью или одеждой (при необходимости рукой) и держи давление. Позвони 113.",
      "Кровь — давление прямо на рану, не отпускай."),

    q("132", "Du kommer forbi en trafikkulykke, og du er ikke selv innblandet. Har du plikt til å hjelpe?",
      "Ты проезжаешь мимо аварии, сам не участвовал. Обязан ли ты помогать?", [
      ["Ja, om nødvendig har også de som er i nærheten eller kommer til stede, plikt til å hjelpe", "Да, при необходимости помогать обязаны и те, кто рядом или подъехал"],
      ["Nei, bare de som er innblandet i uhellet har plikt til å hjelpe de skadde og delta i tiltakene", "Нет, помогать обязаны только участники аварии", "Loven pålegger også andre i nærheten hjelpeplikt hvis det er nødvendig (vegtrafikkloven § 12).", "Закон обязывает помогать и других, кто рядом, если это необходимо (vegtrafikkloven § 12)."],
      ["Nei, hjelpeplikten gjelder bare politiet, brannvesenet og helsepersonell som kommer til stedet", "Нет, обязаны только полиция, пожарные и медики", "Hjelpeplikten gjelder alle trafikanter som er i nærheten, ikke bare yrkesgrupper.", "Обязанность относится ко всем участникам движения поблизости, а не только к профессионалам."],
      ["Bare hvis du har tatt førstehjelpskurs, ellers kan du trygt kjøre videre uten å stoppe", "Только если проходил курс первой помощи, иначе можно ехать дальше", "Plikten krever ikke kurs. Du kan ringe 113, sikre stedet og hjelpe slik du kan.", "Курс не нужен. Можно позвонить 113, обезопасить место и помочь, чем можешь."]
      ],
      "Vegtrafikkloven § 12: de som er innblandet i uhellet skal stanse og hjelpe, og denne plikten har om nødvendig også andre som er i nærheten eller kommer til stede.",
      "Vegtrafikkloven § 12: участники аварии обязаны остановиться и помочь, и при необходимости эта обязанность лежит также на тех, кто рядом или подъехал.",
      "Помогать обязан не только виновник — любой, кто рядом."),

    q("133", "To biler har kollidert, og en person er alvorlig skadet. Bilene blokkerer ikke vegen helt, og det er ingen umiddelbar fare. Kan du flytte dem før politiet kommer?",
      "Две машины столкнулись, один человек тяжело ранен. Машины не перекрывают дорогу полностью, непосредственной опасности нет. Можно ли их сдвинуть до приезда полиции?", [
      ["Nei, bare med politiets samtykke, eller hvis de er til vesentlig fare eller hindring", "Нет, при тяжёлых травмах машины сдвигают только с согласия полиции или если они создают серьёзную опасность или помеху"],
      ["Ja, flytt dem straks til siden så trafikken kan gå, og rydd bort spor og vrakrester som ligger igjen", "Да, сразу сдвинь их в сторону, чтобы шло движение, и убери следы и обломки", "Spor og andre forhold av betydning for etterforskningen skal ikke fjernes uten at det er strengt nødvendig.", "Следы и другие обстоятельства, важные для расследования, нельзя убирать без крайней необходимости."],
      ["Ja, men bare hvis alle innblandede er enige om det og skriver under på en skriftlig erklæring først", "Да, но только если все участники согласны и подписали письменное заявление", "Enighet mellom de innblandede er ikke avgjørende. Reglene bygger på politiets samtykke og faren for trafikken.", "Согласие участников не главное. Правила опираются на согласие полиции и опасность для движения."],
      ["Nei, du må la bilene stå til hjelpen er kommet, selv om de stenger vegen helt og skaper fare", "Нет, оставь машины до приезда помощи, даже если они полностью перекрыли дорогу и создают опасность", "Kommer kjøretøyene til å være til vesentlig fare eller uforholdsmessig hindring, skal de flyttes og plasseringen merkes.", "Если машины создают серьёзную опасность или неоправданную помеху, их нужно сдвинуть и отметить положение."]
      ],
      "Vegtrafikkloven § 12: etter uhell med død eller alvorlig skade må kjøretøy bare flyttes med politiets samtykke eller hvis det er vesentlig fare eller uforholdsmessig hindring. Må de flyttes, skal plasseringen måles eller merkes så langt det er mulig.",
      "Vegtrafikkloven § 12: после аварии с погибшими или тяжёлыми травмами машины сдвигают только с согласия полиции или при серьёзной опасности или неоправданной помехе. Если пришлось сдвинуть, положение нужно по возможности замерить или отметить.",
      "Тяжёлая авария: ничего не двигай и не убирай, если нет явной опасности."),

    q("134", "Du har vært innblandet i en trafikkulykke og kommer hjem. Du vil ta et glass vin for å roe ned nervene. Hva sier vegtrafikkloven?",
      "Ты попал в аварию и вернулся домой. Хочешь выпить бокал вина, чтобы успокоиться. Что говорит закон?", [
      ["Nei, ikke de første seks timene etter kjøringen, før politiet har tatt prøve eller avgjort at det ikke trengs", "Нельзя пить алкоголь первые шесть часов после поездки, пока не взята проба или полиция не решила, что она не нужна"],
      ["Ja, du er ferdig med å kjøre, så alkoholgrensene i loven gjelder ikke lenger etter at du har parkert", "Можно: ты закончил ездить, пределы алкоголя после парковки уже не действуют", "Det er forbudt å drikke i de første seks timene hvis du forstår at det kan bli politietterforskning.", "Пить запрещено первые шесть часов, если ты понимаешь, что может начаться расследование."],
      ["Ja, hvis du holder deg under 0,2 promille, så er det ikke noe problem for politiets undersøkelse", "Можно, если остаёшься ниже 0,2 промилле, это не помешает расследованию", "Forbudet gjelder all alkohol i perioden, uavhengig av promillegrensen på 0,2.", "Запрет касается любого алкоголя в этот период, независимо от предела 0,2 промилле."],
      ["Ja, men du må vente minst én time, siden alkohol da ikke lenger påvirker en eventuell blodprøve", "Можно, но подожди хотя бы час, тогда алкоголь не повлияет на анализ", "Det er seks timer, ikke én, og forbudet finnes nettopp for at alkohol ikke skal forstyrre en senere prøve.", "Срок шесть часов, а не один, и запрет нужен именно для того, чтобы алкоголь не искажал последующую пробу."]
      ],
      "Vegtrafikkloven § 22: fører må ikke nyte alkohol eller ta annet berusende middel de første seks timene etter at han er ferdig med kjøringen, når han forstår at det kan bli politietterforskning. Forbudet gjelder ikke etter at prøve er tatt eller politiet har avgjort at prøve ikke skal tas.",
      "Vegtrafikkloven § 22: после поездки нельзя пить алкоголь или принимать другие одурманивающие средства первые шесть часов, если понимаешь, что возможно расследование. Запрет не действует после взятия пробы или решения полиции, что проба не нужна.",
      "После аварии шесть часов — ни капли, пока полиция не проверила."),

    q("135", "En drosjesjåfør skal begynne på jobb klokken 18.00. Fra hvilket tidspunkt må han ha avholdt seg fra alkohol?",
      "Водитель такси начинает работу в 18:00. С какого времени ему нельзя употреблять алкоголь?", [
      ["Fra klokken 10.00, siden forbudet også gjelder de 8 timene før tjenestetiden begynner", "С 10:00, так как запрет действует и за 8 часов до начала рабочего времени"],
      ["Bare i selve tjenestetiden, altså fra klokken 18.00 og til arbeidet er over for dagen", "Только в рабочее время, то есть с 18:00 до конца смены", "Forbudet gjelder også de 8 timene før tjenestetiden begynner (vegtrafikkloven § 22 b).", "Запрет действует и за 8 часов до начала рабочего времени (vegtrafikkloven § 22 b)."],
      ["Fra klokken 17.00, én time før start, så alkoholen rekker å bli borte fra blodet", "С 17:00, за час до начала, чтобы алкоголь успел выветриться", "Tidsrommet er 8 timer, ikke én time.", "Срок 8 часов, а не один час."],
      ["Fra klokken 12.00, seks timer før start, på samme måte som etter en trafikkulykke", "С 12:00, за шесть часов, как после аварии", "Seks timer gjelder etter kjøring ved mulig politietterforskning. For yrkessjåfører er det 8 timer før tjenestetiden.", "Шесть часов относятся к периоду после поездки при возможном расследовании. Для профессиональных водителей — 8 часов до начала смены."]
      ],
      "Vegtrafikkloven § 22 b (pliktmessig avhold): den som fører motorvogn i stilling eller yrke som medfører befordring av personer eller gods, må ikke nyte alkohol i tjenestetiden. Forbudet gjelder også i et tidsrom av 8 timer før tjenestetiden begynner.",
      "Vegtrafikkloven § 22 b (обязательное воздержание): кто водит транспорт по профессии, связанной с перевозкой людей или грузов, не должен употреблять алкоголь в рабочее время. Запрет действует и за 8 часов до начала рабочего времени.",
      "Профессиональный водитель: ни капли за 8 часов до смены и во время неё."),

    q("136", "Hvem gjelder reglene om pliktmessig avhold (vegtrafikkloven § 22 b) for?",
      "На кого распространяются правила об обязательном воздержании (vegtrafikkloven § 22 b)?", [
      ["De som kjører motorvogn i stilling eller yrke som innebærer befordring av personer eller gods", "На тех, кто водит транспорт по профессии, связанной с перевозкой людей или грузов"],
      ["Alle som har hatt førerkort i mindre enn tre år, uansett hva slags kjøretøy de bruker", "На всех, у кого права меньше трёх лет, независимо от транспорта", "Reglene gjelder yrkesførere og er ikke knyttet til hvor lenge man har hatt førerkort.", "Правила относятся к профессиональным водителям и не зависят от стажа."],
      ["Bare de som kjører buss eller lastebil, ikke de som kjører drosje, varebil eller budbil", "Только на водителей автобусов и грузовиков, но не такси, фургонов и курьеров", "Loven gjelder alle som kjører motorvogn i yrke med befordring av personer eller gods, også drosje og varebil.", "Закон касается всех, кто водит транспорт по профессии, связанной с перевозкой людей или грузов, включая такси и фургоны."],
      ["Alle som tidligere er tatt for promillekjøring, i hele perioden de har prøveløslatelse eller vilkår", "Всех, кого раньше ловили пьяным за рулём, весь период условий", "Pliktmessig avhold handler om yrket du kjører i, ikke om tidligere straffesaker.", "Обязательное воздержание связано с профессией, а не с прошлыми делами."]
      ],
      "Vegtrafikkloven § 22 b: forbudet mot alkohol og andre berusende midler i tjenestetiden gjelder den som fører motorvogn i stilling eller yrke som medfører befordring av personer eller gods.",
      "Vegtrafikkloven § 22 b: запрет алкоголя и других одурманивающих средств в рабочее время касается тех, кто водит транспорт по профессии, связанной с перевозкой людей или грузов.",
      "Такси, автобус, грузовик, курьер — «профессиональные» правила строже."),

    q("137", "Hva er kravet til synsstyrke for å få førerkort klasse B (førerkortgruppe 1)?",
      "Какое требование к остроте зрения для получения прав класса B (группа 1)?", [
      ["Minst 0,5 på begge øyne samlet, eller 0,5 på ett øye", "Не меньше 0,5 на оба глаза вместе или 0,5 на один глаз"],
      ["Minst 1,0 på hvert øye, og du må klare deg helt uten briller eller kontaktlinser", "Не меньше 1,0 на каждый глаз и без очков или линз", "Kravet er lavere, og briller eller linser er tillatt hvis de tåles godt og brukes under kjøring.", "Требование ниже, а очки и линзы разрешены, если хорошо переносятся и используются за рулём."],
      ["Minst 0,8 på det ene øyet og 0,1 på det andre, slik som for førerkortgruppe 2 og 3", "Не меньше 0,8 на один глаз и 0,1 на другой, как для групп 2 и 3", "Det er kravet for tyngre klasser. For klasse B er kravet 0,5.", "Это требование для тяжёлых категорий. Для класса B нужно 0,5."],
      ["Minst 0,3 på begge øyne, siden brillene uansett kan rette på synet i de fleste tilfeller", "Не меньше 0,3 на оба глаза, ведь очки обычно исправляют зрение", "0,3 er for lavt. Kravet er 0,5, eventuelt med korreksjon.", "0,3 слишком мало. Требование 0,5, при необходимости с коррекцией."]
      ],
      "For førerkortgruppe 1 (blant annet klasse B) er helsekravet oppfylt når synsstyrken er minst 0,5 for begge øyne samlet eller 0,5 for ett øye. Må du bruke briller eller linser for å oppfylle kravet, må de tåles godt og brukes under kjøring.",
      "Для группы 1 (в том числе класс B) требование выполнено, если острота зрения не меньше 0,5 на оба глаза вместе или 0,5 на один глаз. Если для этого нужны очки или линзы, они должны хорошо переноситься и использоваться за рулём.",
      "Класс B: зрение 0,5. Очки нужны — носи за рулём."),

    q("138", "Du må bruke briller for å oppfylle synskravet til førerkort. Hva gjelder?",
      "Чтобы выполнить требование к зрению, тебе нужны очки. Что действует?", [
      ["Brillene må brukes hver gang du kjører, og de må tåles godt", "Очки нужно носить каждый раз за рулём, и они должны хорошо переноситься"],
      ["Det holder at brillene ligger i hanskerommet, du trenger dem bare når det er mørkt eller regner", "Достаточно, чтобы очки лежали в бардачке, нужны только в темноте или в дождь", "Kravet er at synskorreksjon brukes under føring av motorvogn, ikke bare i dårlig sikt.", "Требование — пользоваться коррекцией зрения во время вождения, а не только при плохой видимости."],
      ["Du kan kjøre uten på veger du kjenner godt, siden synet da ikke er like viktig", "Можно ездить без очков по знакомым дорогам, зрение там не так важно", "Kravet gjelder uansett hvor godt du kjenner vegen.", "Требование действует независимо от того, насколько хорошо ты знаешь дорогу."],
      ["Du trenger dem bare på lange turer over en time, men ikke i vanlig bykjøring på korte strekninger", "Нужны только в поездках дольше часа, а в городе на коротких отрезках нет", "Kravet er knyttet til kjøring i seg selv, ikke til hvor lang turen er.", "Требование относится к самому вождению, а не к длине поездки."]
      ],
      "Når optisk korreksjon (briller, kontaktlinser) trengs for å oppfylle synskravet, er det en forutsetning at korreksjonen tåles godt og brukes under føring av motorvogn.",
      "Если для выполнения требования нужна оптическая коррекция (очки, контактные линзы), условие — она хорошо переносится и используется во время вождения.",
      "Нужны очки для прав — значит, носи всегда за рулём."),

    q("139", "Du får en sykdom som gjør at du ikke lenger oppfyller helsekravene til førerkort. Hva må du gjøre?",
      "У тебя появилась болезнь, из-за которой ты больше не отвечаешь требованиям к здоровью для прав. Что нужно сделать?", [
      ["Melde fra til statsforvalteren (vegtrafikkloven § 24)", "Сообщить статсфорвалтеру (vegtrafikkloven § 24)"],
      ["Ingenting, så lenge du selv føler deg trygg bak rattet og ikke har hatt noen ulykker", "Ничего, пока чувствуешь себя уверенно и не попадал в аварии", "Du har plikt til å melde fra når kravene til syn, helse eller førlighet ikke lenger er oppfylt.", "Ты обязан сообщить, когда требования к зрению, здоровью или подвижности перестали выполняться."],
      ["Bare si fra til forsikringsselskapet, så er du dekket, og førerkortet kan du beholde som vanlig", "Просто сообщить страховой, тогда ты застрахован, а права остаются", "Meldeplikten går til statsforvalteren. Å si fra til forsikringsselskapet erstatter den ikke.", "Обязанность сообщать — перед статсфорвалтером. Уведомление страховой её не заменяет."],
      ["Vente med å si fra til du skal fornye førerkortet, siden det først da blir kontrollert", "Подождать с сообщением до продления прав, тогда это проверят", "Plikten gjelder umiddelbart når du ikke lenger fyller kravene.", "Обязанность возникает сразу, как только ты перестал отвечать требованиям."]
      ],
      "Vegtrafikkloven § 24: innehaver av førerkort som ikke lenger fyller kravene til syn, helse og førlighet, plikter å gi melding om det til statsforvalteren.",
      "Vegtrafikkloven § 24: владелец прав, который больше не отвечает требованиям к зрению, здоровью и подвижности, обязан сообщить об этом статсфорвалтеру.",
      "Здоровье изменилось — сообщи статсфорвалтеру."),

    q("140", "Legen har skrevet ut et legemiddel som gjør deg trøtt og uopplagt. Du er ikke over noen promillegrense. Kan du kjøre?",
      "Врач выписал лекарство, от которого ты сонный и вялый. Никаких пределов промилле ты не превышаешь. Можно ехать?", [
      ["Nei, ingen må kjøre når de ikke er skikket til å kjøre trygt, også på grunn av sykdom eller tretthet", "Нет, никто не должен ехать, если не способен ехать безопасно, в том числе из-за болезни или усталости"],
      ["Ja, for legemidler som legen har skrevet ut, gjelder ingen begrensninger i bruk av bil", "Да, на выписанные врачом лекарства ограничения при вождении не распространяются", "Reseptbelagt medisin fritar ikke for plikten til å være skikket til å kjøre trygt (§ 21).", "Лекарство по рецепту не освобождает от обязанности быть в состоянии ехать безопасно (§ 21)."],
      ["Ja, hvis du tar en lav dose og kjører rolig og i lav fart, slik at du kan stanse fort", "Да, при малой дозе и спокойной езде на малой скорости, чтобы быстро остановиться", "Å kjøre sakte gjør deg ikke skikket hvis du er trøtt og uopplagt.", "Медленная езда не делает тебя годным, если ты сонный и вялый."],
      ["Ja, men bare i dagslys og på veger du kjenner godt, siden du da har bedre oversikt", "Да, но только днём и по знакомым дорогам, там лучше обзор", "Kravet om å være skikket gjelder alltid, ikke bare i mørke eller på ukjente veger.", "Требование быть годным действует всегда, а не только в темноте или на незнакомых дорогах."]
      ],
      "Vegtrafikkloven § 21: ingen må føre kjøretøy når han ikke kan anses skikket til å kjøre på trygg måte, enten det skyldes alkohol, sykdom, svekkelse, tretthet eller andre omstendigheter. Legemiddel på resept endrer ikke det.",
      "Vegtrafikkloven § 21: нельзя управлять транспортом, если ты не способен ехать безопасно — из-за алкоголя, болезни, слабости, усталости или других причин. Лекарство по рецепту этого не меняет.",
      "Сонный от таблеток — не едешь, даже если законно выписали."),

    q("141", "Når må en ny personbil første gang til EU-kontroll (periodisk kjøretøykontroll)?",
      "Когда новый легковой автомобиль должен впервые пройти EU-kontroll (технический осмотр)?", [
      ["Innen fire år etter første registrering, og deretter senest hvert andre år", "Не позже чем через четыре года после первой регистрации, затем не реже чем раз в два года"],
      ["Innen to år etter første registrering, og deretter hvert tredje år så lenge bilen er i bruk", "Через два года после первой регистрации и затем раз в три года", "For personbil er første kontroll etter fire år, og deretter hvert andre år.", "Для легковой машины первый осмотр через четыре года, затем каждые два года."],
      ["Først etter seks år, og deretter hvert fjerde år, uansett hvor mye bilen er kjørt", "Только через шесть лет, затем раз в четыре года, независимо от пробега", "Fristen er fire år første gang og så hvert andre år, ikke seks og fire.", "Срок — четыре года, затем каждые два, а не шесть и четыре."],
      ["Hvert år fra første dag, slik at bilen alltid er kontrollert og klar for salg", "Каждый год с первого дня, чтобы машина всегда была проверена и готова к продаже", "Nye biler trenger ikke kontroll det første året. Det kommer først etter fire år.", "Новым машинам осмотр в первые годы не нужен. Он наступает через четыре года."]
      ],
      "For personbiler gjelder at bilen må ha godkjent EU-kontroll innen fire år etter dato for førstegangsregistrering, og deretter senest hvert andre år (se vegvesen.no for din bils frist).",
      "Для легковых машин осмотр должен быть пройден не позже чем через четыре года после даты первой регистрации и затем не реже раза в два года (срок своей машины смотри на vegvesen.no).",
      "Легковая: 4 года до первого осмотра, дальше каждые 2."),

    q("142", "Du selger bilen din. Hva sier vegtrafikkloven om melding til registreringsmyndigheten?",
      "Ты продаёшь машину. Что говорит vegtrafikkloven о сообщении регистрирующему органу?", [
      ["Både den tidligere og den nye eieren skal innen 3 dager melde fra om eierskiftet", "И прежний, и новый владелец должны в течение 3 дней сообщить о смене владельца"],
      ["Bare kjøperen trenger å melde fra, og han har en måned på seg etter at han har fått bilen", "Сообщить нужно только покупателю, и у него есть месяц", "Loven krever melding fra både selger og kjøper, og fristen er 3 dager.", "Закон требует сообщения и от продавца, и от покупателя, срок — 3 дня."],
      ["Ingen melding er nødvendig, siden nummerskiltene følger bilen og dermed viser hvem som eier den", "Сообщать не нужно, номера остаются на машине и показывают владельца", "Registrerte opplysninger må oppdateres. Eierskifte skal alltid meldes.", "Данные в регистре нужно обновлять. О смене владельца сообщают обязательно."],
      ["Bare selgeren må melde fra, men først etter 14 dager, når kjøperen har fått tid til å prøve bilen", "Сообщает только продавец и лишь через 14 дней, когда покупатель опробует машину", "Både selger og kjøper har meldeplikt, og fristen er 3 dager.", "Обязанность у обоих, срок — 3 дня."]
      ],
      "Vegtrafikkloven § 15: når motorvogn skifter eier, skal både den tidligere og den nye eieren innen 3 dager gi melding til registreringsmyndigheten. Adresseendring skal også meldes innen 3 dager.",
      "Vegtrafikkloven § 15: при смене владельца и прежний, и новый владелец должны в течение 3 дней сообщить регистрирующему органу. О смене адреса тоже нужно сообщить в течение 3 дней.",
      "Продал, купил, переехал — 3 дня на сообщение."),

    q("143", "Du flytter og får ny adresse. Hvor lang tid har du på deg til å melde adresseendring for bilen din til registreringsmyndigheten?",
      "Ты переехал и сменил адрес. Сколько времени у тебя на то, чтобы сообщить об изменении адреса по машине?", [
      ["3 dager", "3 дня"],
      ["14 dager, på samme måte som for flytting til folkeregisteret", "14 дней, как при сообщении в народный регистр", "Fristen for bilen er 3 dager (vegtrafikkloven § 15).", "Срок для машины — 3 дня (vegtrafikkloven § 15)."],
      ["Én måned, siden du først må ordne med nytt vognkort og nye skilt", "Один месяц, потому что сначала нужно оформить новый vognkort и номера", "Fristen er 3 dager, og du trenger ikke vente på nytt vognkort.", "Срок 3 дня, и ждать новый vognkort не нужно."],
      ["Det er ingen frist, adressen oppdateres automatisk ved neste EU-kontroll av bilen", "Срока нет, адрес обновится сам при следующем техосмотре", "Eieren skal selv melde adresseendring innen 3 dager.", "Владелец сам обязан сообщить о смене адреса в течение 3 дней."]
      ],
      "Vegtrafikkloven § 15: eier av motorvogn plikter å melde adresseendring innen 3 dager til registreringsmyndigheten.",
      "Vegtrafikkloven § 15: владелец транспортного средства обязан сообщить о смене адреса регистрирующему органу в течение 3 дней.",
      "Адрес и смена владельца — 3 дня."),

    q("144", "Hvilken del av vognkortet skal alltid følge med under kjøring?",
      "Какая часть vognkort должна всегда находиться с тобой при вождении?", [
      ["Del 1, den tekniske delen", "Часть 1, техническая"],
      ["Del 2, eierdelen, så politiet kan se hvem som eier bilen under en kontroll", "Часть 2, для владельца, чтобы полиция видела, кто владеет машиной", "Del 2 er eierdelen og skal oppbevares av eieren atskilt fra bilen. Det er del 1 som skal følge med.", "Часть 2 — для владельца, её хранят отдельно от машины. С собой возят часть 1."],
      ["Begge delene sammen, slik at dokumentet er helt og ikke kan misbrukes av andre", "Обе части вместе, чтобы документ был целым и им нельзя было злоупотребить", "Bare del 1 skal følge med. Del 2 skal ligge utenfor bilen.", "Возить нужно только часть 1. Часть 2 должна храниться вне машины."],
      ["Ingen av delene, for vognkortet kan alltid slås opp digitalt hos Statens vegvesen", "Ни одной, ведь vognkort всегда можно найти онлайн в Statens vegvesen", "Reglene krever at del 1 følger med under kjøring (bruksforskriften § 2-8).", "Правила требуют возить часть 1 при вождении (bruksforskriften § 2-8)."]
      ],
      "Bruksforskriften § 2-8: vognkortet består av to deler. Del 1 er den tekniske delen og skal alltid følge med under kjøring. Del 2 er eierdelen og skal oppbevares av registrert eier atskilt fra kjøretøyet.",
      "Bruksforskriften § 2-8: vognkort состоит из двух частей. Часть 1 техническая и должна всегда быть с собой при вождении. Часть 2 для владельца и хранится отдельно от машины.",
      "Часть 1 — в машине. Часть 2 — дома."),

    q("145", "Må en motorvogn som skal registreres, ha ansvarsforsikring (trafikkforsikring)?",
      "Нужна ли транспортному средству, которое регистрируют, обязательная страховка ответственности (trafikkforsikring)?", [
      ["Ja, bilen må være trygdet etter bilansvarsloven, ellers kan den ikke registreres", "Да, машина должна быть застрахована по bilansvarsloven, иначе её не зарегистрируют"],
      ["Nei, forsikring er frivillig, men anbefalt hvis du kjører mye eller har en dyr bil", "Нет, страховка добровольна, но рекомендуется, если много ездишь или машина дорогая", "Ansvarsforsikring er obligatorisk, og registrering krever bevis for at bilen er trygdet.", "Страховка ответственности обязательна, и для регистрации нужно подтверждение."],
      ["Bare for biler som er eldre enn fire år, siden nye biler har garanti som dekker skade", "Только для машин старше четырёх лет, у новых гарантия покрывает ущерб", "Garanti dekker ikke skader du volder andre. Kravet gjelder alle registrerte motorvogner.", "Гарантия не покрывает ущерб другим. Требование относится ко всем зарегистрированным ТС."],
      ["Bare kaskoforsikring er påkrevd, mens ansvarsforsikringen kan du velge bort for å spare penger", "Нужна только каско, а страховку ответственности можно не брать ради экономии", "Det er ansvarsforsikringen som er påbudt. Kasko er frivillig.", "Обязательна именно страховка ответственности. Каско добровольное."]
      ],
      "Vegtrafikkloven § 15: registrering kan ikke skje uten dokumentasjon på at motorvognen er trygdet etter bilansvarsloven (ansvarsforsikring). Kasko er frivillig.",
      "Vegtrafikkloven § 15: регистрация невозможна без подтверждения, что ТС застраховано по bilansvarsloven (страховка ответственности). Каско добровольное.",
      "Ответственность (ansvar) — обязательно, каско — по желанию."),

    q("146", "Politiet krever at du stiller bilen din til kontroll. Hva gjelder?",
      "Полиция требует предоставить машину на проверку. Что действует?", [
      ["Eieren eller den som har rådighet over bilen, plikter å stille den til kontroll og gi opplysninger om den", "Владелец или тот, кто распоряжается машиной, обязан предоставить её на проверку и дать сведения о ней"],
      ["Du kan nekte hvis du allerede har gyldig EU-kontroll fra før, for da er bilen godkjent", "Можешь отказаться, если уже есть действующий EU-kontroll, значит, машина одобрена", "Gyldig EU-kontroll fritar ikke for plikten til å stille til kontroll når politiet eller Statens vegvesen krever det.", "Действующий осмотр не освобождает от обязанности явиться на проверку по требованию полиции или Statens vegvesen."],
      ["Politiet må ha rettskjennelse først, ellers kan du kjøre videre uten å stoppe for kontrollen", "Полиции нужно решение суда, иначе можно ехать дальше", "Loven gir politiet og Statens vegvesen rett til å kreve kontroll av kjøretøy.", "Закон даёт полиции и Statens vegvesen право требовать проверку транспорта."],
      ["Bare Statens vegvesen kan kreve kontroll av en privat personbil, ikke politiet", "Проверку частной машины может требовать только Statens vegvesen, но не полиция", "Både politiet og Statens vegvesen kan kreve at kjøretøy stilles til kontroll (§ 19).", "И полиция, и Statens vegvesen могут требовать проверку (§ 19)."]
      ],
      "Vegtrafikkloven § 19: eier av kjøretøy eller den som på eierens vegne har rådighet over det, skal framstille kjøretøyet til kontroll når politiet eller Statens vegvesen krever det, og gi opplysninger om kjøretøyet.",
      "Vegtrafikkloven § 19: владелец или тот, кто распоряжается машиной по его поручению, обязан предоставить её на проверку по требованию полиции или Statens vegvesen и дать сведения о ней.",
      "Просят полиция или Statens vegvesen — предъявляй машину."),

    q("147", "Du har en tom takboks på bilen gjennom hele sommeren. Hva er riktig for økonomi og miljø?",
      "Пустой бокс на крыше стоит на машине всё лето. Что правильно с точки зрения экономии и экологии?", [
      ["Ta den av når den ikke brukes, siden den øker luftmotstanden og drivstofforbruket", "Снять, когда не используется: он увеличивает сопротивление воздуха и расход топлива"],
      ["La den stå på, siden en tom boks ikke påvirker forbruket og det er bortkastet tid å ta den av", "Оставить, пустой бокс не влияет на расход, а снимать — трата времени", "Boksen øker luftmotstanden selv om den er tom, og forbruket går opp.", "Бокс увеличивает сопротивление воздуха даже пустой, расход растёт."],
      ["La den stå på, for den gir bedre vindavvisning og får bilen til å bruke mindre drivstoff", "Оставить, он улучшает обтекание и снижает расход", "Takboksen gir mer luftmotstand, ikke mindre. Den bør tas av når den ikke brukes.", "Бокс даёт больше сопротивления, а не меньше. Его нужно снимать, когда он не нужен."],
      ["Ta den bare av om vinteren, siden luften er tyngre og gir mer motstand når det er kaldt", "Снимать только зимой, потому что в холод воздух плотнее", "Boksen øker forbruket hele året. Det lønner seg å ta den av når den ikke er i bruk.", "Бокс увеличивает расход круглый год. Снимай, когда он не нужен."]
      ],
      "Takboks, tak- og lastholdere som ikke er i bruk øker luftmotstanden og dermed drivstofforbruket og utslippene. Ta dem av når du ikke trenger dem.",
      "Бокс на крыше и багажные дуги, которые не используются, увеличивают сопротивление воздуха, а значит расход топлива и выбросы. Снимай их, когда они не нужны.",
      "Не нужен бокс — сними, меньше расход."),

    q("148", "Hvordan påvirker for lavt lufttrykk i dekkene bilen din?",
      "Как влияет слишком низкое давление в шинах на машину?", [
      ["Drivstofforbruket øker, dekkene slites raskere, og bilen oppfører seg dårligere i svinger og ved bremsing", "Расход топлива растёт, шины быстрее изнашиваются, машина хуже ведёт себя в поворотах и при торможении"],
      ["Forbruket synker, fordi dekkene får større kontaktflate mot underlaget og dermed mer grep", "Расход падает, потому что у шин больше пятно контакта и сцепление", "Lavt lufttrykk gir økt rullemotstand og høyere forbruk, ikke lavere.", "Низкое давление увеличивает сопротивление качению и расход, а не снижает."],
      ["Det har ingen betydning for økonomi og sikkerhet, bare for hvor komfortabel kjøringen er", "Ни на экономику, ни на безопасность не влияет, только на комфорт", "Riktig lufttrykk er viktig både for forbruket og for trafikksikkerheten.", "Правильное давление важно и для расхода, и для безопасности."],
      ["Bilen bruker mindre drivstoff, men bremselengden blir lengre og dekkene varer like lenge", "Расход меньше, но тормозной путь длиннее, а шины служат столько же", "Forbruket øker ved lavt lufttrykk, og dekkene slites raskere.", "При низком давлении расход растёт, а шины изнашиваются быстрее."]
      ],
      "For lavt lufttrykk øker rullemotstanden og dermed forbruket, gir raskere slitasje og dårligere kjøreegenskaper. Sjekk lufttrykket regelmessig med en trykkmåler.",
      "Слишком низкое давление увеличивает сопротивление качению и расход, ускоряет износ и ухудшает управляемость. Регулярно проверяй давление манометром.",
      "Давление в шинах — и экономия, и безопасность."),

    q("149", "Du kjører nedover en lang bakke i en bil og kan holde fartsgrensen uten å bruke bremsene. Hva er mest økonomisk?",
      "Ты едешь по длинному спуску и можешь держать разрешённую скорость, не тормозя. Что экономичнее всего?", [
      ["Slippe gasspedalen helt og la motorbremsen holde farten, så lenge du ikke kjører for fort", "Полностью отпустить газ и использовать торможение двигателем, пока скорость не выше допустимой"],
      ["Sette bilen i fri og la den rulle, slik at motoren bare går på tomgang hele veien ned", "Выключить передачу и катиться, двигатель при этом работает на холостом ходу", "I fri bruker motoren drivstoff på tomgang og du mister motorbremsen. Med gir inne og gasspedalen sluppet stenges drivstofftilførselen.", "В нейтрали двигатель расходует топливо на холостом ходу, а торможение двигателем пропадает. С включённой передачей и отпущенным газом подача топлива отключается."],
      ["Slå av motoren og la bilen rulle, for da brukes det ikke drivstoff i det hele tatt", "Заглушить двигатель и катиться, тогда топливо вообще не расходуется", "Det er farlig, for bremser og styring blir tyngre uten motor. Det er heller ikke nødvendig.", "Это опасно: без двигателя тормоза и руль тяжелеют. К тому же это не нужно."],
      ["Holde gasspedalen lett nede hele veien ned, slik at farten holdes helt jevn uten motorbrems", "Держать лёгкое давление на газ всю дорогу, чтобы скорость была абсолютно ровной", "Å gi gass i nedoverbakke bruker drivstoff som ikke trengs. Slipp gassen og la motorbremsen jobbe.", "Газ на спуске тратит ненужное топливо. Отпусти газ и используй торможение двигателем."]
      ],
      "I en nedoverbakke kan du slippe gasspedalen og la motorbremsen holde farten, så lenge du ikke kjører over fartsgrensen. Da kutter motoren drivstofftilførselen, og du sparer drivstoff.",
      "На спуске можно отпустить педаль газа и держать скорость торможением двигателя, пока не превышаешь ограничение. Тогда двигатель отключает подачу топлива, и ты экономишь.",
      "Спуск: отпусти газ, передача включена."),

    q("150", "Er det trygt å slå av motoren mens bilen ruller, for å spare drivstoff?",
      "Безопасно ли глушить двигатель на ходу, чтобы сэкономить топливо?", [
      ["Nei, servostyringen og bremseforsterkeren virker bare når motoren går, så bilen blir tung å styre og bremse", "Нет, усилитель руля и тормозов работает только при работающем двигателе, и машина становится тяжёлой в управлении и торможении"],
      ["Ja, både styring og bremser virker som vanlig uten motor, så det er bare en fordel", "Да, руль и тормоза работают как обычно без двигателя, так что это только плюс", "Uten motor mister du servostyring og bremsehjelp, og bilen blir tung å kontrollere.", "Без двигателя пропадают усилитель руля и помощь тормозов, и машина тяжело управляется."],
      ["Ja, så lenge du ikke bruker bremsene, siden bare gasspedalen avhenger av at motoren går", "Да, пока не тормозишь, ведь от двигателя зависит только газ", "Både styring og bremser får hjelp av motoren. Uten motor blir begge tyngre.", "И руль, и тормоза получают помощь от двигателя. Без него оба тяжелее."],
      ["Ja, hvis nøkkelen står i og tenningen er på, så virker alle hjelpesystemene som vanlig", "Да, если ключ в замке и зажигание включено, все помощники работают как обычно", "Tenningen alene gir ikke servohjelp. Det er motoren som driver servosystemene.", "Одно зажигание не даёт усиления. Системы усиления приводит в действие двигатель."]
      ],
      "Slå aldri av motoren under kjøring: uten motor virker ikke servostyring og bremseforsterker, og bilen blir vanskelig å styre og bremse. Bruk i stedet motorbrems og se langt fram.",
      "Никогда не глуши двигатель на ходу: без двигателя не работают усилитель руля и тормозов, и машину трудно рулить и тормозить. Вместо этого используй торможение двигателем и смотри далеко вперёд.",
      "Глушить на ходу нельзя: руль и тормоза станут тяжёлыми."),

    q("151", "Hvilken kjørestil gir normalt lavest forbruk og minst utslipp?",
      "Какой стиль вождения обычно даёт наименьший расход и выбросы?", [
      ["Jevn fart, god avstand og å se langt fram, så du unngår hard bremsing og gassing", "Ровная скорость, хорошая дистанция и взгляд вдаль, чтобы избегать резкого торможения и газа"],
      ["Å akselerere hardt og bremse sent, slik at du raskt kommer opp i riktig fart og holder den", "Резко разгоняться и поздно тормозить, чтобы быстро набрать нужную скорость и держать её", "Hard akselerasjon og hard bremsing bruker mye energi og øker forbruket.", "Резкий разгон и резкое торможение расходуют много энергии и увеличивают расход."],
      ["Å holde så kort avstand at du følger bilen foran tett, for da blir du dratt med i lesningen", "Ехать вплотную за машиной впереди, чтобы идти в её потоке воздуха", "Kort avstand gir stadig bremsing og gassing og er farlig. Det gir ikke lavere forbruk.", "Малая дистанция вызывает постоянное торможение и газ и опасна. Расход от этого не падает."],
      ["Å kjøre i lavt gir med høyt turtall, siden motoren da er mest effektiv og har best kontroll", "Ехать на низкой передаче с высокими оборотами: двигатель так эффективнее и лучше контролируется", "Høyt turtall betyr høyere forbruk. Bruk et gir som gir rolig motorgang.", "Высокие обороты — больший расход. Выбирай передачу, при которой двигатель работает спокойно."]
      ],
      "Økonomisk kjøring er rolig og forutseende kjøring: jevn fart, god avstand, se langt fram og tilpass farten i god tid. Det sparer drivstoff og penger, og er også tryggere.",
      "Экономичная езда — спокойная и предусмотрительная: ровная скорость, хорошая дистанция, взгляд вдаль и своевременная корректировка скорости. Это экономит топливо и деньги и безопаснее.",
      "Плавно и далеко смотреть — и дешевле, и безопаснее."),

    q("152", "Hva skjer i en elbil når du slipper gasspedalen i en nedoverbakke (regenerering)?",
      "Что происходит в электромобиле, когда ты отпускаешь газ на спуске (рекуперация)?", [
      ["Motoren virker som generator, lader batteriet litt og bremser samtidig bilen", "Мотор работает как генератор, немного заряжает батарею и одновременно тормозит машину"],
      ["Batteriet tømmes raskere, fordi bilen må holde igjen mot tyngdekraften hele veien ned", "Батарея разряжается быстрее, потому что машине нужно удерживаться против силы тяжести", "Tvert imot: i nedoverbakke kan energi gjenvinnes og batteriet lades noe.", "Наоборот: на спуске энергия возвращается, и батарея немного заряжается."],
      ["Ingenting, elbiler har ingen motorbrems og bruker bare vanlige bremser i nedoverbakke", "Ничего, у электромобилей нет торможения мотором, на спуске только обычные тормоза", "Elbiler har ofte regenerativ bremsing som både bremser og lader batteriet.", "У электромобилей часто есть рекуперативное торможение, которое и тормозит, и заряжает батарею."],
      ["Bilen bruker like mye strøm som på flat veg, men bremser kraftigere av hensyn til sikkerheten", "Машина расходует столько же энергии, как на ровной дороге, но тормозит сильнее ради безопасности", "I nedoverbakke kan bilen gjenvinne energi i stedet for å bruke den.", "На спуске машина может возвращать энергию, а не расходовать её."]
      ],
      "Ved regenerering virker elmotoren som en generator når du slipper gasspedalen. Den bremser bilen og gir strøm tilbake til batteriet, særlig nyttig i nedoverbakke.",
      "При рекуперации электромотор работает как генератор, когда ты отпускаешь педаль газа. Он тормозит машину и возвращает ток в батарею, особенно полезно на спуске.",
      "Рекуперация: отпустил газ — машина тормозит и подзаряжается."),

    q("153", "Du kjører med mye unødvendig last i bagasjerommet. Hva er virkningen på forbruk og utslipp?",
      "Ты возишь в багажнике много лишних вещей. Как это влияет на расход и выбросы?", [
      ["Forbruk og utslipp øker, så det lønner seg å ta ut det du ikke trenger", "Расход и выбросы растут, поэтому лучше выгрузить ненужное"],
      ["Ingen virkning, for vekten av last i bagasjerommet har ikke noe å si for motoren", "Влияния нет, вес в багажнике не имеет значения для двигателя", "Mer vekt krever mer energi, særlig ved oppstart og i bakker.", "Больший вес требует больше энергии, особенно при разгоне и в подъёмах."],
      ["Forbruket synker, fordi bilen ligger stabilere på vegen og trenger mindre gass for å holde farten", "Расход падает, так как машина стабильнее на дороге и нужно меньше газа", "Tung last gir høyere energibruk, ikke lavere.", "Тяжёлый груз увеличивает расход энергии, а не снижает."],
      ["Bare på motorveg i høy fart, men ikke i byen eller på mindre veger med lavere fart", "Только на автомагистрали на высокой скорости, а в городе и на малых дорогах нет", "Ekstra vekt gir mer forbruk i alle slags kjøring, mest ved akselerasjon og i stigninger.", "Лишний вес увеличивает расход при любой езде, больше всего при разгоне и подъёмах."]
      ],
      "Unødvendig vekt øker energibehovet og dermed forbruk og utslipp. Ta ut det du ikke trenger, og fjern tak- og lastholdere når de ikke er i bruk.",
      "Лишний вес увеличивает потребность в энергии, а значит расход топлива и выбросы. Выгрузи ненужное и сними багажные дуги и бокс, когда они не используются.",
      "Лишний груз — лишний расход."),

    qm("m30", "Hva bidrar normalt til lavere drivstofforbruk? Velg alle riktige.",
      "Что обычно снижает расход топлива? Выбери все верные.", [
      ["Riktig lufttrykk i dekkene", "Правильное давление в шинах", true],
      ["Å ta av takboksen når den ikke er i bruk", "Снять бокс с крыши, когда он не используется", true],
      ["Jevn fart og å se langt fram, så du unngår hard bremsing", "Ровная скорость и взгляд вдаль, чтобы избегать резкого торможения", true],
      ["Å la motoren gå på tomgang i ti minutter for å varme den opp før du kjører", "Прогревать двигатель на холостом ходу десять минут перед поездкой", false, "Tomgang bruker drivstoff for ingenting, og trafikkreglene forbyr unødig tomgang ved bebyggelse. Kjør rolig av gårde i stedet.", "Холостой ход тратит топливо впустую, а правила запрещают лишний холостой ход у жилой застройки. Лучше спокойно поехать."]
      ],
      "Riktig lufttrykk, fjerning av takboks som ikke brukes og rolig, forutseende kjøring gir lavere forbruk. Unødig tomgang i eller ved bebyggelse er forbudt (trafikkreglene § 16).",
      "Правильное давление, снятый ненужный бокс и спокойная предусмотрительная езда снижают расход. Лишний холостой ход у жилой застройки запрещён (trafikkreglene § 16).",
      "Шины, бокс, плавность. Прогрев на холостом — нет."),

    q("154", "Bilen din får motorstopp inne i en lang tunnel. Hva gjør du?",
      "Двигатель машины заглох внутри длинного тоннеля. Что делаешь?", [
      ["Stanser i havarilommen hvis mulig, slår på nødblink og bruker nødtelefonen", "Останавливаешься в havarilomme, если возможно, включаешь аварийку и пользуешься аварийным телефоном"],
      ["Blir sittende i bilen med nødblinken på og venter på at noen skal komme og stanse", "Остаёшься в машине с аварийкой и ждёшь, пока кто-нибудь остановится", "Du bør bruke nødtelefonen slik at Veitrafikksentralen får vite hvor du er, og stanse i havarilommen hvis du kan.", "Лучше воспользоваться аварийным телефоном, чтобы Veitrafikksentralen знал, где ты, и остановиться в havarilomme, если можешь."],
      ["Stiger ut og går til fots mot tunnelåpningen uten å varsle noen, for å få hjelp så raskt som mulig", "Выходишь и идёшь пешком к выходу, никого не предупредив, чтобы быстрее найти помощь", "Å gå ut i kjørebanen uten varsling er farlig. Slå på nødblink og bruk nødtelefonen først.", "Идти по проезжей части без предупреждения опасно. Сначала включи аварийку и воспользуйся аварийным телефоном."],
      ["Skrur av alle lysene for å spare batteriet og venter utenfor bilen i selve kjørebanen", "Выключаешь все огни, чтобы сберечь батарею, и ждёшь снаружи на проезжей части", "Uten lys og nødblink blir du usynlig i mørket. Du skal gjøre deg synlig og varsle.", "Без света и аварийки тебя не видно в темноте. Нужно быть заметным и сообщить о проблеме."]
      ],
      "Tunnelvettreglene: nødblink – havarilomme – nødtelefon. Stans i havarilommen hvis mulig (ellers så langt inn til siden du kommer), bruk nødblink for å varsle andre, og bruk nødtelefonen slik at Veitrafikksentralen ser hvor du er.",
      "Правила тоннеля: аварийка — havarilomme — аварийный телефон. Остановись в havarilomme, если возможно (иначе как можно дальше к краю), включи аварийку и позвони с аварийного телефона, чтобы Veitrafikksentralen видел, где ты.",
      "Тоннель: аварийка, карман, аварийный телефон."),

    q("155", "Hvorfor bør du bruke nødtelefonen i tunnelen i stedet for mobilen når det har skjedd noe?",
      "Почему при происшествии в тоннеле лучше пользоваться аварийным телефоном, а не мобильным?", [
      ["Fordi Veitrafikksentralen da får vite hvilken tunnel du er i og hvor i tunnelen du er", "Потому что Veitrafikksentralen тогда узнаёт, в каком тоннеле и где именно ты находишься"],
      ["Fordi mobiltelefoner ikke virker i norske tunneler i det hele tatt, uansett operatør og dekning", "Потому что мобильные телефоны в норвежских тоннелях вообще не работают", "Mobil kan ofte brukes i tunneler, men en nødtelefon gir presis posisjon til Veitrafikksentralen.", "Мобильный часто работает, но аварийный телефон сообщает Veitrafikksentralen точное место."],
      ["Fordi samtaler fra mobil til nødnummer må betales, mens nødtelefonen i tunnelen er gratis", "Потому что звонок с мобильного на экстренный номер платный, а аварийный телефон бесплатный", "Dette handler ikke om pris, men om at sentralen får vite hvor du er.", "Дело не в цене, а в том, что центр узнаёт твоё местоположение."],
      ["Fordi trafikkreglene forbyr alle samtaler på mobil mens bilen står stille inne i en tunnel", "Потому что правила запрещают любые звонки с мобильного, пока машина стоит в тоннеле", "Det finnes ikke et slikt forbud. Nødtelefonen er bare mer presis og enklere for sentralen.", "Такого запрета нет. Аварийный телефон просто точнее и удобнее для центра."]
      ],
      "Nødtelefonen i tunnelen forteller Veitrafikksentralen hvilken tunnel du er i og hvor du er. Bruk den i stedet for mobilen når det er mulig.",
      "Аварийный телефон в тоннеле сообщает Veitrafikksentralen, в каком ты тоннеле и где. По возможности пользуйся им вместо мобильного.",
      "Аварийный телефон сам передаёт место."),

    q("156", "Du kommer til en tunnel med bom nede eller blinkende rødt lys utenfor. Hva betyr det?",
      "Ты подъехал к тоннелю: опущен шлагбаум или снаружи мигает красный свет. Что это значит?", [
      ["Tunnelen er stengt, og du må ikke kjøre inn", "Тоннель закрыт, въезжать нельзя"],
      ["Det er bare en advarsel om dårlig sikt, så du kan kjøre inn i lav fart og med nærlys", "Это просто предупреждение о плохой видимости, можно въехать на малой скорости с ближним", "Bom og rødt blinkende lys betyr at tunnelen er stengt.", "Шлагбаум и мигающий красный означают, что тоннель закрыт."],
      ["Tunnelen er åpen, men du må stanse og vente på grønt lys før du kjører videre inn", "Тоннель открыт, но нужно остановиться и ждать зелёного, прежде чем въезжать", "Dette er ikke en vanlig lysregulering. Når tunnelen er stengt, skal du ikke kjøre inn.", "Это не обычная светофорная регулировка. Когда тоннель закрыт, въезжать нельзя."],
      ["Det varsler bare kø i tunnelen, men du kan kjøre inn og stå i kø på vanlig måte", "Это лишь предупреждает о пробке, можно ехать и стоять в ней", "Det varsler stengt tunnel, og du skal aldri kjøre inn.", "Это означает закрытый тоннель, и въезжать нельзя ни при каких условиях."]
      ],
      "Kjør aldri inn i en stengt tunnel. Er bommen nede eller blinker rødt lys utenfor, er tunnelen stengt.",
      "Никогда не въезжай в закрытый тоннель. Если шлагбаум опущен или снаружи мигает красный свет — тоннель закрыт.",
      "Шлагбаум или красный мигающий — стоп."),

    q("157", "Du bruker et brannslokkingsapparat i tunnelen. Hva skjer da?",
      "Ты воспользовался огнетушителем в тоннеле. Что происходит?", [
      ["Det utløser automatisk en brannalarm hos Veitrafikksentralen", "Автоматически срабатывает пожарная тревога в Veitrafikksentralen"],
      ["Ingenting skjer automatisk, så du må selv ringe brannvesenet etter at du har slokket", "Автоматически ничего не происходит, поэтому после тушения нужно самому звонить пожарным", "Når du bruker apparatet, går det automatisk en brannalarm til Veitrafikksentralen.", "Когда ты берёшь огнетушитель, в Veitrafikksentralen автоматически идёт пожарная тревога."],
      ["Tunnelens lys slås av, slik at røyken blir mindre synlig og kan trekke ut gjennom ventilasjonen", "Свет в тоннеле выключается, чтобы дым был менее заметен и выходил через вентиляцию", "Det er ikke slik det fungerer. Det som skjer, er at en alarm går til sentralen.", "Так это не работает. Происходит лишь передача тревоги в центр."],
      ["Apparatet kan bare brukes av tunnelens driftspersonell, og trafikanter må ikke røre det", "Огнетушитель могут использовать только сотрудники тоннеля, участникам движения нельзя трогать", "Trafikanter kan bruke slokkeutstyret i tunnelen, og bruken varsler sentralen.", "Участники движения могут пользоваться средствами тушения, и это оповещает центр."]
      ],
      "Bruker du et brannslokkingsapparat i tunnelen, utløses automatisk en brannalarm hos Veitrafikksentralen, så sentralen vet at det er noe galt.",
      "Если взять огнетушитель в тоннеле, в Veitrafikksentralen автоматически срабатывает пожарная тревога, и центр знает о проблеме.",
      "Огнетушитель в тоннеле сам подаёт сигнал тревоги."),

    q("158", "Hva bør du huske på når du kjører inne i en lang tunnel?",
      "О чём следует помнить, когда едешь по длинному тоннелю?", [
      ["Holde god avstand til bilen foran, følge trafikkreglene og legge merke til rømningsveier og sikkerhetsutstyr", "Держать хорошую дистанцию, соблюдать правила и замечать пути эвакуации и оборудование безопасности"],
      ["Holde kortere avstand enn ellers, siden det ikke er sidevind eller glatt føre inne i tunnelen", "Держать дистанцию меньше обычной, ведь в тоннеле нет бокового ветра и гололёда", "Avstanden bør være god i tunnel. Skjer det noe, trenger du tid og plass til å stanse.", "Дистанция в тоннеле должна быть хорошей. Если что-то случится, нужны время и место, чтобы остановиться."],
      ["Kjøre noen km/t fortere enn skiltet, fordi tunnelen er opplyst og har bedre oversikt enn vanlig veg", "Ехать на несколько км/ч быстрее, чем указано, так как тоннель освещён и обзор лучше", "Fartsgrensen i tunnelen gjelder som ellers. Du må ikke kjøre fortere enn skiltet.", "Ограничение скорости в тоннеле действует как обычно. Превышать нельзя."],
      ["Bruke nødblink hele tiden mens du kjører, slik at de bak deg ser at du er i tunnel", "Ехать всё время с аварийкой, чтобы задние видели, что ты в тоннеле", "Nødblink brukes ved fare og stans, ikke under vanlig kjøring i tunnel.", "Аварийка включается при опасности и остановке, а не при обычной езде в тоннеле."]
      ],
      "Vegvesenets råd: legg merke til sikkerhetsutstyr og rømningsveier, følg trafikkreglene og hold god avstand til kjøretøyet foran. Tunge kjøretøy kan gi høyt lufttrykk når de passerer.",
      "Совет Vegvesen: замечай оборудование безопасности и пути эвакуации, соблюдай правила и держи хорошую дистанцию до машины впереди. Тяжёлые машины при проезде могут создавать сильное давление воздуха.",
      "В тоннеле: дистанция, правила, запомни выходы."),

    q("159", "Du ser tett røyk foran deg i tunnelen, og trafikken står stille. Hva er viktigst å gjøre?",
      "Ты видишь впереди густой дым в тоннеле, движение стоит. Что важнее всего?", [
      ["Å evakuere og ikke vente på hjelp, om nødvendig til fots, og varsle fra en nødtelefon", "Эвакуироваться и не ждать помощи, при необходимости пешком, и сообщить с аварийного телефона"],
      ["Å bli i bilen med vinduene lukket og vente på at brannvesenet skal komme og hente deg ut", "Остаться в машине с закрытыми окнами и ждать пожарных", "Røyk er farlig. Det viktigste er å evakuere raskt.", "Дым опасен. Самое важное — быстро эвакуироваться."],
      ["Å snu bilen og kjøre tilbake mot trafikken så fort som mulig for å komme seg ut", "Развернуться и ехать назад против движения как можно скорее", "Å snu og kjøre mot trafikken er farlig. Forlat bilen og gå til nærmeste rømningsvei.", "Разворот и движение против потока опасны. Выйди из машины и иди к ближайшему эвакуационному выходу."],
      ["Å rygge ut av tunnelen med nødblink på, selv om det står kjøretøy bak deg", "Давать задний ход к выходу с аварийкой, даже если сзади стоят машины", "Det er ikke trygt å rygge i en tunnel med trafikk. Evakuer heller.", "Ехать задним ходом в тоннеле с движением небезопасно. Лучше эвакуироваться."]
      ],
      "Ved brann og røyk i tunnel er det viktigste å evakuere. Kom deg raskt ut og ikke vent på hjelp. Kan du ikke kjøre ut, la bilen stå til siden med nødblink og gå ut til fots.",
      "При пожаре и дыме в тоннеле главное — эвакуироваться. Выбирайся быстро и не жди помощи. Если не можешь выехать, оставь машину сбоку с аварийкой и иди пешком.",
      "Дым в тоннеле — выходи, не жди."),

    qm("m31", "Hvilke tre ting inngår i Vegvesenets tunnelvettregler? Velg alle riktige.",
      "Какие три действия входят в правила тоннеля от Vegvesen? Выбери все верные.", [
      ["Nødblink", "Аварийная сигнализация", true],
      ["Havarilomme", "Havarilomme (аварийный карман)", true],
      ["Nødtelefon", "Аварийный телефон", true],
      ["Å øke farten for å komme fortere ut av tunnelen", "Увеличить скорость, чтобы быстрее выехать из тоннеля", false, "Å kjøre fortere gjør det farligere. Reglene handler om å varsle og stanse trygt.", "Ехать быстрее опаснее. Правила — о том, чтобы предупредить и безопасно остановиться."]
      ],
      "Tunnelvettreglene: nødblink, havarilomme og nødtelefon. Varsle med nødblink, stans i havarilommen hvis mulig og bruk nødtelefonen i stedet for mobilen.",
      "Правила тоннеля: аварийка, havarilomme, аварийный телефон. Предупреди аварийкой, остановись в havarilomme, если возможно, и пользуйся аварийным телефоном вместо мобильного.",
      "Три слова: блинк, карман, телефон."),

    q("160", "Gjelder trafikkreglene for en rytter på vegen?",
      "Распространяются ли правила дорожного движения на всадника на дороге?", [
      ["Ja, reglene om trafikk med kjøretøy gjelder så langt de passer også for rytteren", "Да, правила для транспортных средств применяются, насколько подходят, и к всаднику"],
      ["Nei, ryttere er unntatt fra trafikkreglene og kan ri der de vil, fordi hesten er et dyr", "Нет, всадники освобождены от правил и могут ехать где хотят, ведь лошадь — животное", "Rytteren er trafikant og må følge reglene så langt de passer (trafikkreglene § 2).", "Всадник — участник движения и должен соблюдать правила, насколько они подходят (trafikkreglene § 2)."],
      ["Bare på riksveger og store veger, mens ryttere er fritatt på små veger og landeveger", "Только на крупных дорогах, а на малых и сельских всадники свободны", "Trafikkreglene gjelder på veg uavhengig av størrelse.", "Правила действуют на дороге независимо от её размера."],
      ["Bare hvis rytteren er under 18 år, mens voksne ryttere selv avgjør hvordan de ferdes", "Только если всаднику меньше 18, а взрослые сами решают, как ехать", "Alder spiller ingen rolle. Alle ryttere må følge reglene så langt de passer.", "Возраст не важен. Все всадники должны соблюдать правила, насколько они подходят."]
      ],
      "Trafikkreglene § 2 nr 2: reglene om trafikk med kjøretøy gjelder så langt de passer også for rytter og for den som fører ride-, laste- eller trekkdyr eller fører eller driver husdyr.",
      "Trafikkreglene § 2 nr 2: правила для транспортных средств применяются, насколько подходят, также к всаднику и к тому, кто ведёт верховых, вьючных, упряжных животных или перегоняет домашний скот.",
      "Всадник — тоже участник движения."),

    q("161", "Du møter en rytter på hest på en smal veg. Hva er lurest?",
      "Ты встречаешь всадника на узкой дороге. Что разумнее всего?", [
      ["Redusere farten, gi god plass og unngå horn og høy gass", "Снизить скорость, оставить много места и не сигналить и не газовать"],
      ["Tute én gang slik at hesten og rytteren vet at du kommer, og så kjøre forbi i vanlig fart", "Один раз посигналить, чтобы лошадь и всадник знали, что ты едешь, и проехать с обычной скоростью", "Horn og høy fart kan skremme hesten. Unødig lydsignal er også forbudt (trafikkreglene § 14).", "Сигнал и высокая скорость могут испугать лошадь. Лишний звуковой сигнал также запрещён (trafikkreglene § 14)."],
      ["Stanse rett foran hesten, slik at rytteren er nødt til å stanse og du kan passere i ro og mak", "Остановиться прямо перед лошадью, чтобы всадник встал, и спокойно проехать", "Det kan skape fare. Senk farten og pass forsiktig, la rytteren og hesten få rom.", "Это может создать опасность. Снизь скорость, проезжай осторожно, дай всаднику и лошади пространство."],
      ["Kjøre forbi så fort som mulig for å bli ferdig raskt, siden hester er vant til trafikk", "Проехать как можно быстрее, ведь лошади привыкли к движению", "Hester kan bli urolige selv om de er vant til trafikk. Rolig fart gir minst fare.", "Лошади могут занервничать, даже если привыкли к движению. Спокойная скорость безопаснее всего."]
      ],
      "Hester kan bli skremt av høy fart, lyd og motorbråk. Senk farten, gi god plass og unngå horn og høy gass. Unødig bruk av lydsignal er forbudt.",
      "Лошадей могут испугать высокая скорость, звук и рёв мотора. Снизь скорость, оставь много места, не сигналь и не газуй. Лишний звуковой сигнал запрещён.",
      "Лошадь: тихо, медленно, много места."),

    q("162", "Du kjører 80 km/t og ser to sekunder ned på mobilen. Omtrent hvor langt kjører du da uten å se vegen?",
      "Ты едешь 80 км/ч и две секунды смотришь в телефон. Примерно какое расстояние проезжаешь, не глядя на дорогу?", [
      ["Rundt 45 meter", "Около 45 метров"],
      ["Rundt 10 meter", "Около 10 метров", "80 km/t er over 22 meter i sekundet, så to sekunder blir omtrent 45 meter.", "80 км/ч — это больше 22 метров в секунду, значит за две секунды около 45 метров."],
      ["Rundt 25 meter", "Около 25 метров", "Det er avstanden på ett sekund, ikke to. To sekunder er omtrent 45 meter.", "Это расстояние за одну секунду, а не за две. За две секунды около 45 метров."],
      ["Rundt 90 meter", "Около 90 метров", "Det blir for mye. 80 km/t er omtrent 22 meter i sekundet, så to sekunder er rundt 45 meter.", "Это слишком много. 80 км/ч — около 22 метров в секунду, значит за две секунды около 45 метров."]
      ],
      "80 km/t tilsvarer omtrent 22 meter i sekundet. På to sekunder kjører du rundt 45 meter uten å se vegen. Uoppmerksomhet og mobilbruk er blant de farligste distraksjonene.",
      "80 км/ч — это примерно 22 метра в секунду. За две секунды ты проезжаешь около 45 метров, не глядя на дорогу. Невнимательность и телефон — одни из самых опасных отвлекающих факторов.",
      "Скорость км/ч ÷ 3,6 = метры в секунду."),

    q("163", "Hva skjer med synsfeltet ditt når farten øker?",
      "Что происходит с полем зрения, когда скорость растёт?", [
      ["Det blir smalere (tunnelsyn), så du ser mindre til sidene", "Оно сужается («туннельное зрение»), и ты меньше видишь по сторонам"],
      ["Det blir bredere, fordi øynene tar inn mer lys og informasjon når alt skjer raskere", "Оно расширяется, потому что глаза принимают больше света и информации, когда всё происходит быстрее", "Tvert imot: jo fortere du kjører, desto smalere blir synsfeltet.", "Наоборот: чем быстрее едешь, тем уже поле зрения."],
      ["Det endrer seg ikke, men reaksjonstiden blir kortere når du kjører fort og er mer våken", "Не меняется, но время реакции становится короче, потому что ты более собран", "Synsfeltet blir smalere, og reaksjonslengden blir lengre med økende fart.", "Поле зрения сужается, а путь реакции увеличивается с ростом скорости."],
      ["Det påvirkes bare i mørket, aldri i dagslys, siden øynene trenger lys for å se bredt", "Меняется только в темноте, но не днём, так как глазам нужен свет", "Synsfeltet krymper med farten både dag og natt.", "Поле зрения сужается со скоростью и днём, и ночью."]
      ],
      "Når farten øker, blir synsfeltet smalere. Du ser mindre til sidene (tunnelsyn), og det blir vanskeligere å oppdage fotgjengere og kjøretøy som kommer fra siden.",
      "С ростом скорости поле зрения сужается. Ты хуже видишь по сторонам («туннельное зрение»), и труднее заметить пешеходов и машины сбоку.",
      "Быстрее едешь — уже видишь по сторонам."),

    q("164", "Reaksjonstiden din er omtrent ett sekund. Hvor langt kjører du i løpet av dette sekundet i 90 km/t?",
      "Твоё время реакции около одной секунды. Сколько метров ты проезжаешь за эту секунду при 90 км/ч?", [
      ["25 meter", "25 метров"],
      ["9 meter", "9 метров", "90 km/t er 25 meter i sekundet. Reaksjonslengden er derfor 25 meter.", "90 км/ч — это 25 метров в секунду. Значит, путь реакции 25 метров."],
      ["50 meter", "50 метров", "50 meter er for mye for ett sekund. 90 km/t gir 25 meter.", "50 метров слишком много для одной секунды. 90 км/ч дают 25 метров."],
      ["90 meter", "90 метров", "Tallet 90 er km/t, ikke meter. Del på 3,6 for å få meter per sekund, det blir 25.", "90 — это км/ч, а не метры. Раздели на 3,6, чтобы получить метры в секунду: получится 25."]
      ],
      "Del farten i km/t på 3,6 for å få meter per sekund. 90 : 3,6 = 25, så med ett sekunds reaksjonstid kjører du 25 meter før du begynner å bremse.",
      "Раздели скорость в км/ч на 3,6, чтобы получить метры в секунду. 90 : 3,6 = 25, значит за секунду реакции ты проезжаешь 25 метров до начала торможения.",
      "км/ч ÷ 3,6 = м/с."),

    q("165", "Bilen din har kjørefeltassistent som styrer litt inn i feltet. Hvem har ansvaret for kjøringen?",
      "В твоей машине есть ассистент полосы, который слегка подруливает. Кто отвечает за вождение?", [
      ["Du som fører, systemet er bare en hjelp og kan svikte", "Ты как водитель, система лишь помощник и может не сработать"],
      ["Bilen, så lenge systemet er slått på, siden den da styrer og holder deg i feltet", "Машина, пока система включена, ведь она рулит и удерживает в полосе", "Førerstøtte fritar ikke føreren fra ansvaret. Du skal fortsatt ferdes aktpågivende.", "Системы помощи не снимают ответственность с водителя. Ты по-прежнему обязан быть внимательным."],
      ["Produsenten av bilen, fordi det er deres programvare som styrer og tar avgjørelsene", "Производитель машины, потому что решения принимает его программа", "Det er føreren som er ansvarlig for trafikksikker kjøring, uansett hvilke systemer bilen har.", "За безопасное вождение отвечает водитель, какие бы системы ни были в машине."],
      ["Ingen, for ansvaret overføres til systemet så fort du aktiverer det og slipper rattet", "Никто, ответственность переходит к системе, как только ты включил её и отпустил руль", "Du kan aldri overføre ansvaret til et hjelpesystem.", "Передать ответственность системе помощи нельзя."]
      ],
      "Førerstøttesystemer som kjørefeltassistent er hjelpemidler. Føreren har hele tiden ansvaret og skal ferdes hensynsfullt og aktpågivende (vegtrafikkloven § 3). Systemene kan svikte.",
      "Системы помощи, например ассистент полосы, — лишь подспорье. Ответственность всегда на водителе, он должен ехать внимательно и с учётом других (vegtrafikkloven § 3). Системы могут отказать.",
      "Помощник не заменяет водителя."),

    q("166", "Bilen har adaptiv cruisekontroll, som holder avstand til bilen foran. Hva er riktig?",
      "У машины адаптивный круиз-контроль, который держит дистанцию до машины впереди. Что верно?", [
      ["Du må følge med og være klar til å bremse selv, for systemet har begrensninger", "Нужно следить и быть готовым тормозить самому, так как у системы есть ограничения"],
      ["Du kan slippe oppmerksomheten, siden systemet alltid bremser i tide uansett føre og sikt", "Можно расслабиться, система всегда вовремя затормозит при любых условиях", "Systemet kan svikte i for eksempel snø, tåke eller ved plutselige hindringer. Du har ansvaret.", "Система может отказать, например, в снег, туман или при внезапных препятствиях. Ответственность на тебе."],
      ["Du kan se på mobilen en liten stund, så lenge bilen ligger i samme fil og holder avstanden", "Можно ненадолго смотреть в телефон, пока машина держит полосу и дистанцию", "Mobilbruk under kjøring er forbudt, og du må følge med på trafikken hele tiden.", "Пользоваться телефоном за рулём запрещено, и ты должен постоянно следить за движением."],
      ["Du trenger ikke lenger holde avstand selv, for loven gjelder bare bilen og ikke føreren", "Тебе больше не нужно самому держать дистанцию: закон относится к машине, а не водителю", "Kravet om å holde forsvarlig avstand gjelder deg som fører, også med cruisekontroll.", "Требование держать безопасную дистанцию относится к тебе как водителю, и с круиз-контролем тоже."]
      ],
      "Adaptiv cruisekontroll er en hjelp, ikke en erstatning for føreren. Du må følge med på trafikken og være klar til å gripe inn, for systemet har begrensninger.",
      "Адаптивный круиз-контроль — помощь, а не замена водителя. Ты должен следить за движением и быть готов вмешаться, так как у системы есть ограничения.",
      "Круиз-контроль не отменяет внимание."),

    q("167", "Hvorfor kan automatisk nødbrems og kjørefeltassistent svikte om vinteren?",
      "Почему автоматическое экстренное торможение и ассистент полосы могут отказать зимой?", [
      ["Sensorer og kameraer kan bli dekket av snø, is eller skitt", "Датчики и камеры могут быть закрыты снегом, льдом или грязью"],
      ["Systemene er bare laget for sommerføre, og slås av automatisk når det er kaldere enn null grader", "Системы рассчитаны только на лето и автоматически отключаются при температуре ниже нуля", "Systemene er ikke bare for sommer, men sensorene kan bli blokkert av snø, is og skitt.", "Системы не только летние, но датчики могут блокироваться снегом, льдом и грязью."],
      ["Fordi vinterdekk forstyrrer sensorene, slik at systemene aldri kan virke på vinterdekk", "Потому что зимние шины мешают датчикам, и системы не могут работать на них", "Vinterdekk påvirker ikke sensorene. Det er snø, is og skitt på sensorene som skaper problemer.", "Зимние шины на датчики не влияют. Проблему создают снег, лёд и грязь на датчиках."],
      ["Fordi veilys og dagslys er kortere om vinteren, så systemene bare virker om dagen", "Потому что зимой меньше света, а системы работают только днём", "Systemene virker også i mørket, men rene sensorer og kameraer er viktig.", "Системы работают и в темноте, но важно, чтобы датчики и камеры были чистыми."]
      ],
      "Førerstøttesystemer bruker sensorer og kameraer som kan bli dekket av snø, is eller skitt. Hold dem rene, og ikke stol blindt på systemene.",
      "Системы помощи используют датчики и камеры, которые могут закрыться снегом, льдом или грязью. Содержи их в чистоте и не полагайся на системы слепо.",
      "Зимой чисти датчики и камеры."),

    q("168", "Hva gjør antiskrenssystemet (ESP, stabilitetskontroll) i en bil?",
      "Что делает система стабилизации (ESP) в автомобиле?", [
      ["Bremser enkelthjul og reduserer motorkraften for å hindre at bilen skrenser", "Притормаживает отдельные колёса и уменьшает мощность двигателя, чтобы машину не занесло"],
      ["Hindrer at hjulene låser seg ved hard bremsing, slik at du kan styre mens du bremser", "Не даёт колёсам блокироваться при резком торможении, чтобы можно было рулить", "Det er ABS. Stabilitetskontrollen hjelper derimot mot skrens.", "Это ABS. Система стабилизации помогает против заноса."],
      ["Holder automatisk avstanden til bilen foran og bremser hvis den foran bremser", "Автоматически держит дистанцию до машины впереди и тормозит, если та тормозит", "Det er adaptiv cruisekontroll. Stabilitetskontroll handler om å holde bilen på kurs i skrens.", "Это адаптивный круиз-контроль. Система стабилизации помогает удерживать курс при заносе."],
      ["Varsler når du forlater kjørefeltet uten å bruke blinklys, så du får tid til å rette opp", "Предупреждает, когда ты покидаешь полосу без поворотника, чтобы успеть исправиться", "Det er kjørefeltvarsler. Stabilitetskontroll griper inn mot skrens.", "Это предупреждение о выходе из полосы. Система стабилизации вмешивается при заносе."]
      ],
      "ESP (stabilitetskontroll) registrerer at bilen er i ferd med å skrense og bremser enkelthjul og/eller reduserer motorkraften slik at du beholder kontrollen. Den fritar ikke føreren fra å tilpasse farten.",
      "ESP (система стабилизации) замечает, что машину заносит, и притормаживает отдельные колёса и/или уменьшает мощность двигателя, чтобы сохранить управляемость. Она не освобождает водителя от выбора безопасной скорости.",
      "ABS — не блокирует колёса. ESP — против заноса."),

    q("169", "Hva står bokstavene i førstehjelpsmetoden BLÅS for?",
      "Что означают буквы в методе первой помощи BLÅS?", [
      ["Bevissthet, luftveier, åndedrett og sirkulasjon", "Сознание, дыхательные пути, дыхание и кровообращение"],
      ["Blødning, lammelse, åndenød og sjokk, i den rekkefølgen skadene skal behandles", "Кровотечение, паралич, одышка и шок — в порядке лечения травм", "BLÅS handler om å vurdere bevissthet, luftveier, åndedrett og sirkulasjon.", "BLÅS — это оценка сознания, дыхательных путей, дыхания и кровообращения."],
      ["Beskytt, lyst, ambulanse, sikring, som hvert trinn for å sikre skadestedet først", "Защитить, свет, скорая, обеспечить безопасность — шаги по защите места происшествия", "Bokstavene står for å vurdere pasienten, ikke for å sikre skadestedet.", "Буквы означают оценку пациента, а не обеспечение безопасности места."],
      ["Bandasje, legemiddel, ambulanse, støtte, en liste over det som bør være i førstehjelpsskrinet", "Бинт, лекарство, скорая, опора — список содержимого аптечки", "BLÅS er en huskeregel for vurdering av en skadet person, ikke en pakkeliste.", "BLÅS — подсказка для оценки состояния пострадавшего, а не список вещей."]
      ],
      "BLÅS er en huskeregel: B – bevissthet, L – luftveier, Å – åndedrett, S – sirkulasjon. Du vurderer i denne rekkefølgen.",
      "BLÅS — подсказка: B — сознание, L — дыхательные пути, Å — дыхание, S — кровообращение. Оцениваешь в таком порядке.",
      "БЛОС: сознание, пути, дыхание, кровообращение."),

    q("170", "Hvor lenge skal du lytte, kjenne og se etter pusten når du vurderer en bevisstløs voksen?",
      "Как долго нужно слушать, чувствовать и смотреть, дышит ли человек, когда оцениваешь взрослого без сознания?", [
      ["I 10 sekunder", "10 секунд"],
      ["I minst ett minutt, så du er helt sikker før du gjør noe annet", "Не меньше минуты, чтобы быть полностью уверенным, прежде чем что-то делать", "Det er for lenge. Du skal bruke omtrent 10 sekunder, så hjelpen kommer i gang raskt.", "Это слишком долго. Нужно около 10 секунд, чтобы быстро начать помощь."],
      ["I 1–2 sekunder, siden du ser med en gang om brystet beveger seg", "1–2 секунды, потому что сразу видно, двигается ли грудная клетка", "Det er for kort til å se, lytte og kjenne ordentlig. Bruk omtrent 10 sekunder.", "Слишком мало, чтобы нормально увидеть, услышать и почувствовать. Нужно около 10 секунд."],
      ["I 30 sekunder, like lenge som 30 kompresjoner tar å gi", "30 секунд, столько же, сколько занимают 30 надавливаний", "30 sekunder er for lenge. Sjekk pusten i omtrent 10 sekunder.", "30 секунд — слишком долго. Проверяй дыхание около 10 секунд."]
      ],
      "Åpne luftveiene og lytt, kjenn og se etter pusting i 10 sekunder. Puster personen ikke normalt, starter du hjerte-lungeredning.",
      "Открой дыхательные пути и 10 секунд слушай, чувствуй и смотри, дышит ли человек. Если дыхания нет или оно ненормальное, начинай реанимацию.",
      "Проверка дыхания — 10 секунд."),

    q("171", "Hvordan åpner du luftveiene til en bevisstløs voksen?",
      "Как открыть дыхательные пути взрослому без сознания?", [
      ["Løfter haken og bøyer hodet litt bakover", "Приподнимаешь подбородок и слегка запрокидываешь голову"],
      ["Bøyer hodet fremover så haken kommer ned mot brystet, slik at tungen faller fremover", "Наклоняешь голову вперёд, подбородок к груди, чтобы язык сместился вперёд", "Når hodet bøyes fremover, kan luftveiene lukkes. Du skal bøye hodet litt bakover.", "Если наклонить голову вперёд, дыхательные пути могут закрыться. Голову нужно слегка запрокинуть."],
      ["Legger et sammenrullet klesplagg under nakken og trykker hodet ned mot underlaget", "Кладёшь свёрнутую одежду под шею и прижимаешь голову вниз", "En pute under nakken og et trykk nedover åpner ikke luftveiene.", "Подушка под шеей и нажим вниз не открывают дыхательные пути."],
      ["Drar tungen frem med fingrene og holder den fast mens du venter på ambulansen", "Вытягиваешь язык пальцами и держишь его до приезда скорой", "Du skal ikke dra i tungen. Løft haken og bøy hodet litt bakover.", "Язык тянуть не нужно. Приподними подбородок и слегка запрокинь голову."]
      ],
      "Legg en hånd på pannen og løft haken med fingrene på den andre. Bøy hodet litt bakover slik at luftveiene åpnes.",
      "Положи одну руку на лоб, другой приподними подбородок. Слегка запрокинь голову, чтобы открыть дыхательные пути.",
      "Подбородок вверх, голову чуть назад."),

    qm("m32", "Hva er riktig ved hjerte-lungeredning på en voksen? Velg alle riktige.",
      "Что верно при сердечно-лёгочной реанимации взрослого? Выбери все верные.", [
      ["Du trykker midt på brystet 5–6 cm ned", "Надавливаешь посередине груди на 5–6 см", true],
      ["Du gir 30 kompresjoner og deretter 2 innblåsninger", "Делаешь 30 надавливаний и затем 2 вдоха", true],
      ["Du setter telefonen på høyttaler og ringer 113", "Включаешь громкую связь и звонишь 113", true],
      ["Du stopper hvert tiende sekund for å kjenne etter puls på halsen", "Каждые десять секунд останавливаешься, чтобы нащупать пульс на шее", false, "Pauser stopper blodsirkulasjonen. Fortsett jevnt til hjelpen kommer eller personen puster normalt.", "Паузы прерывают кровообращение. Продолжай ровно, пока не придёт помощь или человек не начнёт нормально дышать."]
      ],
      "Kompresjoner midt på brystet 5–6 cm dypt, 30:2, 100–120 i minuttet, ring 113 og sett på høyttaler. Fortsett uten unødige pauser.",
      "Надавливания посередине груди на 5–6 см, 30:2, 100–120 в минуту, звони 113 с громкой связью. Продолжай без лишних пауз.",
      "Не останавливайся, не ищи пульс."),

    q("172", "Gjelder trafikkreglene for den som driver en saueflokk langs en landevei?",
      "Распространяются ли правила движения на того, кто гонит отару овец по сельской дороге?", [
      ["Ja, reglene gjelder så langt de passer også for den som fører eller driver husdyr", "Да, правила применяются, насколько подходят, и к тому, кто ведёт или перегоняет домашний скот"],
      ["Nei, husdyr på veg er et jordbruksforhold, så den som driver dyrene er unntatt trafikkreglene", "Нет, скот на дороге — сельскохозяйственный вопрос, и погонщик освобождён от правил", "Trafikkreglene § 2 sier at reglene gjelder også for den som fører eller driver husdyr.", "Trafikkreglene § 2 говорит, что правила действуют и для того, кто ведёт или перегоняет скот."],
      ["Nei, bare hvis flokken har mer enn femti dyr, ellers regnes det som vanlig ferdsel for gående", "Нет, только если в отаре больше пятидесяти животных, иначе это обычное движение пешеходов", "Antall dyr spiller ingen rolle. Reglene gjelder så langt de passer.", "Число животных не важно. Правила действуют, насколько подходят."],
      ["Ja, men bare på riksveger, mens små veger og private veger er helt fritatt", "Да, но только на крупных дорогах, на малых и частных они не действуют", "Trafikkreglene gjelder for all trafikk på veg.", "Trafikkreglene действуют для всего движения на дороге."]
      ],
      "Trafikkreglene § 2 nr 2: reglene om trafikk med kjøretøy gjelder så langt de passer også for rytter og for den som fører ride-, laste- eller trekkdyr eller fører eller driver husdyr.",
      "Trafikkreglene § 2 nr 2: правила для транспортных средств применяются, насколько подходят, также к всаднику и к тому, кто ведёт верховых, вьючных, упряжных животных или перегоняет домашний скот.",
      "Пастух на дороге — тоже участник движения."),

    q("173", "Hva omfatter «tjenestetiden» etter reglene om pliktmessig avhold for en yrkessjåfør?",
      "Что входит в «рабочее время» по правилам обязательного воздержания для профессионального водителя?", [
      ["Tiden fra han begynner arbeidet stillingen krever, og til arbeidet avsluttes", "Время от начала работы, которой требует должность, и до её окончания"],
      ["Bare tiden han faktisk sitter bak rattet og kjører, ikke ventetid eller lasting", "Только время, когда он реально за рулём, без ожидания и погрузки", "Tjenestetiden omfatter hele tiden fra arbeidet begynner til det avsluttes, ikke bare selve kjøringen.", "Рабочее время — всё время от начала до конца работы, а не только вождение."],
      ["Bare tiden mellom 06.00 og 22.00, siden natten regnes som fritid selv om han kjører", "Только время с 06:00 до 22:00, ночь считается свободной, даже если он ездит", "Tjenestetiden er definert av arbeidet, ikke av klokkeslett.", "Рабочее время определяется работой, а не часами."],
      ["Bare de timene han får betalt for, målt etter lønnsslippen ved månedens slutt", "Только оплачиваемые часы по расчётному листку за месяц", "Det er arbeidets begynnelse og slutt som teller, ikke lønnsutbetalingen.", "Значение имеют начало и конец работы, а не выплата зарплаты."]
      ],
      "Vegtrafikkloven § 22 b: tjenestetiden omfatter tidsrommet fra vedkommende påbegynner arbeidet stillingen krever, og til arbeidet avsluttes. Forbudet mot alkohol gjelder også 8 timer før.",
      "Vegtrafikkloven § 22 b: рабочее время — от начала работы, которой требует должность, до её окончания. Запрет алкоголя действует и за 8 часов до начала.",
      "Рабочее время — вся смена, а не только поездка."),

    q("174", "En bussjåfør er i tjenestetiden og drikker en liten øl, men holder seg langt under 0,2 promille. Hva gjelder?",
      "Водитель автобуса в рабочее время выпил небольшое пиво, но остаётся далеко ниже 0,2 промилле. Что действует?", [
      ["Det er forbudt, for yrkessjåfører må ikke nyte alkohol i det hele tatt i tjenestetiden", "Это запрещено, профессиональные водители не должны употреблять алкоголь вообще в рабочее время"],
      ["Det er lov, siden grensen på 0,2 promille gjelder for alle førere uansett om de kjører i yrke", "Разрешено, ведь предел 0,2 промилле одинаков для всех водителей, и профессионалов тоже", "For yrkessjåfører gjelder pliktmessig avhold: ingen alkohol i tjenestetiden (§ 22 b).", "Для профессионалов действует обязательное воздержание: никакого алкоголя в рабочее время (§ 22 b)."],
      ["Det er lov, hvis det er serveringssted på hvilestopp og han venter minst en time før han kjører", "Разрешено, если это кафе на остановке и он ждёт не меньше часа перед поездкой", "Forbudet gjelder hele tjenestetiden, også i pauser.", "Запрет действует всё рабочее время, в том числе в перерывах."],
      ["Det er lov, hvis passasjerene ikke vet om det og ikke er i buss på dette tidspunktet", "Разрешено, если пассажиры не знают и в этот момент не едут", "Det er ikke avhengig av hva passasjerene vet, og forbudet gjelder hele tjenestetiden.", "Это не зависит от осведомлённости пассажиров, запрет действует всё рабочее время."]
      ],
      "Vegtrafikkloven § 22 b: den som fører motorvogn i stilling eller yrke som medfører befordring av personer eller gods, må i tjenestetiden ikke nyte alkohol eller ta annet berusende eller bedøvende middel.",
      "Vegtrafikkloven § 22 b: тот, кто водит транспорт по профессии, связанной с перевозкой людей или грузов, не должен в рабочее время употреблять алкоголь или другие одурманивающие средства.",
      "Профессионалу — ноль, а не 0,2.")

  ];

  /* Вопросы, где знак описан словами, показываем и сам знак — так на экзамене. */
  const SIGN_IMG = { "rules-049": "prohibited-access-entry.png" };
  window.QUESTION_DATA.rules.forEach(x => {
    if (SIGN_IMG[x.id]) x.image = `<img class="sign-img" src="img/signs/${SIGN_IMG[x.id]}" alt="" loading="lazy">`;
  });
})();
