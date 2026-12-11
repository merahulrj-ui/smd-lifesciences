import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BIOTECH_PRODUCTS } from '@/data/products';
import { STATIC_INSIGHTS } from '@/data/insights';
import { getProductDeepInfo } from '@/data/productDeepData';
import ProductInquiryDesk from '@/components/ProductInquiryDesk';

interface PageProps {
  params: Promise<{ code: string }>;
}

export async function generateStaticParams() {
  return BIOTECH_PRODUCTS.map((product) => ({
    code: product.code,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params;
  const product = BIOTECH_PRODUCTS.find((p) => p.code.toLowerCase() === code.toLowerCase());

  if (!product) {
    return {
      title: 'Reagent Not Found | SMD Life Sciences',
    };
  }

  const productImage = product.category.toLowerCase().includes('antigen') || product.type.toLowerCase().includes('recombinant')
    ? 'https://lifesciences.smdmedicare.in/images/biotech_chromatography.webp'
    : 'https://lifesciences.smdmedicare.in/images/biotech_lateral_flow.webp';

  // Dynamic Reagent Categorization for Maximum B2B Search Query Matching & CTR
  let reagentRole = 'IVD Raw Material';
  const lowerName = product.name.toLowerCase();
  const lowerTarget = (product.target || '').toLowerCase();
  
  if (product.code === 'PVBSP5005' || lowerName.includes('anti-mouse igg') || lowerName.includes('control line') || product.code.startsWith('PVBSP500')) {
    reagentRole = 'Lateral Flow Procedural Control Line (C-Line) Reagent';
  } else if (lowerTarget.includes('typhoid') || lowerName.includes('typhoid') || lowerTarget.includes('salmonella')) {
    reagentRole = lowerName.includes('coat') ? 'Typhoid Rapid Test Solid-Phase Capture Antigen' : 'Typhoid Diagnostic Detector Reagent';
  } else if (lowerTarget.includes('leptospira')) {
    reagentRole = lowerName.includes('coat') ? 'Leptospirosis LipL32 Outer Membrane Capture Antigen' : 'Leptospira Gold Detector Reagent';
  } else if (lowerTarget.includes('scrub') || lowerTarget.includes('tsutsugamushi')) {
    reagentRole = lowerName.includes('coat') ? 'Scrub Typhus 56-kDa TSA Recombinant Capture Antigen' : 'Scrub Typhus Coupling Detector Reagent';
  } else if (lowerTarget.includes('syphilis') || lowerName.includes('syphilis')) {
    reagentRole = lowerName.includes('coat') ? 'Syphilis TP47/TP17 Treponemal Membrane Capture Antigen' : 'Syphilis Coupling Detector Reagent';
  } else if (lowerTarget.includes('chikungunya') || lowerName.includes('chikungunya')) {
    reagentRole = lowerName.includes('coat') ? 'Chikungunya E1/E2 Envelope Recombinant Capture Antigen' : 'Chikungunya Detector Coupling Reagent';
  } else if (lowerName.includes('influenza a') || product.code.startsWith('PVBSP16')) {
    reagentRole = lowerName.includes('coat') ? 'Influenza A NP High-Affinity Capture Monoclonal' : (lowerName.includes('control') ? 'Influenza A NP Calibrator Antigen' : 'Influenza A NP Detector Monoclonal Conjugate');
  } else if (lowerName.includes('influenza b') || product.code.startsWith('PVBSP17')) {
    reagentRole = lowerName.includes('coat') ? 'Influenza B NP High-Affinity Capture Monoclonal' : (lowerName.includes('control') ? 'Influenza B NP Calibrator Antigen' : 'Influenza B NP Detector Monoclonal Conjugate');
  } else if (lowerTarget.includes('fertility') || lowerTarget.includes('pregnancy') || lowerName.includes('hcg')) {
    reagentRole = lowerName.includes('coat') ? 'Anti-hCG Beta-Specific Monoclonal Capture Antibody' : 'Anti-hCG Gold Detector Monoclonal Conjugate';
  } else if (lowerTarget.includes('malaria') || lowerTarget.includes('hrp') || lowerTarget.includes('pldh')) {
    reagentRole = lowerName.includes('coat') ? 'Malaria Rapid Test Capture Reagent (Pf/Pv)' : 'Malaria Colloidal Gold Detector Conjugate';
  } else if (lowerTarget.includes('dengue')) {
    reagentRole = lowerName.includes('coat') ? 'Dengue NS1 Pan-Serotype Capture Monoclonal' : 'Dengue NS1 Gold Detector Monoclonal Conjugate';
  } else if (lowerTarget.includes('troponin') || lowerTarget.includes('cardiac')) {
    reagentRole = lowerName.includes('coat') ? 'Cardiac Troponin I/T Capture Monoclonal (AMI)' : 'Cardiac Troponin I/T High-Sensitivity Detector Conjugate';
  } else if (lowerTarget.includes('hiv')) {
    reagentRole = lowerName.includes('coat') ? 'HIV 4th Gen Diagnostic Capture Reagent' : 'HIV Diagnostic Detector Reagent';
  } else if (lowerTarget.includes('hepatitis') || lowerTarget.includes('hbsag') || lowerTarget.includes('hcv')) {
    reagentRole = lowerName.includes('coat') ? 'Blood Bank Transfusion Screening Capture Reagent' : 'Hepatitis Detector Conjugate Reagent';
  } else if (product.category === 'Enzymes') {
    reagentRole = 'Biopharma LC-MS & Peptide Mapping Enzyme';
  } else if (product.category === 'Cytokines') {
    reagentRole = 'Bioactive Recombinant Cytokine Protein';
  } else if (lowerName.includes('coat') || lowerName.includes('capture')) {
    reagentRole = 'Lateral Flow & ELISA Matched Pair (Capture Coat)';
  } else if (lowerName.includes('coupling') || lowerName.includes('conjugate') || lowerName.includes('detector')) {
    reagentRole = 'Lateral Flow & ELISA Matched Pair (Detector Conjugate)';
  } else if (product.category === 'Infectious Diseases') {
    reagentRole = 'Rapid Test & ELISA Diagnostic Reagent';
  }

  // Concise SEO Title (<= 60 chars) & Meta Description (<= 158 chars)
  const compactName = product.name
    .replace(/Monoclonal Antibody/g, 'mAb')
    .replace(/Recombinant Antigen/g, 'Recombinant Ag')
    .replace(/Recombinant Polyprotein/g, 'Polyprotein')
    .replace(/Recombinant Protein/g, 'Protein')
    .replace(/\(Immunoglobulin-Degrading Enzyme of S\. pyogenes\)/g, '(IgG Endopeptidase)');
  const fullWithBrand = `${product.name} (${product.code}) | SMD`;
  const compactWithBrand = `${compactName} (${product.code}) | SMD`;
  const bareTitle = `${compactName} (${product.code})`;
  // Buyer-intent titles first: B2B searches look like "hiv recombinant antigen supplier india"
  const supplierFull = `${product.name} Supplier India | ${product.code}`;
  const supplierCompact = `${compactName} Supplier India | ${product.code}`;
  const seoTitle = supplierFull.length <= 60
    ? supplierFull
    : supplierCompact.length <= 60
    ? supplierCompact
    : fullWithBrand.length <= 60
    ? fullWithBrand
    : compactWithBrand.length <= 60
    ? compactWithBrand
    : bareTitle.length <= 60
    ? bareTitle
    : bareTitle.slice(0, 57).replace(/\s+\S*$/, '') + '...';

  const longDesc = `${product.name} (${product.code}) — ${product.purity}. 1mg–5mg samples & bulk CoA for ${product.applications}. 24–48h Bangalore dispatch.`;
  const medDesc = `${product.name} (${product.code}) | ${product.purity} | 1mg–5mg evaluation vials & bulk CoA. 24–48h Bangalore cold-chain dispatch.`;
  const shortDesc = `${compactName} (${product.code}) (${product.purity}). 1mg–5mg samples & bulk CoA. 24–48h India cold-chain.`;
  const pageDesc = longDesc.length <= 158
    ? longDesc
    : medDesc.length <= 158
    ? medDesc
    : shortDesc.length <= 158
    ? shortDesc
    : shortDesc.slice(0, 155).replace(/\s+\S*$/, '') + '...';

  return {
    title: {
      absolute: seoTitle,
    },
    description: pageDesc,
    keywords: [
      product.name,
      `${product.name} price`,
      `${product.name} bulk supplier india`,
      `${product.target} antibody matched pair`,
      `${product.target} antigen lateral flow`,
      `${product.code} reagent CoA`,
      `buy ${product.code} 1mg sample`,
      'lateral flow rapid test reagent bangalore',
      'elisa raw material manufacturer india',
      'ivd raw materials supplier bangalore',
      '40nm colloidal gold conjugation antibody',
      product.code
    ],
    alternates: {
      canonical: `https://lifesciences.smdmedicare.in/products/${product.code}`,
    },
    openGraph: {
      title: `${product.name} (${product.code}) | ${reagentRole}`,
      description: pageDesc,
      url: `https://lifesciences.smdmedicare.in/products/${product.code}`,
      siteName: 'SMD Life Sciences',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: productImage,
          width: 1200,
          height: 630,
          alt: `${product.name} (${product.code}) IVD Raw Material`,
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} (${product.code}) | ${reagentRole}`,
      description: pageDesc,
      images: [productImage],
    },
  };
}

export default async function BiotechProductDetailPage({ params }: PageProps) {
  const { code } = await params;
  const product = BIOTECH_PRODUCTS.find((p) => p.code.toLowerCase() === code.toLowerCase());

  if (!product) {
    notFound();
  }

  const relatedProducts = BIOTECH_PRODUCTS.filter(
    (p) => p.code !== product.code && (p.category === product.category || p.target === product.target)
  ).slice(0, 4);

  // Match Technical Whitepapers & Blogs directly mentioning this product code or its disease/target area
  const targetToken = (product.target || product.name).split(/[\s\-\/(),]+/)[0]?.toLowerCase() || '';
  const directBlogMatches = STATIC_INSIGHTS.filter(
    (ins) =>
      ins.content.toUpperCase().includes(product.code.toUpperCase()) ||
      (targetToken.length >= 3 && (ins.title.toLowerCase().includes(targetToken) || ins.excerpt.toLowerCase().includes(targetToken)))
  );
  const fallbackBlogs = STATIC_INSIGHTS.filter((ins) => !directBlogMatches.some((d) => d.slug === ins.slug));
  const relatedBlogs = [...directBlogMatches, ...fallbackBlogs].slice(0, 3);

  const productImage = product.category.toLowerCase().includes('antigen') || product.type.toLowerCase().includes('recombinant')
    ? 'https://lifesciences.smdmedicare.in/images/biotech_chromatography.webp'
    : 'https://lifesciences.smdmedicare.in/images/biotech_lateral_flow.webp';

  const deepInfo = getProductDeepInfo(product);
  const productFaqs = deepInfo.faqs;
  const matchedPairProduct = BIOTECH_PRODUCTS.find((p) => p.code === deepInfo.pairingMatrix.matchedPairCode);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': `https://lifesciences.smdmedicare.in/products/${product.code}#product`,
        name: product.name,
        sku: product.code,
        mpn: product.code,
        description: product.description,
        image: [
          productImage,
          'https://lifesciences.smdmedicare.in/icon-512.png'
        ],
        category: product.category,
        brand: {
          '@type': 'Brand',
          name: 'SMD Life Sciences',
        },
        manufacturer: {
          '@id': 'https://lifesciences.smdmedicare.in/#organization',
        },
        offers: {
          '@type': 'Offer',
          url: `https://lifesciences.smdmedicare.in/products/${product.code}`,
          priceCurrency: 'INR',
          price: '2500',
          priceValidUntil: '2027-12-31',
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: {
            '@type': 'Organization',
            name: 'SMD Life Sciences',
          },
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingRate: {
              '@type': 'MonetaryAmount',
              value: '0',
              currency: 'INR',
            },
            shippingDestination: {
              '@type': 'DefinedRegion',
              addressCountry: 'IN',
            },
            deliveryTime: {
              '@type': 'ShippingDeliveryTime',
              handlingTime: {
                '@type': 'QuantitativeValue',
                minValue: 0,
                maxValue: 1,
                unitCode: 'DAY',
              },
              transitTime: {
                '@type': 'QuantitativeValue',
                minValue: 1,
                maxValue: 3,
                unitCode: 'DAY',
              },
            },
          },
          hasMerchantReturnPolicy: {
            '@type': 'MerchantReturnPolicy',
            applicableCountry: 'IN',
            returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
            merchantReturnDays: 14,
            returnMethod: 'https://schema.org/ReturnByMail',
            returnFees: 'https://schema.org/FreeReturn',
          },
        },
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'Target Analyte',
            value: product.target,
          },
          {
            '@type': 'PropertyValue',
            name: 'Host / Source',
            value: product.host,
          },
          {
            '@type': 'PropertyValue',
            name: 'Purity',
            value: product.purity,
          },
          {
            '@type': 'PropertyValue',
            name: 'Applications',
            value: product.applications,
          },
        ],
      },
      ...(relatedProducts.length > 0
        ? [
            {
              '@type': 'ItemList',
              '@id': `https://lifesciences.smdmedicare.in/products/${product.code}#related-reagents`,
              name: `Related Diagnostic Reagents for ${product.name}`,
              itemListElement: relatedProducts.map((rp, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: `${rp.name} (${rp.code})`,
                url: `https://lifesciences.smdmedicare.in/products/${rp.code}`,
              })),
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        '@id': `https://lifesciences.smdmedicare.in/products/${product.code}#breadcrumbs`,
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
            name: 'Reagents Directory',
            item: 'https://lifesciences.smdmedicare.in/products',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${product.code} - ${product.name}`,
            item: `https://lifesciences.smdmedicare.in/products/${product.code}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `https://lifesciences.smdmedicare.in/products/${product.code}#faq`,
        mainEntity: productFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-orange-600 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-orange-600 transition-colors">Reagents Directory</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{product.code}</span>
        </div>

        {/* Top Back Link */}
        <div className="mb-6">
          <Link 
            href="/products"
            className="inline-flex items-center text-xs font-semibold text-slate-600 hover:text-orange-600 transition-colors gap-1.5"
          >
            <i className="fas fa-arrow-left text-[10px]"></i>
            Back to All Reagents
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Datasheet Details (2 Columns) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Header Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs font-mono font-bold text-orange-700 bg-orange-50 px-3 py-1 rounded-md border border-orange-200/80">
                  {product.code}
                </span>
                <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-md">
                  {product.category}
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-md">
                  {product.purity}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-4">
                {product.name}
              </h1>

              <p className="text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Technical Specification Table */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <i className="fas fa-flask text-orange-600"></i>
                Technical Datasheet &amp; Analytical Specifications
              </h2>

              <div className="divide-y divide-slate-100 text-sm">
                <div className="py-3 grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Product Code:</span>
                  <span className="col-span-2 font-mono font-bold text-slate-900">{product.code}</span>
                </div>
                <div className="py-3 grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Biological Target:</span>
                  <span className="col-span-2 font-semibold text-slate-900">{product.target}</span>
                </div>
                <div className="py-3 grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Product Type:</span>
                  <span className="col-span-2 text-slate-900">{product.type}</span>
                </div>
                <div className="py-3 grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Reagent Format:</span>
                  <span className="col-span-2 text-slate-900">{product.format}</span>
                </div>
                <div className="py-3 grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Host / Expression System:</span>
                  <span className="col-span-2 text-slate-900">{product.host}</span>
                </div>
                <div className="py-3 grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Guaranteed Purity:</span>
                  <span className="col-span-2 font-semibold text-emerald-600">{product.purity}</span>
                </div>
                <div className="py-3 grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Physical Form:</span>
                  <span className="col-span-2 text-slate-900">{product.form}</span>
                </div>
                <div className="py-3 grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Storage Temperature:</span>
                  <span className="col-span-2 text-slate-900">{product.storage}</span>
                </div>
                <div className="py-3 grid grid-cols-3">
                  <span className="text-slate-500 font-medium">Recommended Applications:</span>
                  <span className="col-span-2 text-slate-900">{product.applications}</span>
                </div>
              </div>
            </div>

            {/* Biochemical Target & Epitope Mechanism */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                <i className="fas fa-dna text-orange-600"></i>
                Biological Target Biology &amp; Epitope Mechanism
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {deepInfo.mechanism}
              </p>
            </div>

            {/* Industrial Wet-Lab SOP & Dispensing Protocols */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <i className="fas fa-vial-circle-check text-orange-600"></i>
                Industrial Wet-Lab SOP &amp; Dispensing Formulation
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                  <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                    <i className="fas fa-sliders text-orange-600"></i> Membrane Coating Concentration
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {deepInfo.dispensingSop.membraneCoating}
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                  <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                    <i className="fas fa-atom text-orange-600"></i> 40nm Gold / Europium Conjugation
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {deepInfo.dispensingSop.goldConjugation}
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                  <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                    <i className="fas fa-shield-virus text-orange-600"></i> Blocking Buffer Formulation
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {deepInfo.dispensingSop.blockingBuffer}
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                  <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                    <i className="fas fa-temperature-arrow-up text-orange-600"></i> Strip Drying &amp; Humidity Control
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {deepInfo.dispensingSop.dryingConditions}
                  </p>
                </div>
              </div>
            </div>

            {/* Matched Reagent Pairing Matrix */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <i className="fas fa-diagram-project text-orange-600"></i>
                Matched Reagent Pairing &amp; Assay Architecture
              </h2>
              <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                <div className="py-3 flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Recommended Assay Role:</span>
                  <span className="font-semibold text-slate-900 bg-orange-50 text-orange-700 px-2.5 py-1 rounded-md border border-orange-200/80">
                    {deepInfo.pairingMatrix.recommendedRole}
                  </span>
                </div>
                <div className="py-3 flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Recommended Matched Partner:</span>
                  {matchedPairProduct ? (
                    <Link 
                      href={`/products/${matchedPairProduct.code}`}
                      className="font-bold text-orange-600 hover:text-orange-700 hover:underline flex items-center gap-1"
                    >
                      {deepInfo.pairingMatrix.matchedPairCode} &bull; {deepInfo.pairingMatrix.matchedPairName} &rarr;
                    </Link>
                  ) : (
                    <span className="font-semibold text-slate-800">
                      {deepInfo.pairingMatrix.matchedPairCode} &bull; {deepInfo.pairingMatrix.matchedPairName}
                    </span>
                  )}
                </div>
                <div className="py-3 flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Control Line Standard (C-Line):</span>
                  <span className="font-semibold text-slate-800">
                    {deepInfo.pairingMatrix.controlLineReagent}
                  </span>
                </div>
              </div>
            </div>

            {/* Analytical Sensitivity & Performance Benchmarks */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <i className="fas fa-chart-line text-emerald-600"></i>
                Analytical Sensitivity &amp; Performance Benchmarks
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-200/60">
                  <div className="text-emerald-800 font-bold mb-0.5">Analytical Sensitivity (LoD)</div>
                  <div className="text-emerald-950 font-semibold">{deepInfo.performance.analyticalSensitivity}</div>
                </div>
                <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-200/60">
                  <div className="text-emerald-800 font-bold mb-0.5">Clinical Specificity</div>
                  <div className="text-emerald-950 font-semibold">{deepInfo.performance.clinicalSpecificity}</div>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-slate-600 font-bold mb-0.5">Lot-to-Lot Reproducibility</div>
                  <div className="text-slate-900 font-semibold">CV {deepInfo.performance.lotToLotCv}</div>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-slate-600 font-bold mb-0.5">Quality Standard Compliance</div>
                  <div className="text-slate-900 font-semibold">{deepInfo.performance.regulatoryStandard}</div>
                </div>
              </div>
            </div>

            {/* Quality & Batch Guarantee */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex items-start gap-4">
              <i className="fas fa-shield-alt text-2xl text-orange-600 shrink-0 mt-1"></i>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Lot-Specific Certificate of Analysis (CoA) Guarantee
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every order includes comprehensive analytical documentation including SDS-PAGE densitometry scans, ELISA binding curves, protein concentration (BCA/A280), and sterility testing reports. Manufactured under rigorous batch quality assurance protocols.
                </p>
              </div>
            </div>

            {/* Technical & Procurement FAQ Accordion */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <i className="fas fa-circle-question text-orange-600"></i>
                Technical &amp; Sourcing FAQ for {product.name}
              </h3>
              <div className="space-y-3">
                {productFaqs.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group bg-slate-50 rounded-xl border border-slate-200 p-4 transition-all [&_summary::-webkit-details-marker]:hidden"
                    {...(idx === 0 ? { open: true } : {})}
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-3 font-semibold text-slate-900 text-xs sm:text-sm select-none">
                      <span>{faq.question}</span>
                      <span className="shrink-0 text-slate-400 group-open:rotate-180 transition-transform">
                        <i className="fas fa-chevron-down text-xs"></i>
                      </span>
                    </summary>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200/60">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Right Action & RFQ Sidebar (1 Column) */}
          <div className="space-y-6 lg:sticky lg:top-24 self-start">
            
            <ProductInquiryDesk 
              product={product} 
              matchedPair={deepInfo.pairingMatrix} 
            />

            {/* Custom Services Teaser Box */}
            <div className="relative bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl border border-orange-200 p-6 text-xs shadow-xs hover:border-orange-400 hover:shadow-md transition-all group cursor-pointer">
              <Link 
                href="/services" 
                className="absolute inset-0 z-10 rounded-2xl" 
                aria-label="Inquire Custom Services" 
              />
              <span className="font-bold text-orange-800 uppercase tracking-wider block mb-1">
                Need Custom Modifications?
              </span>
              <p className="text-slate-700 mb-3 leading-relaxed">
                Need this target expressed in mammalian CHO cells, or conjugated with custom 40nm colloidal gold nanoparticles?
              </p>
              <span 
                className="font-bold text-orange-700 group-hover:text-orange-900 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-all"
              >
                Inquire Custom Services ➔
              </span>
            </div>

          </div>
        </div>

        {/* Related Diagnostic Reagents & Matched Antibodies */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">Topical Reagent Mesh</span>
                <h2 className="text-xl font-bold text-slate-900 mt-1">
                  Related Diagnostic Reagents &amp; Matched Antibodies
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-orange-600 hover:text-orange-700"
              >
                View all reagents &rarr;
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedProducts.map((rp) => (
                <div
                  key={rp.code}
                  className="relative bg-white rounded-xl border border-slate-200 p-4 hover:border-orange-400 hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
                >
                  {/* Full-box Clickable Overlay Link */}
                  <Link
                    href={`/products/${rp.code}`}
                    className="absolute inset-0 z-10 rounded-xl"
                    aria-label={`View ${rp.name} (${rp.code}) datasheet`}
                  />

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono font-bold text-orange-700 bg-orange-50 border border-orange-200/80 px-1.5 py-0.5 rounded">
                        {rp.code}
                      </span>
                      <span className="text-[11px] text-slate-400">{rp.format}</span>
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
                      {rp.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mb-3">
                      {rp.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 group-hover:text-orange-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Datasheet &rarr;
                    </span>
                    <span className="text-orange-700 font-semibold text-[11px] bg-orange-50 px-1.5 py-0.5 rounded border border-orange-200/60">CoA Validated</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Technical Whitepapers & Assay Formulation Blogs */}
        {relatedBlogs.length > 0 && (
          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  R&amp;D Whitepapers &amp; Dispensing SOPs
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  Technical Formulation Guides for {product.target || product.category} Assays
                </h2>
              </div>
              <Link
                href="/insights"
                className="text-xs font-bold text-orange-600 hover:text-orange-700 shrink-0"
              >
                View All Whitepapers &rarr;
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedBlogs.map((blog) => (
                <div
                  key={blog.slug}
                  className="relative bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-orange-400 hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
                >
                  {/* Full-Box Clickable Overlay Link */}
                  <Link
                    href={`/insights/${blog.slug}`}
                    className="absolute inset-0 z-10 rounded-2xl"
                    aria-label={blog.title}
                  />

                  <div>
                    {blog.blog_image && (
                      <div className="h-44 overflow-hidden bg-slate-100 border-b border-slate-100">
                        <Image
                          src={blog.blog_image}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" width={1376} height={768} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 bg-orange-50 border border-orange-200/80 px-2 py-0.5 rounded-full">
                          Whitepaper SOP
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">{blog.read_time}</span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
                        {blog.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-orange-600 group-hover:text-orange-700 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Read Full Protocol &rarr;
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">By {blog.author_name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
