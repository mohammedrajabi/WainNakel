// قائمة المطاعم الأساسية. هذي اللي تطلع لأي أحد يفتح الموقع أول مرة.
// عدّلها من GitHub مباشرة (زر القلم ✏️) وبعد الحفظ تتحدث الصفحة خلال دقيقة أو دقيقتين.
//
// معنى الحقول:
//   name      اسم المطعم
//   cuisine   نوع الأكل، واحد مثل "grill" أو أكثر مثل ["shawarma", "grill"]: burger برغر وسندويتشات | grill مشويات | local عيش | shawarma شاورما وملغوم
//             italian إيطالي | seafood بحري | jbood كبدة | broasted بروستد | pastries معجنات وفطاير
//   price     السعر: 1 رخيص | 2 متوسط | 3 غالي
//   distance  المسافة: near قريب | mid متوسط | far بعيد
//   services  وش يقدم: "dine" جلسة، "takeaway" سفري، "delivery" توصيل
//   vibes     الطابع: "light" خفيف، "heavy" دسم، "new" جديد
//   mapUrl    رابط الخريطة (اختياري، لازم يبدأ بـ https://)
//   image     صورة المطعم (اختياري): إما رابط يبدأ بـ https://
//             أو صورة ترفعها في مجلد images على GitHub وتكتب مسارها، مثل "images/qalali.jpg"

window.RESTAURANTS = [
  { name: "بوابة قلالي", cuisine: ["grill", "local"], price: 2, distance: "near", services: ["dine"], vibes: ["heavy", "light"], image: "images/qalali.webp" },
  { name: "الشاطئ الأزرق", cuisine: ["shawarma", "grill"], price: 1, distance: "near", services: ["dine", "takeaway", "delivery"], vibes: ["heavy"], image: "images/blue-beach.webp" },
  { name: "البيت الأبيض", cuisine: ["shawarma", "grill"], price: 1, distance: "near", services: ["takeaway", "delivery"], vibes: ["heavy"], image: "images/white-house.webp" },
  { name: "ديار الحد", cuisine: ["grill", "shawarma", "pastries", "burger"], price: 2, distance: "near", services: ["dine", "takeaway", "delivery"], vibes: ["heavy"], image: "images/diyar-hidd.png" },
  { name: "أم شجر", cuisine: ["burger", "grill", "shawarma"], price: 1, distance: "mid", services: ["takeaway", "delivery"], vibes: ["heavy"], image: "images/um-alshagar.png" },
];
