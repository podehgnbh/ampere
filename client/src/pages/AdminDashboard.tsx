import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Copy, Check, Plus, Power, Trash2, Eye, EyeOff } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('users');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // بيانات تجريبية
  const [users] = useState([
    { id: 1, username: 'student1', email: 'student1@example.com', isActive: true, createdAt: '2026-04-20' },
    { id: 2, username: 'student2', email: 'student2@example.com', isActive: true, createdAt: '2026-04-21' },
    { id: 3, username: 'student3', email: 'student3@example.com', isActive: false, createdAt: '2026-04-22' },
  ]);

  const [codes] = useState([
    { id: 1, code: 'PHYS-2026-0001', isUsed: false, createdAt: '2026-04-20' },
    { id: 2, code: 'PHYS-2026-0002', isUsed: true, usedBy: 'student1', usedAt: '2026-04-21' },
    { id: 3, code: 'PHYS-2026-0003', isUsed: false, createdAt: '2026-04-22' },
  ]);

  const [stats] = useState({
    totalUsers: 3,
    activeUsers: 2,
    totalCodes: 3,
    usedCodes: 1,
    unusedCodes: 2,
  });

  const copyToClipboard = (text: string, codeId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(codeId);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6" dir="rtl">
      {/* رأس الصفحة */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          لوحة تحكم منصة امبير
        </h1>
        <p className="text-slate-400">إدارة المستخدمين والأكواد والاشتراكات</p>
      </div>

      {/* الإحصائيات */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <p className="text-slate-400 text-sm mb-1">إجمالي المستخدمين</p>
          <p className="text-3xl font-bold text-cyan-400">{stats.totalUsers}</p>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <p className="text-slate-400 text-sm mb-1">المستخدمون النشطون</p>
          <p className="text-3xl font-bold text-green-400">{stats.activeUsers}</p>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <p className="text-slate-400 text-sm mb-1">إجمالي الأكواد</p>
          <p className="text-3xl font-bold text-yellow-400">{stats.totalCodes}</p>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <p className="text-slate-400 text-sm mb-1">الأكواد المستخدمة</p>
          <p className="text-3xl font-bold text-purple-400">{stats.usedCodes}</p>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <p className="text-slate-400 text-sm mb-1">الأكواد المتاحة</p>
          <p className="text-3xl font-bold text-blue-400">{stats.unusedCodes}</p>
        </Card>
      </div>

      {/* التبويبات */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="bg-slate-800/30 border border-slate-700 rounded-lg p-6">
        <TabsList className="bg-slate-900 border-b border-slate-700 mb-6 w-full justify-start">
          <TabsTrigger value="users" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            👥 إدارة المستخدمين
          </TabsTrigger>
          <TabsTrigger value="codes" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            🔑 أكواد الاشتراك
          </TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            📊 التحليلات
          </TabsTrigger>
        </TabsList>

        {/* تبويب المستخدمين */}
        <TabsContent value="users" className="space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">المستخدمون المسجلون</h2>
            <Button className="bg-cyan-600 hover:bg-cyan-700">
              <Plus className="w-4 h-4 ml-2" />
              إضافة مستخدم جديد
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-right py-3 px-4 text-slate-300">اسم المستخدم</th>
                  <th className="text-right py-3 px-4 text-slate-300">البريد الإلكتروني</th>
                  <th className="text-right py-3 px-4 text-slate-300">الحالة</th>
                  <th className="text-right py-3 px-4 text-slate-300">تاريخ الإنشاء</th>
                  <th className="text-right py-3 px-4 text-slate-300">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                    <td className="py-3 px-4">{user.username}</td>
                    <td className="py-3 px-4 text-slate-400">{user.email}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        user.isActive ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'
                      }`}>
                        {user.isActive ? '✓ نشط' : '✗ معطل'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400">{user.createdAt}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="bg-slate-700 hover:bg-slate-600 border-slate-600">
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="bg-slate-700 hover:bg-slate-600 border-slate-600">
                          <Power className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* تبويب الأكواد */}
        <TabsContent value="codes" className="space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">أكواد الاشتراك</h2>
            <Button className="bg-cyan-600 hover:bg-cyan-700">
              <Plus className="w-4 h-4 ml-2" />
              توليد أكواد جديدة
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-right py-3 px-4 text-slate-300">الكود</th>
                  <th className="text-right py-3 px-4 text-slate-300">الحالة</th>
                  <th className="text-right py-3 px-4 text-slate-300">المستخدم</th>
                  <th className="text-right py-3 px-4 text-slate-300">تاريخ الاستخدام</th>
                  <th className="text-right py-3 px-4 text-slate-300">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {codes.map(code => (
                  <tr key={code.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                    <td className="py-3 px-4 font-mono text-cyan-400">{code.code}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        code.isUsed ? 'bg-purple-900/30 text-purple-400' : 'bg-blue-900/30 text-blue-400'
                      }`}>
                        {code.isUsed ? '✓ مستخدم' : '○ متاح'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400">{code.usedBy || '-'}</td>
                    <td className="py-3 px-4 text-slate-400">{code.usedAt || '-'}</td>
                    <td className="py-3 px-4">
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-slate-700 hover:bg-slate-600 border-slate-600"
                        onClick={() => copyToClipboard(code.code, `code-${code.id}`)}
                      >
                        {copiedCode === `code-${code.id}` ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* تبويب التحليلات */}
        <TabsContent value="analytics" className="space-y-4">
          <h2 className="text-xl font-bold mb-4">التحليلات والإحصائيات</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <h3 className="text-lg font-semibold mb-4 text-cyan-400">توزيع المستخدمين</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>المستخدمون النشطون</span>
                    <span className="text-green-400">{stats.activeUsers}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(stats.activeUsers / stats.totalUsers) * 100}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>المستخدمون المعطلون</span>
                    <span className="text-red-400">{stats.totalUsers - stats.activeUsers}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: `${((stats.totalUsers - stats.activeUsers) / stats.totalUsers) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <h3 className="text-lg font-semibold mb-4 text-cyan-400">حالة الأكواد</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>الأكواد المستخدمة</span>
                    <span className="text-purple-400">{stats.usedCodes}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${(stats.usedCodes / stats.totalCodes) * 100}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>الأكواد المتاحة</span>
                    <span className="text-blue-400">{stats.unusedCodes}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(stats.unusedCodes / stats.totalCodes) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
