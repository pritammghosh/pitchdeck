import { ReactNode } from 'react';

export enum SlideType {
  TITLE = 'TITLE',
  BULLET_LEFT_IMG_RIGHT = 'BULLET_LEFT_IMG_RIGHT',
  BULLET_RIGHT_IMG_LEFT = 'BULLET_RIGHT_IMG_LEFT',
  CENTERED_TEXT = 'CENTERED_TEXT',
  GRID_CARDS = 'GRID_CARDS',
  CHART_PIE = 'CHART_PIE',
  TIMELINE = 'TIMELINE',
  QA = 'QA',
  BIG_NUMBER = 'BIG_NUMBER'
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface SlideContent {
  id: string;
  type: SlideType;
  title: string;
  subtitle?: string;
  bullets?: string[];
  description?: string;
  image?: string;
  chartData?: ChartDataPoint[];
  cards?: { title: string; content: string; icon?: ReactNode }[];
  milestones?: { month: string; title: string; desc: string }[];
  qa?: { question: string; answer: string }[];
  stat?: { value: string; label: string };
}
