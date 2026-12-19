/**
 * Hand-written SERP titles (<= 60 chars) and meta descriptions (<= 155 chars) for insight pages.
 * Each one targets the queries Google Search Console shows the page already earns impressions for
 * (GSC export 2026-12-11). Pages not listed here fall back to an auto-generated title.
 */
export const INSIGHT_SEO: Record<string, { title: string; description?: string }> = {
  'custom-rabbit-polyclonal-antibody-production-protocol-guide': {
    title: 'Polyclonal Antibody Production Protocol: Step-by-Step Guide',
    description:
      'Rabbit polyclonal antibody protocol: immunization schedule, test bleeds, affinity purification & ELISA titer ≥1:256,000. Typical turnaround 2-3 months.',
  },
  'custom-rabbit-monoclonal-antibody-production-india-guide': {
    title: 'Custom Rabbit Monoclonal Antibody Production in India',
    description:
      'When to choose custom rabbit monoclonal antibodies over mouse hybridomas: affinity, epitope coverage, QC and scale-up timelines. Get a project quote.',
  },
  'elisa-assay-false-positives-heterophilic-antibodies-solution': {
    title: 'ELISA False Positives: Fixing HAMA & RF Interference',
    description:
      'Negative samples reading high in your sandwich ELISA? How HAMA and rheumatoid factor bridge capture and detection antibodies, and the blockers that fix it.',
  },
  'cho-cell-culture-titer-optimization-fed-batch': {
    title: 'CHO Fed-Batch Titer Optimization: Raise mAb Titers',
    description:
      'Raise fed-batch CHO mAb titers: temperature shifts, feed strategy, lactate and ammonia control, and trace feeds that protect glycan quality at scale.',
  },
  'diagnostic-cdmo-contract-manufacturing-selection-guide': {
    title: 'How to Choose a Diagnostic CDMO for POC & IVD Assays',
    description:
      'Checklist for selecting a diagnostic CDMO for point-of-care and IVD assays: tech transfer, ISO 13485 quality, scale-up capacity, IP terms and cost drivers.',
  },
  'downstream-protein-a-chromatography-resin-fouling-cip': {
    title: 'Protein A Resin Lifetime: Fouling, CIP & Reuse Cycles',
    description:
      'Extend Protein A resin lifetime: what causes fouling and capacity loss, CIP protocols that work, and how to track binding capacity across reuse cycles.',
  },
  'carrier-free-recombinant-antigens-conjugation-efficiency': {
    title: 'Why Carrier-Free Antibodies Matter for Conjugation',
    description:
      'BSA and gelatin carriers compete for gold, HRP and biotin labels. See how carrier-free antibodies and antigens raise conjugation efficiency and signal.',
  },
  'india-custom-antibody-service-market-assay-development-guide': {
    title: 'India Custom Antibody Services Market: 2026 Guide',
    description:
      "Overview of India's custom monoclonal and polyclonal antibody services market: providers, pricing drivers, timelines and what IVD developers should ask.",
  },
  'troubleshooting-high-background-noise-lateral-flow-assays': {
    title: 'Lateral Flow High Background & False Positives: Fixes',
  },
  'ce-ivdr-compliance-analytical-performance-protocols': {
    title: 'EU IVDR 2017/746: Analytical Performance Protocols',
  },
  'ai-driven-antibody-discovery-epitope-binning-tools': {
    title: 'AI Antibody Discovery & Epitope Binning Tools Compared',
  },
  'hrp-biotin-gold-nanoparticle-antibody-conjugation-guide': {
    title: 'HRP, Biotin & Gold Antibody Conjugation Protocols',
  },

  // Restored IVD whitepapers
  'hiv-1-2-p24-fourth-generation-rapid-test-recombinant-antigens': {
    title: 'HIV 1/2 Recombinant Antigen & p24 Antibody Supplier India',
    description:
      'HIV 1/2 recombinant antigens and anti-p24 antibody pairs for 4th-generation rapid tests and ELISA, made by a Bangalore IVD raw material maker.',
  },
  'cardiac-troponin-i-ctni-monoclonal-antibody-pairs-clia-poct': {
    title: 'cTnI Antibody Pairs for CLIA & POCT Troponin Assays',
    description:
      'Matched cardiac troponin I (cTnI) monoclonal antibody pairs for CLIA, FIA and POCT assays: epitope selection, calibration and interference control.',
  },
  'dengue-ns1-antigen-antibody-pairs-rapid-test-manufacturing': {
    title: 'Dengue NS1 Antigen & Antibody Pairs for Rapid Tests',
    description:
      'Dengue NS1 recombinant antigen and matched antibody pairs for rapid test and ELISA makers in India: serotype coverage, cross-reactivity and LoD data.',
  },
  'malaria-pf-pv-hrp2-pldh-raw-materials-rapid-diagnostic-tests': {
    title: 'Malaria HRP2 & pLDH Antibodies for Rapid Tests',
    description:
      'Pf-HRP2, Pv-LDH and pan-pLDH antigens and antibody pairs for malaria RDTs: hrp2 deletions, prozone effect and post-treatment persistence explained.',
  },
  'hbsag-hcv-syphilis-blood-bank-screening-ivd-reagents-india': {
    title: 'HBsAg, HCV & Syphilis Reagents for Blood Screening',
    description:
      'HBsAg antibodies, HCV polyprotein and syphilis recombinant antigens for blood bank screening kits: mutant detection, window period, false positives.',
  },
  'nitrocellulose-membrane-blocking-buffer-formulation-lateral-flow': {
    title: 'Nitrocellulose Membrane Blocking for Lateral Flow Assays',
  },
  '40nm-colloidal-gold-conjugation-protocol-lateral-flow-assays': {
    title: '40nm Colloidal Gold Conjugation Protocol for Lateral Flow',
  },
  'diagnostic-antibody-supplier-india-ivd-antibodies': {
    title: 'IVD Antibody Supplier Checklist: 6 Things to Verify',
    description:
      'Vetting an IVD antibody supplier? Check SEC-HPLC purity, carrier-free format, matched-pair data, thermal stability, lot reservation and tech support.',
  },
  'recombinant-antigens-vs-native-proteins-ivd-manufacturing': {
    title: 'Recombinant vs Native Antigens for IVD Manufacturing',
  },
  'tangential-flow-filtration-tff-uf-df-transmembrane-pressure-flux-decay-cip-protocol': {
    title: 'Tangential Flow Filtration Protocol: TMP, Flux & CIP',
    description:
      'Tangential flow filtration (TFF) protocol: transmembrane pressure (TMP) setpoints, flux calculation, flux decay troubleshooting and CIP for UF/DF.',
  },
};
