import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';

interface ReportProps {
  onBack: () => void;
}

export default function ComprehensiveReport({ onBack }: ReportProps) {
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
              التقرير الشامل والتفصيلي: مشروع <span className="text-neon-green">"محصول"</span> (Mahsol)
            </h1>
            <p className="text-xl text-gray-400 font-medium">
              ثورة الذكاء الاصطناعي في قطاع الزراعة وتمكين صغار المزارعين
            </p>
            <div className="flex justify-center gap-4 text-sm text-gray-500 mt-2">
              <span>تاريخ الإعداد: 2026</span>
              <span>•</span>
              <span>مقدم لمسابقة: Hult Prize / المستثمرين المحتملين</span>
            </div>
          </header>

          {/* Chapter 1 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">1</span>
              الفصل الأول: الملخص التنفيذي والمقدمة (Executive Summary & Intro)
            </h2>
            <p className="leading-relaxed text-lg">
              في ظل التحديات المناخية المتصاعدة وأزمة الأمن الغذائي التي يشهدها العالم، وخاصة في منطقة الشرق الأوسط وشمال إفريقيا (MENA)، يقف صغار المزارعين في خط المواجهة الأول وهم مجردون من الأدوات التكنولوجية الحديثة. مشروع "محصول" لا يطرح مجرد تطبيق إلكتروني، بل يقدم "توأماً رقمياً" للمزارع البسيط. بنينا هذا المشروع على إدراك عميق بأن التكنولوجيا المعقدة لا تنجح في الحقول؛ لذلك طوعنا أعقد نماذج الذكاء الاصطناعي (AI) وخبأناها خلف واجهة مستخدم (UI) في غاية البساطة، لتناسب مزارعاً يتجاوز عمره الستين عاماً. يهدف المشروع إلى رقمنة الزراعة، القضاء على الفاقد من المحاصيل، ترشيد استهلاك المياه، وربط المزارع مباشرة بأسواق الجملة للقضاء على جشع الوسطاء.
            </p>
          </section>

          {/* Chapter 2 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">2</span>
              الفصل الثاني: التحليل العميق للمشكلة (The Deep Problem Analysis)
            </h2>
            <p className="leading-relaxed text-lg mb-4">
              يعاني قطاع الزراعة التقليدي من "ثالوث الخسارة"، وهو ما يؤدي إلى تدمير ربحية المزارع وتهديد الأمن الغذائي:
            </p>
            <ul className="space-y-4 list-none mr-4">
              <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-neon-green before:text-xl">
                <strong className="text-white">العمى التشخيصي وتأخر الاستجابة:</strong> المزارع التقليدي يعتمد على التخمين أو انتظار زيارة المهندس الزراعي (التي قد تتأخر لأسابيع). خلال هذا الوقت، تتفشى الأمراض الفطرية أو الحشرية (مثل ذبابة الزيتون أو التبقع)، مما يؤدي إلى تلف قد يصل إلى 40% من المحصول قبل بدء العلاج.
              </li>
              <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-neon-green before:text-xl">
                <strong className="text-white">الاستنزاف المائي (الري العشوائي):</strong> في مناطق تعاني من الشح المائي، يمارس المزارعون رياً مفرطاً أو ناقصاً بسبب غياب البيانات المناخية الدقيقة (تبخر التربة، الرطوبة، سرعة الرياح). هذا لا يهدر ملايين اللترات من المياه الجوفية فحسب، بل يضعف مناعة الشجرة ويقلل جودة الثمار.
              </li>
              <li className="relative pr-6 before:content-['•'] before:absolute before:right-0 before:text-neon-green before:text-xl">
                <strong className="text-white">الاختناق الاقتصادي (سيطرة الوسطاء):</strong> عندما يحين وقت الحصاد، يجد المزارع نفسه مضطراً للبيع الفوري لتجنب تلف المحصول. يستغل "وسطاء النقل" والتجار هذه الحاجة، فيشترون المحصول بأسعار بخسة، ثم يبيعونه للمصانع والمطاعم بأضعاف السعر، مما يبقي المزارع في دائرة الفقر.
              </li>
            </ul>
          </section>

          {/* Chapter 3 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">3</span>
              الفصل الثالث: الحل التكنولوجي المبتكر (The Technological Solution)
            </h2>
            <p className="leading-relaxed text-lg">
              تطبيق "محصول" يكسر هذه الحلقة المفرغة من خلال ميزات ذكية، استباقية، ومصممة خصيصاً للمستخدم غير التقني:
            </p>
            
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 mt-4 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-neon-green mb-2">1. تصميم الواجهة الميسرة (Accessible UI/UX)</h3>
                <ul className="space-y-2 list-none text-gray-300">
                  <li>• القضاء على الكتابة اليدوية: استبدال حقول النص المعقدة بأزرار اختيار ضخمة وملونة.</li>
                  <li>• الناطق الزراعي (Voice Assistant): استخدام تقنية تحويل النص إلى كلام (Text-to-Speech) لكي ينطق الهاتف نتيجة الفحص والعلاج باللغة العربية.</li>
                  <li>• التباين اللوني: تصميم عالي التباين لضمان وضوح الشاشة حتى تحت أشعة الشمس المباشرة.</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-neon-green mb-2">2. عدسة محصول (الذكاء الاصطناعي التشخيصي)</h3>
                <ul className="space-y-2 list-none text-gray-300">
                  <li>• يقوم المزارع بتصوير الورقة أو الثمرة المصابة.</li>
                  <li>• يحلل الذكاء الاصطناعي الصورة ويقدم: اسم المرض، العلاج المقترح، والتقييم المالي للخسارة المتوقعة.</li>
                  <li>• وجود زر "اللمسة البشرية" لتحويل الحالة المعقدة إلى مهندس زراعي حقيقي عبر WhatsApp.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-neon-green mb-2">3. حاسبة العطش (نظام الري الذكي)</h3>
                <ul className="space-y-2 list-none text-gray-300">
                  <li>• نظام يسحب بيانات الطقس تلقائياً عبر (GPS & Weather APIs).</li>
                  <li>• يحدد كمية المياه المطلوبة باللتر لكل شجرة بناءً على نوعها وعمرها والظروف المناخية الحالية.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Chapter 4 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">4</span>
              الفصل الرابع: نموذج العمل والاستدامة المالية (Business & Monetization Model)
            </h2>
            <p className="leading-relaxed text-lg">
              لكي يكون المشروع قابلاً للتوسع (Scalable) ومغرياً للمستثمرين، يعتمد "محصول" على نموذج (B2B2C) مبتكر، يضع المزارع كـ "مستخدم مجاني"، ويستهدف الشركات كـ "عميل دافع":
            </p>
            
            <div className="space-y-4 mt-4">
              <div className="bg-gray-800 p-4 rounded-lg border-r-4 border-neon-green">
                <h3 className="font-bold text-white text-lg">الرافد الأول: ميزة "التعاقد الآجل" للمشتركين المحترفين (B2B Pro Subscriptions)</h3>
                <p className="text-sm text-gray-400 mt-1">اشتراك شهري باهظ يمنح المصانع والمطاعم حق الوصول إلى "لوحة تحكم الرادار الزراعي" لتأمين سلاسل الإمداد مسبقاً.</p>
              </div>
              
              <div className="bg-gray-800 p-4 rounded-lg border-r-4 border-blue-500">
                <h3 className="font-bold text-white text-lg">الرافد الثاني: عمولات المتجر الزراعي (Marketplace Commissions)</h3>
                <p className="text-sm text-gray-400 mt-1">عمولة (5-7%) على كل عملية بيع ناجحة للمحاصيل أو الأسمدة عبر المنصة.</p>
              </div>

              <div className="bg-gray-800 p-4 rounded-lg border-r-4 border-purple-500">
                <h3 className="font-bold text-white text-lg">الرافد الثالث: تحويل البيانات إلى أصول (Data Monetization)</h3>
                <p className="text-sm text-gray-400 mt-1">بيع الرؤى التحليلية المجمعة للحكومات والبنوك كأداة للتنبؤ بالأمن الغذائي.</p>
              </div>
            </div>
          </section>

          {/* Chapter 5 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">5</span>
              الفصل الخامس: خطة التنفيذ الكاملة (The Master Execution Plan)
            </h2>
            
            <div className="relative border-r-2 border-gray-700 mr-4 space-y-8 py-4">
              <div className="relative pr-8">
                <span className="absolute right-[-9px] top-0 w-4 h-4 rounded-full bg-neon-green ring-4 ring-gray-900"></span>
                <h3 className="text-xl font-bold text-white mb-2">الجزء الأول: خطة إطلاق النموذج الأولي (Phase 1: The Lean MVP)</h3>
                <p className="text-gray-400 text-sm mb-3">الهدف: إثبات الفكرة وجذب أول 1000 مزارع. (3-6 أشهر)</p>
                <ul className="space-y-2 text-sm list-disc list-inside text-gray-300">
                  <li><strong>الخطوة 1:</strong> التطوير التقني السريع (PWA, Gemini Vision API, OpenWeatherMap).</li>
                  <li><strong>الخطوة 2:</strong> هيكلة قواعد البيانات السحابية (Firebase/Supabase).</li>
                  <li><strong>الخطوة 3:</strong> التشغيل التجريبي على الأرض في مزارع محلية.</li>
                  <li><strong>الخطوة 4:</strong> تسويق الـ B2B وجلب الأموال الأولى.</li>
                </ul>
              </div>

              <div className="relative pr-8">
                <span className="absolute right-[-9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-gray-900"></span>
                <h3 className="text-xl font-bold text-white mb-2">الجزء الثاني: خطة التوسع والاستقلال التقني (Phase 2: Scale & Custom AI)</h3>
                <p className="text-gray-400 text-sm mb-3">الهدف: بناء أصول فكرية وتشغيل بدون إنترنت. (بعد التمويل التأسيسي)</p>
                <ul className="space-y-2 text-sm list-disc list-inside text-gray-300">
                  <li><strong>الخطوة 1:</strong> بناء أضخم قاعدة بيانات زراعية محلية (تصنيف 100,000 صورة).</li>
                  <li><strong>الخطوة 2:</strong> تدريب النموذج الخاص (Fine-Tuning Llama 4).</li>
                  <li><strong>الخطوة 3:</strong> الانتقال إلى الحوسبة الطرفية (Offline Edge AI).</li>
                  <li><strong>الخطوة 4:</strong> تفعيل "رادار المجتمع" للإنذار المبكر.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Chapter 6 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">6</span>
              الفصل السادس: الدراسة المالية وتقدير التكاليف (Financial Feasibility)
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-neon-green mb-3">تكاليف المرحلة الأولى (MVP)</h3>
                <ul className="space-y-2 text-sm">
                  <li>• التأسيس التقني: 0 دولار (نموذج جاهز).</li>
                  <li>• الاستضافة والعمليات: ~150 دولار/شهر.</li>
                  <li>• تكلفة API: 150-200 دولار/شهر.</li>
                  <li className="pt-2 border-t border-gray-600 font-bold">الإجمالي: 300 - 400 دولار شهرياً.</li>
                </ul>
              </div>
              <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-blue-400 mb-3">تكاليف المرحلة الثانية (Custom AI)</h3>
                <ul className="space-y-2 text-sm">
                  <li>• تجهيز البيانات: 4,000 - 7,000 دولار.</li>
                  <li>• تدريب النموذج: 3,000 - 6,000 دولار.</li>
                  <li>• إجمالي التأسيس: 10,000 - 15,000 دولار.</li>
                  <li className="pt-2 border-t border-gray-600 font-bold">الاستضافة الشهرية: 1,500 - 2,500 دولار.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Chapter 7 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">7</span>
              الفصل السابع: الأثر المجتمعي والبيئي (Social & Environmental Impact)
            </h2>
            <div className="grid gap-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-600 text-white font-bold p-2 rounded shrink-0">SDG 1&2</div>
                <div>
                  <strong className="text-white block">القضاء على الفقر والجوع</strong>
                  <span className="text-sm">حماية المحاصيل ورفع هامش ربح المزارع بنسبة تصل إلى 40%.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-cyan-500 text-white font-bold p-2 rounded shrink-0">SDG 6</div>
                <div>
                  <strong className="text-white block">المياه النظيفة والنظافة الصحية</strong>
                  <span className="text-sm">منع هدر المياه الجوفية عبر "حاسبة العطش".</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-orange-500 text-white font-bold p-2 rounded shrink-0">SDG 12</div>
                <div>
                  <strong className="text-white block">الاستهلاك والإنتاج المسؤولان</strong>
                  <span className="text-sm">الحد من الاستخدام المفرط للمبيدات الكيميائية.</span>
                </div>
              </div>
            </div>
          </section>

          {/* Chapter 8 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="bg-neon-green/10 text-neon-green w-8 h-8 flex items-center justify-center rounded-lg text-lg">8</span>
              الفصل الثامن: الخاتمة والتوصية (Conclusion)
            </h2>
            <p className="leading-relaxed text-lg bg-gray-800/50 p-6 rounded-xl border-t-4 border-neon-green">
              لا يمثل "محصول" مجرد تطبيق زراعي آخر؛ بل هو بنية تحتية رقمية لقطاع يعاني من الإهمال التكنولوجي. من خلال البدء بنموذج مرن ومنخفض التكلفة (MVP)، ثم الانتقال نحو بناء نموذج ذكاء اصطناعي خاص ومستقل يخدم المناطق المنعزلة (Edge AI)، يمتلك هذا المشروع القدرة الكاملة على التوسع الإقليمي ليصبح الشركة المليارية (Unicorn) القادمة في مجال الـ Agritech في الشرق الأوسط وشمال إفريقيا. الاستثمار في "محصول" اليوم، هو استثمار مباشر في مستقبل الأمن الغذائي.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
