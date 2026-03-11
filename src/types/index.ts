export type PatternType = 'creational' | 'structural' | 'behavioral';

export interface Pattern {
  id: string;
  name: string;
  englishName: string;
  type: PatternType;
  description: string;
  analogy: string;
  scenario: string;
  code: string;
  explanation: string;
}
