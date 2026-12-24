(function () {
  "use strict";

  var STRINGS = {
    en: {
      meta_title: "Secretary Support — Congregation service records for Windows and Android",
      meta_desc: "Secretary Support keeps your congregation's S-21 personal reports, S-88 meeting attendance and monthly totals in one calm place. Free for Windows PC and Android, with optional cloud sync.",
      meta_og_title: "Secretary Support — Congregation service records",
      meta_og_desc: "S-21, S-88 and monthly reports for your congregation — on Windows and Android. Free, offline-friendly, in three languages.",

      skip: "Skip to content",
      brand_home: "Secretary Support home",
      nav_main: "Main",
      nav_features: "Features",
      nav_download: "Download",
      nav_start: "Getting started",
      nav_faq: "FAQ",
      lang_label: "Language",
      nav_cta: "Get the app",

      hero_eyebrow: "Congregation service records · Windows & Android",
      hero_title_1: "Your congregation's records,",
      hero_title_2: "calm and in order.",
      hero_lede: "Secretary Support keeps the S-21 personal reports, S-88 meeting attendance and monthly totals for every publisher in one quiet place — on your PC, on your phone, and online or offline.",
      hero_dl_win: "Download for Windows",
      hero_dl_android: "Get it for Android",
      hero_meta: "Free · Automatic updates · Windows 10/11 · Android 7+",
      facts_aria: "Highlights",
      fact_1: "personal reports",
      fact_2: "attendance",
      fact_3: "languages",

      mock_kicker: "S-21 · Service year 2026",
      mock_title: "Personal reports",
      mock_saved: "Saved",
      mock_col_publisher: "Publisher",
      mock_col_hours: "Hours",
      mock_col_studies: "Studies",
      mock_a1: "AH",
      mock_p1: "A. Hakobyan",
      mock_a2: "MP",
      mock_p2: "M. Petrosyan",
      mock_a3: "LG",
      mock_p3: "L. Grigoryan",
      mock_a4: "SA",
      mock_p4: "S. Avetisyan",
      mock_total_label: "September total",
      mock_total_value: "235 hrs · 14 studies",
      mock_sample: "Sample data",
      float_att_label: "S-88 · Week 3",
      float_att_value: "118 <small>midweek</small> · 132 <small>weekend</small>",
      float_sync: "Synced to cloud",

      feat_eyebrow: "Features",
      feat_title: "Everything the record desk needs",
      feat_sub: "The whole service year in one system — entered once, totalled everywhere, exported when you need paper.",
      f1_title: "S-21 personal reports",
      f1_text: "A month-by-month record for every publisher, with the yearly summary ready to export as a PDF.",
      f2_title: "Monthly data",
      f2_text: "One grid for the September–August service year. Enter each month once and the totals follow.",
      f3_title: "S-88 meeting attendance",
      f3_text: "Midweek and weekend counts for each week, with averages and totals calculated for you.",
      f4_title: "Overall congregation report",
      f4_text: "Monthly totals for publishers, pioneers, hours and studies — the whole congregation at a glance.",
      f5_title: "App Inbox",
      f5_text: "Send the month's report package in a few taps, and review the packages that arrive, in one place.",
      f6_title: "Offline first, cloud when you want",
      f6_text: "Everything is stored on the device. Sign in to sync records between your PC, phone and tablet.",
      band_title: "In the language you work in",
      band_text: "Menus, forms and exported documents in all three languages.",

      dl_eyebrow: "Download",
      dl_title: "Choose your device",
      dl_sub: "Both versions share the same records and the same account. Install on as many of your devices as you need.",
      win_title: "Windows PC",
      win_sub: "Windows 10 or 11 · 64-bit",
      win_text: "A small installer downloads the latest version for you, installs it under your user account and adds a desktop shortcut. No admin rights needed — run it, sign in once.",
      win_btn: "Download for Windows",
      win_foot: "Installs the latest version · no admin rights · desktop shortcut",
      and_title: "Android",
      and_sub: "Android 7.0 or newer",
      and_text: "Download the APK and open it. Android will ask to allow installs from this site — confirm once and the app is ready.",
      and_btn: "Download for Android",
      and_foot: "About 96 MB · Android asks before installing",
      dl_note_1: "Downloads are served from",
      dl_note_2: "If you already have Secretary Support installed, it will offer the new version by itself — download again only for a new device.",

      start_eyebrow: "Getting started",
      start_title: "Three steps to the first report",
      s1_title: "Download and open",
      s1_text: "Run MinistryDeskSetup.exe on Windows — it installs the app and adds a desktop shortcut. On Android, open the APK. No plugins.",
      s2_title: "Sign in — or stay local",
      s2_text: "Create an account to sync between devices, or choose “Continue without signing in” to keep everything on one device.",
      s3_title: "Join your congregation",
      s3_text: "Enter the invite code from your congregation's coordinator and your publishers are there, ready for the first month.",

      faq_eyebrow: "Questions",
      faq_title: "Good to know",
      faq_sub_1: "Something else? Write to",
      q1: "Is Secretary Support free?",
      a1: "Yes. The app, the updates and the cloud sync for your congregation are free to use.",
      q2: "Does it work without internet?",
      a2: "Yes. Records are saved on the device first, so you can enter a month's data anywhere. When you reconnect, synced congregations update automatically.",
      q3: "Where is my data stored?",
      a3: "On your device, in Secretary Support's own database. If you sign in, your congregation's records also sync through your account so your PC and phone stay in step.",
      q4: "How do updates work?",
      a4: "Both apps check for a new version when they start and show an “Update now / Later” choice. Nothing is replaced until you confirm, and every download is verified before it is installed. You only need the installer once — after that the app keeps itself up to date.",
      q5: "Can other helpers use the same congregation?",
      a5: "Yes. Each helper creates their own account and joins with the congregation's invite code, so records stay shared without sharing passwords.",
      q6: "Which devices are supported?",
      a6: "Windows 10 and 11 (64-bit) for the desktop app, and Android 7.0 or newer for phones and tablets.",

      footer_nav: "Footer",
      footer_features: "Features",
      footer_download: "Download",
      footer_faq: "FAQ",
      footer_notes: "Release notes",
      footer_contact: "Contact",
      footer_copy: "© 2026 Secretary Support · MinistryDesk"
    },

    hy: {
      meta_title: "Secretary Support — Ժողովի ծառայության հաշվետվություններ Windows-ի և Android-ի համար",
      meta_desc: "Secretary Support-ը ձեր ժողովի S-21 անձնական հաշվետվությունները, S-88 հանդիպումների հաճախումը և ամսական ընդհանուրները պահում է մեկ հանգիստ տեղում։ Անվճար է Windows-ի և Android-ի համար՝ կամընտիր Cloud սինխրոնացմամբ։",
      meta_og_title: "Secretary Support — Ժողովի ծառայության հաշվետվություններ",
      meta_og_desc: "S-21, S-88 և ամսական հաշվետվություններ ձեր ժողովի համար՝ Windows-ով և Android-ով։ Անվճար, աշխատում է նաև առանց ինտերնետի, երեք լեզվով։",

      skip: "Անցնել բովանդակությանը",
      brand_home: "Secretary Support — գլխավոր էջ",
      nav_main: "Հիմնական ընտրացանկ",
      nav_features: "Հնարավորություններ",
      nav_download: "Ներբեռնում",
      nav_start: "Սկսել",
      nav_faq: "Հարցեր",
      lang_label: "Լեզու",
      nav_cta: "Ներբեռնել",

      hero_eyebrow: "Ժողովի ծառայության հաշվետվություններ · Windows և Android",
      hero_title_1: "Ձեր ժողովի գրառումները՝",
      hero_title_2: "հանգիստ և կարգին։",
      hero_lede: "Secretary Support-ը պահում է S-21 անձնական հաշվետվությունները, S-88 հանդիպումների հաճախումը և ամսական ընդհանուրները բոլոր քարոզիչների համար՝ մեկ հանգիստ տեղում՝ ձեր համակարգչում և հեռախոսում, ինտերնետով կամ առանց դրա։",
      hero_dl_win: "Ներբեռնել Windows-ի համար",
      hero_dl_android: "Ներբեռնել Android-ի համար",
      hero_meta: "Անվճար · Ավտոմատ թարմացումներ · Windows 10/11 · Android 7+",
      facts_aria: "Կարևոր փաստեր",
      fact_1: "անձնական հաշվետվություններ",
      fact_2: "հաճախում",
      fact_3: "լեզու",

      mock_kicker: "S-21 · Ծառայության տարի 2026",
      mock_title: "Անձնական հաշվետվություններ",
      mock_saved: "Պահպանված",
      mock_col_publisher: "Քարոզիչ",
      mock_col_hours: "Ժամեր",
      mock_col_studies: "Ուսումնասիր.",
      mock_a1: "ԱՀ",
      mock_p1: "Ա. Հակոբյան",
      mock_a2: "ՄՊ",
      mock_p2: "Մ. Պետրոսյան",
      mock_a3: "ԼԳ",
      mock_p3: "Լ. Գրիգորյան",
      mock_a4: "ՍԱ",
      mock_p4: "Ս. Ավետիսյան",
      mock_total_label: "Սեպտեմբերի ընդհանուր",
      mock_total_value: "235 ժ · 14 ուսումնասիրություն",
      mock_sample: "Օրինակելի տվյալներ",
      float_att_label: "S-88 · Շաբաթ 3",
      float_att_value: "118 <small>կեսշաբաթյա</small> · 132 <small>հանգստյան</small>",
      float_sync: "Սինխրոնացված է",

      feat_eyebrow: "Հնարավորություններ",
      feat_title: "Այն ամենը, ինչ պետք է հաշվառման սեղանին",
      feat_sub: "Ամբողջ ծառայության տարին մեկ համակարգում՝ մուտքագրվում է մեկ անգամ, ամփոփվում է ամենուր, արտահանվում է, երբ թուղթ է պետք։",
      f1_title: "S-21 անձնական հաշվետվություններ",
      f1_text: "Ամիս առ ամիս գրանցում յուրաքանչյուր քարոզչի համար՝ տարեկան ամփոփմամբ, որը պատրաստ է PDF-ով արտահանելու։",
      f2_title: "Ամսական տվյալներ",
      f2_text: "Մեկ աղյուսակ սեպտեմբեր–օգոստոս ծառայության տարվա համար։ Մուտքագրեք ամիսը մեկ անգամ, և ընդհանուրները կհաշվարկվեն ինքնաբերաբար։",
      f3_title: "S-88 հանդիպումների հաճախում",
      f3_text: "Կեսշաբաթյա և հանգստյան օրերի հաճախումը յուրաքանչյուր շաբաթ՝ ավտոմատ հաշվարկված միջիններով ու ընդհանուրներով։",
      f4_title: "Ընդհանուր հաշվետվություն",
      f4_text: "Ամսական ընդհանուրներ քարոզիչների, ռահվիրաների, ժամերի և ուսումնասիրությունների համար՝ ամբողջ ժողովը մեկ հայացքով։",
      f5_title: "Հաշվետվությունների փոստարկղ",
      f5_text: "Ուղարկեք ամսվա հաշվետվությունների փաթեթը մի քանի սեղմումով և ստուգեք ստացված փաթեթները մեկ տեղում։",
      f6_title: "Նախ՝ օֆլայն, Cloud-ը՝ ըստ ցանկության",
      f6_text: "Ամեն ինչ պահվում է սարքում։ Մուտք գործեք՝ գրառումները ձեր համակարգչի, հեռախոսի և պլանշետի միջև սինխրոնացնելու համար։",
      band_title: "Այն լեզվով, որով աշխատում եք",
      band_text: "Ընտրացանկերը, ձևաթղթերը և արտահանված փաստաթղթերը՝ բոլոր երեք լեզուներով։",

      dl_eyebrow: "Ներբեռնում",
      dl_title: "Ընտրեք ձեր սարքը",
      dl_sub: "Երկու տարբերակներն օգտագործում են նույն գրառումները և նույն հաշիվը։ Տեղադրեք ձեր բոլոր սարքերում՝ ըստ անհրաժեշտության։",
      win_title: "Windows համակարգիչ",
      win_sub: "Windows 10 կամ 11 · 64-բիթ",
      win_text: "Փոքր տեղադրիչը ինքն է ներբեռնում վերջին տարբերակը, տեղադրում այն ձեր օգտատիրոջ հաշվի տակ և ավելացնում աշխատասեղանի դյուրանցում։ Ադմինիստրատորի իրավունքներ պետք չեն՝ գործարկեք այն և մեկ անգամ մուտք գործեք։",
      win_btn: "Ներբեռնել Windows-ի համար",
      win_foot: "Տեղադրում է վերջին տարբերակը · առանց ադմինի իրավունքների · դյուրանցում աշխատասեղանին",
      and_title: "Android",
      and_sub: "Android 7.0 կամ ավելի նոր",
      and_text: "Ներբեռնեք APK ֆայլը և բացեք այն։ Android-ը կհարցնի՝ թույլատրե՞լ տեղադրում այս կայքից՝ հաստատեք մեկ անգամ, և հավելվածը պատրաստ է։",
      and_btn: "Ներբեռնել Android-ի համար",
      and_foot: "Մոտ 96 ՄԲ · Android-ը հարցնում է նախքան տեղադրելը",
      dl_note_1: "Ներբեռնումները մատուցվում են",
      dl_note_2: "-ից։ Եթե Secretary Support-ն արդեն տեղադրված է, այն ինքն է առաջարկի նոր տարբերակը՝ նորից ներբեռնեք միայն նոր սարքի համար։",

      start_eyebrow: "Սկսել",
      start_title: "Երեք քայլ մինչև առաջին հաշվետվությունը",
      s1_title: "Ներբեռնեք և բացեք",
      s1_text: "Windows-ում գործարկեք MinistryDeskSetup.exe-ն՝ այն կտեղադրի հավելվածը և կավելացնի դյուրանցում աշխատասեղանին։ Android-ում բացեք APK-ն։ Ոչինչ այլ պետք չէ։",
      s2_title: "Մուտք գործեք կամ մնացեք տեղական ռեժիմում",
      s2_text: "Ստեղծեք հաշիվ՝ սարքերի միջև սինխրոնացնելու համար, կամ ընտրեք «Շարունակել առանց մուտքի»՝ ամեն ինչ մեկ սարքում պահելու համար։",
      s3_title: "Միացեք ձեր ժողովին",
      s3_text: "Մուտքագրեք ձեր ժողովի համակարգողից ստացած հրավերի կոդը, և ձեր քարոզիչները կհայտնվեն այնտեղ՝ պատրաստ առաջին ամսվա համար։",

      faq_eyebrow: "Հարցեր",
      faq_title: "Լավ է իմանալ",
      faq_sub_1: "Այլ հարցե՞ր ունեք։ Գրեք՝",
      q1: "Secretary Support-ը անվճա՞ր է։",
      a1: "Այո։ Հավելվածը, թարմացումները և ձեր ժողովի Cloud սինխրոնացումը անվճար են։",
      q2: "Աշխատո՞ւմ է առանց ինտերնետի։",
      a2: "Այո։ Գրառումները նախ պահվում են սարքում, այնպես որ ամսվա տվյալները կարող եք մուտքագրել ցանկացած վայրում։ Կապը վերականգնվելիս սինխրոնացված ժողովները թարմացվում են ավտոմատ։",
      q3: "Որտե՞ղ են պահվում իմ տվյալները։",
      a3: "Ձեր սարքում՝ Secretary Support-ի սեփական տվյալների բազայում։ Եթե մուտք գործեք, ձեր ժողովի գրառումները նաև սինխրոնացվում են ձեր հաշվի միջոցով, որպեսզի համակարգիչն ու հեռախոսը միշտ համահունչ մնան։",
      q4: "Ինչպե՞ս են աշխատում թարմացումները։",
      a4: "Երկու հավելվածներն էլ գործարկվելիս ստուգում են նոր տարբերակը և առաջարկում են «Թարմացնել հիմա / Ավելի ուշ» ընտրությունը։ Ոչինչ չի փոխարինվում առանց ձեր հաստատման, և յուրաքանչյուր ներբեռնում ստուգվում է նախքան տեղադրվելը։ Տեղադրիչը պետք է միայն մեկ անգամ՝ դրանից հետո հավելվածն ինքն է իրեն թարմացնում։",
      q5: "Կարո՞ղ են այլ օգնականներ օգտվել նույն ժողովից։",
      a5: "Այո։ Յուրաքանչյուր օգնական ստեղծում է իր հաշիվը և միանում ժողովի հրավերի կոդով, այնպես որ գրառումները մնում են ընդհանուր՝ առանց գաղտնաբառեր կիսելու։",
      q6: "Ո՞ր սարքերն են աջակցվում։",
      a6: "Windows 10 և 11 (64-բիթ)՝ համակարգչային հավելվածի համար, և Android 7.0 կամ ավելի նոր՝ հեռախոսների ու պլանշետների համար։",

      footer_nav: "Ստորագիր",
      footer_features: "Հնարավորություններ",
      footer_download: "Ներբեռնում",
      footer_faq: "Հարցեր",
      footer_notes: "Թողարկումներ",
      footer_contact: "Կապ",
      footer_copy: "© 2026 Secretary Support · MinistryDesk"
    }
  };

  function setMeta(attr, key, value) {
    var el = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (el) el.setAttribute("content", value);
  }

  function applyLanguage(lang) {
    if (!STRINGS[lang]) lang = "en";
    var dict = STRINGS[lang];

    document.documentElement.lang = lang;
    document.title = dict.meta_title;
    setMeta("name", "description", dict.meta_desc);
    setMeta("property", "og:title", dict.meta_og_title);
    setMeta("property", "og:description", dict.meta_og_desc);
    setMeta("name", "twitter:title", dict.meta_og_title);
    setMeta("name", "twitter:description", dict.meta_og_desc);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    try {
      localStorage.setItem("ss-lang", lang);
    } catch (e) { /* storage unavailable */ }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  var saved = null;
  try {
    saved = localStorage.getItem("ss-lang");
  } catch (e) { /* storage unavailable */ }

  var param = null;
  try {
    param = new URLSearchParams(window.location.search).get("lang");
  } catch (e) { /* no URLSearchParams */ }

  var nav = (navigator.language || "en").toLowerCase();
  var initial = (param === "hy" || param === "en")
    ? param
    : (saved === "hy" || saved === "en")
      ? saved
      : (nav.indexOf("hy") === 0 ? "hy" : "en");

  applyLanguage(initial);
})();
