import { showInfoModal } from './info-page.js';
import { isSharedMode } from '../services/shared-mode.js';

export const RHEUM_DIAGNOSIS: Record<string, readonly [string, string]> = {
  'rheumatoid-arthritis': ['ra-start', 'rheum-dx-ra'],
  'giant-cell-arteritis-pmr': ['gca-start', 'rheum-dx-gca'],
  'systemic-lupus-erythematosus': ['sle-start', 'rheum-dx-sle'],
  'systemic-vasculitis': ['vasc-start', 'rheum-dx-vasc'],
  'systemic-sclerosis': ['ssc-start', 'rheum-dx-ssc'],
  'inflammatory-myopathies': ['iim-start', 'rheum-dx-iim'],
  'antiphospholipid-syndrome': ['aps-start', 'rheum-dx-aps'],
  'acute-monoarthritis-hub': ['mono-start', 'rheum-dx-mono'],
  'septic-arthritis': ['sa-start', 'rheum-dx-septic'],
  'gout': ['gout-start', 'rheum-dx-gout'],
};

export function diagnosisButton(treeId: string, nodeId: string): HTMLButtonElement | null {
  const guide = RHEUM_DIAGNOSIS[treeId];
  const category = treeId === 'rheumatology' && !nodeId;
  if ((!category && guide?.[0] !== nodeId) || isSharedMode()) return null;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'rheum-diagnosis';
  button.setAttribute('aria-haspopup', 'dialog');
  button.textContent = category ? 'Start with symptoms' : 'No prior diagnosis?';
  button.addEventListener('click', () => {
    if (category) sessionStorage.setItem('medkitt-source-category', 'rheumatology');
    showInfoModal(category ? 'rheum-dx-start' : guide[1]);
  });
  return button;
}
