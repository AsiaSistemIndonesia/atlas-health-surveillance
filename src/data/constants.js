// ============================================================
// Disease Surveillance Command Center - Global Disease Data
// ============================================================

export const DISEASE_CATEGORIES = {
  RESPIRATORY: { id: 'respiratory', label: 'Respiratory', icon: '🫁', color: '#60a5fa' },
  VECTOR_BORNE: { id: 'vector_borne', label: 'Vector-Borne', icon: '🦟', color: '#fbbf24' },
  HIGH_FATALITY: { id: 'high_fatality', label: 'High Fatality', icon: '☠️', color: '#f87171' },
  CHRONIC: { id: 'chronic', label: 'Chronic / Long-term', icon: '🔬', color: '#a78bfa' },
  ZOONOTIC: { id: 'zoonotic', label: 'Zoonotic', icon: '🐾', color: '#34d399' },
};

export const VACCINE_DATA = {
  'COVID-19': [
    { name: 'Comirnaty (BNT162b2)', manufacturer: 'Pfizer-BioNTech', recommendation: 'Recommended for all age groups 6 months+', efficacy: 'High', strategicAdvantage: 'Gold-standard mRNA platform; provides highest recorded neutralization against severe respiratory distress.' },
    { name: 'Spikevax (mRNA-1273)', manufacturer: 'Moderna', recommendation: 'Recommended for all age groups 6 months+', efficacy: 'High', strategicAdvantage: 'Highly stable mRNA formulation; superior durability of antibody response in long-term studies.' },
    { name: 'Vaxzevria', manufacturer: 'AstraZeneca', recommendation: 'Adults 18+', efficacy: 'Moderate-High', strategicAdvantage: 'Logistically superior for rural nodes due to standard 2-8°C refrigeration requirement.' }
  ],
  'Dengue Fever': [
    { name: 'Dengvaxia', manufacturer: 'Sanofi Pasteur', recommendation: 'Individuals 6-45 years with prior infection', efficacy: 'Moderate', strategicAdvantage: 'Effective for seropositive populations in highly endemic zones to prevent severe secondary infection.' },
    { name: 'Qdenga (TAK-003)', manufacturer: 'Takeda', recommendation: 'Individuals 4 years+ regardless of prior exposure', efficacy: 'High', strategicAdvantage: 'Universal application; eliminates the need for pre-vaccination screening, accelerating mass campaigns.' }
  ],
  'Mpox': [
    { name: 'JYNNEOS', manufacturer: 'Bavarian Nordic', recommendation: 'High-risk individuals, post-exposure prophylaxis', efficacy: 'High', strategicAdvantage: 'Non-replicating virus; safe for immunocompromised individuals and effective as post-exposure response.' },
    { name: 'LC16m8', manufacturer: 'KM Biologics', recommendation: 'Emergency use in regional outbreaks', efficacy: 'Moderate-High', strategicAdvantage: 'Rapid large-scale production capability for emergency regional containment.' }
  ],
  'Cholera': [
    { name: 'Vaxchora', manufacturer: 'Emergent BioSolutions', recommendation: 'Travelers to active outbreak areas', efficacy: 'High', strategicAdvantage: 'Single-dose oral administration; provides rapid protection for transient personnel and travelers.' },
    { name: 'Dukoral', manufacturer: 'Valneva', recommendation: 'Oral vaccine for residents/travelers', efficacy: 'Moderate-High', strategicAdvantage: 'Provides dual protection against V. cholerae and ETEC (Traveler\'s diarrhea) toxins.' }
  ],
  'Ebola Virus Disease': [
    { name: 'Ervebo (rVSV-ZEBOV)', manufacturer: 'Merck', recommendation: 'Ring vaccination for high-risk contacts', efficacy: 'Very High', strategicAdvantage: 'Specialized for ring-vaccination logic; capable of halting transmission chains within 10 days of deployment.' }
  ],
  'Measles': [
    { name: 'M-M-R II', manufacturer: 'Merck', recommendation: 'Standard childhood immunization (2 doses)', efficacy: 'Very High', strategicAdvantage: 'Decades of proven safety data; achieves nearly 99% immunity after the full 2-dose series.' },
    { name: 'Priorix', manufacturer: 'GSK', recommendation: 'Standard childhood immunization', efficacy: 'Very High', strategicAdvantage: 'Interchangeable with other MMR vaccines; high purity formulation with global availability.' }
  ],
  'Malaria (P. falciparum)': [
    { name: 'Mosquirix (RTS,S/AS01)', manufacturer: 'GSK', recommendation: 'Children in high-transmission areas', efficacy: 'Moderate', strategicAdvantage: 'First WHO-validated malaria vaccine; historically proven to reduce severe malaria by 30% in children.' },
    { name: 'R21/Matrix-M', manufacturer: 'Serum Institute of India / Oxford', recommendation: 'Children in high-transmission areas', efficacy: 'High', strategicAdvantage: 'Next-gen potency; achieves >75% efficacy and is manufactured at a massive scale for global equity.' }
  ],
  'Tuberculosis': [
    { name: 'BCG Vaccine', manufacturer: 'Various (Serum Institute, AJ Vaccines)', recommendation: 'Infants in high-burden countries', efficacy: 'Variable', strategicAdvantage: 'Vital for preventing extra-pulmonary TB and meningitis in infants; mandatory global foundational health tool.' }
  ],
  'Yellow Fever': [
    { name: 'YF-VAX', manufacturer: 'Sanofi Pasteur', recommendation: 'Travelers to endemic areas (lifetime protection)', efficacy: 'Very High', strategicAdvantage: 'Single dose provides lifetime immunity; critical for international traveler health-pass regulation.' }
  ]
};

export const NEWS_DATA = [
  { id: 1, title: 'WHO Declares New Global Response Plan for Mpox Clade Ib', date: '2026-05-24', category: 'Policy', excerpt: 'The World Health Organization has outlined a new strategic preparedness and response plan to stop outbreaks of Mpox transmission...', image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Breakthrough in RNA-based Dengue Vaccine Development', date: '2026-05-22', category: 'Research', excerpt: 'Academic researchers in Singapore have announced successful Phase II trials for a next-generation mRNA dengue vaccine candidate...', image: 'https://images.unsplash.com/photo-1532187875605-1ef6c237bb34?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Indonesia Intensifies Surveillance in Border Areas', date: '2026-05-23', category: 'Regional', excerpt: 'Kementerian Kesehatan Indonesia increases monitoring for potential avian influenza spread following cases in neighboring regions...', image: 'https://images.unsplash.com/photo-1583324113626-70df0f43aa2b?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Global Cholera Trends Show Alarming Rise in Resilience', date: '2026-05-20', category: 'Analysis', excerpt: 'New analysis suggests that environmental factors and climate change are driving longer-lasting cholera outbreaks in coastal regions...', image: 'https://images.unsplash.com/photo-1628872641322-54ac6550b618?auto=format&fit=crop&q=80&w=800' }
];

export const SEVERITY_LEVELS = {
  CRITICAL: { id: 'critical', label: 'Critical', color: '#ef4444', weight: 4 },
  HIGH: { id: 'high', label: 'High', color: '#f97316', weight: 3 },
  MODERATE: { id: 'moderate', label: 'Moderate', color: '#eab308', weight: 2 },
  LOW: { id: 'low', label: 'Low', color: '#22c55e', weight: 1 },
};

export const WHO_REGIONS = {
  AFRO: 'African Region',
  AMRO: 'Region of the Americas',
  SEARO: 'South-East Asia Region',
  EURO: 'European Region',
  EMRO: 'Eastern Mediterranean Region',
  WPRO: 'Western Pacific Region',
};

export const DISEASE_OUTBREAKS = [
  // ===== COVID-19 Variants =====
  { 
    id: 1, 
    disease: 'COVID-19 (JN.1 Variant)', 
    category: 'respiratory', 
    severity: 'moderate', 
    lat: 39.9042, lng: 116.4074, 
    country: 'China', 
    region: 'WPRO', 
    cases: 48200, deaths: 86, recovered: 46800, 
    date: '2026-05-20', 
    source: 'WHO', 
    trend: 'declining', 
    prediction: 52000, 
    summary: 'Persistent transmission of Omicron sub-lineages. Healthcare capacity remains stable.', 
    recommendation: 'Continue sentinel surveillance and genomic sequencing.',
    vaccines: [
      { name: 'Pfizer-BioNTech (Comirnaty)', type: 'mRNA', info: 'Advanced mRNA technology; teaches cells to recognize spike proteins. High efficacy against severe illness.' },
      { name: 'Moderna (Spikevax)', type: 'mRNA', info: 'mRNA-based; similar to Pfizer with distinct storage requirements and slightly higher dosage.' },
      { name: 'AstraZeneca (Vaxzevria)', type: 'Viral Vector', info: 'Uses a harmless modified virus (Adenovirus) to deliver genetic instructions.' },
      { name: 'Sinovac (CoronaVac)', type: 'Inactivated', info: 'Traditional platform using killed virus particles; well-tolerated and easier to store.' }
    ]
  },
  { 
    id: 2, 
    disease: 'COVID-19 (JN.1 Variant)', 
    category: 'respiratory', 
    severity: 'low', 
    lat: 35.6762, lng: 139.6503, 
    country: 'Japan', 
    region: 'WPRO', 
    cases: 12400, deaths: 18, recovered: 12100, 
    date: '2026-05-22', 
    source: 'WHO', 
    trend: 'stable', 
    prediction: 13000, 
    summary: 'Endemic levels reached. Seasonal fluctuations expected during winter transition.', 
    recommendation: 'Focus on vulnerable populations and booster coverage.',
    vaccines: [
      { name: 'Pfizer (Bivalent)', type: 'mRNA', info: 'Targets both original strain and Omicron variants.' },
      { name: 'Novavax (Nuvaxovid)', type: 'Protein Subunit', info: 'Uses purified virus proteins; alternative for those allergic to mRNA components.' }
    ]
  },
  { 
    id: 3, 
    disease: 'COVID-19 (KP.3 Variant)', 
    category: 'respiratory', 
    severity: 'moderate', 
    lat: 38.9072, lng: -77.0369, 
    country: 'United States', region: 'AMRO', cases: 34500, deaths: 62, recovered: 33200, date: '2026-05-23', source: 'CDC', trend: 'increasing', prediction: 45000, summary: 'KP.3 showing significant immune escape properties. Positive test rate increasing.', recommendation: 'Monitor ICU admission trends and wastewater signals.',
    vaccines: [
      { name: 'Moderna (Updated)', type: 'mRNA', info: 'Latest formulation tailored for circulating JN.1 and KP.3 subvariants.' }
    ]
  },
  { 
    id: 4, 
    disease: 'COVID-19 (KP.3 Variant)', 
    category: 'respiratory', 
    severity: 'low', 
    lat: 51.5074, lng: -0.1278, 
    country: 'United Kingdom', 
    region: 'EURO', 
    cases: 8900, deaths: 12, recovered: 8700, 
    date: '2026-05-21', 
    source: 'ECDC', 
    trend: 'stable', 
    prediction: 9200, 
    summary: 'Moderate community spread. Genomic surveillance indicates variant shift.', 
    recommendation: 'Maintain public health advisories for high-risk indoor settings.', 
    vaccines: [
      { name: 'Pfizer (Bivalent)', type: 'mRNA', info: 'Bivalent formulation targeting Omicron subvariants; highly recommended for seasonal surges.' },
      { name: 'Moderna (Spikevax)', type: 'mRNA', info: 'mRNA technology teaching cells to recognize multiple spike protein variants.' }
    ] 
  },
  { 
    id: 5, 
    disease: 'COVID-19 (JN.1 Variant)', 
    category: 'respiratory', 
    severity: 'moderate', 
    lat: 28.6139, lng: 77.2090, 
    country: 'India', 
    region: 'SEARO', 
    cases: 22100, deaths: 34, recovered: 21600, 
    date: '2026-05-24', 
    source: 'WHO', 
    trend: 'increasing', 
    prediction: 28000, 
    summary: 'Localized clusters identified in high-density urban corridors.', 
    recommendation: 'Reinstate mask mandates in clinical settings.', 
    vaccines: [
      { name: 'Covaxin', type: 'Inactivated', info: 'Whole-virion inactivated vaccine; well-established safety profile for broad populations.' },
      { name: 'Covishield', type: 'Viral Vector', info: 'Oxford-AstraZeneca formulation produced locally; effective against severe JN.1 cases.' }
    ] 
  },
  { 
    id: 7, 
    disease: 'COVID-19 (JN.1 Variant)', 
    category: 'respiratory', 
    severity: 'low', 
    lat: -6.2088, lng: 106.8456, 
    country: 'Indonesia', 
    region: 'SEARO', 
    cases: 5400, deaths: 8, recovered: 5200, 
    date: '2026-05-23', 
    source: 'WHO', 
    trend: 'increasing', 
    prediction: 7500, 
    summary: 'Rising incidence in metropolitan areas following holiday festivities.', 
    recommendation: 'Enhance regional testing capacity and contact tracing.', 
    vaccines: [
      { name: 'IndoVac', type: 'Protein Subunit', info: 'Locally developed protein-based vaccine; high tolerability and effective booster option.' },
      { name: 'Sinovac', type: 'Inactivated', info: 'Traditional killed-virus platform; widely used in national immunization primary series.' }
    ] 
  },
  { 
    id: 8, 
    disease: 'COVID-19 (KP.3 Variant)', 
    category: 'respiratory', 
    severity: 'low', 
    lat: -7.2575, lng: 112.7521, 
    country: 'Indonesia (Surabaya)', 
    region: 'SEARO', 
    cases: 1200, deaths: 2, recovered: 1150, 
    date: '2026-05-24', 
    source: 'Kemenkes', 
    trend: 'increasing', 
    prediction: 1800, 
    summary: 'New sub-variant detection in sentinel labs.', 
    recommendation: 'Monitor regional hospital bed occupancy rate.', 
    vaccines: [
      { name: 'Pfizer-BioNTech', type: 'mRNA', info: 'Preferred booster for preventing sub-variant escape in high-risk urban population.' }
    ] 
  },

  // ===== Avian Influenza =====
  { id: 10, disease: 'Avian Influenza (H5N1)', category: 'zoonotic', severity: 'high', lat: 36.2048, lng: 138.2529, country: 'Japan', region: 'WPRO', cases: 340, deaths: 42, recovered: 210, date: '2026-05-18', source: 'WOAH', trend: 'increasing', prediction: 520, summary: 'Large-scale poultry outbreaks detected. High-risk of zoonotic spillover.', recommendation: 'Immediate culling and poultry movement restrictions.', vaccines: [
    { name: 'AUDENZ', type: 'Adjuvanted Inactivated', info: 'Specifically designed for H5N1; includes an adjuvant to boost immune response in pre-pandemic scenarios.' }
  ] },
  { id: 11, disease: 'Avian Influenza (H5N1)', category: 'zoonotic', severity: 'critical', lat: 14.0583, lng: 108.2772, country: 'Vietnam', region: 'WPRO', cases: 89, deaths: 28, recovered: 42, date: '2026-05-22', source: 'WHO', trend: 'increasing', prediction: 150, summary: 'Human-to-human transmission under investigation. High Case Fatality Rate (CFR).', recommendation: 'Stockpile Oseltamivir and mobilize field response teams.', vaccines: [
    { name: 'Emergent H5N1 Candidate', type: 'Prepandemic', info: 'Investigational vaccine candidates being prioritized for frontline workers.' }
  ] },
  { id: 15, disease: 'Avian Influenza (H5N1)', category: 'zoonotic', severity: 'moderate', lat: -2.9701, lng: 104.7565, country: 'Indonesia (Palembang)', region: 'SEARO', cases: 42, deaths: 5, recovered: 32, date: '2026-05-24', source: 'Kemenkes', trend: 'stable', prediction: 45, summary: 'Isolated environmental samples testing positive.', recommendation: 'Biosecurity training for local smallholder farms.', vaccines: [
    { name: 'Regional H5N1 Stockpile', type: 'Inactivated', info: 'Standard avian flu protection recommended for commercial poultry handlers.' }
  ] },

  // ===== Dengue =====

  // ===== Cholera =====
  { id: 40, disease: 'Cholera', category: 'high_fatality', severity: 'critical', lat: 13.9094, lng: 33.4937, country: 'Malawi', region: 'AFRO', cases: 42000, deaths: 1340, recovered: 38000, date: '2026-05-20', source: 'WHO', trend: 'stable', prediction: 45000, summary: 'Waterborne outbreak exacerbated by displacement. Sanitation gaps identified.', recommendation: 'Emergency OCV deployment and WASH infrastructure repair.', vaccines: [
    { name: 'Euvichol-Plus', type: 'Oral Inactivated', info: 'World-standard oral vaccine; vital for rapid response in humanitarian crises.' }
  ] },
  { id: 45, disease: 'Cholera', category: 'high_fatality', severity: 'moderate', lat: -8.6500, lng: 121.0700, country: 'Indonesia (Flores)', region: 'SEARO', cases: 420, deaths: 12, recovered: 380, date: '2026-05-23', source: 'Kemenkes', trend: 'increasing', prediction: 600, summary: 'Unsafe water sources identified in rural districts.', recommendation: 'Provision of point-of-use water treatment kits.', vaccines: [
    { name: 'Dukoral', type: 'Oral B-Subunit', info: 'Protects against V. cholerae O1 and provides short-term protection against ETEC (Travelers\' diarrhea).' }
  ] },

  // ===== Malaria =====
  { id: 70, disease: 'Malaria (P. falciparum)', category: 'vector_borne', severity: 'critical', lat: 9.0820, lng: 8.6753, country: 'Nigeria', region: 'AFRO', cases: 1240000, deaths: 4200, recovered: 1180000, date: '2026-05-24', source: 'WHO', trend: 'stable', prediction: 1300000, summary: 'Endemic peak levels. Drug resistance patterns being monitored.', recommendation: 'Maintain LLIN coverage and ACT supply chain.', vaccines: [
    { name: 'Mosquirix (RTS,S/AS01)', type: 'Recombinant Protein', info: 'First WHO-approved malaria vaccine; substantially reduces severe malaria in young children.' },
    { name: 'R21/Matrix-M', type: 'Highly Potent Protein', info: 'Newer generation malaria vaccine; shows high efficacy (up to 75%) in seasonal settings.' }
  ] },
  { id: 74, disease: 'Malaria (P. falciparum)', category: 'vector_borne', severity: 'high', lat: -2.5489, lng: 140.7181, country: 'Indonesia (Papua)', region: 'SEARO', cases: 82000, deaths: 124, recovered: 78000, date: '2026-05-24', source: 'Kemenkes', trend: 'increasing', prediction: 95000, summary: 'Seasonal surge in transmission detected.', recommendation: 'Intensified IRS in positive-found housing clusters.', vaccines: [
    { name: 'Mosquirix', type: 'Immunization Expansion', info: 'Targeted for children in remote areas with high transmission intensity.' }
  ] },

  // ===== Tuberculosis =====
  { id: 80, disease: 'Tuberculosis (MDR-TB)', category: 'chronic', severity: 'high', lat: 20.5937, lng: 78.9629, country: 'India', region: 'SEARO', cases: 2800000, deaths: 480000, recovered: 1900000, date: '2026-05-24', source: 'WHO', trend: 'stable', prediction: 2900000, summary: 'Multi-drug resistance complicating long-term outcomes.', recommendation: 'Expansion of digital adherence tools (99DOTS).', vaccines: [
    { name: 'BCG (Bacille Calmette-Guérin)', type: 'Live Attenuated', info: 'Standard neonatal vaccine; effective in preventing TB meningitis and miliary TB.' }
  ] },
  { id: 83, disease: 'Tuberculosis', category: 'chronic', severity: 'moderate', lat: -6.2088, lng: 106.8456, country: 'Indonesia', region: 'SEARO', cases: 890000, deaths: 98000, recovered: 680000, date: '2026-05-24', source: 'WHO', trend: 'stable', prediction: 920000, summary: 'High burden remains. Notification rates improving.', recommendation: 'Upscale Molecular Diagnostic (GeneXpert) testing.', vaccines: [
    { name: 'BCG', type: 'Compulsory Neonatal', info: 'Mandatory part of the national Expanded Program on Immunization (EPI).' }
  ] },
];

export const TREND_DATA = {
  labels: ['Jun 25', 'Jul 25', 'Aug 25', 'Sep 25', 'Oct 25', 'Nov 25', 'Dec 25', 'Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26'],
  datasets: {
    'COVID-19': [42000, 38000, 34000, 31000, 28000, 32000, 38000, 42000, 36000, 30000, 26000, 22000],
    'Dengue Fever': [120000, 180000, 240000, 310000, 420000, 520000, 680000, 840000, 920000, 980000, 1100000, 1200000],
    'Mpox': [800, 1200, 2400, 4800, 8200, 12000, 18000, 24000, 28000, 32000, 36000, 42000],
    'Cholera': [18000, 22000, 28000, 34000, 42000, 48000, 56000, 62000, 68000, 74000, 82000, 86000],
    'Avian Influenza': [40, 60, 80, 120, 180, 240, 310, 380, 420, 480, 560, 640],
    'Measles': [28000, 32000, 36000, 42000, 48000, 54000, 62000, 68000, 78000, 88000, 102000, 118000],
  }
};

export const ACTIVE_ALERTS = [
  { id: 1, level: 'PHEIC', title: 'Mpox (Clade Ib) — Multi-country Outbreak', date: '2026-05-24', source: 'WHO', description: 'Continued spread in Central and East Africa with international cases detected.' },
  { id: 2, level: 'GRADE 3', title: 'Cholera — Multi-country Outbreak', date: '2026-05-23', source: 'WHO', description: 'Ongoing cholera outbreaks across multiple African countries with high case fatality.' },
  { id: 3, level: 'ALERT', title: 'Avian Influenza (H5N1) — Increased Human Cases', date: '2026-05-22', source: 'CDC', description: 'Rising H5N1 cases in South-East Asia with concerns about mammalian adaptation.' },
  { id: 4, level: 'ALERT', title: 'Dengue — Record Cases in Americas', date: '2026-05-24', source: 'WHO', description: 'Brazil surpasses previous records with over 890,000 confirmed dengue cases.' },
  { id: 5, level: 'WATCH', title: 'Marburg Virus — Rwanda Outbreak Waning', date: '2026-05-20', source: 'WHO', description: 'Outbreak appears to be declining with no new cases in the past 5 days.' },
  { id: 6, level: 'WATCH', title: 'Nipah Virus — Sporadic Cases in Kerala', date: '2026-05-18', source: 'WHO', description: 'Isolated cases detected with contact tracing underway.' },
  { id: 7, level: 'INFO', title: 'COVID-19 (KP.3) — New Variant Monitoring', date: '2026-05-23', source: 'WHO', description: 'New sub-lineage being monitored for potential immune escape properties.' },
];

export const GLOBAL_VACCINE_COVERAGE = [
  { disease: 'COVID-19', coverage: 72, trend: 'stable', status: 'optimal' },
  { disease: 'Dengue Fever', coverage: 15, trend: 'increasing', status: 'critical_low' },
  { disease: 'Mpox', coverage: 24, trend: 'increasing', status: 'warning' },
  { disease: 'Cholera', coverage: 42, trend: 'increasing', status: 'moderate' },
  { disease: 'Malaria', coverage: 12, trend: 'increasing', status: 'critical_low' },
  { disease: 'Tuberculosis', coverage: 88, trend: 'stable', status: 'optimal' },
];

export const EXECUTIVE_BRIEF = {
  currentStatus: "The global bio-threat level remains ELEVATED. A systematic surge in Vector-Borne diseases (Dengue/Malaria) is observed across the SEARO and AMRO regions, primarily driven by atypical climate patterns. Respiratory sub-variants (KP.3) continue to show high transmissibility but low clinical severity.",
  keyRisks: [
    "Dengue transmission in Brazil exceeding 10-year historical thresholds.",
    "Potential diagnostic gap for Mpox Clade Ib in Central African corridors.",
    "Vaccine supply chain bottlenecks for OCV (Oral Cholera Vaccine) in secondary outbreak zones."
  ],
  mitigationPriority: "Accelerate decentralized diagnostic deployment and stabilize OCV buffer stocks. Initiate targeted vector control in high-density urban clusters within the next 48-72 hours."
};

export const GLOBAL_RISK_INDEX = {
  score: 68.4,
  trend: 'increasing',
  lastUpdated: '2026-06-17',
  factors: [
    { name: 'Surveillance Gap', value: 42 },
    { name: 'Pathogen Virulence', value: 78 },
    { name: 'Travel Connectivity', value: 85 },
    { name: 'Vaccine Escape', value: 15 }
  ]
};

export const HOTSPOT_REGIONS = [
  { id: 'h1', name: 'West Africa Corridor', threat: 'Cholera', level: 'Critical', coordinates: [9.0, 8.0], radius: 1500000 },
  { id: 'h2', name: 'Southeast Asia Hub', threat: 'H5N1', level: 'High', coordinates: [15.0, 105.0], radius: 1200000 },
  { id: 'h3', name: 'Amazon Basin', threat: 'Dengue', level: 'Severe', coordinates: [-3.0, -60.0], radius: 2000000 }
];

export const ANOMALY_ALERTS = [
  { id: 'ew1', title: 'Sudden Spike: Mpox Clade Ib', location: 'Burundi', confidence: 'High', description: '200% increase compared to 14-day baseline. Localized outbreak detected.', type: 'SPIKE' },
  { id: 'ew2', title: 'Unexpected Pattern: H5N1', location: 'US Dairy Farms', confidence: 'Medium', description: 'Unusual transmission route between mammalian species detected.', type: 'PATTERN_SHIFT' },
  { id: 'ew3', title: 'Threshold Breach: Cholera', location: 'Sudan', confidence: 'Critical', description: 'Fatality rate exceeded WHO threshold (1%) in 3 provinces.', type: 'THRESHOLD' }
];

export const RED_ZONES = [
  { region: 'Sudan & South Sudan', risk: 'Critical', threat: 'Cholera & Measles', actions: 'Immediate Vaccination Needed' },
  { region: 'DR Congo (East)', risk: 'Critical', threat: 'Mpox Clade Ib', actions: 'Quarantine & Ring Vaccination' },
  { region: 'Brazil (Southern)', risk: 'High', threat: 'Dengue Outbreak', actions: 'Vector Control Intensified' },
  { region: 'Vietnam (Northern)', risk: 'High', threat: 'H5N1 Surveillance', actions: 'Biosafety Monitoring' }
];

export const REGIONAL_STATS = {
  'AFRO': { totalCases: 420500, risk: 'Critical', hotspots: 12 },
  'AMRO': { totalCases: 1250000, risk: 'High', hotspots: 8 },
  'SEARO': { totalCases: 890400, risk: 'High', hotspots: 15 },
  'EURO': { totalCases: 320000, risk: 'Moderate', hotspots: 4 },
  'EMRO': { totalCases: 540200, risk: 'Severe', hotspots: 9 },
  'WPRO': { totalCases: 863400, risk: 'Moderate', hotspots: 11 }
};

export const DATA_SOURCES = [
  { id: 'who', name: 'World Health Organization', abbr: 'WHO', url: 'https://www.who.int', color: '#0093D5', logo: '🏥' },
  { id: 'cdc', name: 'Centers for Disease Control and Prevention', abbr: 'CDC', url: 'https://www.cdc.gov', color: '#0057A4', logo: '🔬' },
  { id: 'ecdc', name: 'European Centre for Disease Prevention and Control', abbr: 'ECDC', url: 'https://www.ecdc.europa.eu', color: '#003399', logo: '🇪🇺' },
  { id: 'woah', name: 'World Organisation for Animal Health', abbr: 'WOAH', url: 'https://www.woah.org', color: '#009639', logo: '🐾' },
  { id: 'owid', name: 'Our World in Data', abbr: 'OWID', url: 'https://ourworldindata.org', color: '#932834', logo: '📊' },
];

export const AI_ANALYSIS = {
  situation: "Advanced neural processing indicates a non-linear surge in zoonotic-to-human spillover events in the SEARO region. Cross-border movement patterns correlate with high-density urban clusters, necessitating immediate prophylactic intervention.",
  threats: [
    { id: 1, title: 'Cryptic Transmission', risk: 'Severe', description: 'Wastewater signals in Region 7 show undetected H5N1 fragments.' },
    { id: 2, title: 'Logistics Failure', risk: 'High', description: 'Cold-chain integrity in AMRO sub-nodes at risk due to energy volatility.' }
  ],
  recommendations: [
    "Deploy mobile genomic sequencing units to Zone B-3.",
    "Bilateral data sharing with neighboring WHO regions to stabilize border risk."
  ]
};

export const EMERGING_DISEASES = [
  { name: 'Mpox Clade Ib', status: 'Rising', risk: 'High', origin: 'Central Africa' },
  { name: 'Oropouche Virus', status: 'Expanded', risk: 'Moderate', origin: 'South America' },
  { name: 'Chandipura Virus', status: 'Localized', risk: 'High', origin: 'Western India' },
  { name: 'Avian Flu H5N1 (Mammalian)', status: 'Vigilance', risk: 'Critical', origin: 'North America' }
];

export const SOURCE_HEALTH = [
  { source: 'WHO API', status: 'Active', latency: '24ms', sync: '1m ago' },
  { source: 'CDC Feed', status: 'Active', latency: '48ms', sync: '5m ago' },
  { source: 'ECDC Node', status: 'Active', latency: '12ms', sync: '12m ago' },
  { source: 'GISAID DB', status: 'Standby', latency: '310ms', sync: '1h ago' }
];

export const WEEKLY_TREND = [
  { week: 'W20', cases: 8500, alerts: 12 },
  { week: 'W21', cases: 9200, alerts: 15 },
  { week: 'W22', cases: 10400, alerts: 22 },
  { week: 'W23', cases: 9800, alerts: 18 },
  { week: 'W24', cases: 11200, alerts: 25 },
];

