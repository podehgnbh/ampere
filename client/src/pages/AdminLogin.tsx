import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function AdminLogin() {
  const [step, setStep] = useState<'login' | 'twofa'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
  });

  const [twoFAData, setTwoFAData] = useState({
    code: '',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // محاكاة تسجيل الدخول
      if (loginData.username && loginData.password) {
        setStep('twofa');
      } else {
        setError('يرجى إدخال اسم المستخدم وكلمة المرور');
      }
    } catch (err) {
      setError('فشل تسجيل الدخول');
    } finally {
      setLoading(false);
    }
  };

  const handleTwoFA = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (twoFAData.code.length === 6) {
        // محاكاة التحقق الثنائي
        window.location.href = '/admin/dashboard';
      } else {
        setError('يرجى إدخال كود صحيح من 6 أرقام');
      }
    } catch (err) {
      setError('فشل التحقق الثنائي');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        {/* الشعار */}
        <div className="text-center mb-8">
          <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            ⚡
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">منصة امبير</h1>
          <p className="text-slate-400">لوحة تحكم الأدمن</p>
        </div>

        <Card className="bg-slate-800/50 border-slate-700 p-8 backdrop-blur-sm">
          {step === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <h2 className="text-xl font-bold text-white mb-6">تسجيل الدخول</h2>

              {error && (
                <div className="bg-red-900/30 border border-red-700 rounded-lg p-3 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  اسم المستخدم
                </label>
                <Input
                  type="text"
                  placeholder="أدخل اسم المستخدم"
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                  className="bg-slate-900 border-slate-700 text-white placeholder-slate-500"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  كلمة المرور
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="أدخل كلمة المرور"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white placeholder-slate-500 pr-10"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-2 rounded-lg transition-all"
              >
                {loading ? 'جاري التحميل...' : 'تسجيل الدخول'}
              </Button>

              <p className="text-center text-slate-400 text-sm">
                هل نسيت كلمة المرور؟{' '}
                <button className="text-cyan-400 hover:text-cyan-300 font-semibold">
                  استعد الآن
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleTwoFA} className="space-y-4">
              <h2 className="text-xl font-bold text-white mb-2">التحقق الثنائي</h2>
              <p className="text-slate-400 text-sm mb-6">
                أدخل كود التحقق من تطبيق المصادقة الخاص بك
              </p>

              {error && (
                <div className="bg-red-900/30 border border-red-700 rounded-lg p-3 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  كود التحقق (6 أرقام)
                </label>
                <Input
                  type="text"
                  placeholder="000000"
                  maxLength={6}
                  value={twoFAData.code}
                  onChange={(e) => setTwoFAData({ code: e.target.value.replace(/\D/g, '') })}
                  className="bg-slate-900 border-slate-700 text-white placeholder-slate-500 text-center text-2xl tracking-widest font-mono"
                  disabled={loading}
                />
              </div>

              <Button
                type="submit"
                disabled={loading || twoFAData.code.length !== 6}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-2 rounded-lg transition-all disabled:opacity-50"
              >
                {loading ? 'جاري التحقق...' : 'تحقق'}
              </Button>

              <Button
                type="button"
                onClick={() => {
                  setStep('login');
                  setError('');
                  setTwoFAData({ code: '' });
                }}
                variant="outline"
                className="w-full border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700"
              >
                العودة
              </Button>
            </form>
          )}
        </Card>

        {/* التذييل */}
        <div className="text-center mt-8 text-slate-500 text-sm">
          <p>© 2026 منصة امبير للفيزياء التفاعلية</p>
        </div>
      </div>
    </div>
  );
}
