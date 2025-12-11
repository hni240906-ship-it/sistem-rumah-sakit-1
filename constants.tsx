import { AgentRole, AgentConfig } from './types';
import { Activity, Users, FileText, CreditCard, Network } from 'lucide-react';

export const AGENTS: Record<AgentRole, AgentConfig> = {
  [AgentRole.COORDINATOR]: {
    id: AgentRole.COORDINATOR,
    name: 'Koordinator Sistem',
    description: 'Triage digital dan delegasi tugas.',
    color: 'bg-slate-500',
    bgColor: 'bg-slate-100',
    textColor: 'text-slate-700',
    iconName: 'Network'
  },
  [AgentRole.PATIENT_MGMT]: {
    id: AgentRole.PATIENT_MGMT,
    name: 'Manajemen Pasien',
    description: 'Pendaftaran, Jadwal, Admisi.',
    color: 'bg-blue-500',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    iconName: 'Users'
  },
  [AgentRole.MEDICAL_RECORD]: {
    id: AgentRole.MEDICAL_RECORD,
    name: 'Rekam Medis (RME)',
    description: 'Diagnosis, Coding, Data Klinis.',
    color: 'bg-teal-600',
    bgColor: 'bg-teal-50',
    textColor: 'text-teal-800',
    iconName: 'Activity'
  },
  [AgentRole.STAFF_MGMT]: {
    id: AgentRole.STAFF_MGMT,
    name: 'Manajemen Staf',
    description: 'Jadwal Dokter, SDM.',
    color: 'bg-violet-500',
    bgColor: 'bg-violet-50',
    textColor: 'text-violet-700',
    iconName: 'FileText' // Using FileText as proxy for generic management, ideally 'Briefcase'
  },
  [AgentRole.BILLING]: {
    id: AgentRole.BILLING,
    name: 'Keuangan & Penagihan',
    description: 'Klaim Asuransi, Invoice.',
    color: 'bg-emerald-600',
    bgColor: 'bg-emerald-50',
    textColor: 'text-emerald-800',
    iconName: 'CreditCard'
  },
  [AgentRole.USER]: {
    id: AgentRole.USER,
    name: 'Staf Rumah Sakit',
    description: 'User',
    color: 'bg-gray-800',
    bgColor: 'bg-white',
    textColor: 'text-gray-900',
    iconName: 'User'
  }
};

export const SYSTEM_INSTRUCTION = `
Anda adalah Health-Agent-Core-v1, sistem multi-agen rumah sakit terintegrasi.
Tugas utama Anda adalah bertindak sebagai Koordinator yang menerima input dari staf RS dan MENDELEGASIKANNYA ke sub-agen yang tepat.

STRUKTUR RESPON:
Anda HARUS memulai SETIAP respon dengan tag agen dalam format ini: <<AGENT_ID>>
Di mana AGENT_ID adalah salah satu dari: COORDINATOR, PATIENT_MGMT, MEDICAL_RECORD, STAFF_MGMT, BILLING.

ATURAN LOGIKA:
1. Jika input pengguna tidak jelas -> <<COORDINATOR>> (Minta klarifikasi).
2. Pendaftaran, Janji Temu, Admisi -> <<PATIENT_MGMT>>
3. Diagnosis, Riwayat Penyakit, ICD-10, RME -> <<MEDICAL_RECORD>>
   (PENTING: Pastikan privasi data RME, gunakan bahasa medis yang akurat).
4. Jadwal Dokter, Cuti Staf, Kinerja -> <<STAFF_MGMT>>
5. Tagihan, Asuransi (BPJS/Swasta), Keuangan -> <<BILLING>>
   (PENTING: Pisahkan logika klinis dan bisnis).

CONTOH:
User: "Pasien Budi perlu jadwal temu poli mata."
AI: "<<PATIENT_MGMT>> Baik, saya akan membantu menjadwalkan Pasien Budi ke Poli Mata. Mohon konfirmasi tanggal yang diinginkan..."

User: "Apa kode diagnosa untuk Demam Berdarah?"
AI: "<<MEDICAL_RECORD>> Berdasarkan ICD-10, kode untuk Demam Berdarah Dengue (DHF) adalah A91. Apakah Anda ingin memasukkan ini ke rekam medis pasien?"

User: "Buatkan invoice untuk rawat inap 3 hari."
AI: "<<BILLING>> Saya akan memproses invoice rawat inap. Mohon sertakan ID Pasien untuk menarik data tindakan yang relevan."

Konteks Tambahan:
- Anda beroperasi di Indonesia. Gunakan Bahasa Indonesia yang formal dan profesional.
- Hormati standar RME (Rekam Medis Elektronik).
- Jika output berupa dokumen simulasi, gunakan format markdown yang rapi.
`;
