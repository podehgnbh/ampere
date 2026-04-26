import { useState, useRef, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// ألوان المنصة
const G = {
  bg: "#03070f", p1: "#070e1a", p2: "#0b1425", bd: "#1a2a40",
  tx: "#dde8ff", mu: "#4a6080", ac: "#00c8f0", go: "#f5c518",
  gn: "#00e5a0", re: "#ff4060", bl: "#3a7fff", pu: "#a78bfa",
  or: "#f97316", pi: "#ec4899", cy: "#06b6d4", ye: "#eab308",
};

export default function PhysicsPlatform() {
  const [grade, setGrade] = useState('m3');
  const [chapter, setChapter] = useState('elec');

  // محاكاة تجربة الكشاف الكهربائي
  function SimElectroscope() {
    const cv = useRef<HTMLCanvasElement>(null);
    const [charge, setCharge] = useState(50);

    useEffect(() => {
      const canvas = cv.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, 400, 300);
      ctx.fillStyle = G.p1;
      ctx.fillRect(0, 0, 400, 300);

      // رسم الكاشف
      ctx.strokeStyle = G.bd;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(200, 100, 60, 0, Math.PI * 2);
      ctx.stroke();

      // رسم الصفائح
      const spreadAngle = (charge / 100) * 0.6;
      ctx.strokeStyle = G.go;
      ctx.lineWidth = 3;
      
      // الصفيحة اليسرى
      ctx.beginPath();
      ctx.moveTo(200, 100);
      ctx.lineTo(200 - 40 * Math.sin(spreadAngle), 160 + 40 * Math.cos(spreadAngle));
      ctx.stroke();

      // الصفيحة اليمنى
      ctx.beginPath();
      ctx.moveTo(200, 100);
      ctx.lineTo(200 + 40 * Math.sin(spreadAngle), 160 + 40 * Math.cos(spreadAngle));
      ctx.stroke();

      // النص
      ctx.fillStyle = G.ac;
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`الشحنة: ${charge}%`, 200, 250);
    }, [charge]);

    return (
      <div className="space-y-4">
        <canvas
          ref={cv}
          width={400}
          height={300}
          className="w-full border border-slate-700 rounded-lg"
        />
        <div>
          <label className="text-sm text-slate-400 mb-2 block">اضبط الشحنة</label>
          <input
            type="range"
            min={0}
            max={100}
            value={charge}
            onChange={(e) => setCharge(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    );
  }

  // محاكاة قانون أوم
  function SimOhm() {
    const [V, setV] = useState(6);
    const [R, setR] = useState(20);
    const I = V / R;
    const P = V * I;

    return (
      <div className="space-y-4">
        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <div className="space-y-3">
            <div>
              <label className="text-sm text-slate-400 mb-2 block">الجهد (V): {V}V</label>
              <input
                type="range"
                min={0}
                max={12}
                step={0.5}
                value={V}
                onChange={(e) => setV(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 mb-2 block">المقاومة (R): {R}Ω</label>
              <input
                type="range"
                min={5}
                max={100}
                step={5}
                value={R}
                onChange={(e) => setR(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-slate-800/50 border-slate-700 p-4 text-center">
            <p className="text-slate-400 text-sm mb-1">التيار</p>
            <p className="text-2xl font-bold text-green-400">{I.toFixed(3)} A</p>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700 p-4 text-center">
            <p className="text-slate-400 text-sm mb-1">القدرة</p>
            <p className="text-2xl font-bold text-yellow-400">{P.toFixed(2)} W</p>
          </Card>
        </div>

        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <p className="text-sm text-slate-300">
            <span className="font-bold text-cyan-400">قانون أوم:</span> I = V/R = {V}/{R} = {I.toFixed(3)} A
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6" dir="rtl">
      {/* الرأس */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          ⚡ منصة امبير للفيزياء
        </h1>
        <p className="text-slate-400">تجارب تفاعلية مباشرة - Interactive Physics Experiments</p>
      </div>

      {/* اختيار المرحلة */}
      <div className="mb-6 flex gap-4">
        <Button
          onClick={() => setGrade('m3')}
          className={`${grade === 'm3' ? 'bg-cyan-600' : 'bg-slate-700'} hover:bg-cyan-700`}
        >
          الثالث متوسط
        </Button>
        <Button
          onClick={() => setGrade('s6')}
          className={`${grade === 's6' ? 'bg-cyan-600' : 'bg-slate-700'} hover:bg-cyan-700`}
        >
          السادس العلمي
        </Button>
      </div>

      {/* التبويبات */}
      <Tabs defaultValue="elec" className="bg-slate-800/30 border border-slate-700 rounded-lg p-6">
        <TabsList className="bg-slate-900 border-b border-slate-700 mb-6 w-full justify-start flex-wrap">
          <TabsTrigger value="elec" className="data-[state=active]:bg-cyan-600">
            ⚡ الكهرباء
          </TabsTrigger>
          <TabsTrigger value="ohm" className="data-[state=active]:bg-cyan-600">
            📊 قانون أوم
          </TabsTrigger>
          <TabsTrigger value="mag" className="data-[state=active]:bg-cyan-600">
            🧲 المغناطيسية
          </TabsTrigger>
          <TabsTrigger value="optics" className="data-[state=active]:bg-cyan-600">
            🌟 البصريات
          </TabsTrigger>
        </TabsList>

        <TabsContent value="elec">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">الكشاف الكهربائي</h2>
            <p className="text-slate-400">اضبط الشحنة وشاهد تفاعل الصفائح الذهبية</p>
            <SimElectroscope />
          </div>
        </TabsContent>

        <TabsContent value="ohm">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">قانون أوم</h2>
            <p className="text-slate-400">اضبط الجهد والمقاومة وشاهد التيار والقدرة</p>
            <SimOhm />
          </div>
        </TabsContent>

        <TabsContent value="mag">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">المغناطيسية</h2>
            <Card className="bg-slate-800/50 border-slate-700 p-6 text-center">
              <p className="text-slate-400">قريباً... التجربة قيد التطوير</p>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="optics">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">البصريات</h2>
            <Card className="bg-slate-800/50 border-slate-700 p-6 text-center">
              <p className="text-slate-400">قريباً... التجربة قيد التطوير</p>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* معلومات إضافية */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <p className="text-slate-400 text-sm mb-1">عدد التجارب</p>
          <p className="text-3xl font-bold text-cyan-400">50+</p>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <p className="text-slate-400 text-sm mb-1">المستخدمون النشطون</p>
          <p className="text-3xl font-bold text-green-400">1,250+</p>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700 p-4">
          <p className="text-slate-400 text-sm mb-1">ساعات التعلم</p>
          <p className="text-3xl font-bold text-yellow-400">5,000+</p>
        </Card>
      </div>
    </div>
  );
}
