// MedKitt — Data Model
// All interfaces from PRD.md Section 4

/** Module number identifying the phase of the tree (1-based). */
export type ModuleNumber = number;

/** Node types determine rendering: question=choices, info=read-only, input=form fields, result=recommendation */
export type NodeType = 'question' | 'info' | 'result' | 'input';

/** Urgency drives color-coding: critical=red, urgent=orange, routine=teal */
export type Urgency = 'routine' | 'urgent' | 'critical';

/** Confidence in the recommendation */
export type Confidence = 'definitive' | 'recommended' | 'consider';

/** Dosing confidence level for visual traffic-light color coding */
export type DosingConfidence = 'standard' | 'caution' | 'critical';

// -------------------------------------------------------------------
// Node Images (ultrasound, clinical photos)
// -------------------------------------------------------------------

export interface NodeImage {
  /** Relative path from docs/, e.g. 'images/pneumothorax/us-anatomy.png' */
  src: string;
  /** Accessibility alt text (required) */
  alt: string;
  /** Optional figure caption displayed below image */
  caption?: string;
  /** Opt out of the 170 px inline height cap on option cards (tall/portrait figures only) */
  uncapped?: boolean;
  /** Draw after Continue and More Details, so large pictures do not push them down */
  belowDetails?: boolean;
  /** A clinical warning about how to read the picture, shown above the caption */
  note?: string;
  /** https page the picture came from, linked beside the caption */
  sourceUrl?: string;
  /** https page of the license terms, linked beside the caption */
  licenseUrl?: string;
}

// -------------------------------------------------------------------
// Decision Tree Nodes
// -------------------------------------------------------------------

export interface DecisionNode {
  id: string;
  type: NodeType;
  module: ModuleNumber;
  title: string;
  /** Clinical content / question text */
  body: string;
  /** Reference numbers (index into evidence citations) */
  citation?: number[];
  /** For question nodes — the choices the user picks from */
  options?: NodeOption[];
  /** For input nodes — form fields (e.g. CSF values) */
  inputs?: NodeInput[];
  /** Default next node ID (used when there are no options, e.g. info nodes) */
  next?: string;
  /** For result nodes — the clinical recommendation */
  recommendation?: string;
  /** For result nodes — treatment details */
  treatment?: TreatmentRegimen;
  /** For result nodes — confidence level */
  confidence?: Confidence;
  /** Optional images to display (e.g., ultrasound reference images) */
  images?: NodeImage[];
  /**
   * Optional links rendered as buttons under the node (e.g., PESI, sPESI).
   *
   * `kind` selects the route the button navigates to:
   *   'calculator' (default) → #/calculator/{id}   — src/components/calculator.ts CALCULATORS
   *   'tree'                 → #/tree/{id}         — src/data/trees/{id}.ts
   *   'info'                 → #/info/{id}         — src/data/info-pages.ts
   *
   * `node` (only with kind:'tree') deep-links to a specific node via the
   * existing #/tree/{id}/node/{node} route. Use it to jump to a pathway the
   * consult ALREADY contains instead of sending the clinician to a second
   * consult that covers the same ground — one source of truth per pathway.
   *
   * WHY THIS EXISTS: several consults linked reference content that lives as a
   * TREE or INFO page (e.g. resuscitative-hysterotomy, tetanus, anticoag-reversal)
   * through this array. Because the renderer used to hardcode the /calculator/
   * route, every one of those buttons dead-ended on "Calculator Not Found".
   * scripts/lint-calculator-refs.mjs validates each entry against the registry
   * matching its `kind`, so a bad tree/info id cannot hide behind the new field.
   */
  calculatorLinks?: {
    id: string;
    label: string;
    kind?: 'calculator' | 'tree' | 'info';
    node?: string;
    /** 'top': a button right under the title. 'choices': a key among the answer buttons. Omitted: the usual row below the card. */
    slot?: 'top' | 'choices';
    /** Red (clinically dangerous) or orange (urgent) key; omitted: the plain button. */
    tone?: 'critical' | 'urgent';
  }[];
  /** Feature 2: Progressive disclosure - When to use this node */
  whenToUse?: string;
  /** Feature 2: Progressive disclosure - Clinical pearls */
  pearls?: string;
  /** Feature 2: Progressive disclosure - Evidence summary */
  evidence?: string;
  /** Need-to-Know: One-line clinical summary (10-20 words) for accordion mode */
  summary?: string;
  /** Need-to-Know: Info nodes that can be auto-skipped for experts */
  skippable?: boolean;
  /** Need-to-Know: Safety level — always-visible banner above accordion */
  safetyLevel?: 'critical' | 'warning';
  /** Triggers a custom modal on render. 'mse-dictation' opens the MSE summary card. */
  summaryHook?: 'mse-dictation';
}

export interface NodeOption {
  label: string;
  description?: string;
  /** Node ID to navigate to when this option is selected */
  next: string;
  urgency?: Urgency;
}

export interface NodeInput {
  name: string;
  type: 'number' | 'select' | 'checkbox';
  label: string;
  /** Display unit (e.g. "cells/mm³", "mg/dL") */
  unit?: string;
  /** For select/checkbox inputs */
  options?: InputOption[];
}

export interface InputOption {
  label: string;
  value: string;
  /** Options sharing a group behave like radio choices within that checkbox input. */
  exclusiveGroup?: string;
  /** Option values to deselect when this option is selected. */
  conflictsWith?: string[];
}

// -------------------------------------------------------------------
// Treatment
// -------------------------------------------------------------------

export interface TreatmentRegimen {
  firstLine: DrugRegimen;
  alternative?: DrugRegimen;
  pcnAllergy?: DrugRegimen;
  /** A further option that is not a penicillin-allergy alternative (shown as "Other option") */
  otherOption?: DrugRegimen;
  /** Additional context-specific regimens (e.g., nsaidAllergy, vascularContraindication, adjunct, dischargeMeds) */
  [key: string]: DrugRegimen | string | undefined;
  /** Follow-up monitoring instructions */
  monitoring: string;
}

export interface DrugRegimen {
  drug: string;
  dose: string;
  route: string;
  frequency: string;
  duration: string;
  notes?: string;
  /** Dosing confidence: standard (green), caution (amber), critical (red) */
  confidence?: DosingConfidence;
}

// -------------------------------------------------------------------
// Category System
// -------------------------------------------------------------------

export interface Category {
  id: string;
  name: string;
  icon: string;
  decisionTrees: DecisionTreeMeta[];
  isCustom: boolean;
}

export interface DecisionTreeMeta {
  id: string;
  title: string;
  subtitle: string;
  categoryId: string;
  version: string;
  nodeCount: number;
  /** ID of the first node in the tree */
  entryNodeId: string;
  /**
   * Tree kind. `'hub'` trees aggregate multiple downstream consults via cross-tree links;
   * `'procedure'` trees are mandatory-image procedure consults; `'standard'` is the default.
   * Client-side property only — NOT persisted to Supabase in v1. The hardcoded TREE_REGISTRY
   * is the source of truth; `mergeHardcodedConsults()` overlays this field unconditionally so
   * a fresh-looking DB row missing `type` still renders correctly.
   */
  type?: 'standard' | 'hub' | 'procedure';
  /**
   * For `type: 'hub'` trees only: the category whose color/identity the hub should adopt
   * in the Chief Complaint Hubs dashboard view. Defaults to `categoryId` when unset.
   * Example: `headache-hub` is canonically `emergency-medicine` (for routing + tab),
   * but visually represents the Neurology specialty → `displayCategoryId: 'neurology'`.
   */
  displayCategoryId?: string;
}

// -------------------------------------------------------------------
// User Session State
// -------------------------------------------------------------------

export interface TreeSession {
  treeId: string;
  currentNodeId: string;
  /** Stack of visited node IDs for back navigation */
  history: string[];
  /** Accumulated answers keyed by node ID */
  answers: Record<string, string | number | boolean | string[]>;
  startedAt: number;
}
