// قائمة المطاعم الأساسية. هذي اللي تطلع لأي أحد يفتح الموقع أول مرة.
// عدّلها من GitHub مباشرة (زر القلم ✏️) وبعد الحفظ تتحدث الصفحة خلال دقيقة أو دقيقتين.
//
// معنى الحقول:
//   name      اسم المطعم
//   cuisine   نوع الأكل: burger برغر وسندويتشات | grill مشويات | local عيش | shawarma شاورما وملغوم
//             italian إيطالي | seafood بحري | jbood جبود أو كبدة | broasted بروستد
//   price     السعر: 1 رخيص | 2 متوسط | 3 غالي
//   distance  المسافة: near قريب | mid متوسط | far بعيد
//   services  وش يقدم: "dine" جلسة، "takeaway" سفري، "delivery" توصيل
//   maxGroup  أكبر عدد تكفيه الجلسة
//   vibes     الطابع: "light" خفيف، "heavy" دسم، "new" جديد
//   mapUrl    رابط الخريطة (اختياري، لازم يبدأ بـ https://)
//   image     صورة المطعم (اختياري): إما رابط يبدأ بـ https://
//             أو صورة ترفعها في مجلد images على GitHub وتكتب مسارها، مثل "images/qalali.jpg"

window.RESTAURANTS = [
  { name: "بوابة قلالي", cuisine: "grill", price: 2, distance: "near", services: ["dine"], maxGroup: 15, vibes: ["heavy", "light"], image: "images/qalali.webp" },
];
