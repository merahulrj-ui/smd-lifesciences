import { Metadata } from 'next';
import Link from 'next/link';
import CustomServiceRFQForm from '@/components/CustomServiceRFQForm';

export const metadata: Metadata = {
  title: 'Custom Antibody Conjugation & Bioconjugation Services India | Gold Nanoparticle, HRP & Biotin Labelling | SMD Life Sciences',
  description: 'Bangalore CDMO for custom antibody conjugation & biolabelling: 40nm colloidal gold nanoparticle conjugation for rapid test cassettes, HRP & ALP labelling for high-sensitivity ELISA, NHS-Biotinylation, fluorophore/FITC, and magnetic/latex bead conjugation. 24–48h express cold-chain across India.',
  keywords: [
    'antibody conjugation services india',
    'custom bioconjugation services',
    'colloidal gold conjugation for rapid diagnostic tests',
    'gold nanoparticle antibody conjugation',
    'hrp antibody conjugation service',
    'biotinylation services india',
    'streptavidin-hrp labelling',
    'alkaline phosphatase alp conjugation',
    'fluorescent labelling fitc conjugation',
    'latex bead conjugation lateral flow',
    'magnetic bead antibody conjugation',
    'custom antibody labelling bangalore',
    'ivd reagent conjugation bangalore',
    'lateral flow conjugate development india'
  ],
  alternates: {
    canonical: 'https://lifesciences.smdmedicare.in/services/antibody-conjugation-and-biolabelling',
  },
  openGraph: {
    title: 'Custom Antibody Conjugation & Bioconjugation Services India | SMD Life Sciences',
    description: '40nm Colloidal Gold, HRP, Biotin, FITC, and Magnetic Bead antibody conjugation for IVD rapid tests and ELISA kits in Bangalore. Fast turnaround with 1mg–5mg evaluation lots.',
    url: 'https://lifesciences.smdmedicare.in/services/antibody-conjugation-and-biolabelling',
    siteName: 'SMD Life Sciences',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://lifesciences.smdmedicare.in/images/biotech_lateral_flow.webp',
        width: 1200,
        height: 630,
        alt: 'Colloidal Gold and HRP Antibody Conjugation Laboratory Desk',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Antibody Conjugation & Bioconjugation Services India | SMD Life Sciences',
    description: 'Gold nanoparticle, HRP, Biotin, and Fluorophore conjugation protocols optimized for diagnostic assay manufacturers.',
    images: ['https://lifesciences.smdmedicare.in/images/biotech_lateral_flow.webp'],
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://lifesciences.smdmedicare.in/services/antibody-conjugation-and-biolabelling#service',
      name: 'Custom Antibody Conjugation & Bioconjugation Services',
      serviceType: 'Contract Research & Diagnostic Reagent Development (CRO/CDMO)',
      provider: {
        '@id': 'https://lifesciences.smdmedicare.in/#organization',
      },
      description: 'Custom biolabelling and bioconjugation of monoclonal and polyclonal antibodies with colloidal gold nanoparticles, HRP, alkaline phosphatase (ALP), biotin, FITC/fluorophores, and latex/magnetic beads in Bangalore.',
      areaServed: ['IN', 'US', 'GB', 'AE', 'DE', 'FR', 'JP', 'SG'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Antibody Conjugation & Biolabelling Capabilities',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '40nm Colloidal Gold Nanoparticle Conjugation',
              description: 'Passive adsorption and covalent EDC/NHS coupling of detection antibodies to monodisperse 40nm gold nanoparticles for lateral flow immunochromatographic assays.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'HRP & Alkaline Phosphatase (ALP) Enzyme Labelling',
              description: 'High-activity horseradish peroxidase conjugation via periodate oxidation or SMCC chemistry with optimized molar ratios for ELISA and CLIA diagnostic kits.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'NHS-Biotinylation & Streptavidin-HRP Matching',
              description: 'Targeted lysine labelling with NHS-PEG4-Biotin yielding 3-5 biotins per IgG molecule, verified by HABA-avidin titration assay.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Latex & Magnetic Bead Bioconjugation',
              description: 'Carboxyl- and chloromethyl-activated colored latex and superparamagnetic microparticle conjugation for turbidimetric and chemiluminescent immunoassay platforms.',
            },
          },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://lifesciences.smdmedicare.in/services/antibody-conjugation-and-biolabelling#breadcrumbs',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://lifesciences.smdmedicare.in',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: 'https://lifesciences.smdmedicare.in/services',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Antibody Conjugation & Biolabelling',
          item: 'https://lifesciences.smdmedicare.in/services/antibody-conjugation-and-biolabelling',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://lifesciences.smdmedicare.in/services/antibody-conjugation-and-biolabelling#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the minimum antibody volume required for conjugation screening?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For pilot screening and pH/protein concentration titration curves (including gold flocculation testing or HRP ratio trials), we require as little as 1 mg to 2 mg of purified antibody at >= 1.0 mg/mL concentration. For production scale-up, we handle lots from 10 mg up to multi-gram commercial quantities.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you determine the optimal antibody concentration for colloidal gold conjugation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We perform a rigorous 7-point pH titration curve (pH 6.5 to 9.2) combined with a protein saturation series. Each condition is stressed with 10% NaCl in a gold flocculation assay. The minimal protective concentration (MPC) that prevents aggregation (visualized by color shift from ruby red to grey/blue at OD580/OD520) plus a 10-15% safety margin is established as the standard working concentration.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why choose domestic Bangalore conjugation over overseas suppliers like Fapon Biotech?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Overseas biological conjugates require 3-4 weeks transit time, dry-ice replenishments, $400-$600 import freight charges, and customs inspection clearance delays at Indian ports that risk conjugate denaturing. SMD Life Sciences conjugates your antibodies in Bangalore and ships via 24-48h validated domestic cold chain with lot-specific spectrophotometric and functional CoAs.',
          },
        },
        {
          '@type': 'Question',
          name: 'What buffer requirements must client-supplied antibodies meet before conjugation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Antibodies must be free of amine-containing buffers (e.g. Tris, glycine), carrier proteins (BSA, gelatin), and preservatives (sodium azide) which compete with amine-coupling chemistry or interfere with gold binding. If your antibody contains these components, we provide automated desalting and buffer exchange into 1x PBS or borate buffer prior to conjugation.',
          },
        },
        {
          '@type': 'Question',
          name: 'What quality control tests are provided on the Certificate of Analysis (CoA)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every conjugate batch undergoes UV-Vis spectrophotometry (OD520 absorption peak and OD580/520 aggregation ratio for gold; OD280/OD403 ratio for HRP), Dynamic Light Scattering (DLS) hydrodynamic diameter analysis, recovery yield quantification, and functional lateral flow strip or ELISA reactivity testing against target standards.',
          },
        },
      ],
    },
  ],
};

const CONJUGATION_SERVICES = [
  {
    title: '40nm Colloidal Gold Nanoparticle Conjugation',
    category: 'Rapid Diagnostic Tests (LFIA)',
    tag: 'Lateral Flow Benchmark',
    color: 'from-amber-500 to-rose-600',
    description: 'Precision passive adsorption and covalent EDC/NHS conjugation to monodisperse 40nm gold sol (OD520 >= 1.0). Optimized for lateral flow dipstick and cassette formats with intense optical density and crisp test-line definition.',
    deliverables: 'Conjugated gold sol in stabilization buffer (0.5% BSA, 5% trehalose), flocculation titration curve report, OD520/OD580 absorbance ratio, and lateral flow prototype strip data.',
    turnaround: '5–7 Business Days',
  },
  {
    title: 'HRP (Horseradish Peroxidase) Enzyme Labelling',
    category: 'High-Sensitivity ELISA & CLIA',
    tag: 'Highest Enzymatic Activity',
    color: 'from-blue-600 to-indigo-700',
    description: 'Targeted crosslinking of pure Grade-1 HRP (RZ >= 3.0) via modified sodium m-periodate oxidation or heterobifunctional Sulfo-SMCC chemistry. Preserves antibody antigen-binding site (Fab) integrity while maintaining peak enzymatic signal generation.',
    deliverables: 'HRP-conjugated IgG in protective PBS/glycerol matrix (RZ 0.8–1.2), BCA protein concentration, enzyme substrate kinetic verification (TMB/OPD), and titer curve.',
    turnaround: '4–6 Business Days',
  },
  {
    title: 'NHS-Biotinylation & Streptavidin Matching',
    category: 'Signal Amplification Systems',
    tag: 'Ultra-Sensitive Assays',
    color: 'from-emerald-600 to-teal-700',
    description: 'High-efficiency primary amine coupling using water-soluble NHS-PEG4-Biotin. The PEG4 spacer arm prevents steric hindrance and optimizes binding accessibility for Streptavidin-HRP or Streptavidin-Gold conjugates in multi-step assays.',
    deliverables: 'Biotinylated antibody with confirmed HABA-avidin molar substitution ratio (3.0–5.0 biotins/IgG molecule), desalting report, and cross-reactivity screening.',
    turnaround: '3–5 Business Days',
  },
  {
    title: 'Fluorescent Dye & FITC Conjugation',
    category: 'Immunofluorescence & Flow Cytometry',
    tag: 'High Fluorophore:Protein Ratio',
    color: 'from-purple-600 to-fuchsia-700',
    description: 'Controlled labelling with FITC (Fluorescein Isothiocyanate), Cy3, Cy5, or Alexa-equivalent fluorophores at controlled F/P ratios (3:1 to 6:1) to prevent self-quenching while maximizing fluorescence intensity for quantitative reader platforms.',
    deliverables: 'Purified fluorescent conjugate, absorbance F/P calculation, fluorescence emission spectrum, and dark-storage stabilization protocol.',
    turnaround: '4–6 Business Days',
  },
  {
    title: 'Alkaline Phosphatase (ALP) Labelling',
    category: 'Colorimetric & Chemiluminescent Assays',
    tag: 'Extended Linear Dynamic Range',
    color: 'from-cyan-600 to-blue-700',
    description: 'High-specific-activity bovine intestinal ALP conjugated via two-step glutaraldehyde or SMCC methods. Recommended for pNPP colorimetric and CDP-Star/AMPPD chemiluminescence detection with zero endogenous peroxidase interference.',
    deliverables: 'Conjugate in Tris-buffered saline (TBS) with 1mM MgCl2/0.1mM ZnCl2 stabilizer, phosphatase turnover velocity check, and background noise assessment.',
    turnaround: '5–7 Business Days',
  },
  {
    title: 'Colloidal Latex & Magnetic Bead Conjugation',
    category: 'Agglutination & Biosensor Platforms',
    tag: 'Multiplex & Automation Ready',
    color: 'from-rose-600 to-orange-600',
    description: 'Covalent immobilization on carboxylated latex beads (blue, red, black, 200–400nm) and superparamagnetic microparticles (1–3 μm). Optimized for turbidimetric latex agglutination, automated chemiluminescence analyzers, and magnetic separation.',
    deliverables: 'Coated bead suspension, sonication stability data, covalent binding verification, and agglutination sensitivity matrix.',
    turnaround: '6–8 Business Days',
  },
];

const COMPARISON_METRICS = [
  {
    parameter: 'Turnaround Time',
    smd: '3 – 7 Business Days (Bangalore Lab)',
    overseas: '3 – 5 Weeks (Subject to overseas batch slots)',
    whyItMatters: 'Reduces test kit R&D cycles by 75% and eliminates idle lab downtime.'
  },
  {
    parameter: 'Cold-Chain Delivery & Risk',
    smd: '24 – 48h Blue Dart Express Dry Ice across India',
    overseas: 'International air freight with customs clearance hold-ups',
    whyItMatters: 'Prevents antibody denaturation caused by dry ice sublimating at customs ports.'
  },
  {
    parameter: 'Customs & Import Duties',
    smd: '₹0 Customs & Domestic GST Tax Invoice (18% ITC input claim)',
    overseas: '15–28% Custom duty, IGST, clearing agent brokerage fees',
    whyItMatters: 'Direct tax efficiency with immediate GST input credit and predictable INR costs.'
  },
  {
    parameter: 'Evaluation Sample Lots',
    smd: '1 mg – 5 mg Pilot screening batches available',
    overseas: '100 mg – 500 mg minimum batch sizes required',
    whyItMatters: 'Minimizes financial risk before locking commercial conjugation protocols.'
  },
  {
    parameter: 'Technical Support & Bench Troubleshooting',
    smd: 'Direct scientist-to-scientist calls from Bangalore',
    overseas: 'Email ticket systems across 12-hour time zone differences',
    whyItMatters: 'Instant resolution of strip running issues, background noise, or buffer mismatches.'
  },
];

export default function AntibodyConjugationPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex items-center space-x-2 text-xs text-slate-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <span>/</span>
            <span className="text-amber-400">Antibody Conjugation &amp; Biolabelling</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-6">
              <i className="fa-solid fa-atom"></i>
              <span>ISO 13485 Reagent Quality &bull; 40nm Gold &bull; HRP &bull; Biotin &bull; Beads</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Custom Antibody Conjugation <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-300 to-rose-400">
                &amp; Bioconjugation Services India
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              Commercial-scale antibody labelling and nanoparticle conjugation for rapid diagnostic test kit manufacturers, ELISA developers, and biosensor innovators. Conjugated in Bangalore with guaranteed lot-to-lot reproducibility and 24–48h express domestic cold chain.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <a 
                href="#rfq-section"
                className="px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm shadow-lg shadow-amber-600/30 transition-all flex items-center gap-2"
              >
                <span>Request Conjugation Quote</span>
                <i className="fa-solid fa-arrow-down text-xs"></i>
              </a>
              <a 
                href="https://wa.me/919555422455?text=Hello%20SMD%20Life%20Sciences,%20we%20need%20custom%20antibody%20conjugation%20(Gold%20/%20HRP%20/%20Biotin).%20Please%20share%20protocol%20and%20pricing."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-sm transition-all flex items-center gap-2"
              >
                <i className="fa-brands fa-whatsapp text-emerald-400 text-base"></i>
                <span>Direct Scientist WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-800 text-xs">
              <div>
                <p className="text-slate-400">Gold Nanoparticle</p>
                <p className="text-white font-bold text-sm mt-0.5">40nm Monodisperse</p>
              </div>
              <div>
                <p className="text-slate-400">Enzyme Purity</p>
                <p className="text-white font-bold text-sm mt-0.5">Grade-1 HRP (RZ &ge; 3.0)</p>
              </div>
              <div>
                <p className="text-slate-400">Screening Scale</p>
                <p className="text-white font-bold text-sm mt-0.5">1 mg Pilot Evaluation</p>
              </div>
              <div>
                <p className="text-slate-400">Facility Location</p>
                <p className="text-amber-400 font-bold text-sm mt-0.5">Bangalore, India</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content & Sidebar Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Content Area (2 Cols) */}
          <div className="lg:col-span-2 space-y-16">

            {/* Section 1: Overview & Technology Spectrum */}
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
                Core Capabilities
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                Precision Bioconjugation Portfolio for Diagnostic Assays
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                In diagnostic immunoassay development, conjugate quality determines analytical sensitivity, lower limit of detection (LoD), signal-to-noise ratio, and lot-to-lot shelf stability. SMD Life Sciences delivers specialized conjugation chemistries tailored to your exact platform requirements:
              </p>

              {/* Service Cards Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                {CONJUGATION_SERVICES.map((srv, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          {srv.category}
                        </span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60">
                          {srv.tag}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-base mb-2.5">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">
                        {srv.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                      <div>
                        <span className="font-semibold text-slate-700">Deliverables: </span>
                        <span className="text-slate-600">{srv.deliverables}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                        <span>Turnaround: <strong className="text-slate-800">{srv.turnaround}</strong></span>
                        <a href="#rfq-section" className="text-amber-600 font-bold hover:underline">Inquire &rarr;</a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Why Local Bangalore Conjugation Beats Import from Overseas (Fapon Comparison) */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-700">
              <div className="inline-block px-3 py-1 rounded-md bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
                Commercial &amp; Operational Advantage
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                Why Indian IVD Manufacturers Choose SMD Life Sciences Over Overseas Suppliers
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed mb-8">
                Importing pre-conjugated antibodies from overseas suppliers (e.g. Fapon Biotech or North American vendors) subjects diagnostic kit developers to extreme transit risk, custom tariff exposure, and lengthy delivery delays. Compare our direct domestic model:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-400">
                      <th className="pb-3 font-semibold">Key Parameter</th>
                      <th className="pb-3 font-semibold text-amber-400">SMD Life Sciences (Bangalore)</th>
                      <th className="pb-3 font-semibold text-slate-400">Overseas Suppliers (China / US)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {COMPARISON_METRICS.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                        <td className="py-3.5 pr-4 font-semibold text-white align-top">
                          {row.parameter}
                          <p className="text-[11px] text-slate-400 font-normal mt-0.5">{row.whyItMatters}</p>
                        </td>
                        <td className="py-3.5 pr-4 text-emerald-400 font-medium align-top">
                          &check; {row.smd}
                        </td>
                        <td className="py-3.5 text-slate-400 align-top">
                          &times; {row.overseas}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 3: Technical Protocol & Chemistry Deep-Dive */}
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 rounded-md bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
                Laboratory Bench Methodology
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Rigorous Conjugation Chemistry &amp; Quality Control
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Every antibody molecule possesses unique charge distribution, isoelectric point (pI), and hydrophobic residues. Our scientists optimize bioconjugation via validated analytical protocols:
              </p>

              <div className="grid sm:grid-cols-3 gap-6 pt-2">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm mb-3">
                    01
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mb-2">pH &amp; Flocculation Titration</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Prior to gold conjugation, we evaluate 7 distinct pH conditions (pH 6.5 – 9.2). Each aliquot is challenged with 10% NaCl. The minimum protein concentration that prevents optical flocculation (shift from red to blue) guarantees stable conjugate monolayer formation.
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm mb-3">
                    02
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mb-2">Controlled Molar Ratios</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    For HRP and Biotin conjugation, over-labelling destroys antigen-binding affinity while under-labelling creates faint signals. We precisely calibrate reactive stoichiometry to achieve 1:1 to 1:2 HRP:IgG ratios and 3:1 to 5:1 Biotin:IgG ratios.
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-3">
                    03
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mb-2">Spectrophotometric CoA</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Every batch is analyzed via UV-Vis spectrophotometry (OD520 peak, OD580/520 stability index), dynamic light scattering (DLS) hydrodynamic diameter, and functional lateral flow strip or ELISA test reactivity against clinical standards.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4: Frequently Asked Questions */}
            <div className="space-y-6 pt-6">
              <div className="inline-block px-3 py-1 rounded-md bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
                Technical FAQ
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Frequently Asked Questions Regarding Antibody Labelling
              </h2>

              <div className="space-y-4">
                <details className="group bg-white rounded-xl border border-slate-200 p-4 shadow-sm" open>
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-xs sm:text-sm">
                    <span>What is the minimum antibody volume required for conjugation screening?</span>
                    <i className="fa-solid fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform"></i>
                  </summary>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    For pilot screening and pH/protein concentration titration curves (including gold flocculation testing or HRP ratio trials), we require as little as 1 mg to 2 mg of purified antibody at &ge; 1.0 mg/mL concentration. For production scale-up, we handle lots from 10 mg up to multi-gram commercial quantities.
                  </p>
                </details>

                <details className="group bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-xs sm:text-sm">
                    <span>How do you determine the optimal antibody concentration for colloidal gold conjugation?</span>
                    <i className="fa-solid fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform"></i>
                  </summary>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    We perform a rigorous 7-point pH titration curve (pH 6.5 to 9.2) combined with a protein saturation series. Each condition is stressed with 10% NaCl in a gold flocculation assay. The minimal protective concentration (MPC) that prevents aggregation (visualized by color shift from ruby red to grey/blue at OD580/OD520) plus a 10-15% safety margin is established as the standard working concentration.
                  </p>
                </details>

                <details className="group bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-xs sm:text-sm">
                    <span>Why choose domestic Bangalore conjugation over overseas suppliers like Fapon Biotech?</span>
                    <i className="fa-solid fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform"></i>
                  </summary>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    Overseas biological conjugates require 3-4 weeks transit time, dry-ice replenishments, $400-$600 import freight charges, and customs inspection clearance delays at Indian ports that risk conjugate denaturing. SMD Life Sciences conjugates your antibodies in Bangalore and ships via 24-48h validated domestic cold chain with lot-specific spectrophotometric and functional CoAs.
                  </p>
                </details>

                <details className="group bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-xs sm:text-sm">
                    <span>What buffer requirements must client-supplied antibodies meet before conjugation?</span>
                    <i className="fa-solid fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform"></i>
                  </summary>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    Antibodies must be free of amine-containing buffers (e.g. Tris, glycine), carrier proteins (BSA, gelatin), and preservatives (sodium azide) which compete with amine-coupling chemistry or interfere with gold binding. If your antibody contains these components, we provide automated desalting and buffer exchange into 1x PBS or borate buffer prior to conjugation.
                  </p>
                </details>

                <details className="group bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-xs sm:text-sm">
                    <span>What quality control tests are provided on the Certificate of Analysis (CoA)?</span>
                    <i className="fa-solid fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform"></i>
                  </summary>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    Every conjugate batch undergoes UV-Vis spectrophotometry (OD520 absorption peak and OD580/520 aggregation ratio for gold; OD280/OD403 ratio for HRP), Dynamic Light Scattering (DLS) hydrodynamic diameter analysis, recovery yield quantification, and functional lateral flow strip or ELISA reactivity testing against target standards.
                  </p>
                </details>
              </div>
            </div>

          </div>

          {/* Sidebar / Proposal Form Column */}
          <div className="space-y-6" id="rfq-section">
            
            {/* Embedded RFQ Form */}
            <CustomServiceRFQForm />

            {/* Bangalore Facility & Quick Contact Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center text-lg font-bold">
                  📍
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Bangalore Bioprocess Facility</h4>
                  <p className="text-xs text-slate-400">Electronic City Phase 1, Bangalore</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-300 pt-3 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-phone text-amber-400"></i>
                  <span>Direct Desk: +91 95554 22455</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-envelope text-amber-400"></i>
                  <span>Email: info@smdmedicare.in</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-shield-halved text-amber-400"></i>
                  <span>ISO 13485 Reagent Quality &bull; Batch Lot CoA</span>
                </div>
              </div>
            </div>

            {/* Related Service Links */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-3">
                Related Biotech Capabilities
              </h4>
              <div className="space-y-2 text-xs">
                <Link 
                  href="/services/custom-monoclonal-antibody-development" 
                  className="block p-3 rounded-xl bg-slate-50 hover:bg-amber-50 hover:text-amber-800 transition-colors font-medium text-slate-800 border border-slate-200/60"
                >
                  &bull; Custom Monoclonal Antibody Development (Hybridoma) &rarr;
                </Link>
                <Link 
                  href="/services/custom-polyclonal-antibody-production" 
                  className="block p-3 rounded-xl bg-slate-50 hover:bg-amber-50 hover:text-amber-800 transition-colors font-medium text-slate-800 border border-slate-200/60"
                >
                  &bull; Custom Rabbit Polyclonal Antibody Production &rarr;
                </Link>
                <Link 
                  href="/diagnostic-cdmo" 
                  className="block p-3 rounded-xl bg-slate-50 hover:bg-amber-50 hover:text-amber-800 transition-colors font-medium text-slate-800 border border-slate-200/60"
                >
                  &bull; Diagnostic Lateral Flow CDMO &amp; Assembly &rarr;
                </Link>
                <Link 
                  href="/recombinant-antigens" 
                  className="block p-3 rounded-xl bg-slate-50 hover:bg-amber-50 hover:text-amber-800 transition-colors font-medium text-slate-800 border border-slate-200/60"
                >
                  &bull; Recombinant Antigens for Rapid Test Cassettes &rarr;
                </Link>
                <Link 
                  href="/products" 
                  className="block p-3 rounded-xl bg-slate-50 hover:bg-amber-50 hover:text-amber-800 transition-colors font-medium text-slate-800 border border-slate-200/60"
                >
                  &bull; Browse 70+ Ready In-Stock IVD Reagents &rarr;
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
