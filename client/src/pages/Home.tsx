import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, Zap, Users, BarChart3, Lock } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white" dir="rtl">
      {/* الرأس */}
      <header className="border-b border-slate-700/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="text-3xl">⚡</div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                منصة امبير
              </h1>
              <p className="text-xs text-slate-400">Ampere Physics Platform</p>
            </div>
          </div>

          <div className="flex gap-3">
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : isAuthenticated ? (
              <>
                <Button
                  onClick={() => navigate("/platform")}
                  className="bg-cyan-600 hover:bg-cyan-700"
                >
                  المنصة
                </Button>
                <Button
                  onClick={() => navigate("/admin/dashboard")}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  لوحة الأدمن
                </Button>
                <Button
                  onClick={logout}
                  variant="outline"
                  className="border-slate-600 text-slate-400 hover:text-white"
                >
                  تسجيل الخروج
                </Button>
              </>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="bg-cyan-600 hover:bg-cyan-700"
              >
                تسجيل الدخول
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* البطل */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-4 leading-tight">
              تعلم الفيزياء بطريقة
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {" "}تفاعلية
              </span>
            </h2>
            <p className="text-xl text-slate-400 mb-8">
              منصة امبير توفر تجارب فيزياء تفاعلية مباشرة تساعدك على فهم المفاهيم العلمية بسهولة وسرعة
            </p>
            <div className="flex gap-4">
              <Button
                onClick={() => navigate("/platform")}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-lg"
              >
                ابدأ الآن
              </Button>
              <Button
                variant="outline"
                className="border-cyan-600 text-cyan-400 hover:bg-cyan-600/10 font-semibold py-3 px-8 rounded-lg"
              >
                اعرف المزيد
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 rounded-2xl blur-3xl"></div>
            <div className="relative bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm">
              <div className="text-center">
                <div className="text-6xl mb-4">⚡</div>
                <h3 className="text-2xl font-bold mb-2">منصة امبير</h3>
                <p className="text-slate-400 mb-6">تجارب فيزياء تفاعلية للطلاب</p>
                <div className="space-y-2">
                  <p className="text-sm text-slate-300">✓ 50+ تجربة تفاعلية</p>
                  <p className="text-sm text-slate-300">✓ محاكاة حقيقية للظواهر</p>
                  <p className="text-sm text-slate-300">✓ دعم اللغة العربية كاملاً</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* المميزات */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-12 text-center">المميزات الرئيسية</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-cyan-600/50 transition-colors">
            <Zap className="w-8 h-8 text-cyan-400 mb-4" />
            <h4 className="font-bold mb-2">تجارب تفاعلية</h4>
            <p className="text-sm text-slate-400">
              محاكاة حقيقية للظواهر الفيزيائية مع تحكم كامل بالمتغيرات
            </p>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-cyan-600/50 transition-colors">
            <Users className="w-8 h-8 text-green-400 mb-4" />
            <h4 className="font-bold mb-2">إدارة المستخدمين</h4>
            <p className="text-sm text-slate-400">
              نظام إدارة متقدم للمستخدمين والاشتراكات والأكواد
            </p>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-cyan-600/50 transition-colors">
            <BarChart3 className="w-8 h-8 text-yellow-400 mb-4" />
            <h4 className="font-bold mb-2">التحليلات</h4>
            <p className="text-sm text-slate-400">
              إحصائيات شاملة عن الاستخدام والاشتراكات والأداء
            </p>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-cyan-600/50 transition-colors">
            <Lock className="w-8 h-8 text-purple-400 mb-4" />
            <h4 className="font-bold mb-2">أمان عالي</h4>
            <p className="text-sm text-slate-400">
              تشفير قوي والتحقق الثنائي وحماية كاملة للبيانات
            </p>
          </Card>
        </div>
      </section>

      {/* الأسعار */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-12 text-center">خطط الاشتراك</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-slate-800/50 border-slate-700 p-8">
            <h4 className="text-xl font-bold mb-4">تجريبي</h4>
            <p className="text-3xl font-bold text-cyan-400 mb-2">مجاني</p>
            <p className="text-slate-400 text-sm mb-6">3 أيام</p>
            <ul className="space-y-2 mb-6 text-sm text-slate-300">
              <li>✓ جميع التجارب</li>
              <li>✓ وصول كامل</li>
              <li>✓ بدون بطاقة ائتمان</li>
            </ul>
            <Button className="w-full bg-slate-700 hover:bg-slate-600">
              ابدأ الآن
            </Button>
          </Card>

          <Card className="bg-slate-800/50 border-cyan-600 p-8 ring-1 ring-cyan-600/50">
            <div className="bg-cyan-600/20 text-cyan-400 text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">
              الأكثر شيوعاً
            </div>
            <h4 className="text-xl font-bold mb-4">شهري</h4>
            <p className="text-3xl font-bold text-cyan-400 mb-2">99 ريال</p>
            <p className="text-slate-400 text-sm mb-6">شهر واحد</p>
            <ul className="space-y-2 mb-6 text-sm text-slate-300">
              <li>✓ جميع التجارب</li>
              <li>✓ وصول غير محدود</li>
              <li>✓ دعم فني</li>
              <li>✓ شهادة إتمام</li>
            </ul>
            <Button className="w-full bg-cyan-600 hover:bg-cyan-700">
              اشترك الآن
            </Button>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-8">
            <h4 className="text-xl font-bold mb-4">سنوي</h4>
            <p className="text-3xl font-bold text-green-400 mb-2">999 ريال</p>
            <p className="text-slate-400 text-sm mb-6">سنة واحدة</p>
            <ul className="space-y-2 mb-6 text-sm text-slate-300">
              <li>✓ جميع المميزات</li>
              <li>✓ توفير 15%</li>
              <li>✓ دعم أولوي</li>
              <li>✓ محتوى حصري</li>
            </ul>
            <Button className="w-full bg-slate-700 hover:bg-slate-600">
              اشترك الآن
            </Button>
          </Card>
        </div>
      </section>

      {/* التذييل */}
      <footer className="border-t border-slate-700/50 bg-slate-900/50 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="font-bold mb-4">عن المنصة</h5>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-cyan-400">من نحن</a></li>
                <li><a href="#" className="hover:text-cyan-400">المميزات</a></li>
                <li><a href="#" className="hover:text-cyan-400">الأسعار</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">الدعم</h5>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-cyan-400">مركز المساعدة</a></li>
                <li><a href="#" className="hover:text-cyan-400">التوثيق</a></li>
                <li><a href="#" className="hover:text-cyan-400">اتصل بنا</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">قانوني</h5>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-cyan-400">الشروط</a></li>
                <li><a href="#" className="hover:text-cyan-400">الخصوصية</a></li>
                <li><a href="#" className="hover:text-cyan-400">الملفات</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">تابعنا</h5>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-cyan-400">Facebook</a></li>
                <li><a href="#" className="hover:text-cyan-400">Twitter</a></li>
                <li><a href="#" className="hover:text-cyan-400">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700/50 pt-8 text-center text-slate-400 text-sm">
            <p>© 2026 منصة امبير للفيزياء التفاعلية - جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
