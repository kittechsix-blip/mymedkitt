import type { DecisionNode } from '../models/types.js';

// Enhance the native choices so selection, history and deep links stay identical.
export function mountEpsTools(card: HTMLElement, node: DecisionNode, nodes: DecisionNode[]) {
  const choices = card.querySelector<HTMLElement>('.decision-card__options');
  if (!choices || !node.options) return;
  const buttons = Array.from(choices.children) as HTMLElement[];
  if (node.id === 'eps-patterns') {
    const windows = [
      ['Hours to days', 0, 50], ['Hours to weeks', 0, 75],
      ['Days to months', 25, 75], ['Months to years', 75, 25],
    ] as const;
    windows.forEach(([time, start, width], index) => {
      const band = document.createElement('span');
      band.className = 'eps-time';
      band.textContent = time;
      band.style.setProperty('--start', start + '%');
      band.style.setProperty('--span', width + '%');
      buttons[index]?.append(band);
    });
  }
  if (node.id !== 'eps-culprits') return;
  const input = document.createElement('input');
  input.type = 'search';
  input.placeholder = 'Drug or brand, e.g. Reglan';
  input.setAttribute('aria-label', 'Filter medication groups');
  input.className = 'eps-filter';
  const status = document.createElement('div');
  status.setAttribute('role','status');
  const terms = node.options.map(o => (o.label + ' ' + nodes.find(n => n.id === o.next)?.body).toLowerCase());
  input.oninput = () => {
    const q = input.value.trim().toLowerCase();
    buttons.forEach((button, i) => button.style.display = terms[i]?.includes(q) ? '' : 'none');
    status.textContent = terms.some(t => t.includes(q)) ? '' : 'No match in this selected list. Check prescribing information.';
  };
  choices.before(input, status);
}
