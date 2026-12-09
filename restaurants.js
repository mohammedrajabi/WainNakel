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
//   aka       أسماء ثانية للبحث (اختياري)، مثل الاسم بالإنجليزي: ["Chicket"]
//   mapUrl    رابط الخريطة (اختياري، لازم يبدأ بـ https://)
//   image     صورة المطعم (اختياري): إما رابط يبدأ بـ https://
//             أو صورة ترفعها في مجلد images على GitHub وتكتب مسارها، مثل "images/qalali.jpg"

window.RESTAURANTS = [
  { name: "بوابة قلالي", cuisine: ["grill", "local"], price: 2, distance: "near", services: ["dine"], vibes: ["heavy", "light"], image: "images/qalali.webp" },
  { name: "الشاطئ الأزرق", cuisine: ["shawarma", "grill"], price: 1, distance: "near", services: ["dine", "takeaway", "delivery"], vibes: ["heavy"], image: "images/blue-beach.webp" },
  { name: "البيت الأبيض", cuisine: ["shawarma", "grill"], price: 1, distance: "near", services: ["takeaway", "delivery"], vibes: ["heavy"], image: "images/white-house.webp" },
  { name: "ديار الحد", cuisine: ["grill", "shawarma", "pastries", "burger", "italian"], price: 2, distance: "near", services: ["dine", "takeaway", "delivery"], vibes: ["heavy"], image: "images/diyar-hidd.png" },
  { name: "أم شجر", cuisine: ["burger", "grill", "shawarma"], price: 1, distance: "mid", services: ["takeaway", "delivery"], vibes: ["heavy"], image: "images/um-alshagar.png" },
  { name: "معجنات آدم", aka: ["Adam Pastries"], cuisine: ["shawarma", "pastries", "broasted", "italian"], price: 2, distance: "near", services: ["takeaway", "delivery"], vibes: ["heavy"], image: "images/adam-pastries.png" },
  { name: "تشيكيت", aka: ["Chicket"], cuisine: ["burger", "broasted"], price: 2, distance: "near", services: ["dine", "takeaway", "delivery"], vibes: ["heavy"], image: "images/chicket.png" },
  { name: "تويسترلاند", aka: ["Twister Land"], cuisine: ["burger", "broasted"], price: 1, distance: "near", services: ["takeaway", "delivery"], vibes: ["heavy"], image: "images/twisterland.png" },
  { name: "اللبناني", aka: ["Lebanese", "المطعم اللبناني"], cuisine: ["burger", "grill", "local", "shawarma", "italian", "seafood", "broasted", "pastries"], price: 3, distance: "mid", services: ["dine", "takeaway", "delivery"], vibes: ["new"], image: "images/lebanese.png" },
  { name: "الرومانسية", aka: ["Al Romansiah"], cuisine: ["local"], price: 2, distance: "near", services: ["dine", "takeaway", "delivery"], vibes: ["heavy"], image: "images/alromansiah.png" },
  { name: "زاوية قوس المطر", aka: ["Zawiyat Qaws Al Matar"], cuisine: ["shawarma", "burger"], price: 2, distance: "near", services: ["takeaway", "delivery"], vibes: ["heavy"], image: "images/qaws-almatar.png" },
];
