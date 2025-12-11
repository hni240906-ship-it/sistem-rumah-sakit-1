import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Activity, Users, CreditCard, TrendingUp } from 'lucide-react';

const occupancyData = [
  { name: 'Sen', value: 85 },
  { name: 'Sel', value: 88 },
  { name: 'Rab', value: 92 },
  { name: 'Kam', value: 90 },
  { name: 'Jum', value: 85 },
  { name: 'Sab', value: 75 },
  { name: 'Min', value: 70 },
];

const revenueData = [
  { name: 'W1', value: 400 },
  { name: 'W2', value: 300 },
  { name: 'W3', value: 550 },
  { name: 'W4', value: 480 },
];

const patientTypeData = [
  { name: 'BPJS', value: 65 },
  { name: 'Asuransi Swasta', value: 25 },
  { name: 'Umum', value: 10 },
];

const COLORS = ['#059669', '#0284c7', '#6366f1'];

const StatCard = ({ title, value, subtext, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start space-x-4">
    <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
      <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
    </div>
    <div>
      <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
      <div className="text-2xl font-bold text-slate-800 mt-1">{value}</div>
      <p className="text-xs text-slate-400 mt-1">{subtext}</p>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 h-full overflow-y-auto pb-20">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Dashboard Rumah Sakit</h2>
        <p className="text-slate-500 text-sm">Ringkasan Operasional & Kinerja Klinis</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Pasien Rawat Inap" 
          value="1,248" 
          subtext="+12% dari bulan lalu" 
          icon={Users} 
          color="bg-blue-600"
        />
        <StatCard 
          title="Klaim Diproses" 
          value="Rp 4.2M" 
          subtext="98% tingkat persetujuan" 
          icon={CreditCard} 
          color="bg-emerald-600"
        />
        <StatCard 
          title="Tingkat Hunian Bed" 
          value="85%" 
          subtext="Kapasitas Optimal" 
          icon={Activity} 
          color="bg-teal-600"
        />
        <StatCard 
          title="Efisiensi Staf" 
          value="94%" 
          subtext="Berdasarkan jam kerja" 
          icon={TrendingUp} 
          color="bg-violet-600"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        
        {/* Occupancy Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-700 mb-4">Okupansi Bed Mingguan (%)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={occupancyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="value" fill="#0d9488" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-700 mb-4">Siklus Pendapatan (Juta IDR)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Line type="monotone" dataKey="value" stroke="#059669" strokeWidth={3} dot={{r: 4, fill: '#059669', strokeWidth: 2, stroke: '#fff'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Patient Demographics */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-1">
          <h3 className="font-semibold text-slate-700 mb-4">Profil Penjamin Pasien</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={patientTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {patientTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {patientTypeData.map((entry, index) => (
               <div key={index} className="flex items-center text-xs text-slate-500">
                  <span className="w-2 h-2 rounded-full mr-1" style={{backgroundColor: COLORS[index]}}></span>
                  {entry.name}
               </div>
            ))}
          </div>
         </div>

         {/* Recent Alerts */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-2">
            <h3 className="font-semibold text-slate-700 mb-4">Notifikasi Sistem (Multi-Agen)</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border border-red-100">
                 <div className="bg-red-100 p-2 rounded-full"><Activity className="w-4 h-4 text-red-600"/></div>
                 <div>
                    <h4 className="text-sm font-semibold text-red-800">Critical Lab Result - Pasien #8821</h4>
                    <p className="text-xs text-red-600">Peringatan dari Agen Rekam Medis: Kadar gula darah kritis. Notifikasi dikirim ke DPJP.</p>
                 </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                 <div className="bg-blue-100 p-2 rounded-full"><Users className="w-4 h-4 text-blue-600"/></div>
                 <div>
                    <h4 className="text-sm font-semibold text-blue-800">Antrian Poli Jantung</h4>
                    <p className="text-xs text-blue-600">Peringatan dari Agen Manajemen Pasien: Antrian melebihi 20 orang. Disarankan membuka slot tambahan.</p>
                 </div>
              </div>
            </div>
         </div>
       </div>
    </div>
  );
};

export default Dashboard;