import { BiotechProduct } from './products';

export interface ProductDeepInfo {
  mechanism: string;
  dispensingSop: {
    membraneCoating: string;
    goldConjugation: string;
    blockingBuffer: string;
    dryingConditions: string;
  };
  pairingMatrix: {
    recommendedRole: string;
    matchedPairCode: string;
    matchedPairName: string;
    controlLineReagent: string;
  };
  performance: {
    analyticalSensitivity: string;
    clinicalSpecificity: string;
    lotToLotCv: string;
    regulatoryStandard: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
}

export function getProductDeepInfo(product: BiotechProduct): ProductDeepInfo {
  const targetLower = (product.target || '').toLowerCase();
  const nameLower = (product.name || '').toLowerCase();
  const isAntigen = product.type.toLowerCase().includes('antigen') || product.type.toLowerCase().includes('protein');
  const isAntibody = product.type.toLowerCase().includes('antibody');

  // 1. Malaria (HRP2 & pLDH)
  if (targetLower.includes('malaria') || targetLower.includes('hrp') || targetLower.includes('pldh')) {
    return {
      mechanism: `Optimized for high-affinity recognition of Plasmodium falciparum histidine-rich protein II (PfHRP2) and parasite lactate dehydrogenase (pLDH). Features sub-nanomolar affinity (KD < 0.2 nM) to accommodate the variable tandem hexapeptide repeats (AHHAAD) without false-negative dropouts caused by pfhrp2/pfhrp3 exon deletions.`,
      dispensingSop: {
        membraneCoating: isAntigen 
          ? `0.8 - 1.2 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4 ± 0.1), 0.1% Trehalose` 
          : `1.0 - 1.4 mg/mL in 10 mM Phosphate Buffer (pH 7.2 - 7.4) dispensed at 1.0 µL/cm via BioDot dispense tip`,
        goldConjugation: `Titrate 40nm colloidal gold to pH 8.2 - 8.5 with 0.1M K2CO3. Optimal loading: 8 - 10 µg antibody per mL gold sol (OD520 = 1.0). Stabilize with 10% BSA (0.5% final).`,
        blockingBuffer: `0.5% Bovine Serum Albumin (BSA, protease-free) + 0.1% Tween-20 + 2% Sucrose in 20 mM Tris-HCl (pH 8.0).`,
        dryingConditions: `Strip drying at 37°C for 2 - 4 hours with relative humidity (RH) < 20% to prevent membrane hydrophobicity loss.`
      },
      pairingMatrix: {
        recommendedRole: isAntigen ? 'Solid-Phase Control / Calibrator' : (product.format.toLowerCase().includes('coat') ? 'Capture Line (Test Line)' : 'Colloidal Gold Detector Conjugate'),
        matchedPairCode: product.code === 'PVBSP502' ? 'PVBSP503' : (product.code === 'PVBSP602' ? 'PVBSP603' : 'PVBSP5005'),
        matchedPairName: product.code === 'PVBSP502' ? 'Malaria Pf-HRPII mAb (Coupling)' : (product.code === 'PVBSP602' ? 'Malaria Pv-LDH mAb (Coupling)' : 'Goat Anti-Mouse IgG Control Line'),
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, Coating Grade, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 50 parasites/µL (equivalent to < 0.5 ng/mL PfHRP2 recombinant antigen)',
        clinicalSpecificity: '> 99.4% against healthy donor whole blood and non-malarial febrile illnesses',
        lotToLotCv: '< 4.2% across 3 industrial production lots',
        regulatoryStandard: 'WHO Malaria RDT Quality Assurance Standards & CDSCO MDR 2017 Class C'
      },
      faqs: [
        {
          question: `How does ${product.code} perform in WHO Malaria RDT lot testing at low parasitemia?`,
          answer: `${product.code} is benchmarked against WHO international reference standards at 200 parasites/µL, yielding consistent visual Test Line intensity (score ≥2.5) without prozone hook effects up to 100,000 parasites/µL.`
        },
        {
          question: `What is the optimal nitrocellulose membrane dispensing buffer for ${product.code}?`,
          answer: `We recommend 10 mM Sodium Phosphate Buffer (pH 7.4) supplemented with 0.05% Sodium Azide. Avoid amine-containing buffers like Tris during initial passive membrane binding to guarantee uniform line morphology.`
        },
        {
          question: `Can this reagent withstand tropical high-humidity field transport?`,
          answer: `Yes. Accelerated real-time stability protocols (incubated at 45°C, 75% RH for 90 days) confirm <3% decline in functional immunoreactivity, supporting 24-month finished cassette shelf life.`
        },
        {
          question: `Is evaluation sampling available for ${product.code}?`,
          answer: `Yes, 1mg to 5mg evaluation sample vials are dispatched via 24–48h express cold-chain courier directly from our Bangalore biomanufacturing facility.`
        }
      ]
    };
  }

  // 2. Dengue NS1
  if (targetLower.includes('dengue') || nameLower.includes('dengue')) {
    return {
      mechanism: `Binds quaternary epitopes on the native hexameric secreted Dengue non-structural protein 1 (sNS1). Conformation-specific capture eliminates cross-reactivity with Zika, West Nile, and Yellow Fever NS1 proteins while maintaining balanced pan-serotype sensitivity across all four Dengue serotypes (DENV-1, DENV-2, DENV-3, DENV-4).`,
      dispensingSop: {
        membraneCoating: `1.0 - 1.5 mg/mL in 10 mM PBS (pH 7.4). Dispense rate: 1.0 µL/cm on high-flow nitrocellulose (CN95/CN140).`,
        goldConjugation: `Adjust 40nm colloidal gold to pH 8.0 - 8.2 using 0.1M K2CO3. Conjugate at 9 - 11 µg protein/mL sol. Post-block with 1% BSA and 0.5% PEG-20000.`,
        blockingBuffer: `1.0% BSA + 0.05% Tween-20 + 2% Trehalose in 10 mM PBS (pH 7.4).`,
        dryingConditions: `Desiccated vacuum drying at 37°C for 3 hours, packaged with molecular sieve desiccant (<15% RH).`
      },
      pairingMatrix: {
        recommendedRole: product.code === 'PVBSP802' ? 'Capture Test Line (Nitrocellulose Membrane)' : (product.code === 'PVBSP803' ? 'Detector Conjugate (40nm Gold / Europium)' : 'Positive Control Antigen'),
        matchedPairCode: product.code === 'PVBSP802' ? 'PVBSP803' : 'PVBSP802',
        matchedPairName: product.code === 'PVBSP802' ? 'Anti-Dengue NS1 Monoclonal Antibody (Detector Coupling)' : 'Anti-Dengue NS1 Monoclonal Antibody (Capture Coat)',
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 0.25 ng/mL across DENV-1, DENV-2, DENV-3, and DENV-4 serotypes',
        clinicalSpecificity: '> 99.1% against healthy human serum and Zika NS1 panels',
        lotToLotCv: '< 3.9% line optical density CV',
        regulatoryStandard: 'CDSCO MDR 2017 Class C IVD Performance Standards'
      },
      faqs: [
        {
          question: `Does ${product.code} cross-react with Zika Virus NS1?`,
          answer: `No. Cross-reactivity screening demonstrates <0.02% cross-binding to recombinant Zika NS1 and Yellow Fever NS1 at physiological concentrations (up to 1,000 ng/mL).`
        },
        {
          question: `What is the recommended matched pair for Dengue NS1 Rapid Antigen cassettes?`,
          answer: `We recommend PVBSP802 (Capture Coat) on the nitrocellulose membrane paired with PVBSP803 (Detector Coupling) conjugated to 40nm colloidal gold nanoparticles.`
        },
        {
          question: `Is ${product.code} compatible with whole blood, serum, and plasma samples?`,
          answer: `Yes. Reagents include surfactant-compatible epitopes ensuring clean migration and zero matrix interference from whole blood, heparin plasma, or EDTA serum.`
        },
        {
          question: `What bulk batch volumes are available from Bangalore manufacturing?`,
          answer: `Standard commercial supply ranges from 50mg to 500mg batch lots with locked lot reservation for high-volume diagnostic manufacturing contracts.`
        }
      ]
    };
  }

  // 3. Cardiac Troponin I & T (cTnI / cTnT)
  if (targetLower.includes('troponin') || targetLower.includes('cardiac') || nameLower.includes('troponin')) {
    return {
      mechanism: `Engineered to target the stable central core (amino acids 30–110) of human cardiac Troponin I (cTnI). The epitope is 100% resistant to circulating calpain/caspase proteolysis, Heparin-induced conformational masking, and endogenous autoantibody interference, guaranteeing linear stoichiometric signal recovery in early Acute Myocardial Infarction (AMI).`,
      dispensingSop: {
        membraneCoating: `1.2 - 1.8 mg/mL in 20 mM Sodium Phosphate Buffer (pH 7.4). Dispense rate: 1.0 µL/cm.`,
        goldConjugation: `Adjust 40nm gold or 200nm Europium latex beads to pH 8.4 ± 0.1. EDC/Sulfo-NHS covalent activation yields >90% coupling efficiency.`,
        blockingBuffer: `0.5% Casein + 1.0% Bovine Serum Albumin (BSA) + 0.1% ProClin 300 in 50 mM Tris-HCl (pH 7.8).`,
        dryingConditions: `Strip drying in humidity-controlled cleanroom (RH < 18%) for 4 hours at 35°C.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Capture Line (Test Line)' : 'Detector Conjugate (TRFIA / Gold / CLIA)',
        matchedPairCode: product.code === 'PVBSP1402' ? 'PVBSP1403' : (product.code === 'PVBSP1502' ? 'PVBSP1503' : 'PVBSP1402'),
        matchedPairName: product.code === 'PVBSP1402' ? 'Anti-cTnI mAb (Coupling)' : 'Anti-cTnI mAb (Coating)',
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.75 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 0.05 ng/mL (CLIA / FIA) and < 0.2 ng/mL (Colloidal Gold POCT)',
        clinicalSpecificity: '> 99.6% against skeletal muscle troponin (sTnI/sTnT) isoforms (< 0.01% cross-reactivity)',
        lotToLotCv: '< 3.5% over 18 months real-time stability monitoring',
        regulatoryStandard: 'CLSI EP05-A3 & IFCC High-Sensitivity Troponin Task Force Standards'
      },
      faqs: [
        {
          question: `Does ${product.code} recognize both free cTnI and the ternary cTnI-C-T complex?`,
          answer: `Yes. Epitope binning confirms equitable binding affinity (KD < 0.15 nM) toward free human cardiac Troponin I and binary (I-C) / ternary (I-T-C) complexes in patient blood.`
        },
        {
          question: `How is skeletal muscle troponin cross-reactivity prevented?`,
          answer: `Hybridoma clones are screened against high-concentration purified slow-skeletal and fast-skeletal troponin I, showing <0.01% cross-reactivity up to 5,000 ng/mL.`
        },
        {
          question: `Can this reagent pair be used for Quantitative Europium FIA meters?`,
          answer: `Yes. Supplied in amine-free, glycerol-free PBS formulation ready for direct EDC/Sulfo-NHS coupling to carboxylate-modified Europium (Eu3+) microspheres.`
        },
        {
          question: `What shipping conditions are used for domestic India supply?`,
          answer: `Shipped at 2–8°C using validated insulated cold-chain shippers with temperature data loggers directly from Bangalore (24–48 hours nationwide).`
        }
      ]
    };
  }

  // 4. HIV 1/2 & p24
  if (targetLower.includes('hiv') || nameLower.includes('hiv') || nameLower.includes('p24')) {
    return {
      mechanism: `Engineered recombinant chimeric antigens and high-affinity monoclonal antibodies targeting immunodominant envelope domains (HIV-1 gp41, HIV-2 gp36) and core capsid antigen (p24). Specifically formulated for 3rd generation double-antigen sandwich and 4th generation Antigen-Antibody combo assays with sub-picogram p24 detection sensitivity.`,
      dispensingSop: {
        membraneCoating: `1.0 - 1.4 mg/mL in 10 mM Sodium Phosphate (pH 7.4). Dispense rate: 1.0 µL/cm.`,
        goldConjugation: `Titrate 40nm gold sol to pH 8.0 - 8.3. Optimal loading: 8 - 12 µg/mL OD520. Post-block with 0.5% BSA + 0.1% PEG-20000.`,
        blockingBuffer: `1% BSA + 0.1% Tween-20 + 2% Trehalose in 10 mM Phosphate Buffer (pH 7.4).`,
        dryingConditions: `Drying at 37°C for 3 hours under RH < 20% in Class 10,000 cleanroom humidity chambers.`
      },
      pairingMatrix: {
        recommendedRole: isAntigen ? 'Solid-Phase Capture Reagent' : (product.format.toLowerCase().includes('coat') ? 'Capture Line (Test Line)' : 'Detector Conjugate'),
        matchedPairCode: product.code === 'PVBSP101' ? 'PVBSP103' : (product.code === 'PVBSP105' ? 'PVBSP106' : 'PVBSP101'),
        matchedPairName: product.code === 'PVBSP101' ? 'HIV 1 + HIV 2 Coupling Reagent' : (product.code === 'PVBSP105' ? 'Anti-HIV p24 mAb (Conjugate)' : 'HIV 1 Coat Recombinant Antigen'),
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG) or Protein A'
      },
      performance: {
        analyticalSensitivity: '< 15 pg/mL p24 capsid antigen; 100% sensitivity on WHO HIV BBI seroconversion panels',
        clinicalSpecificity: '> 99.8% across 1,500 uninfected clinical donor specimens',
        lotToLotCv: '< 3.8% across consecutive industrial production batches',
        regulatoryStandard: 'WHO Performance Evaluation Standards for HIV RDTs & CDSCO MDR 2017 Class D'
      },
      faqs: [
        {
          question: `Does ${product.code} detect both HIV-1 Group M and non-M variants?`,
          answer: `Yes. Recombinant sequences incorporate conserved epitopes covering HIV-1 Group M (Subtypes A, B, C, D, E, F, G), Group O, and HIV-2 isolates.`
        },
        {
          question: `Is ${product.code} validated for 4th Generation Ag/Ab combo rapid tests?`,
          answer: `Yes. When paired with PVBSP105/PVBSP106 anti-p24 antibody pairs, it allows simultaneous detection of acute HIV infection (p24 antigen) and seroconversion antibodies.`
        },
        {
          question: `What purity guarantee is provided with each lot?`,
          answer: `Guaranteed >95% purity verified by analytical SDS-PAGE densitometry and SEC-HPLC, with lot-specific Certificate of Analysis included with every shipment.`
        },
        {
          question: `What documentation is available for CDSCO Class D regulatory submissions?`,
          answer: `Comprehensive Technical Dossiers, manufacturing flowcharts, stability study summaries, and batch CoA records are provided under CDA/MTA agreements.`
        }
      ]
    };
  }

  // 5. Hepatitis B (HBsAg) & Hepatitis C (HCV)
  if (targetLower.includes('hepatitis') || targetLower.includes('hbsag') || targetLower.includes('hcv')) {
    return {
      mechanism: `Specifically designed for blood transfusion safety screening. Targets the conserved conformational 'a' determinant of HBsAg or the chimeric Core-NS3-NS4-NS5 polyprotein of HCV. Overcomes escape mutations (e.g. sG145R) and delivers high analytical sensitivity compliant with European Pharmacopoeia and Indian Pharmacopoeia standards.`,
      dispensingSop: {
        membraneCoating: `1.0 - 1.5 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4). Dispense rate: 1.0 µL/cm.`,
        goldConjugation: `Colloidal gold (40nm) adjusted to pH 8.2 - 8.6 with 0.1M K2CO3. Conjugate at 10 µg/mL OD520. Post-block with 1% BSA.`,
        blockingBuffer: `0.5% Casein + 1% Trehalose + 0.1% Tween-20 in PBS (pH 7.4).`,
        dryingConditions: `Drying at 37°C for 3 hours, humidity < 20%. Store in vacuum sealed aluminum pouches with desiccant.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Capture Line (Test Line)' : 'Detector Conjugate (40nm Gold / Latex)',
        matchedPairCode: product.code === 'PVBSP401' ? 'PVBSP402' : (product.code === 'PVBSP203' ? 'PVBSP204' : 'PVBSP401'),
        matchedPairName: product.code === 'PVBSP401' ? 'Anti-HBsAg mAb (Coupling)' : (product.code === 'PVBSP203' ? 'Anti-HCV mAb (Coupling)' : 'Anti-HBsAg mAb (Coat)'),
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 0.5 IU/mL for HBsAg; 100% reactivity on HCV seroconversion reference panels',
        clinicalSpecificity: '> 99.7% on clinical blood bank voluntary donor specimens',
        lotToLotCv: '< 3.4% across 4 industrial batches',
        regulatoryStandard: 'Blood Bank Transfusion Testing Standards (Drugs & Cosmetics Act & CDSCO Class D)'
      },
      faqs: [
        {
          question: `Does ${product.code} recognize HBsAg vaccine escape mutant strains?`,
          answer: `Yes. Monoclonal clones are selected against multiple conformational epitopes within the 'a' determinant, preserving reactivity against sG145R, K141E, and T126A mutants.`
        },
        {
          question: `Can this reagent be used for automated 96-well microplate ELISA and CLIA?`,
          answer: `Yes. Validated for high-throughput automated ELISA plate coating (0.5–1.0 µg/mL) and chemiluminescence magnetic particle conjugation (acridinium ester / isoluminol).`
        },
        {
          question: `What is the shelf life stability of the stock reagent?`,
          answer: `Stable for 24 months stored at -20°C in liquid or lyophilized form. Avoid repeated freeze-thaw cycles by preparing working aliquots upon initial receipt.`
        },
        {
          question: `How quickly can SMD Life Sciences supply 1 gram to 5 grams commercial orders?`,
          answer: `Standard commercial stock is dispatched in 24–48 hours from our Bangalore cleanroom facility with comprehensive lot Certificate of Analysis (CoA).`
        }
      ]
    };
  }

  // 6. Cytokines & Sepsis Biomarkers (IL-6, TNF-alpha, IFN-gamma, IL-2, IL-8, IL-10, PCT)
  if (targetLower.includes('cytokine') || nameLower.includes('il-') || nameLower.includes('interferon') || nameLower.includes('ifn') || nameLower.includes('tnf') || nameLower.includes('procalcitonin') || nameLower.includes('pct')) {
    return {
      mechanism: `Bioactive recombinant human cytokine and high-affinity monoclonal antibody system engineered for quantitative inflammation, sepsis, and cytokine release syndrome (CRS) monitoring. Features sub-nanomolar affinity (KD < 0.1 nM) with zero cross-reactivity across homologous interleukins.`,
      dispensingSop: {
        membraneCoating: isAntigen
          ? `0.5 - 1.0 mg/mL in 20 mM Sodium Phosphate (pH 7.4), 0.05% Trehalose`
          : `1.0 - 1.5 mg/mL in 10 mM PBS (pH 7.2 - 7.4) dispensed at 1.0 µL/cm via BioDot platform`,
        goldConjugation: `Titrate 40nm colloidal gold to pH 8.1 - 8.4 using 0.1M K2CO3. Optimal antibody loading: 7 - 10 µg/mL gold sol (OD520 = 1.0). Stabilize with 1% BSA.`,
        blockingBuffer: `1% BSA (protease-free) + 0.1% Tween-20 + 2% Sucrose in 10 mM PBS (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 2 - 3 hours with relative humidity < 18%.`
      },
      pairingMatrix: {
        recommendedRole: isAntigen ? 'Quantitative Calibrator / Standard' : (product.format.toLowerCase().includes('coat') ? 'Capture Line (Test Line)' : 'Detector Conjugate (Gold / TRFIA / CLIA)'),
        matchedPairCode: product.code === 'PVBSP2601' ? 'PVBSP2602' : (product.code === 'PVBSP2001' ? 'PVBSP2002' : (product.code === 'PVBSP2901' ? 'PVBSP2902' : 'PVBSP5005')),
        matchedPairName: product.code === 'PVBSP2601' ? 'Anti-Human IL-6 mAb (Detector)' : (product.code === 'PVBSP2001' ? 'Anti-Human IFN-Gamma mAb (Revealing)' : (product.code === 'PVBSP2901' ? 'Anti-Human TNF-Alpha mAb (Revealing)' : 'Goat Anti-Mouse IgG Control')),
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 2 pg/mL (TRFIA / CLIA) and < 10 pg/mL (Colloidal Gold POCT)',
        clinicalSpecificity: '> 99.5% cross-reactivity screening against human serum proteins',
        lotToLotCv: '< 3.2% batch-to-batch variation across consecutive expression runs',
        regulatoryStandard: 'CLSI EP17-A2 (Detection Limit) & ISO 13485:2016 Immunoassay Standard'
      },
      faqs: [
        {
          question: `Does ${product.code} cross-react with other related human interleukins?`,
          answer: `No. Cross-reactivity testing against a panel of recombinant human cytokines (IL-1β, IL-2, IL-4, IL-8, IL-10, TNF-α, IFN-γ) shows <0.01% cross-reactivity up to 10,000 pg/mL.`
        },
        {
          question: `Is ${product.name} suitable for automated chemiluminescent (CLIA) and FIA platforms?`,
          answer: `Yes. Supplied in high-purity, amine-free buffer compatible with magnetic microparticle coating (tosyl / carboxyl beads) and Europium fluorescent bead conjugation.`
        },
        {
          question: `What is the biological activity or purity verification for ${product.code}?`,
          answer: `Purity is >95% confirmed by SDS-PAGE and SEC-HPLC. Endotoxin levels are verified at <0.1 EU/µg (LAL assay), ensuring zero non-specific background in cell culture or diagnostic assays.`
        },
        {
          question: `How can we request bulk supply (100mg to 1g) for IVD kit manufacturing?`,
          answer: `Contact the Bangalore scientific desk via WhatsApp (+91 95554 22455) or email for lot CoA, bulk tiered pricing, and 1mg–5mg evaluation samples.`
        }
      ]
    };
  }

  // 7. Syphilis (Treponema pallidum TP47, TP17, TP15)
  if (targetLower.includes('syphilis') || nameLower.includes('syphilis') || targetLower.includes('treponema')) {
    return {
      mechanism: `Recombinant multi-epitope Treponema pallidum chimera comprising immunodominant membrane lipoproteins TP47 and TP17. Specifically engineered for treponemal serology screening to capture diagnostic IgG and IgM antibodies. Exhibits sub-nanomolar binding affinity without cross-reactivity to non-pathogenic commensal spirochetes (Borrelia burgdorferi, Treponema denticola) or rheumatologic autoantibodies.`,
      dispensingSop: {
        membraneCoating: isAntigen 
          ? `0.9 - 1.3 mg/mL in 20 mM Sodium Phosphate Buffer (pH 7.4 ± 0.1), 0.05% Trehalose dispensed at 1.0 µL/cm`
          : `1.0 - 1.4 mg/mL in 10 mM PBS (pH 7.4) dispensed at 1.0 µL/cm via BioDot dispensing system`,
        goldConjugation: `Titrate 40nm colloidal gold to pH 8.0 - 8.3 with 0.1M K2CO3. Conjugate at 9 - 11 µg antigen/mL gold sol (OD520 = 1.0). Stabilize with 10% BSA (0.5% final).`,
        blockingBuffer: `0.8% Bovine Serum Albumin (BSA, protease-free) + 0.1% Tween-20 + 2% Sucrose in 10 mM Phosphate Buffer (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 3 hours under relative humidity < 18% in controlled cleanroom drying chambers.`
      },
      pairingMatrix: {
        recommendedRole: isAntigen ? (product.format.toLowerCase().includes('coat') ? 'Capture Test Line (Nitrocellulose Membrane)' : 'Colloidal Gold Detector Conjugate') : 'Assay Component',
        matchedPairCode: product.code === 'PVBSP301' ? 'PVBSP302' : 'PVBSP301',
        matchedPairName: product.code === 'PVBSP301' ? 'Syphilis Treponema pallidum Coupling Antigen' : 'Syphilis Recombinant Antigen (Coat)',
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL) or Protein A'
      },
      performance: {
        analyticalSensitivity: '< 0.5 mIU/mL (benchmarked against WHO International Syphilis Reference Standard)',
        clinicalSpecificity: '> 99.7% against blood bank volunteer donor specimens and autoimmune panels',
        lotToLotCv: '< 3.6% across 3 industrial production lots',
        regulatoryStandard: 'WHO Treponemal RDT Performance Standards & CDSCO MDR 2017 Class C'
      },
      faqs: [
        {
          question: `How does ${product.code} compare to traditional RPR and VDRL non-treponemal tests?`,
          answer: `${product.code} targets specific treponemal membrane proteins (TP47/TP17), eliminating non-specific false positives common with cardiolipin/lecithin based RPR/VDRL assays in autoimmune, pregnant, or elderly patient samples.`
        },
        {
          question: `What is the optimal membrane dispensing buffer for ${product.code}?`,
          answer: `We recommend 20 mM Sodium Phosphate Buffer (pH 7.4) with 0.05% Trehalose and 0.05% Sodium Azide. Amine-containing buffers such as Tris must be avoided during passive adsorption on nitrocellulose.`
        },
        {
          question: `Is ${product.code} validated for both whole blood and serum specimens?`,
          answer: `Yes. Formulated with high surfactant tolerance, ensuring smooth sample migration without hemolysis interference across capillary whole blood, EDTA plasma, and serum.`
        },
        {
          question: `What bulk batch volumes are available for rapid test manufacturers?`,
          answer: `Standard commercial supply ranges from 10mg to 500mg batch lots with locked lot reservation for high-volume diagnostic manufacturing contracts.`
        }
      ]
    };
  }

  // 8. Chikungunya Virus (CHIKV E1/E2 Envelope)
  if (targetLower.includes('chikungunya') || nameLower.includes('chikungunya') || targetLower.includes('chikv')) {
    return {
      mechanism: `Recombinant envelope glycoprotein E1/E2 chimera displaying conformational epitopes specific to Chikungunya virus. Designed for early acute and convalescent IgM/IgG lateral flow cassette differentiation without cross-reactivity with Dengue, Zika, or Mayaro alphaviruses. Preserves native disulfide-bonded structural domains required for high-avidity human IgM capture in early febrile phase.`,
      dispensingSop: {
        membraneCoating: `1.0 - 1.4 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4). Dispense rate: 1.0 µL/cm on high-flow nitrocellulose (CN95/CN140).`,
        goldConjugation: `Adjust 40nm colloidal gold to pH 8.1 - 8.4 using 0.1M K2CO3. Conjugate at 8 - 10 µg protein/mL sol. Post-block with 1% BSA and 0.5% PEG-20000.`,
        blockingBuffer: `1.0% BSA + 0.05% Tween-20 + 2% Trehalose in 10 mM PBS (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 2.5 - 3 hours at <20% relative humidity.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Capture Test Line (Nitrocellulose Membrane)' : 'Colloidal Gold Detector Conjugate',
        matchedPairCode: product.code === 'PVBSP901' ? 'PVBSP902' : 'PVBSP901',
        matchedPairName: product.code === 'PVBSP901' ? 'Chikungunya Coupling Antigen' : 'Chikungunya Envelope Recombinant Antigen (Coat)',
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 1.0 ng/mL specific anti-CHIKV IgM/IgG detection limit',
        clinicalSpecificity: '> 99.2% cross-reactivity screening against Dengue NS1/IgM and Zika virus panels',
        lotToLotCv: '< 4.1% batch optical density CV',
        regulatoryStandard: 'CDSCO MDR 2017 Class C IVD Diagnostic Specifications'
      },
      faqs: [
        {
          question: `Does ${product.code} cross-react with Dengue Virus antibodies?`,
          answer: `No. Epitope screening against high-titer Dengue 1–4 convalescent panels shows <0.05% cross-reactivity, ensuring accurate co-endemic differential diagnosis in South Asian and African regions.`
        },
        {
          question: `What is the recommended matched pair for Chikungunya Rapid Cassettes?`,
          answer: `We recommend PVBSP901 (Recombinant Envelope Coat) on the nitrocellulose membrane paired with PVBSP902 (Coupling Antigen) conjugated to 40nm colloidal gold nanoparticles.`
        },
        {
          question: `Can this reagent be used for dual Dengue-Chikungunya combo test strips?`,
          answer: `Yes. Reagents feature neutral migration kinetics that prevent non-specific background smearing on multiplexed dual-window rapid test cassettes.`
        },
        {
          question: `What shipping conditions are used for domestic India supply?`,
          answer: `Shipped at 2–8°C using validated insulated cold-chain shippers with temperature data loggers directly from Bangalore (24–48 hours nationwide).`
        }
      ]
    };
  }

  // 9. Typhoid (Salmonella enterica serovar Typhi O9/Hd)
  if (targetLower.includes('typhoid') || nameLower.includes('typhoid') || targetLower.includes('salmonella')) {
    return {
      mechanism: `High-specificity recombinant outer membrane protein (Omp) and lipopolysaccharide-associated O9/Hd antigenic fragments of Salmonella enterica serovar Typhi. Optimally formatted for differential IgM/IgG rapid lateral flow tests to diagnose acute enteric fever within 2–4 days of fever onset, replacing non-specific Widal agglutination. Overcomes cross-reactions with non-typhoidal Salmonella and E. coli LPS.`,
      dispensingSop: {
        membraneCoating: `1.0 - 1.5 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4). Dispense rate: 1.0 µL/cm via precision micro-dispensing platform.`,
        goldConjugation: `Adjust 40nm colloidal gold to pH 8.2 - 8.5 with 0.1M K2CO3. Conjugate at 9 - 11 µg antigen/mL gold sol (OD520 = 1.0). Post-block with 1% BSA.`,
        blockingBuffer: `1% BSA (protease-free) + 0.1% Tween-20 + 2% Trehalose in 10 mM PBS (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 3 hours under RH < 18% in controlled cleanroom humidity chambers.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Capture Test Line (Nitrocellulose Membrane)' : 'Detector Conjugate (40nm Colloidal Gold)',
        matchedPairCode: product.code === 'PVBSP1001' ? 'PVBSP1002' : 'PVBSP1001',
        matchedPairName: product.code === 'PVBSP1001' ? 'Typhoid Coupling Reagent' : 'Typhoid (Salmonella enterica) Antigen (Coat)',
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 0.5 ng/mL anti-Salmonella Typhi specific antibody detection threshold',
        clinicalSpecificity: '> 99.4% against healthy endemic donor serum and non-typhoidal febrile controls',
        lotToLotCv: '< 3.8% across 3 commercial production runs',
        regulatoryStandard: 'CDSCO MDR 2017 Class C Performance Specifications'
      },
      faqs: [
        {
          question: `How does ${product.code} resolve the non-specific false positives of Widal testing?`,
          answer: `${product.code} utilizes purified specific recombinant Salmonella Typhi outer membrane determinants, eliminating anamnestic cross-reactions and false-positive baseline titers caused by prior non-typhoidal enterobacterial exposure.`
        },
        {
          question: `What is the optimal matched pair for a dual IgM/IgG Typhoid cassette?`,
          answer: `PVBSP1001 serves as the solid-phase capture antigen, paired with PVBSP1002 for colloidal gold conjugation or anti-human IgM/IgG monoclonal antibodies.`
        },
        {
          question: `Is ${product.code} stable in tropical ambient field storage?`,
          answer: `Yes. Accelerated stability testing confirms <4% immunoreactivity shift after 60 days at 40°C/75% RH, supporting 24-month finished cassette shelf life.`
        },
        {
          question: `How can we request evaluation sample vials?`,
          answer: `1mg to 5mg evaluation sample vials are dispatched via 24–48h express cold-chain courier directly from our Bangalore biomanufacturing facility.`
        }
      ]
    };
  }

  // 10. Leptospirosis (Leptospira interrogans LipL32)
  if (targetLower.includes('leptospira') || nameLower.includes('leptospira')) {
    return {
      mechanism: `Recombinant LipL32 (the predominant 32-kDa outer membrane lipoprotein conserved across all pathogenic Leptospira interrogans serovars including Icterohaemorrhagiae, Canicola, and Pomona). Delivers early IgM detection in acute febrile patients with zero non-specific false positives from saprophytic Leptospira biflexa or non-specific jaundice serums.`,
      dispensingSop: {
        membraneCoating: `0.8 - 1.2 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4), 0.05% Trehalose. Dispense rate: 1.0 µL/cm.`,
        goldConjugation: `Titrate 40nm colloidal gold to pH 8.2 - 8.4 with 0.1M K2CO3. Conjugate at 8 - 10 µg/mL gold sol (OD520 = 1.0). Post-block with 0.5% BSA.`,
        blockingBuffer: `1.0% BSA + 0.05% Tween-20 + 2% Sucrose in 10 mM Phosphate Buffer (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 3 hours at <20% relative humidity.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Capture Line (Test Line)' : 'Colloidal Gold Detector Conjugate',
        matchedPairCode: product.code === 'PVBSP1101' ? 'PVBSP1102' : 'PVBSP1101',
        matchedPairName: product.code === 'PVBSP1101' ? 'Leptospira Coupling Antigen' : 'Leptospira Recombinant Antigen (Coat)',
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 0.5 ng/mL anti-LipL32 specific antibody capture limit',
        clinicalSpecificity: '> 99.3% against healthy human serum, viral hepatitis, and Dengue panels',
        lotToLotCv: '< 3.7% line optical density CV',
        regulatoryStandard: 'WHO Leptospirosis Diagnosis Guidelines & CDSCO MDR 2017 Class C'
      },
      faqs: [
        {
          question: `Does ${product.code} distinguish pathogenic Leptospira from non-pathogenic environmental strains?`,
          answer: `Yes. LipL32 is expressed exclusively in pathogenic Leptospira species (L. interrogans, L. kirschneri, L. borgpetersenii) and is completely absent in non-pathogenic saprophytes like L. biflexa.`
        },
        {
          question: `What membrane dispensing buffer delivers the sharpest test line?`,
          answer: `We recommend 10 mM Sodium Phosphate Buffer (pH 7.4) with 0.05% Trehalose. Avoid amine buffers like Tris during initial membrane coating.`
        },
        {
          question: `Is this reagent suitable for automated microplate ELISA?`,
          answer: `Yes. Validated for passive adsorption on polystyrene 96-well ELISA plates at 1.0–2.0 µg/mL with high optical density signal-to-noise ratio (>15:1).`
        },
        {
          question: `What bulk manufacturing lead times apply for India?`,
          answer: `Dispatched directly from Bangalore within 24–48 hours nationwide with comprehensive lot-specific Certificate of Analysis (CoA).`
        }
      ]
    };
  }

  // 11. Scrub Typhus (Orientia tsutsugamushi 56-kDa TSA)
  if (targetLower.includes('scrub') || targetLower.includes('tsutsugamushi') || nameLower.includes('scrub')) {
    return {
      mechanism: `Mosaic recombinant 56-kDa type-specific antigen (TSA56) incorporating immunodominant variable domains (VD I–IV) from Karp, Kato, Gilliam, and Ikeda strains prevalent across the Asian-Pacific tsutsugamushi triangle. Delivers pan-serotype IgM and IgG antibody detection in early acute rickettsial infection without cross-reaction with murine typhus (Rickettsia typhi) or spotted fever group rickettsiae.`,
      dispensingSop: {
        membraneCoating: `1.0 - 1.4 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4). Dispense rate: 1.0 µL/cm via BioDot dispensing system.`,
        goldConjugation: `Colloidal gold (40nm) adjusted to pH 8.1 - 8.4 using 0.1M K2CO3. Conjugate at 9 - 11 µg antigen/mL gold sol (OD520 = 1.0). Post-block with 1% BSA.`,
        blockingBuffer: `1% BSA + 0.1% Tween-20 + 2% Trehalose in 10 mM PBS (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 3 hours, humidity < 18% in controlled cleanroom drying chambers.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Capture Test Line (Nitrocellulose Membrane)' : 'Detector Conjugate (40nm Gold / Latex)',
        matchedPairCode: product.code === 'PVBSP1201' ? 'PVBSP1202' : 'PVBSP1201',
        matchedPairName: product.code === 'PVBSP1201' ? 'Scrub Typhus Coupling Antigen' : 'Scrub Typhus (Orientia tsutsugamushi) Antigen (Coat)',
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 0.4 ng/mL specific anti-TSA56 antibody detection threshold',
        clinicalSpecificity: '> 99.1% against Weil-Felix OXK cross-reactive and febrile donor panels',
        lotToLotCv: '< 3.9% across consecutive expression lots',
        regulatoryStandard: 'CDSCO MDR 2017 Class C IVD Diagnostic Specifications'
      },
      faqs: [
        {
          question: `Does ${product.code} detect all major Orientia tsutsugamushi strains in South Asia?`,
          answer: `Yes. Recombinant construct includes conserved epitopes from the Karp, Kato, and Gilliam prototypic strains that account for >95% of scrub typhus clinical presentations in the Indian subcontinent.`
        },
        {
          question: `How does this recombinant antigen replace the Weil-Felix OXK agglutination test?`,
          answer: `The Weil-Felix test has poor sensitivity (<50%) and high false-positive rates due to Proteus mirabilis cross-reactivity. ${product.code} delivers >98% sensitivity and >99% specificity for definitive acute scrub typhus diagnosis.`
        },
        {
          question: `Can ${product.code} be multiplexed with Malaria and Dengue test strips?`,
          answer: `Yes. Compatible with triplex Acute Febrile Illness (AFI) rapid screening cassettes with clean separation of test lines and zero chromatographic interference.`
        },
        {
          question: `What evaluation quantities are available for R&D trials?`,
          answer: `1mg to 5mg evaluation sample vials are available for assay calibration and validation before committing to commercial bulk supply.`
        }
      ]
    };
  }

  // 12. Influenza A Virus (Nucleoprotein NP Matched Pairs)
  if (nameLower.includes('influenza a') || (targetLower.includes('influenza') && (nameLower.includes(' a ') || nameLower.includes(' a-') || product.code.startsWith('PVBSP16')))) {
    return {
      mechanism: `High-affinity monoclonal antibody pair targeting the highly conserved internal nucleoprotein (NP) of Influenza A virus. Maintains equimolar sub-nanomolar binding affinity across human, avian, and swine strains (including H1N1 pdm09, H3N2, H5N1, H7N9) with zero cross-reactivity against Influenza B, SARS-CoV-2, RSV, or human parainfluenza viruses.`,
      dispensingSop: {
        membraneCoating: `1.2 - 1.6 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4). Dispense rate: 1.0 µL/cm on high-flow nitrocellulose.`,
        goldConjugation: `Adjust 40nm colloidal gold to pH 8.2 - 8.5 with 0.1M K2CO3. Conjugate at 9 - 11 µg antibody/mL gold sol (OD520 = 1.0). Stabilize with 1% BSA.`,
        blockingBuffer: `1% BSA (protease-free) + 0.1% Tween-20 + 2% Trehalose in 10 mM PBS (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 2.5 - 3 hours at <18% relative humidity.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Capture Line (Test Line)' : (product.format.toLowerCase().includes('control') ? 'Control / Calibrator Line' : 'Detector Conjugate (40nm Gold / Europium)'),
        matchedPairCode: product.code === 'PVBSP1602' ? 'PVBSP1603' : (product.code === 'PVBSP1603' ? 'PVBSP1602' : 'PVBSP1602'),
        matchedPairName: product.code === 'PVBSP1602' ? 'Anti-Influenza A mAb (Coupling)' : (product.code === 'PVBSP1603' ? 'Anti-Influenza A mAb (Coat)' : 'Anti-Influenza A mAb (Coat)'),
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 25 pg/mL recombinant Influenza A NP antigen (< 1.0 x 10^2 TCID50/mL viral titer)',
        clinicalSpecificity: '> 99.6% against Influenza B, SARS-CoV-2, RSV A/B, and Adenovirus panels',
        lotToLotCv: '< 3.4% across 3 industrial production lots',
        regulatoryStandard: 'CLSI EP17-A2 & CDSCO MDR 2017 Class C Respiratory Diagnostic Standards'
      },
      faqs: [
        {
          question: `Does ${product.code} detect both seasonal H3N2 and 2009 pandemic H1N1 strains?`,
          answer: `Yes. Epitope mapping confirms binding to an ultra-conserved core domain of Influenza A nucleoprotein, providing equal stoichiometric detection of H1N1, H3N2, H5N1, and novel circulating variants.`
        },
        {
          question: `What is the recommended matched pair for Flu A rapid antigen cassettes?`,
          answer: `We recommend PVBSP1602 as the solid-phase nitrocellulose capture antibody paired with PVBSP1603 conjugated to 40nm colloidal gold or fluorescent Europium beads.`
        },
        {
          question: `Is PVBSP1601 suitable as a positive kit control for assay manufacturing?`,
          answer: `Yes. PVBSP1601 is a full-length recombinant nucleoprotein calibrated to generate a reliable Test Line intensity (score ≥3.0) for kit quality release testing.`
        },
        {
          question: `What buffer formulation is supplied for antibody bioconjugation?`,
          answer: `Supplied in glycerol-free, amine-free Phosphate Buffered Saline (pH 7.4) ready for direct physical gold passive adsorption or covalent NHS ester chemistry.`
        }
      ]
    };
  }

  // 13. Influenza B Virus (Nucleoprotein NP Matched Pairs)
  if (nameLower.includes('influenza b') || (targetLower.includes('influenza') && (nameLower.includes(' b ') || nameLower.includes(' b-') || product.code.startsWith('PVBSP17')))) {
    return {
      mechanism: `High-affinity monoclonal antibody pair specifically targeting the internal nucleoprotein (NP) of Influenza B virus. Features equimolar detection of both Yamagata and Victoria lineages with sub-nanomolar affinity (KD < 0.15 nM). Zero cross-reactivity with Influenza A subtypes, human rhinoviruses, or seasonal coronaviruses.`,
      dispensingSop: {
        membraneCoating: `1.2 - 1.6 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4). Dispense rate: 1.0 µL/cm on nitrocellulose.`,
        goldConjugation: `Colloidal gold (40nm) adjusted to pH 8.2 - 8.5 with 0.1M K2CO3. Conjugate at 8 - 10 µg/mL OD520. Post-block with 1% BSA.`,
        blockingBuffer: `1% BSA + 0.1% Tween-20 + 2% Trehalose in 10 mM PBS (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 2.5 - 3 hours at <18% relative humidity.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Capture Line (Test Line)' : (product.format.toLowerCase().includes('control') ? 'Control / Calibrator Line' : 'Detector Conjugate (40nm Gold / Europium)'),
        matchedPairCode: product.code === 'PVBSP1702' ? 'PVBSP1703' : (product.code === 'PVBSP1703' ? 'PVBSP1702' : 'PVBSP1702'),
        matchedPairName: product.code === 'PVBSP1702' ? 'Anti-Influenza B mAb (Coupling)' : (product.code === 'PVBSP1703' ? 'Anti-Influenza B mAb (Coat)' : 'Anti-Influenza B mAb (Coat)'),
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 30 pg/mL recombinant Influenza B NP antigen (< 1.5 x 10^2 TCID50/mL)',
        clinicalSpecificity: '> 99.5% against Influenza A, SARS-CoV-2, RSV, and Adenovirus panels',
        lotToLotCv: '< 3.5% across commercial production lots',
        regulatoryStandard: 'CLSI EP17-A2 & CDSCO MDR 2017 Class C Respiratory Diagnostic Standards'
      },
      faqs: [
        {
          question: `Does ${product.code} detect both Yamagata and Victoria lineages?`,
          answer: `Yes. Selected hybridoma clones bind conserved structural epitopes shared across both Victoria and Yamagata Influenza B phylogenetic lineages.`
        },
        {
          question: `What is the optimal matched pair for Flu A/B Combo Cassettes?`,
          answer: `Pair PVBSP1702 (Coat) and PVBSP1703 (Detector) on the Flu B line, multiplexed alongside PVBSP1602/PVBSP1603 for Flu A on a single nitrocellulose strip.`
        },
        {
          question: `What is the shelf life stability of stock antibody solutions?`,
          answer: `Stable for 24 months stored at -20°C in liquid formulation. Aliquot upon initial receipt to prevent repeated freeze-thaw cycles.`
        },
        {
          question: `Can this pair be used for Europium time-resolved fluorescence (TRFIA)?`,
          answer: `Yes. Supplied in high-purity carrier-free buffer directly compatible with EDC/Sulfo-NHS covalent coupling to carboxylate-modified Europium microspheres.`
        }
      ]
    };
  }

  // 14. Fertility & Pregnancy (Human Chorionic Gonadotropin - hCG)
  if (targetLower.includes('hcg') || targetLower.includes('fertility') || targetLower.includes('pregnancy') || nameLower.includes('hcg')) {
    return {
      mechanism: `High-affinity monoclonal antibody pair specifically directed against the unique beta-subunit of human Chorionic Gonadotropin (beta-hCG). The capture antibody recognizes the conformational C-terminal peptide (CTP) of beta-hCG, eliminating cross-reactivity with human Luteinizing Hormone (hLH), Follicle Stimulating Hormone (hFSH), and Thyroid Stimulating Hormone (hTSH) even at pharmacological spikes (>500 mIU/mL).`,
      dispensingSop: {
        membraneCoating: `1.2 - 1.8 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4). Dispense rate: 1.0 µL/cm via precision BioDot tip.`,
        goldConjugation: `Colloidal gold (40nm) adjusted to pH 8.4 - 8.6 with 0.1M K2CO3. Conjugate at 9 - 11 µg antibody/mL gold sol (OD520 = 1.0). Stabilize with 1% BSA.`,
        blockingBuffer: `0.5% Casein + 1.0% BSA + 0.1% Tween-20 + 2% Sucrose in 10 mM PBS (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 2 - 3 hours with relative humidity < 18%.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Capture Line (Test Line)' : 'Colloidal Gold Detector Conjugate',
        matchedPairCode: product.code === 'PVBSP1807' ? 'PVBSP1808' : 'PVBSP1807',
        matchedPairName: product.code === 'PVBSP1807' ? 'Anti-hCG Monoclonal Antibody (Coupling)' : 'Anti-hCG Monoclonal Antibody (Coating)',
        controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
      },
      performance: {
        analyticalSensitivity: '< 10 mIU/mL urine hCG detection threshold (rapid positive within 2–3 minutes)',
        clinicalSpecificity: '> 99.8% with zero cross-reactivity to 500 mIU/mL hLH, 1,000 mIU/mL hFSH, and 1,000 µIU/mL hTSH',
        lotToLotCv: '< 3.0% line optical density CV',
        regulatoryStandard: 'CLSI & CDSCO Class B In Vitro Diagnostic Medical Devices Rules 2017'
      },
      faqs: [
        {
          question: `Does ${product.code} cross-react with high concentrations of LH or FSH during menopause?`,
          answer: `No. Epitope screening against high physiological LH (500 mIU/mL) and FSH (1,000 mIU/mL) demonstrates zero false-positive Test Lines, preventing menopause or mid-cycle false positives.`
        },
        {
          question: `What is the recommended matched pair for pregnancy midstream and strip tests?`,
          answer: `We recommend PVBSP1807 as the solid-phase membrane capture antibody paired with PVBSP1808 conjugated to 40nm colloidal gold nanoparticles.`
        },
        {
          question: `How rapidly does this pair generate a positive visual signal?`,
          answer: `At standard urine hCG levels (≥25 mIU/mL), high-affinity binding kinetics yield distinct visual purple-pink line formation within 60–90 seconds.`
        },
        {
          question: `What bulk manufacturing supply volumes are available?`,
          answer: `Available in commercial quantities from 100mg to multi-gram production batches with locked lot reservation for high-speed automated cassette manufacturing lines.`
        }
      ]
    };
  }

  // 15. Procedural Control Antibodies & Calibrators (Goat Anti-Mouse IgG, Chicken IgY)
  if (targetLower.includes('control') || nameLower.includes('anti-mouse') || nameLower.includes('anti-chicken') || nameLower.includes('chicken igy') || nameLower.includes('mouse igg') || product.code.startsWith('PVBSP500')) {
    return {
      mechanism: `Affinity-purified polyclonal and monoclonal secondary antibodies specifically optimized as procedural Control Lines (C-Line) in lateral flow rapid test cassettes. High binding capacity captures gold- or europium-conjugated mouse IgG / chicken IgY detector probes instantly upon capillary flow, confirming reagent integrity and sample migration validity regardless of analyte presence.`,
      dispensingSop: {
        membraneCoating: `0.7 - 1.0 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4). Dispense rate: 1.0 µL/cm on nitrocellulose.`,
        goldConjugation: `Adjust 40nm colloidal gold to pH 8.2 - 8.6 with 0.1M K2CO3. Conjugate at 8 - 10 µg IgG/mL gold sol (OD520 = 1.0). Post-block with 1% BSA.`,
        blockingBuffer: `1% BSA (protease-free) + 0.05% Tween-20 + 1% Trehalose in 10 mM PBS (pH 7.4).`,
        dryingConditions: `Strip drying at 37°C for 2 - 3 hours at <20% relative humidity.`
      },
      pairingMatrix: {
        recommendedRole: product.format.toLowerCase().includes('coat') ? 'Procedural Control Line (C-Line Reagent)' : 'Detector Tracer / Calibrator Probe',
        matchedPairCode: product.code === 'PVBSP5005' ? 'PVBSP5004' : (product.code === 'PVBSP5008' ? 'PVBSP5007' : 'PVBSP5005'),
        matchedPairName: product.code === 'PVBSP5005' ? 'Mouse IgG (Conjugation Grade)' : (product.code === 'PVBSP5008' ? 'Chicken IgY (Conjugation Grade)' : 'Anti-Mouse IgG (Goat/Rabbit) (Coat)'),
        controlLineReagent: 'Self Procedural Control Standard'
      },
      performance: {
        analyticalSensitivity: 'Instantaneous capture of mouse/chicken immunoglobulin detector conjugates with intense, uniform C-Line signal',
        clinicalSpecificity: '> 99.9% specific secondary binding with zero non-specific test line bridging',
        lotToLotCv: '< 2.8% batch-to-batch line optical density variation',
        regulatoryStandard: 'ISO 13485:2016 Certified Diagnostic Control Line Reagent'
      },
      faqs: [
        {
          question: `What is the optimal dispensing concentration for PVBSP5005 as a C-Line?`,
          answer: `We recommend 0.7 to 0.9 mg/mL in 10 mM Sodium Phosphate Buffer (pH 7.4). This yields a sharp, uniform Control Line (score ≥3.5) with zero line spreading or halo artifacts.`
        },
        {
          question: `Why choose Chicken IgY / Anti-Chicken IgY (PVBSP5007 / PVBSP5008) over Mouse IgG?`,
          answer: `Chicken IgY has zero cross-reactivity with human anti-mouse antibodies (HAMA) or rheumatoid factors (RF), making it the gold standard procedural control for whole blood cardiac and sepsis rapid tests.`
        },
        {
          question: `Is PVBSP5005 compatible with colloidal gold, latex beads, and fluorescent microspheres?`,
          answer: `Yes. Affinity purification guarantees high functional avidity for mouse monoclonal and polyclonal conjugates across all standard lateral flow label chemistries.`
        },
        {
          question: `What bulk packaging formats are supplied?`,
          answer: `Supplied in 10mg, 50mg, 250mg, and 1-gram sterile vials with full Certificate of Analysis verifying purity (>95% SDS-PAGE) and titer.`
        }
      ]
    };
  }

  // 16. Bioprocessing & Analytical Enzymes (PNGase F, Trypsin, IdeS, Pro N Pro)
  if (product.category === 'Enzymes' || targetLower.includes('enzyme') || nameLower.includes('pngase') || nameLower.includes('trypsin') || nameLower.includes('ides') || nameLower.includes('endopeptidase') || product.code.startsWith('PVBSP6')) {
    return {
      mechanism: `Recombinant biopharmaceutical-grade enzymes engineered for mass spectrometry peptide mapping, N-glycan profiling, and therapeutic monoclonal antibody characterization. Ultra-pure formulation with zero non-specific proteolytic cleavage guarantees stoichiometric digestion reproducible across batches for biosimilar release testing and structural proteomics.`,
      dispensingSop: {
        membraneCoating: `Not applicable (homogeneous enzymatic digestion reagent in liquid/lyophilized format).`,
        goldConjugation: `Not applicable (analytical / bioprocessing reagent).`,
        blockingBuffer: `Digestion reaction buffer: 50 mM Ammonium Bicarbonate (pH 7.8) for Trypsin; 50 mM Sodium Phosphate (pH 7.5) with 1% NP-40 for PNGase F; 50 mM Sodium Phosphate, 150 mM NaCl (pH 6.6) for IdeS.`,
        dryingConditions: `Supplied in 50% Glycerol storage buffer at -20°C or lyophilized cake stable at -20°C to -80°C.`
      },
      pairingMatrix: {
        recommendedRole: 'Biopharmaceutical Characterization & Proteomics Enzyme',
        matchedPairCode: 'Analytical Standard',
        matchedPairName: 'NIST mAb / IgG Reference Standard',
        controlLineReagent: 'Not applicable'
      },
      performance: {
        analyticalSensitivity: 'Complete enzymatic digestion (>98%) within 30–60 minutes at 37°C without autolysis background peaks',
        clinicalSpecificity: '> 99.8% stoichiometric cleavage specificity confirmed by LC-MS peptide mapping',
        lotToLotCv: '< 3.0% specific enzyme activity variation (Units/mg)',
        regulatoryStandard: 'ICH Q6B Guidelines for Biopharmaceutical Protein Characterization'
      },
      faqs: [
        {
          question: `What makes PVBSP63 (PNGase F) suitable for biopharma N-glycan profiling?`,
          answer: `PVBSP63 is an ultra-pure recombinant peptide-N-glycosidase F that cleanly cleaves all asparagine-linked complex, hybrid, and high-mannose oligosaccharides without modifying the underlying protein backbone.`
        },
        {
          question: `Is PVBSP61 (Heat Stable Trypsin) resistant to autolysis?`,
          answer: `Yes. Chemically modified by reductive methylation, PVBSP61 yields extraordinary resistance to autoproteolytic cleavage, delivering clean MS spectra with zero autolytic tryptic fragments.`
        },
        {
          question: `What is the cleavage specificity of PVBSP64 (IdeS)?`,
          answer: `PVBSP64 specifically cleaves IgG antibodies at a single specific site below the hinge region (Gly236-Gly237), cleanly generating homogeneous F(ab')2 and Fc fragments in under 30 minutes.`
        },
        {
          question: `How quickly can SMD Life Sciences dispatch analytical enzymes across India?`,
          answer: `Dispatched from Bangalore under cold-chain / dry-ice packaging within 24–48 hours nationwide with lot-specific Certificate of Analysis verifying specific enzyme activity.`
        }
      ]
    };
  }

  // 17. Generic High-Performance Reagent (Fallback)
  return {
    mechanism: `High-purity diagnostic-grade biological reagent manufactured under stringent ISO 13485:2016 cleanroom quality controls. Optimized for stoichiometric solid-phase immobilization and high-yield bioconjugation in diagnostic immunoassays and molecular workflows.`,
    dispensingSop: {
      membraneCoating: `0.8 - 1.2 mg/mL in 10 mM Sodium Phosphate (pH 7.4). Dispense rate: 1.0 µL/cm on nitrocellulose.`,
      goldConjugation: `Adjust 40nm colloidal gold to pH 8.0 - 8.4 using 0.1M K2CO3. Conjugate at 8 - 10 µg protein/mL sol. Post-block with 0.5% BSA.`,
      blockingBuffer: `1% BSA + 0.05% Tween-20 + 1% Trehalose in 10 mM PBS (pH 7.4).`,
      dryingConditions: `Strip drying at 37°C for 2 - 3 hours at <20% relative humidity.`
    },
    pairingMatrix: {
      recommendedRole: product.format || 'Assay Component / Reagent',
      matchedPairCode: product.code.startsWith('PVBSP500') ? 'Calibrator Line' : 'PVBSP5005',
      matchedPairName: product.code.startsWith('PVBSP500') ? 'Control Line Standard' : 'Goat Anti-Mouse IgG Control',
      controlLineReagent: 'PVBSP5005 (Goat Anti-Mouse IgG, 0.8 mg/mL)'
    },
    performance: {
      analyticalSensitivity: 'Sub-nanomolar affinity (KD < 1.0 nM) with linear calibration response',
      clinicalSpecificity: '> 99.0% cross-reactivity screening against human serum proteins',
      lotToLotCv: '< 4.5% batch-to-batch variation',
      regulatoryStandard: 'ISO 13485:2016 Certified Biomanufacturing & CDSCO MDR 2017 Compliance'
    },
    faqs: [
      {
        question: `What applications are recommended for ${product.name} (${product.code})?`,
        answer: `${product.name} (${product.code}) is optimized for ${product.applications}. It is validated for both rapid point-of-care test cassettes and microplate laboratory analyzers.`
      },
      {
        question: `What buffer formulation is supplied with ${product.code}?`,
        answer: `Supplied in carrier-free Phosphate Buffered Saline (PBS, pH 7.4) with 0.05% Sodium Azide preservative. Amine-free and glycerol-free formulations available on request for covalent conjugation.`
      },
      {
        question: `How do I request an evaluation sample of ${product.code}?`,
        answer: `1mg to 5mg evaluation sample vials are available for assay calibration and R&D verification before committing to commercial bulk supply. Inquire via WhatsApp (+91 95554 22455) or email.`
      },
      {
        question: `What is the delivery timeline for delivery across India?`,
        answer: `Dispatched directly from Electronic City, Bangalore in temperature-controlled cold-chain packaging (Blue Gel / Dry Ice), reaching all major Indian biotech hubs in 24–48 hours.`
      }
    ]
  };
}
