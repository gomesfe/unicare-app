// Types
export interface BodySystem {
  id: string;
  name: string;
  score: number;
  maxScore: number;
  trend: number;
  color: string;
  icon: string;
}

export interface HealthScoreData {
  current: number;
  maxScore: number;
  points: number;
  maxPoints: number;
  trend: number;
  systems: BodySystem[];
}

export interface DailyScore {
  date: string;
  score: number;
}

export interface Impact {
  id: string;
  label: string;
  value: number;
  type: 'positive' | 'negative';
}

export interface Challenge {
  id: string;
  icon: string;
  title: string;
  description: string;
  target: number;
  progress: number;
  unit: string;
  reward: number;
  category: 'hydration' | 'sleep' | 'checkin' | 'exercise';
}

export interface Reward {
  id: string;
  icon: string;
  title: string;
  description: string;
  cost: number;
  available: boolean;
}

export interface Badge {
  id: string;
  icon: string;
  title: string;
  date?: string;
  unlocked: boolean;
}

export interface UserProfile {
  name: string;
  firstName: string;
  avatar: string;
  ageProfile: 'young' | 'adult' | 'senior';
  totalPoints: number;
}

export const healthScore: HealthScoreData = {
  current: 8.8,
  maxScore: 10,
  points: 850,
  maxPoints: 1000,
  trend: +0.3,
  systems: [
    { id: 'cardiac', name: 'Cardíaco', score: 9.2, maxScore: 10, trend: 0.5, color: '#FBCFE8', icon: 'heart' },
    { id: 'cerebral', name: 'Cerebral', score: 8.5, maxScore: 10, trend: 0.1, color: '#E9D5FF', icon: 'brain' },
    { id: 'pulmonary', name: 'Pulmonar', score: 9.0, maxScore: 10, trend: 0.2, color: '#BAE6FD', icon: 'lungs' },
    { id: 'digestive', name: 'Digestivo', score: 7.8, maxScore: 10, trend: -0.3, color: '#FEF08A', icon: 'digestive' },
    { id: 'endocrine', name: 'Endócrino', score: 8.9, maxScore: 10, trend: 0.4, color: '#B1D34B', icon: 'endocrine' },
    { id: 'immune', name: 'Imune', score: 9.4, maxScore: 10, trend: 0.6, color: '#A7F3D0', icon: 'immune' }
  ]
};

export const scoreHistory: DailyScore[] = [
  { date: '2026-07-18', score: 8.0 },
  { date: '2026-07-19', score: 8.1 },
  { date: '2026-07-20', score: 8.1 },
  { date: '2026-07-21', score: 8.2 },
  { date: '2026-07-22', score: 8.1 },
  { date: '2026-07-23', score: 8.3 },
  { date: '2026-07-24', score: 8.2 },
  { date: '2026-07-25', score: 8.4 },
  { date: '2026-07-26', score: 8.3 },
  { date: '2026-07-27', score: 8.5 },
  { date: '2026-07-28', score: 8.6 },
  { date: '2026-07-29', score: 8.5 },
  { date: '2026-07-30', score: 8.7 },
  { date: '2026-07-31', score: 8.6 },
  { date: '2026-08-01', score: 8.8 },
  { date: '2026-08-02', score: 8.7 },
  { date: '2026-08-03', score: 8.6 },
  { date: '2026-08-04', score: 8.7 },
  { date: '2026-08-05', score: 8.8 },
  { date: '2026-08-06', score: 8.9 },
  { date: '2026-08-07', score: 8.8 },
  { date: '2026-08-08', score: 8.7 },
  { date: '2026-08-09', score: 8.6 },
  { date: '2026-08-10', score: 8.5 },
  { date: '2026-08-11', score: 8.6 },
  { date: '2026-08-12', score: 8.7 },
  { date: '2026-08-13', score: 8.6 },
  { date: '2026-08-14', score: 8.7 },
  { date: '2026-08-15', score: 8.8 },
  { date: '2026-08-16', score: 8.8 }
];

export const impacts: { positive: Impact[], negative: Impact[] } = {
  positive: [
    { id: '1', label: '7h de sono na média', value: 0.5, type: 'positive' },
    { id: '2', label: 'Check-ins diários completos', value: 0.3, type: 'positive' },
    { id: '3', label: '3 sessões de exercício', value: 0.4, type: 'positive' }
  ],
  negative: [
    { id: '4', label: 'Baixa hidratação', value: -0.2, type: 'negative' },
    { id: '5', label: 'Exame de sangue pendente', value: -0.1, type: 'negative' }
  ]
};

export const challenges: Challenge[] = [
  { id: '1', icon: 'water', title: 'Hidratação Diária', description: '15 copos por dia durante 7 dias', target: 7, progress: 4, unit: 'dias', reward: 50, category: 'hydration' },
  { id: '2', icon: 'sleep', title: 'Sono Saudável', description: '7h+ de sono por 5 dias', target: 5, progress: 3, unit: 'dias', reward: 30, category: 'sleep' },
  { id: '3', icon: 'mood', title: 'Check-in Diário', description: 'Registrar humor por 7 dias', target: 7, progress: 5, unit: 'dias', reward: 40, category: 'checkin' },
  { id: '4', icon: 'heart', title: 'Exercício Regular', description: '3x exercício na semana', target: 3, progress: 1, unit: 'sessões', reward: 60, category: 'exercise' }
];

export const rewards: Reward[] = [
  { id: '1', icon: 'medications', title: '10% off Farmácia Unimed', description: 'Desconto em qualquer compra', cost: 200, available: true },
  { id: '2', icon: 'salad', title: 'Consulta de Nutrição', description: 'Sessão com nutricionista Unimed', cost: 500, available: true },
  { id: '3', icon: 'hospital', title: 'Check-up Completo', description: 'Pacote de exames preventivos', cost: 1000, available: false }
];

export const badges: Badge[] = [
  { id: '1', icon: 'flame', title: '7 Dias Seguidos', date: '12/08/2026', unlocked: true },
  { id: '2', icon: 'water', title: 'Hidratação Master', date: '10/08/2026', unlocked: true },
  { id: '3', icon: 'mood', title: 'Check-in Streak', date: '08/08/2026', unlocked: true },
  { id: '4', icon: 'heart', title: 'Atleta da Semana', unlocked: false },
  { id: '5', icon: 'star', title: 'Zen Master', unlocked: false },
  { id: '6', icon: 'star', title: 'Score Perfeito', unlocked: false }
];

export const userProfile: UserProfile = {
  name: 'Júlia Mendes',
  firstName: 'Júlia',
  avatar: '',
  ageProfile: 'adult',
  totalPoints: 850
};

export interface ExamItem {
  id: string;
  title: string;
  date: string;
  category: string;
  status: 'normal' | 'attention' | 'altered';
  pdfUrl?: string;
}

export interface ExamIndicator {
  id: string;
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'normal' | 'attention' | 'altered';
  aiSummary: string;
  percentagePosition: number;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  mealTiming: 'before' | 'during' | 'after';
  daysOfWeek: string[];
  reminderTime: string;
  reminderEnabled: boolean;
  takenToday: boolean;
  icon: string;
}

export interface CheckinEntry {
  id: string;
  date: string;
  mood: 'great' | 'good' | 'neutral' | 'bad' | 'terrible';
  energyLevel: number;
  symptoms: string[];
  notes?: string;
}

export const recentExams: ExamItem[] = [
  { id: '1', title: 'Hemograma Completo', date: '14/08/2026', category: 'Sangue', status: 'normal' },
  { id: '2', title: 'Perfil Lipídico', date: '02/08/2026', category: 'Sangue', status: 'attention' },
  { id: '3', title: 'Dosagem de Vitamina D', date: '20/07/2026', category: 'Sangue', status: 'altered' }
];

export const sampleExamIndicators: ExamIndicator[] = [
  { id: '1', name: 'Glicemia em Jejum', value: '95', unit: 'mg/dL', referenceRange: '70-99', status: 'normal', percentagePosition: 80, aiSummary: 'Sua glicose está em nível ideal. Continue mantendo uma alimentação balanceada.' },
  { id: '2', name: 'Colesterol Total', value: '210', unit: 'mg/dL', referenceRange: '< 190', status: 'attention', percentagePosition: 85, aiSummary: 'Levemente acima do recomendado. Reduzir gorduras saturadas pode ajudar.' },
  { id: '3', name: 'Vitamina D (25-OH)', value: '18', unit: 'ng/mL', referenceRange: '30-100', status: 'altered', percentagePosition: 20, aiSummary: 'Abaixo do nível ideal. Recomenda-se conversar com seu médico sobre suplementação e exposição solar.' },
  { id: '4', name: 'Hemoglobina', value: '14.2', unit: 'g/dL', referenceRange: '12-16', status: 'normal', percentagePosition: 55, aiSummary: 'Nível dentro da faixa saudável, indicando boa quantidade de hemácias.' },
  { id: '5', name: 'TSH (Tireoide)', value: '2.1', unit: 'mUI/L', referenceRange: '0.4-4.0', status: 'normal', percentagePosition: 45, aiSummary: 'Função tireoidiana normal, sem alterações detectadas.' }
];

export const medicationsList: Medication[] = [
  { id: '1', name: 'Losartana', dosage: '50mg', mealTiming: 'before', daysOfWeek: ['MO','TU','WE','TH','FR','SA','SU'], reminderTime: '08:00', reminderEnabled: true, takenToday: true, icon: 'medications' },
  { id: '2', name: 'Vitamina D', dosage: '2000UI', mealTiming: 'after', daysOfWeek: ['MO','WE','FR'], reminderTime: '12:00', reminderEnabled: true, takenToday: true, icon: 'sun' },
  { id: '3', name: 'Ômega 3', dosage: '1000mg', mealTiming: 'during', daysOfWeek: ['MO','TU','WE','TH','FR','SA','SU'], reminderTime: '13:00', reminderEnabled: false, takenToday: false, icon: 'fish' },
  { id: '4', name: 'Magnésio Dimalato', dosage: '500mg', mealTiming: 'after', daysOfWeek: ['MO','TU','WE','TH','FR','SA','SU'], reminderTime: '21:00', reminderEnabled: true, takenToday: false, icon: 'moon' }
];

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  crm: string;
  rating: number;
  reviewsCount: number;
  nextAvailable: string;
  avatar: string;
}

export interface VirtualCardData {
  holderName: string;
  cardNumber: string;
  planName: string;
  validUntil: string;
  cpf: string;
  nationalCard: string;
  qrCodeData: string;
}

export const doctorsList: Doctor[] = [
  { id: '1', name: 'Dra. Camila Rocha', specialty: 'Cardiologia & Medicina Preventiva', crm: 'CRM-SP 184.920', rating: 4.9, reviewsCount: 128, nextAvailable: 'Hoje às 15:30', avatar: 'doctor' },
  { id: '2', name: 'Dr. Lucas Silveira', specialty: 'Clínico Geral & Telemedicina', crm: 'CRM-SP 162.405', rating: 4.8, reviewsCount: 95, nextAvailable: 'Amanhã às 09:00', avatar: 'doctor' },
  { id: '3', name: 'Dra. Beatriz Lima', specialty: 'Endocrinologia & Nutrologia', crm: 'CRM-SP 191.830', rating: 5.0, reviewsCount: 154, nextAvailable: 'Quinta às 14:00', avatar: 'doctor' }
];

export const virtualCardInfo: VirtualCardData = {
  holderName: 'JÚLIA MENDES DE OLIVEIRA',
  cardNumber: '0 012 345678901 2',
  planName: 'Unimed Personal Quarto',
  validUntil: '12/2028',
  cpf: '342.891.048-22',
  nationalCard: '708.910.482.391',
  qrCodeData: 'UNICARE-UNIMED-BENEFICIARIO-00123456789012-JULIA-MENDES'
};

