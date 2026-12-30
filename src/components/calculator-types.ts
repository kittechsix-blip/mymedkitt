// Types shared by calculator.ts and the definition files under calculators/.

export interface SelectOption {
  label: string;
  points: number;
}

export interface CalculatorField {
  name: string;
  label: string;
  type: 'number' | 'toggle' | 'select';
  /** Fixed points added when toggle is ON */
  points: number;
  /** For number fields: if true, the field value itself is the point value (e.g., age) */
  valueIsPoints?: boolean;
  /** Subtitle text shown below the label */
  description?: string;
  /** Unit label for number inputs */
  unit?: string;
  /** For select fields: the available options */
  selectOptions?: SelectOption[];
  /** For formula calculators where option numeric values are clinical inputs, not score points */
  hideOptionPoints?: boolean;
  /** For number fields: allow negative values (default false) */
  allowNegative?: boolean;
  /** Select fields: a short bullet list shown under the description (e.g. the contraindications to screen) */
  bullets?: string[];
}

export interface CalculatorResultRange {
  /** Minimum score (inclusive) */
  min: number;
  /** Maximum score (exclusive, or Infinity for the last range) */
  max: number;
  /** Risk class label (e.g., "Class I", "Low Risk") */
  label: string;
  /** Risk level description */
  risk: string;
  /** 30-day mortality text */
  mortality: string;
  /** CSS color variable name */
  colorVar: string;
}

export interface CalculatorDefinition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fields: CalculatorField[];
  results: CalculatorResultRange[];
  /** Threshold text shown below score */
  thresholdNote: string;
  /** Source citations */
  citations: string[];
  /** Optional formula-based computation. If present, overrides sum-and-threshold scoring. */
  computeResult?: (values: Record<string, number>) => {
    value: string;
    label: string;
    description: string;
    colorVar: string;
  };
  /** Optional custom renderer for interactive UI (e.g., SVG body diagrams). When present, replaces standard field list. */
  customRender?: (container: HTMLElement, onUpdate: (values: Record<string, number>) => void) => void;
  /** Optional "how this works" explainer: an info page opened from a link under the description. */
  explainer?: { infoPageId: string; label: string };
  /** Optional link to another calculator, under the description. */
  related?: { calculatorId: string; label: string };
  /** Optional figure shown after the description and before the fields. Tap opens the image lightbox. */
  image?: { src: string; alt: string; caption?: string };
  /** Long result: questions first and the docked result bar at every screen width (never the sticky top bar). */
  dockAlways?: boolean;
}
