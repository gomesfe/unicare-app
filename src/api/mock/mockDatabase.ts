/**
 * In-Memory Mock Database for UniCare Mobile
 * Fornece persistência de estado mock e dados realistas para testes e desenvolvimento offline.
 */

import {
  UserSessionDto,
  UserProfileDto,
  HealthScoreSummaryDto,
  DashboardLayoutDto,
  ExamItemDto,
  ActionPlanDto,
  DigitalHealthCardDto,
  ChallengeDto,
  RewardDto,
  BadgeDto,
} from '../dto';

export const mockCurrentUser: UserSessionDto = {
  id: 'usr_001',
  name: 'Maria Clara Souza',
  firstName: 'Maria Clara',
  email: 'maria.clara@unimed.com.br',
  cpf: '123.456.789-00',
  unimedCardNumber: '0054 8291 0023 9910 0',
  planName: 'Unimed Nacional Especial',
  avatarUrl: undefined,
  onboardingCompleted: true,
  lgpdAccepted: true,
};

export const mockUserProfile: UserProfileDto = {
  id: 'usr_001',
  name: 'Maria Clara Souza',
  firstName: 'Maria Clara',
  email: 'maria.clara@unimed.com.br',
  birthDate: '1992-05-14',
  genderIdentity: 'mulher_cis',
  displayDensity: 'balanced',
  fontScaleOverride: undefined,
  darkMode: false,
  totalPoints: 850,
};

export const mockHealthScore: HealthScoreSummaryDto = {
  overallScore: 82,
  grade: 'A',
  gradeDescription: 'Excelente (+4% no mês)',
  monthlyTrendPercent: 4.2,
  totalPoints: 850,
  maxPoints: 1000,
  systems: [
    {
      id: 'cardiac',
      name: 'Cardíaco',
      score: 9.2,
      maxScore: 10,
      trend: 0.5,
      status: 'excelente',
      color: '#EC4899',
      icon: 'heart',
      insights: ['Pressão arterial e frequência em repouso ideais', 'VFC dentro da faixa ótima (58ms)'],
    },
    {
      id: 'cerebral',
      name: 'Cerebral & Sono',
      score: 8.5,
      maxScore: 10,
      trend: 0.1,
      status: 'bom',
      color: '#8B5CF6',
      icon: 'brain',
      insights: ['Média de 7h 20m com 24% de estágio REM', 'Estresse autorrelatado em nível baixo'],
    },
    {
      id: 'pulmonary',
      name: 'Pulmonar',
      score: 9.0,
      maxScore: 10,
      trend: 0.2,
      status: 'excelente',
      color: '#0284C7',
      icon: 'lungs',
      insights: ['Capacidade cardiorrespiratória satisfatória nos treinos'],
    },
    {
      id: 'digestive',
      name: 'Digestivo & Nutrição',
      score: 7.8,
      maxScore: 10,
      trend: -0.3,
      status: 'bom',
      color: '#F59E0B',
      icon: 'nutrition',
      insights: ['Consumo proteico adequado', 'Aumentar fibras no jantar para estabilidade glicêmica'],
    },
    {
      id: 'endocrine',
      name: 'Metabólico / Endócrino',
      score: 8.9,
      maxScore: 10,
      trend: 0.4,
      status: 'excelente',
      color: '#B1D34B',
      icon: 'shield',
      insights: ['Glicemia em jejum de 89 mg/dL (ótima)'],
    },
    {
      id: 'immune',
      name: 'Imunológico',
      score: 9.4,
      maxScore: 10,
      trend: 0.6,
      status: 'excelente',
      color: '#00995D',
      icon: 'shield',
      insights: ['Leucograma e marcadores inflamatórios estáveis'],
    },
  ],
  history: [
    { date: '2026-08-01', score: 78 },
    { date: '2026-08-05', score: 79 },
    { date: '2026-08-10', score: 80 },
    { date: '2026-08-15', score: 81 },
    { date: '2026-08-19', score: 82 },
  ],
  topImpacts: [
    {
      category: 'Sono',
      label: 'Regularidade de Sono',
      impactValue: 3.5,
      type: 'positive',
      actionableRecommendation: 'Dormir antes das 23h manteve o REM ótimo.',
    },
    {
      category: 'Hidratação',
      label: 'Meta Diária de Água',
      impactValue: 2.0,
      type: 'positive',
      actionableRecommendation: '1.6L atingidos até às 14h.',
    },
    {
      category: 'Sedentarismo',
      label: 'Intervalo Sentada',
      impactValue: -1.2,
      type: 'negative',
      actionableRecommendation: 'Faça pausas ativas de 5 min a cada 2 horas de trabalho.',
    },
  ],
  aiRecommendation: 'Seus exames recentes e rotina mantêm seu score na faixa de excelência. Continue com a hidratação constante.',
};

export const mockDashboardLayout: DashboardLayoutDto = {
  userId: 'usr_001',
  lastSyncedAt: new Date().toISOString(),
  widgets: [
    { id: 'healthScore', type: 'healthScore', title: 'Health Score', size: 'large', order: 0, tint: 'green', isVisible: true, minSize: 'small', maxSize: 'large' },
    { id: 'sleep', type: 'sleep', title: 'Sono', size: 'small', order: 1, tint: 'peach', isVisible: true, minSize: 'small', maxSize: 'large' },
    { id: 'water', type: 'water', title: 'Água', size: 'small', order: 2, tint: 'blue', isVisible: true, minSize: 'small', maxSize: 'large' },
    { id: 'food', type: 'food', title: 'Nutrição', size: 'small', order: 3, tint: 'pink', isVisible: true, minSize: 'small', maxSize: 'large' },
    { id: 'exercise', type: 'exercise', title: 'Exercício', size: 'small', order: 4, tint: 'green', isVisible: true, minSize: 'small', maxSize: 'large' },
    { id: 'heart', type: 'heart', title: 'Frequência', size: 'medium', order: 5, tint: 'orange', isVisible: true, minSize: 'small', maxSize: 'large' },
    { id: 'exams', type: 'exams', title: 'Exames IA', size: 'small', order: 6, tint: 'purple', isVisible: true, minSize: 'small', maxSize: 'large' },
    { id: 'card', type: 'card', title: 'Carteirinha', size: 'medium', order: 7, tint: 'white', isVisible: true, minSize: 'small', maxSize: 'large' },
  ],
};

export const mockExamsList: ExamItemDto[] = [
  {
    id: 'ex_001',
    title: 'Hemograma Completo com IA',
    laboratoryName: 'Laboratório Unimed Central',
    collectionDate: '2026-08-18',
    category: 'sangue',
    aiProcessed: true,
    alertsCount: 0,
    createdAt: '2026-08-18T14:30:00Z',
    aiSummary: 'Todos os 18 índices analisados estão dentro da normalidade clínica.',
    biomarkers: [
      {
        name: 'Hemoglobina',
        currentValue: 14.2,
        unit: 'g/dL',
        referenceMin: 12.0,
        referenceMax: 16.0,
        status: 'ideal',
        plainTextExplanation: 'Transporta oxigênio pelo seu corpo. Nível excelente, sem sinais de anemia.',
        clinicalImportance: 'Vital para energia e disposição diária.',
      },
      {
        name: 'Glicemia em Jejum',
        currentValue: 89,
        unit: 'mg/dL',
        referenceMin: 70,
        referenceMax: 99,
        status: 'ideal',
        plainTextExplanation: 'Nível de açúcar no sangue. Perfeitamente controlado.',
        clinicalImportance: 'Prevenção de resistência à insulina e diabetes.',
      },
      {
        name: 'Colesterol Total',
        currentValue: 172,
        unit: 'mg/dL',
        referenceMin: 120,
        referenceMax: 190,
        status: 'normal',
        plainTextExplanation: 'Gordura essencial na corrente sanguínea. Nível saudável.',
        clinicalImportance: 'Proteção cardiovascular.',
      },
    ],
  },
];

export const mockActionPlan: ActionPlanDto = {
  date: new Date().toISOString().split('T')[0],
  dailyProgressPercentage: 78,
  aiSuggestedFocus: 'Complete os últimos 400ml de água e realize 15 min de alongamento.',
  weeklyTargetCompletionRate: 88,
  habits: [
    { id: 'h_water', category: 'water', title: 'Água', targetValue: 2000, currentValue: 1600, unit: 'ml', completed: false, historyToday: [{ time: '08:00', amount: 400 }, { time: '10:15', amount: 500 }, { time: '12:30', amount: 400 }, { time: '14:00', amount: 300 }] },
    { id: 'h_sleep', category: 'sleep', title: 'Sono Reparador', targetValue: 8, currentValue: 7.3, unit: 'horas', completed: true, historyToday: [] },
    { id: 'h_exercise', category: 'exercise', title: 'Passos Diários', targetValue: 10000, currentValue: 5420, unit: 'passos', completed: false, historyToday: [] },
    { id: 'h_food', category: 'food', title: 'Calorias Balanceadas', targetValue: 2000, currentValue: 1480, unit: 'kcal', completed: false, historyToday: [] },
  ],
};

export const mockDigitalCard: DigitalHealthCardDto = {
  beneficiaryName: 'MARIA CLARA SOUZA',
  cardNumber: '0054 8291 0023 9910 0',
  planName: 'Unimed Nacional Especial',
  planCode: 'UNI-SP-4491',
  validUntil: '12/2028',
  segmentation: 'Ambulatorial + Hospitalar com Obstetrícia',
  accommodation: 'Apartamento',
  nationalCoverage: true,
  ansRegisterNumber: '30591-1',
  qrCodeToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.unicare.card.valid',
  hasCarencia: false,
  carencias: [],
};

export const mockChallenges: ChallengeDto[] = [
  { id: 'ch_1', icon: 'water', title: 'Hidratação 2L por 5 dias', description: 'Beba ao menos 2 litros de água todos os dias da semana.', target: 5, progress: 3, unit: 'dias', rewardPoints: 150, category: 'hydration', completed: false },
  { id: 'ch_2', icon: 'footsteps', title: '10.000 passos no sábado', description: 'Atinja 10 mil passos em um único dia.', target: 10000, progress: 5420, unit: 'passos', rewardPoints: 100, category: 'exercise', completed: false },
  { id: 'ch_3', icon: 'shield', title: 'Check-in por 7 dias seguidos', description: 'Registre como você se sente todos os dias.', target: 7, progress: 5, unit: 'dias', rewardPoints: 200, category: 'checkin', completed: false },
];

export const mockRewards: RewardDto[] = [
  { id: 'rw_1', icon: 'shield', title: 'Desconto de 25% na Drogasil / Raia', description: 'Válido em medicamentos e itens de higiene.', costPoints: 300, available: true, partnerName: 'Droga Raia', discountPercentage: 25, category: 'farmacia' },
  { id: 'rw_2', icon: 'flame', title: '1 Mês Grátis TotalPass', description: 'Acesso a milhares de academias e estúdios.', costPoints: 600, available: true, partnerName: 'TotalPass', category: 'academia' },
  { id: 'rw_3', icon: 'food', title: '15% OFF em Hortifruti e Orgânicos', description: 'Cupom exclusivo para compras saudáveis.', costPoints: 250, available: true, partnerName: 'Zona Sul / Pão de Açúcar', discountPercentage: 15, category: 'alimentacao' },
];

export const mockBadges: BadgeDto[] = [
  { id: 'bg_1', icon: 'shield', title: 'Pioneira UniCare', description: 'Completou o onboarding e a primeira anamnese preventiva.', unlockedAt: '2026-08-01', unlocked: true },
  { id: 'bg_2', icon: 'water', title: 'Mestre da Hidratação', description: 'Atingiu a meta de água por 7 dias consecutivos.', unlockedAt: '2026-08-10', unlocked: true },
  { id: 'bg_3', icon: 'heart', title: 'Coração de Atleta', description: 'Manteve 5 treinos de zona cardiovascular na semana.', unlocked: false },
];
