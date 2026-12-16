import { DRUG_PACKER_STUFFER_CITATIONS as refs, DRUG_PACKER_STUFFER_NODES as nodes } from './trees/drug-packer-stuffer.js';
const handoff = nodes.find(n => n.id === 'drug-packer-stuffer-transfer');
export const packetClearance = {
    id: 'packet-clearance', title: 'Pre-transfer checklist', subtitle: 'Adult • Drug Packer/Stuffer',
    description: 'Reassess any new symptoms immediately. A stuffer observation interval cannot clear a packer.',
    fields: [], results: [], thresholdNote: 'Confirm the disposition with toxicology. US Poison Control 1-800-222-1222.',
    citations: refs.filter(r => handoff.citation?.includes(r.num)).map(r => r.text),
    customRender(container) {
        const status = document.createElement('output');
        status.setAttribute('aria-live', 'polite');
        const checks = handoff.body.split('\n').filter(line => line.startsWith('• ')).map(line => {
            const label = document.createElement('label');
            label.style.cssText = 'display:flex;align-items:start;gap:12px;padding:12px 0;line-height:1.5';
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.style.cssText = 'flex:0 0 22px;width:22px;height:22px';
            label.append(input, line.slice(2));
            container.append(label);
            return input;
        });
        const refresh = () => {
            const pending = checks.filter(c => !c.checked).length;
            status.textContent = pending ? pending + ' pending. Reassess before transfer.' :
                'Review with the treating team. This checklist cannot authorize discharge.';
        };
        checks.forEach(c => c.onchange = refresh);
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.textContent = 'Reset checklist';
        reset.style.cssText = 'display:block;margin-top:16px;padding:12px;font:inherit';
        reset.onclick = () => { checks.forEach(c => c.checked = false); refresh(); };
        container.append(status, reset);
        refresh();
    },
};
