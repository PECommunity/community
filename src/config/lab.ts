export interface LabExperiment {
  slug: string;
  title: string;
  englishTitle: string;
  description: string;
  href: string;
  status: 'ACTIVE' | 'BETA';
  tags: string[];
  accent: string;
}

export const labExperiments: LabExperiment[] = [
  {
    slug: 'pemm',
    title: '平台工程成熟度模型',
    englishTitle: 'PEMM Assessment',
    description: '通过结构化评估，识别平台能力现状、演进阶段与下一步改进方向。',
    href: '/lab/pemm',
    status: 'ACTIVE',
    tags: ['评估工具', '成熟度模型', '平台演进'],
    accent: '#00A88F',
  },
];
