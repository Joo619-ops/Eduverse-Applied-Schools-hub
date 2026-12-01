import rawBusinessBooks from './businessBooksGrades.json';

export interface BusinessLesson {
  num: string;
  title: string;
  desc: string;
}

export interface BusinessUnit {
  number: string;
  title: string;
  projectDay: string;
  lessons: BusinessLesson[];
}

export interface BusinessBookGrade {
  id: string;
  gradeLabel: string;
  title: string;
  subtitle: string;
  stageKey: 'kg3_g3' | 'g4_g6' | 'g7_g9' | 'g10_g12';
  stageLabel: string;
  weeksCount: number;
  unitsCount: number;
  pathwayBadge?: string;
  units: BusinessUnit[];
  p1Image: string;
  p2Image: string;
  pdfUrl: string;
}

export interface BusinessBookStage {
  key: 'kg3_g3' | 'g4_g6' | 'g7_g9' | 'g10_g12';
  label: string;
  shortLabel: string;
  gradeRange: string;
  pdfUrl: string;
  description: string;
}

export const BUSINESS_BOOKS_FULL_PDF =
  '/docs/business-books/Eduverse_Business_Books_All_KG3_to_G12.pdf';

export const businessBookStages: BusinessBookStage[] = [
  {
    key: 'kg3_g3',
    label: 'KG3 & Lower Primary',
    shortLabel: 'KG3–G3',
    gradeRange: 'KG3 – Grade 3',
    pdfUrl: '/docs/business-books/Stage_1_Lower_Primary_KG3_to_G3.pdf',
    description:
      'Foundational money awareness, banking basics, customer trust, goods & services, and early entrepreneurial habits across 24 guided weeks.',
  },
  {
    key: 'g4_g6',
    label: 'Upper Primary',
    shortLabel: 'G4–G6',
    gradeRange: 'Grade 4 – Grade 6',
    pdfUrl: '/docs/business-books/Stage_2_Upper_Primary_G4_to_G6.pdf',
    description:
      'Applied classroom ventures covering market needs, budgeting, marketing mix, business operations, and recurring Project & Business Days.',
  },
  {
    key: 'g7_g9',
    label: 'Middle School',
    shortLabel: 'G7–G9',
    gradeRange: 'Grade 7 – Grade 9',
    pdfUrl: '/docs/business-books/Stage_3_Middle_School_G7_to_G9.pdf',
    description:
      'Structured financial literacy, unit economics, market positioning, digital commerce, and investor-ready pitching.',
  },
  {
    key: 'g10_g12',
    label: 'High School',
    shortLabel: 'G10–G12',
    gradeRange: 'Grade 10 – Grade 12',
    pdfUrl: '/docs/business-books/Stage_4_High_School_G10_to_G12.pdf',
    description:
      'Pre-university executive business education including both the 28-week Grade 12 Independent Capstone and the 24-week Alternative Mini MBA Pathway.',
  },
];

// Explicit ordered asset lookup matching KG3 -> Grade 12_Mini_MBA (14 plans total)
const ORDERED_ASSET_MAP: Record<
  string,
  { order: number; prefix: string; pdfFile: string; pathwayBadge?: string }
> = {
  kg3: {
    order: 0,
    prefix: 'KG3',
    pdfFile: 'Eduverse_Business_KG3_Study_Plan.pdf',
  },
  grade_01: {
    order: 1,
    prefix: 'Grade_01',
    pdfFile: 'Eduverse_Business_Grade_01_Study_Plan.pdf',
  },
  grade_02: {
    order: 2,
    prefix: 'Grade_02',
    pdfFile: 'Eduverse_Business_Grade_02_Study_Plan.pdf',
  },
  grade_03: {
    order: 3,
    prefix: 'Grade_03',
    pdfFile: 'Eduverse_Business_Grade_03_Study_Plan.pdf',
  },
  grade_04: {
    order: 4,
    prefix: 'Grade_04',
    pdfFile: 'Eduverse_Business_Grade_04_Study_Plan.pdf',
  },
  grade_05: {
    order: 5,
    prefix: 'Grade_05',
    pdfFile: 'Eduverse_Business_Grade_05_Study_Plan.pdf',
  },
  grade_06: {
    order: 6,
    prefix: 'Grade_06',
    pdfFile: 'Eduverse_Business_Grade_06_Study_Plan.pdf',
  },
  grade_07: {
    order: 7,
    prefix: 'Grade_07',
    pdfFile: 'Eduverse_Business_Grade_07_Study_Plan.pdf',
  },
  grade_08: {
    order: 8,
    prefix: 'Grade_08',
    pdfFile: 'Eduverse_Business_Grade_08_Study_Plan.pdf',
  },
  grade_09: {
    order: 9,
    prefix: 'Grade_09',
    pdfFile: 'Eduverse_Business_Grade_09_Study_Plan.pdf',
  },
  grade_10: {
    order: 10,
    prefix: 'Grade_10',
    pdfFile: 'Eduverse_Business_Grade_10_Study_Plan.pdf',
  },
  grade_11: {
    order: 11,
    prefix: 'Grade_11',
    pdfFile: 'Eduverse_Business_Grade_11_Study_Plan.pdf',
  },
  grade_12_independent: {
    order: 12,
    prefix: 'Grade_12_Independent',
    pdfFile: 'Eduverse_Business_Grade_12_Independent_Study_Plan.pdf',
    pathwayBadge: '28 Weeks · 4 Units · Comprehensive Independent Track',
  },
  grade_12_mini_mba: {
    order: 13,
    prefix: 'Grade_12_Mini_MBA',
    pdfFile: 'Eduverse_Business_Grade_12_Mini_MBA_Study_Plan.pdf',
    pathwayBadge: '24 Weeks · 3 Units · Alternative Mini MBA Pathway',
  },
};

export const businessBookGrades: BusinessBookGrade[] = [...rawBusinessBooks.grades]
  .sort(
    (a, b) =>
      (ORDERED_ASSET_MAP[a.id]?.order ?? 99) -
      (ORDERED_ASSET_MAP[b.id]?.order ?? 99)
  )
  .map((g) => {
    const meta = ORDERED_ASSET_MAP[g.id];
    return {
      id: g.id,
      gradeLabel: g.gradeLabel,
      title: g.title,
      subtitle: g.subtitle,
      stageKey: g.stageKey as BusinessBookGrade['stageKey'],
      stageLabel: g.stageLabel,
      weeksCount: g.weeksCount,
      unitsCount: g.units.length,
      pathwayBadge: meta?.pathwayBadge,
      units: g.units,
      p1Image: `/images/business-books/${meta.prefix}_p1.webp`,
      p2Image: `/images/business-books/${meta.prefix}_p2.webp`,
      pdfUrl: `/docs/business-books/${meta.pdfFile}`,
    };
  });
