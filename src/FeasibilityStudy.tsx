import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';

interface ReportProps {
  onBack: () => void;
}

export default function FeasibilityStudy({ onBack }: ReportProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-gray-900 text-gray-300 p-6 font-sans"
      dir="rtl"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header / Back Button */}
        <div className="flex items-center justify-between mb-8 sticky top-0 bg-gray-900/95 backdrop-blur-sm py-4 z-20 border-b border-gray-800">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-neon-green hover:text-white transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span className="font-bold">العودة للرئيسية</span>
          </button>
          <FileText className="w-6 h-6 text-gray-500" />
        </div>

        {/* Content */}
        <div className="space-y-12 pb-20">
          {/* Title Section */}
          <header className="text-center space-y-4 border-b border-gray-800 pb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              دراسة جدوى استراتيجية: مشروع <span className="text-neon-green">"محصول"</span> (Mahsol)
            </h1>
            <p className="text-xl text-gray-400 font-medium">
              التطويع التكنولوجي لخدمة الأمن الغذائي وتمكين صغار المزارعين
            </p>
          </header>

          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">1</span>
              الملخص التنفيذي (Executive Summary)
            </h2>
            <p className="leading-relaxed text-lg">
              "محصول" هو منصة زراعية رقمية متكاملة مدعومة بالذكاء الاصطناعي، تهدف إلى رقمنة قطاع الزراعة التقليدي وتمكين صغار المزارعين (وبخاصة كبار السن). يحل المشروع ثلاث مشاكل جذرية: تأخر اكتشاف الآفات الزراعية، هدر المياه بسبب الري العشوائي، وضياع أرباح المزارعين بسبب جشع الوسطاء. يعتمد المشروع على نموذج عمل مبتكر (B2B2C) يتيح التطبيق الأساسي مجاناً للمزارعين لضمان الانتشار الواسع وتكوين قاعدة بيانات ضخمة، بينما يحقق إيراداته الاستراتيجية من خلال اشتراكات الشركات، عمولات المبيعات المباشرة، وتحليل البيانات الزراعية المجمعة.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">2</span>
              تحليل المشكلة: "ثالوث الخسارة" (The Problem)
            </h2>
            <p className="leading-relaxed text-lg mb-4">
              يواجه صغار المزارعين في منطقتنا، وتحديداً مزارعي المحاصيل الاستراتيجية كالزيتون، تحديات تدمر استدامتهم الاقتصادية:
            </p>
            <ul className="space-y-4 list-none mr-4">
              <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-neon-green before:text-xl">
                <strong className="text-white">العمى التشخيصي:</strong> تأخر اكتشاف الأمراض والآفات الزراعية يؤدي إلى خسارة أجزاء كبيرة من المحصول قبل بدء العلاج.
              </li>
              <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-neon-green before:text-xl">
                <strong className="text-white">هدر الموارد المائية:</strong> غياب البيانات المناخية الدقيقة يدفع المزارع لري محاصيله بشكل عشوائي، مما يستهلك المياه الجوفية ويضر بجودة الثمار.
              </li>
              <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-neon-green before:text-xl">
                <strong className="text-white">الاحتكار وجشع الوسطاء:</strong> يضطر المزارع لبيع محصوله بأسعار زهيدة لوسطاء النقل والتجار، والذين يقومون بدورهم بمضاعفة السعر للمصانع والمستهلك النهائي.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">3</span>
              الحل والميزات التقنية (The Solution & Features)
            </h2>
            <p className="leading-relaxed text-lg">
              تم تصميم "محصول" بواجهة مستخدم ميسّرة (Accessible UI/UX) خالية من التعقيد، تعتمد على أزرار اختيار ضخمة (بدل الكتابة)، وألوان مريحة، لضمان تبني التكنولوجيا من قبل المزارعين كبار السن.
            </p>
            
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 mt-4">
              <h3 className="text-xl font-bold text-neon-green mb-4">أ. ميزات النموذج الأولي (MVP) المتوفرة حالياً:</h3>
              <ul className="space-y-4 list-none">
                <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-white before:text-xl">
                  <strong className="text-white">عدسة محصول (AI Crop Doctor):</strong> تشخيص فوري للأمراض عبر كاميرا الهاتف. لا يكتفي النظام باقتراح العلاج، بل يوضح "التكلفة المالية للخسارة" في حال تجاهل المرض، مع تفعيل ميزة "الناطق الصوتي" (Text-to-Speech) لقراءة النص للمزارع المسن.
                </li>
                <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-white before:text-xl">
                  <strong className="text-white">حاسبة العطش (Smart Irrigation):</strong> نظام ري يسحب بيانات الطقس تلقائياً عبر (GPS & Weather API) ويوجه المزارع بالكمية الدقيقة للري باللترات، مستبدلاً الإدخال اليدوي المعقد بأزرار بسيطة.
                </li>
                <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-white before:text-xl">
                  <strong className="text-white">سجل المزرعة واللمسة البشرية:</strong> حفظ الفحوصات محلياً على هاتف المزارع (Local Storage)، مع وجود زر للاتصال بمهندس زراعي بشري عبر WhatsApp لتعزيز الثقة في نتائج الذكاء الاصطناعي.
                </li>
              </ul>
            </div>

            <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700/50 mt-4">
              <h3 className="text-xl font-bold text-neon-green mb-4">ب. الميزات المستقبلية (الرؤية التقنية):</h3>
              <ul className="space-y-4 list-none">
                <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-white before:text-xl">
                  <strong className="text-white">رادار المجتمع (Community Radar):</strong> نظام إنذار مبكر يعتمد على تحليل بيانات المستخدمين لتحذير المزارعين في نفس المنطقة جغرافياً من اقتراب آفة معينة.
                </li>
                <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-white before:text-xl">
                  <strong className="text-white">الذكاء الاصطناعي الطرفي (Offline Edge AI):</strong> تشغيل نماذج الذكاء الاصطناعي محلياً على الهواتف لخدمة المناطق الريفية التي تفتقر لتغطية الإنترنت.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">4</span>
              نموذج العمل والاستدامة المالية (Business Model & Monetization)
            </h2>
            <p className="leading-relaxed text-lg">
              لضمان التوسع السريع وتكوين حاجز تنافسي، تطبيق "محصول" مجاني بالكامل وبدون حدود للاستخدام للمزارع الصغير. تعتمد الإيرادات على ثلاثة روافد أساسية:
            </p>
            <ol className="space-y-4 list-decimal list-inside marker:text-neon-green marker:font-bold">
              <li className="pl-2">
                <strong className="text-white">الاشتراكات الاحترافية للشركات (B2B Pro Subscriptions - High Ticket):</strong> نقدم للمصانع الكبرى، المطاعم، وتجار الجملة ميزة "التعاقد الآجل والوصول المبكر" (Forward Contracting). يوفر التطبيق للمشتركين خريطة حرارية للمزارع التي ستنضج محاصيلها قريباً، مما يتيح للشركات تأمين سلاسل إمدادها مسبقاً، ويضمن للمزارع بيع محصوله وهو لا يزال على الشجرة لتفادي الفاقد ما بعد الحصاد.
              </li>
              <li className="pl-2">
                <strong className="text-white">عمولات المتجر الإلكتروني (Marketplace Commissions):</strong> يعمل التطبيق كمنصة توفيق تلغي الوسيط التقليدي. يتم تحصيل نسبة عمولة (مثال: 5%) من المبيعات المباشرة للمحاصيل للشركات، وكذلك من مبيعات الأسمدة والمبيدات الموثوقة من الصيدليات الزراعية إلى المزارع. (تتم إدارة العمليات اللوجستية بين الأطراف لتقليل التكاليف التشغيلية للمنصة في بداياتها).
              </li>
              <li className="pl-2">
                <strong className="text-white">تحليلات البيانات (Data Monetization):</strong> بيع الرؤى التحليلية المجمعة (Aggregated Insights)، والتي لا تنتهك خصوصية الأفراد، للجهات الحكومية والشركات الاستشارية للتنبؤ بحجم الإنتاج الزراعي والمساهمة في رسم سياسات الأمن الغذائي.
              </li>
            </ol>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">5</span>
              الخطة المالية وتقدير التكاليف التقنية (Financial Plan & Cost Estimation)
            </h2>
            <p className="leading-relaxed text-lg">
              لضمان كفاءة الإنفاق (Burn Rate) وجذب المستثمرين، تم تقسيم الاستراتيجية التقنية إلى مسارين ماليين بناءً على أسعار السوق الحالية للخدمات السحابية:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="bg-gray-800 p-5 rounded-xl border-t-4 border-neon-green">
                <h3 className="text-lg font-bold text-white mb-3">المسار الأول (مرحلة الانطلاق وإثبات الجدوى MVP)</h3>
                <p className="text-sm text-gray-400 mb-3">الاعتماد على Google Gemini API - الدفع مقابل الاستخدام (Pay-as-you-go)</p>
                <ul className="space-y-2 text-sm">
                  <li>• تكلفة التدريب: 0 دولار (نموذج جاهز).</li>
                  <li>• تكلفة واجهة برمجة التطبيقات: 100-200 دولار/شهرياً.</li>
                  <li>• الاستضافة وقواعد البيانات: ~150 دولار/شهرياً.</li>
                  <li className="pt-2 border-t border-gray-700 font-bold text-neon-green">الخلاصة: صفر تكاليف تأسيسية، تشغيل ~400 دولار/شهر.</li>
                </ul>
              </div>

              <div className="bg-gray-800 p-5 rounded-xl border-t-4 border-blue-500">
                <h3 className="text-lg font-bold text-white mb-3">المسار الثاني (مرحلة التوسع والاستقلال التقني)</h3>
                <p className="text-sm text-gray-400 mb-3">تدريب نموذج خاص (Fine-tuning Llama 4) بعد التمويل الأولي</p>
                <ul className="space-y-2 text-sm">
                  <li>• التكاليف التأسيسية (CapEx): 10,000 - 15,000 دولار (تدريب + بيانات).</li>
                  <li>• المصاريف التشغيلية (OpEx): 1,500 - 2,500 دولار/شهرياً (خوادم مخصصة).</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">6</span>
              السوق المستهدف (Target Market)
            </h2>
            <ul className="space-y-4 list-none">
              <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-neon-green before:text-xl">
                <strong className="text-white">سوق الانطلاق (Go-to-Market):</strong> ليبيا (مدينة مسلاتة كنموذج رائد لمزارع الزيتون).
              </li>
              <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-neon-green before:text-xl">
                <strong className="text-white">التوسع الإقليمي:</strong> أسواق شمال إفريقيا والشرق الأوسط (MENA) نظراً للتشابه في المناخ الجاف والتحديات الزراعية والمجتمعية (مزارعين بسن 50+ عاماً).
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">7</span>
              الأثر الاجتماعي والبيئي (Impact & SDGs)
            </h2>
            <div className="grid gap-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-600 text-white font-bold p-2 rounded shrink-0">SDG 1&2</div>
                <div>
                  <strong className="text-white block">القضاء على الفقر والجوع</strong>
                  <span className="text-sm">حماية المحاصيل من التلف المبكر، وإلغاء جشع الوسطاء لرفع دخل المزارع بنسب تصل إلى 40%.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-cyan-500 text-white font-bold p-2 rounded shrink-0">SDG 6</div>
                <div>
                  <strong className="text-white block">المياه النظيفة والنظافة</strong>
                  <span className="text-sm">ترشيد استهلاك المياه الجوفية عبر خوارزميات الري الذكي الدقيقة.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-orange-500 text-white font-bold p-2 rounded shrink-0">SDG 12</div>
                <div>
                  <strong className="text-white block">الاستهلاك والإنتاج المسؤولان</strong>
                  <span className="text-sm">تنظيم استخدام المبيدات وتأمين سلاسل الإمداد للمصانع.</span>
                </div>
              </div>
            </div>
          </section>

          {/* Section 8 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">8</span>
              الميزة التنافسية (Competitive Advantage)
            </h2>
            <p className="leading-relaxed text-lg bg-gray-800/50 p-6 rounded-xl border-r-4 border-neon-green">
              على عكس منصات الزراعة الذكية باهظة الثمن التي تتطلب تركيب مستشعرات (IoT) معقدة في التربة، "محصول" يضع التكنولوجيا الخارقة في كاميرا هاتف بسيط يمتلكه كل مزارع. دمجنا للتقنية الميسّرة مع أقوى نماذج الذكاء الاصطناعي، وابتكارنا لنموذج "التعاقد الآجل" للمصانع، يخلق نظاماً بيئياً متكاملاً يصعب على المنافسين اختراقه.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
