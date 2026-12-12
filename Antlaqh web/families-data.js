/* =========================================================
   ✏️ هذا الملف الوحيد اللي تعدلين فيه
   ========================================================= */

/* ---------- 1) الأقسام ----------
   الشكل:  مفتاح: "اسم القسم",
   المفتاح بالإنجليزي بدون مسافات، واسم القسم هو اللي يظهر للزوار.
   لإضافة قسم جديد: أضيفي سطر جديد (لا تنسين الفاصلة , في آخر السطر). */
const CATEGORIES = {
  projects: "مشاريع وتصاميم",
  sweets:   "حلويات ومعجنات",
  flowers:  "ورد وهدايا",
  sewing:   "خياطة و صناعات يدوية",
  skincare: "منتجات العناية بالبشرة",

};

/* ---------- 2) المتاجر ----------
   انسخي أي كتلة من { إلى }, والصقيها بعدها وغيّري الكلام.

   name   = اسم المتجر
   handle = اسم الحساب (اختياري، اتركيه "" إذا ما تبينه)
   cat    = مفتاح القسم من الأعلى (مثل flowers)
   desc   = الوصف
   link   = رابط زر "زيارة المتجر"
   images = الصور والفيديوهات، حطيها كلها هنا بأي ترتيب.
            الفيديوهات (mp4 أو mov) تتعرف تلقائيًا وتظهر كفيديو.
   tags   = كلمات تساعد البحث (اختياري)                     */
const FAMILIES = [
  {
    name: "تصاميم بلومي",
    handle: "bloomy designs",
    cat: "projects",
    desc: "مو مجرد تصاميم… عالم من الإبداع والتقنية! ✨ من فيديوهات وأنيميشن بالذكاء الاصطناعي، وتصميم وتطوير المواقع الإلكترونية، والألعاب والأنشطة التفاعلية، وتجارب الواقع المعزز (AR) والقصص التفاعلية (H5P)، إلى العروض التقديمية الاحترافية، وبكجات التخرج والسينورز المتكاملة (عروض، ألعاب، إعلانات، توزيعات وملفات)، نحوّل أفكارك إلى أعمال تخطف الأنظار! 💗\n\n💌 وعندك فكرة مختلفة؟ مهما كانت فكرتك، شاركينا إياها وخلّي علينا نحوّلها إلى واقع بلمسة إبداعية تميزك! ✨\n\nتواصلي معنا الآن!",
    link: "https://api.whatsapp.com/send?phone=9660500838531",
    images: [
  "photos/bloomy store photos/675416612_1792429185320009.mp4", // 1  video
  "photos/bloomy store photos/01.jpeg",                       // 2  بالوعي نحمي وطننا
  "photos/bloomy store photos/07.jpeg",                       // 3  Guess the Seniors
  "photos/bloomy store photos/09.jpeg",                       // 4  كيف يؤثر تلوث الهواء علينا؟
  "photos/bloomy store photos/bloomy_video_2_13s.mp4",        // 5  video
  "photos/bloomy store photos/03.jpeg",                       // 6  سؤال فكري وناقشي
  "photos/bloomy store photos/05.jpeg",                       // 7  أسبوع يتجاوز حدود الأرض
  "photos/bloomy store photos/02.jpeg",                       // 8  أهداف الدرس
  "photos/bloomy store photos/08.jpeg",                       // 9  معًا نحو هواء أنقى
  "photos/bloomy store photos/06.jpeg"                        // 10 كون أكبر مما نتخيل
],
  },
  {
    name: "كوكيز سارونه",
    handle: "Cooki_saroona89",
    cat: "sweets",
    desc:"أنواع الكوكيز",
    link: "https://www.instagram.com/cooki_saroona89?stkn=MWt0aHBldnMwazYyZA%3D%3D&utm_source=qr",
    images: ["photos/saroona/1saroona.jpeg", "photos/saroona/2saroona.jpeg", "photos/saroona/3saroona.mp4", "photos/saroona/4saroona.mp4"],
    tags: ["اكل", "كوكيز", "حلويات"]
  },
  {
    name: "حلاويز",
    handle: "Halawiz",
    cat: "sweets",
    desc: `أهلًا بكم في متجري «حلاويز» 🤎

  متجري يقدم تشكيلة لذيذة ومتنوعة من الحلويات، مثل الكوكيز الميني، والكوكيز الكلاسيك، وكوكيز دبل شوكولاتة،وبودنق الكوكيز， وكعكة الكوكيز بأشكالها المختلفة مثل القلب والدائرة， بالإضافة إلى حلا ترافل مانجو وكيكة دولتشي. 🍪🍰✨`,
    link: "https://www.instagram.com/halawiz.sa/",
    images: ["photos/Halawiz/1hala.jpeg", "photos/Halawiz/2hala.jpeg", "photos/Halawiz/3hala.jpeg", "photos/Halawiz/4hala.jpeg", "photos/Halawiz/5hala.jpeg"],
    tags: ["اكل", "كوكيز", "حلويات"]
  },
  {
    name: "متجر صناعة الصابون والسكراب والكريمات",
    handle: "hayafahadsosorakan@gmail.com",
    cat: "skincare",
    desc: "صابون وسكراب وكريم ترطيب" ,
    link: "https://api.whatsapp.com/send?phone=9660508863120",
    images: ["photos/idk/1d.jpeg", "photos/idk/2d.jpeg", "photos/idk/4d.jpeg", "photos/idk/5d.jpeg", "photos/idk/6d.jpeg"],
    tags: ["بشرة", "منتجات العناية بالبشرة"]
  },
  {
    name: "جوجو كاندي",
    handle: "JoJo candy",
    cat: "sweets",
    desc: `فخامة تُصنع بحب.. وطعمٌ يُقدّم طازجاً كل يوم ✨🍰
نبتكر لكم أرقى الحلويات بمكونات طازجة وفاخرة، لنتشارك معكم أسرار اللذة في كل قطعة .`,
    link: "https://api.whatsapp.com/send?phone=9660501823741",
    images: ["photos/jojo/1j.jpeg", "photos/jojo/2j.jpeg", "photos/jojo/3j.jpeg", "photos/jojo/4j.jpeg", "photos/jojo/5j.jpeg", "photos/jojo/6j.jpeg"],
    tags: ["اكل", "كوكيز", "حلويات"]
  },
  {
    name: "نورة | رسامة",
    handle: "ART BY NORAH",
    cat: "projects",
    desc: "شغلها يتمركز حول فنونها بالرسم خصوصًا الرقمي او الطباعه، مثل كروت دعوات الزواج وغيرها من مناسبات",
    link: "https://www.tiktok.com/@artbynorah9?_r=1&_t=ZS-9ATGHdM6vIu",
    images: ["photos/norah/n1.jpeg", "photos/norah/n2.jpeg", "photos/norah/n3.jpeg", "photos/norah/n4.jpeg", "photos/norah/n5.jpeg"],
    tags: ["تصاميم", "مشاريع"]
  },
  {
    name: "متجر سعاد",
    handle: "Suad.store15",
    cat: "sewing",
    desc: "فن الكروشيه وتشكيل الشمع وتصميم الجورنال",
    link: "https://api.whatsapp.com/send?phone=9660506098383",
    images: ["photos/suad/1s.jpeg", "photos/suad/2s.jpeg", "photos/suad/3s.jpeg", "photos/suad/4s.jpeg", "photos/suad/5s.jpeg"],
    tags: ["صناعة", "خياطة", "كروشيه"]
  },
  {
    name: "سايوري ارت🎨",
    handle: "🎨Sayori Art",
    cat: "sewing",
    desc: "صنع ورسم فواصل كتب مخصوصه لأجلك بكل حب💗",
    link: "https://www.instagram.com/sa.y0rii?obrf=dWs5dmxjaWI3cXF1",
    images: ["photos/sayori/7y.jpeg", "photos/sayori/2y.jpeg", "photos/sayori/3y.jpeg", "photos/sayori/1y.jpg", "photos/sayori/5y.jpeg","photos/sayori/4y.jpeg", "photos/sayori/6y.jpeg"],
    tags: ["صناعة", "رسم", "فواصل كتب"]
  },
  {
    name: "لمسة إبداع",
    handle: "Creative Touch",
    cat: "projects",
    desc: "يقدم متجر لمسة إبداع خدمات تعليمية وتصميمية متنوعة للطالبات، تشمل تصميم العروض التقديمية، وإعداد البحوث والتقارير، وتنسيق المشاريع المدرسية، وتصميم الخرائط المفاهيمية والملخصات وأوراق العمل، وتجهيز ملفات الإنجاز بأسلوب إبداعي ومنظم، مع الاهتمام بجودة التصميم ووضوح المحتوى وتلبية احتياجات الطالبات",
    link: "https://api.whatsapp.com/send?phone=9660559984366",
    images: ["photos/creativetouch/1je.jpeg", "photos/creativetouch/10je.jpeg", "photos/creativetouch/3je.jpeg", "photos/creativetouch/4je.jpeg", "photos/creativetouch/5je.jpeg", "photos/creativetouch/6je.jpeg", "photos/creativetouch/7je.jpeg", "photos/creativetouch/8je.jpeg", "photos/creativetouch/9je.jpeg", "photos/creativetouch/2je.jpeg"],
    tags: ["تصاميم", "مشاريع", "خدمات تعليمية"]
  },
  {
    name: "لمسة قطيفة",
    handle: "velvetouch.sa",
    cat: "sewing",
    desc: " نحوّل أفكارك لتفاصيل ناعمة وفخمة تعكس ذوقك وتخلي إبداعك يبان بشكل مختلف وجميل .",
    link: "https://www.tiktok.com/@velvetouch.sa",
    images: ["photos/lmsah/1lm.jpeg", "photos/lmsah/2lm.jpeg", "photos/lmsah/3lm.jpeg", "photos/lmsah/4lm.jpeg", "photos/lmsah/5lm.jpeg","photos/lmsah/6lm.jpeg", "photos/lmsah/7lm.jpeg", "photos/lmsah/8lm.jpeg", "photos/lmsah/9lm.jpeg", "photos/lmsah/10lm.jpeg"],
    tags: ["صناعة", "خياطة", "كروشيه"]
  },
  {
    name: "سويت كوين",
    handle: "Sweatcoin",
    cat: "sweets",
    desc: "دفء السينابون... وطراوة الكوكيز. عملة السعادة اليومية.",
    link: "https://api.whatsapp.com/send?phone=9660553787447",
    images: ["photos/sweatcoin/sw1.jpeg", "photos/sweatcoin/sw2.jpeg", "photos/sweatcoin/sw3.jpeg", "photos/sweatcoin/sw4.jpeg"],
    tags: ["اكل", "كوكيز", "حلويات"]
  },
  {
    name: "",
    handle: "",
    cat: "skincare",
    desc: "(دلكة سودانية)عبارة عن مقشر بشرة من مكونات طبيعية",
    link: "https://api.whatsapp.com/send?phone=9660578284058",
    images: ["photos/dlkh/dl1.jpg", "photos/dlkh/dl2.jpg", "photos/dlkh/dl3.jpg", "photos/dlkh/dl4.jpg"],
    tags: ["بشرة", "منتجات العناية بالبشرة"]
  }
];
