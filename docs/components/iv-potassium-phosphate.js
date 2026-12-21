const hold = (description) => ({ value: 'Hold', label: 'No preparation calculated', description, colorVar: '--color-danger' });
const fmt = (n) => String(Number(n.toFixed(3)));
export const IV_KPHOS = {
    id: 'iv-potassium-phosphate', title: 'IV Potassium Phosphate',
    subtitle: 'Adult severe hypophosphatemia • phosphorus <1 mg/dL',
    description: 'Concentrate only. Verify 3 mmol phosphorus and 4.4 mEq potassium per mL. Use actual weight. For marked obesity confirm adjusted dosing weight with pharmacy.',
    fields: [
        { name: 'weight', label: 'Dosing weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
        { name: 'potassium', label: 'Serum potassium', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'egfr', label: 'Stable eGFR', type: 'number', points: 0, valueIsPoints: true, unit: 'mL/min/1.73 m²' },
        { name: 'dose', label: 'Initial phosphorus dose', type: 'select', points: 0, hideOptionPoints: true,
            selectOptions: [{ label: 'Choose regimen', points: 0 }, ...[44, 50, 60, 64].map(points => ({ points, label: (points / 100).toFixed(2) + ' mmol/kg' }))] },
        { name: 'access', label: 'Venous access', type: 'select', points: 0, hideOptionPoints: true,
            selectOptions: [{ label: 'Choose line', points: 0 }, { label: 'Peripheral', points: 1 }, { label: 'Central', points: 2 }] },
        { name: 'verified', label: 'Adult • P <1 mg/dL • normal calcium • stable renal function', description: 'Exclude AKI, anuria, ESRD and potassium accumulation. Review all potassium sources and total fluid volume.', type: 'toggle', points: 0 },
    ],
    results: [], dockAlways: true,
    thresholdNote: 'Start at 0.44 mmol/kg for eGFR 30 to <60. Maximum 45 mmol per dose. Example schedule uses sequential bags over at least 6 h. Confirm with pharmacy and local protocol.',
    citations: ['Vanderbilt University Medical Center. Phosphorous Replacement, p. 3. https://www.vumc.org/trauma-and-scc/sites/default/files/public_files/Manual/Nurse%20Managed%20Electrolyte%20Imbalance%20Protocol.pdf#page=3', 'Potassium Phosphates Injection, USP. Tables 1–3 and sections 2.1–2.2, 4–5. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fbbd8380-9848-4862-8c73-2f53fcdf7120'],
    computeResult({ weight, potassium, egfr, dose, access, verified }) {
        if (potassium >= 4)
            return hold('K ≥4 mEq/L. Use a non-potassium source if replacement is indicated.');
        if (egfr < 30)
            return hold('eGFR below 30 or missing. Do not use in severe renal impairment or ESRD.');
        if (![weight, potassium, egfr].every(n => Number.isFinite(n) && n > 0) || verified !== 1 ||
            ![44, 50, 60, 64].includes(dose) || ![1, 2].includes(access))
            return hold('Complete the fields and confirm eligibility before mixing.');
        if (weight < 20 || weight > 300)
            return hold('Outside this adult tool’s weight limits. Verify dosing weight with pharmacy.');
        if (egfr < 60 && dose !== 44)
            return hold('For stable eGFR 30 to <60, select 0.44 mmol/kg and monitor closely.');
        const raw = weight * dose / 100;
        const total = Math.min(45, raw);
        const peripheral = access === 1;
        // At most 17 mmol per 250 mL peripheral or 18 mmol per 100 mL central.
        const bags = Math.max(2, Math.ceil(total / (peripheral ? 17 : 18)));
        const volume = peripheral ? 250 : 100;
        const perBag = total / bags;
        const stock = perBag / 3;
        const k = stock * 4.4;
        return {
            value: fmt(total) + ' mmol P',
            label: fmt(k * bags) + ' mEq K total • ' + (peripheral ? 'peripheral' : 'central') + ' • ' + (bags * 3) + ' h',
            description: [
                raw > 45 ? 'Single dose capped at 45 mmol. Do not automatically give the balance.' : '',
                '**' + bags + ' equal bags in sequence • one order**',
                'Each bag: ' + fmt(perBag) + ' mmol P + ' + fmt(k) + ' mEq K. Pharmacy: aseptically dilute ' + fmt(stock) + ' mL concentrate with NS or D5W to ' + volume + ' mL FINAL. Mix and inspect for particles. Verify rounding. Stagger preparation. Finish each bag within 4 h of dilution at room temperature (Fresenius Kabi).',
                '**Pump each bag over 3 h** • ≈' + (volume / 3).toFixed(1) + ' mL/h. Set volume and duration. Total ' + (volume * bags) + ' mL. Never overlap bags.',
                fmt(perBag / 3) + ' mmol P/h • ' + fmt(k / 3) + ' mEq K/h. Never IV push. No calcium in the line.',
                'Telemetry. Monitor P, K, Ca, Mg and renal function during and after infusion. Reassess before any repeat dose.',
            ].filter(Boolean).join('\n\n'), colorVar: '--color-primary',
        };
    },
};
