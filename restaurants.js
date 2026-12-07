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
  { name: "بوابة قلالي", cuisine: "grill", price: 2, distance: "near", services: ["dine"], maxGroup: 15, vibes: ["heavy", "light"] },
];
