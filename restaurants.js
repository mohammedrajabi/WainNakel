// قائمة المطاعم الأساسية. هذي اللي تطلع لأي أحد يفتح الموقع أول مرة.
// عدّلها من GitHub مباشرة (زر القلم ✏️) وبعد الحفظ تتحدث الصفحة خلال دقيقة أو دقيقتين.
//
// معنى الحقول:
//   name      اسم المطعم
//   cuisine   نوع الأكل: burger برغر | grill مشويات | local شعبي | asian آسيوي
//             italian إيطالي | seafood بحري | indian هندي | lebanese لبناني
//   price     السعر: 1 رخيص | 2 متوسط | 3 غالي
//   distance  المسافة: near قريب | mid متوسط | far بعيد
//   services  وش يقدم: "dine" جلسة، "takeaway" سفري، "delivery" توصيل
//   maxGroup  أكبر عدد تكفيه الجلسة
//   vibes     الطابع: "light" خفيف، "heavy" دسم، "safe" مضمون، "new" جديد
//   mapUrl    رابط الخريطة (اختياري، لازم يبدأ بـ https://)

window.RESTAURANTS = [
  { name: "مشويات الديرة", cuisine: "grill", price: 2, distance: "near", services: ["dine", "takeaway", "delivery"], maxGroup: 15, vibes: ["heavy", "safe"] },
  { name: "برغر الحارة", cuisine: "burger", price: 2, distance: "near", services: ["dine", "takeaway", "delivery"], maxGroup: 8, vibes: ["heavy"] },
  { name: "مطبخ الوالدة", cuisine: "local", price: 1, distance: "mid", services: ["dine", "takeaway"], maxGroup: 20, vibes: ["heavy", "safe"] },
  { name: "سوشي زن", cuisine: "asian", price: 3, distance: "far", services: ["dine", "delivery"], maxGroup: 6, vibes: ["light", "new"] },
  { name: "بيتزا نابولي", cuisine: "italian", price: 2, distance: "mid", services: ["dine", "takeaway", "delivery"], maxGroup: 10, vibes: ["safe"] },
  { name: "صيادية البحر", cuisine: "seafood", price: 3, distance: "far", services: ["dine"], maxGroup: 25, vibes: ["new"] },
  { name: "تكة ماسالا", cuisine: "indian", price: 1, distance: "near", services: ["takeaway", "delivery"], maxGroup: 4, vibes: ["heavy"] },
  { name: "زعتر وزيت", cuisine: "lebanese", price: 1, distance: "near", services: ["dine", "takeaway"], maxGroup: 6, vibes: ["light", "safe"] },
];
