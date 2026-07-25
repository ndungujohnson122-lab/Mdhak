import { Project, Service, TimelineMilestone, BlogPost } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_construction_1785003180652.jpg';
export const COMMERCIAL_PROJECT_IMAGE = '/src/assets/images/commercial_project_1785003194944.jpg';

export const COMPANY_STATS = [
  { label: 'Years of Excellence', value: '18+', icon: 'Award' },
  { label: 'Completed Projects', value: '280+', icon: 'Building2' },
  { label: 'Safety Record Rate', value: '99.9%', icon: 'ShieldCheck' },
  { label: 'Licensed Engineers', value: '45+', icon: 'HardHat' },
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'commercial-building',
    title: 'Commercial & High-Rise Building',
    shortDesc: 'State-of-the-art office complexes, retail centers, and mixed-use towers built to international structural codes.',
    fullDesc: 'We execute complete commercial construction projects from deep foundation engineering to exterior curtain walls and turnkey fit-outs. Our structural team specializes in reinforced post-tensioned concrete, seismic compliance, and modern climate-adapted facades.',
    iconName: 'Building2',
    image: COMMERCIAL_PROJECT_IMAGE,
    keyFeatures: [
      'Post-tensioned concrete & steel framing',
      'High-performance curtain wall glass systems',
      'HVAC, MEP, and smart building integration',
      'Leed & Edge green building compliance'
    ],
    typicalTimeline: '12 - 28 Months',
    standardMaterials: ['Grade 500 Rebar', 'C40 High-Strength Concrete', 'Low-E Double Glazed Glass', 'Structural Steel Columns'],
    capabilities: ['Structural Design', 'Foundation Piling', 'Superstructure Erection', 'Facade Installation', 'Turnkey MEP']
  },
  {
    id: 'residential-villas',
    title: 'Luxury Residential & Housing Estates',
    shortDesc: 'Bespoke residential estates, gated communities, and luxury villas designed for longevity and modern comfort.',
    fullDesc: 'From high-end private residences to large-scale residential developments, we deliver superior architectural finishing, structural integrity, and customized living spaces.',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    keyFeatures: [
      'Bespoke architectural layout planning',
      'Custom interior finishing & millwork',
      'Solar energy & rainwater harvesting integration',
      'Private perimeter security & automated landscaping'
    ],
    typicalTimeline: '6 - 16 Months',
    standardMaterials: ['Natural Travertine Stone', 'Hardwood Timber Flooring', 'Thermally Broken Aluminum', 'Reinforced Masonry'],
    capabilities: ['Architectural Drafting', 'Custom Masonry', 'Luxury Interior Finishes', 'Smart Home Wiring', 'Landscape Architecture']
  },
  {
    id: 'civil-engineering',
    title: 'Civil & Infrastructure Engineering',
    shortDesc: 'Heavy civil works including bridges, access roads, drainage networks, and large-scale earthworks.',
    fullDesc: 'Partnering with private developers and municipal authorities to construct critical infrastructure, highway intersections, retaining structures, and stormwater systems engineered for heavy load endurance.',
    iconName: 'Truck',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80',
    keyFeatures: [
      'Heavy geotechnical excavation & soil stabilization',
      'Asphalt paving & reinforced concrete bridges',
      'Culverts, retention dams & drainage canals',
      'Surveying & GPS site grading accuracy'
    ],
    typicalTimeline: '8 - 36 Months',
    standardMaterials: ['High-Grade Asphalt Concrete', 'Pre-stressed Bridge Girders', 'Geotextile Fabrics', 'Gabion Baskets'],
    capabilities: ['Bulk Earthworks', 'Bridge Abutments', 'Highway Construction', 'Retaining Walls', 'Drainage Design']
  },
  {
    id: 'renovation-rehabilitation',
    title: 'Renovation & Structural Retrofitting',
    shortDesc: 'Comprehensive building overhaul, carbon fiber reinforcement, structural repair, and interior modernization.',
    fullDesc: 'Breathe new life into aging structures. We specialize in seismic retrofitting, load-bearing column repairs, building extension additions, and interior spatial layout transformations.',
    iconName: 'Wrench',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    keyFeatures: [
      'Structural integrity load testing',
      'Carbon Fiber Reinforced Polymer (CFRP) strengthening',
      'Historic facade restoration & waterproofing',
      'Spatial reconfiguration & open-plan conversions'
    ],
    typicalTimeline: '2 - 8 Months',
    standardMaterials: ['CFRP Structural Wraps', 'Non-shrink Micro-concrete', 'Polyurethane Waterproofing', 'Lightweight Steel Framing'],
    capabilities: ['Structural Audits', 'Core Drilling & Concrete Sawing', 'Floor Plan Alterations', 'HVAC Ducting Overhaul']
  },
  {
    id: 'project-management',
    title: 'Project Management & Consultancy',
    shortDesc: 'End-to-end construction supervision, cost estimation, quantity surveying, and site safety management.',
    fullDesc: 'Our certified Quantity Surveyors and Construction Managers streamline procurement, manage subcontractor workflows, enforce rigid safety protocols, and guarantee strict budget compliance.',
    iconName: 'ClipboardCheck',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    keyFeatures: [
      'Detailed Bill of Quantities (BOQ) preparation',
      'Subcontractor evaluation & procurement auditing',
      'Site safety compliance & environmental audits',
      'BIM 3D/4D timeline modeling'
    ],
    typicalTimeline: 'Project Lifetime',
    standardMaterials: ['Primavera P6 & MS Project Scheduling', 'BIM Revit Software', 'Total Station Survey Equipment'],
    capabilities: ['Quantity Surveying', 'Contract Administration', 'Cost Control', 'Site Safety Management']
  },
  {
    id: 'interior-fitouts',
    title: 'Architectural Design & Interior Fit-outs',
    shortDesc: 'Full interior space planning, ceiling acoustics, custom cabinetry, and ambient architectural lighting.',
    fullDesc: 'Delivering inspiring corporate offices, hotel lobbies, showroom spaces, and executive residences with meticulous attention to detail, acoustic control, and spatial aesthetics.',
    iconName: 'Ruler',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    keyFeatures: [
      'Custom acoustic ceiling paneling',
      'Ergonomic layout & partition walls',
      'Custom marble, hardwood & tile installation',
      'Integrated LED accent lighting'
    ],
    typicalTimeline: '1 - 5 Months',
    standardMaterials: ['Acoustic Gypsum Board', 'Italian Porcelain Tiles', 'Anodized Aluminum Trim', 'Architectural Veneers'],
    capabilities: ['3D Rendering', 'Joinery & Cabinetry', 'Glass Partitioning', 'Flooring Installation']
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'canton-plaza',
    title: 'Canton Commercial Hub',
    slug: 'canton-commercial-hub',
    category: 'commercial',
    status: 'completed',
    location: 'Upper Hill, Nairobi',
    client: 'Apex Capital Holdings',
    completionYear: '2025',
    sizeSqFt: 185000,
    contractValue: '$18.5M',
    image: COMMERCIAL_PROJECT_IMAGE,
    galleryImages: [
      COMMERCIAL_PROJECT_IMAGE,
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A 16-storey prime commercial office tower featuring EDGE Green Building certification, subterranean 3-level basement parking, double-height atrium lobby, and high-performance energy-saving glass facade.',
    features: [
      'EDGE Certified Sustainable Design',
      'High-speed VRF Air Conditioning System',
      '3-Level Basement Parking (240 Vehicles)',
      'Solar Photovoltaic Rooftop Array (120kW)',
      'Automated Access Control & Integrated BMS'
    ],
    architect: 'Triad Architects & Urban Designers',
    structuralEngineer: 'Canton Engineering Services Ltd',
    durationMonths: 22,
    sustainabilityRating: 'EDGE Advanced (42% Energy Savings)',
    testimonial: {
      quote: 'Canton Construction completed Canton Commercial Hub 3 weeks ahead of schedule with zero safety incidents. Their attention to structural finishing and site engineering is world-class.',
      author: 'David Mugo',
      title: 'Managing Director, Apex Capital'
    }
  },
  {
    id: 'serengeti-villas',
    title: 'The Enclave Luxury Villas',
    slug: 'the-enclave-luxury-villas',
    category: 'residential',
    status: 'completed',
    location: 'Karen, Nairobi',
    client: 'Serengeti Living Ltd',
    completionYear: '2024',
    sizeSqFt: 95000,
    contractValue: '$12.2M',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Exclusive gated community of 12 luxury 5-bedroom smart villas. Features double-volume living spaces, private infinity pools, imported Italian porcelain finishes, and underground water filtration tanks.',
    features: [
      'Smart Home Automation Systems',
      'Private Heated Infinity Pools',
      'Acoustically Insulated Master Suites',
      'Central Rainwater Harvesting (50,000L per unit)',
      '24/7 Solar Backup Inverters'
    ],
    architect: 'Elegance Design Studio',
    structuralEngineer: 'Canton Structural Team',
    durationMonths: 16,
    testimonial: {
      quote: 'The level of craftsmanship in masonry, stone cladding, and timber finishing surpassed our highest expectations. Buyers were impressed on day one.',
      author: 'Sarah Ndung’u',
      title: 'Head of Sales, Serengeti Living'
    }
  },
  {
    id: 'kilifi-bridge-interchange',
    title: 'Kilifi Expressway & Interchange',
    slug: 'kilifi-expressway-interchange',
    category: 'civil',
    status: 'completed',
    location: 'Kilifi Coastal Region',
    client: 'National Highway Authority',
    completionYear: '2023',
    sizeSqFt: 340000,
    contractValue: '$24.0M',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A major infrastructure project featuring a 4-lane dual carriageway bridge expansion, heavy rock cut-soil stabilization, pre-stressed concrete girders, and high-durability coastal asphalt paving.',
    features: [
      'Pre-stressed Concrete Girders (45m span)',
      'Corrosion-resistant Marine Concrete Mix',
      'Solar-powered LED Highway Illumination',
      'Heavy Soil Gabion Protection Barriers'
    ],
    architect: 'Coastal Infrastructure Consultants',
    structuralEngineer: 'Canton Heavy Civil Division',
    durationMonths: 28
  },
  {
    id: 'meridian-medical-center',
    title: 'Meridian Surgical & Research Center',
    slug: 'meridian-surgical-center',
    category: 'commercial',
    status: 'ongoing',
    location: 'Westlands, Nairobi',
    client: 'Meridian Health Group',
    completionYear: '2026 (Target)',
    sizeSqFt: 140000,
    contractValue: '$16.8M',
    image: HERO_IMAGE,
    galleryImages: [
      HERO_IMAGE,
      COMMERCIAL_PROJECT_IMAGE
    ],
    description: 'Specialized 7-storey medical facility housing 4 state-of-the-art operating theaters, MRI radiological bunkers, medical gas piping network, and clean-room HVAC air filtration systems.',
    features: [
      'Lead-lined Radiological Radiation Isolation Bunkers',
      'HEPA Filter positive-pressure operating theaters',
      'Dual Redundant Diesel Generators & Uninterrupted Power Supplies',
      'Anti-bacterial Seamless Epoxy Flooring'
    ],
    architect: 'MediDesign Global',
    structuralEngineer: 'Canton Engineering',
    durationMonths: 20
  },
  {
    id: 'grand-regency-renovation',
    title: 'The Heritage Hotel & Suites Renovation',
    slug: 'heritage-hotel-renovation',
    category: 'renovation',
    status: 'completed',
    location: 'Mombasa Road',
    client: 'Heritage Hospitality Group',
    completionYear: '2024',
    sizeSqFt: 72000,
    contractValue: '$5.5M',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Complete structural seismic overhaul, facade transformation, and acoustic bedroom remodeling of a 120-room 4-star hotel while keeping lower retail floors operational during construction.',
    features: [
      'Carbon Fiber Structural Column Reinforcement',
      'Acoustic Double Wall Insulation',
      'Modernized Glass Atrium Elevators',
      'Complete Plumbing & Electrical Rewiring'
    ],
    architect: 'ArchStyle East Africa',
    structuralEngineer: 'Canton Restoration Group',
    durationMonths: 9
  },
  {
    id: 'agro-logistics-park',
    title: 'East Africa Agro-Logistics Park',
    slug: 'east-africa-agro-logistics-park',
    category: 'industrial',
    status: 'completed',
    location: 'Athi River Industrial Zone',
    client: 'Global Cargo Logistics',
    completionYear: '2023',
    sizeSqFt: 220000,
    contractValue: '$14.0M',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Heavy industrial logistics facility featuring clear-span steel trusses, temperature-controlled cold storage chambers, heavy-duty floor slabs supporting 10T/sq.m loads, and dock leveller bays.',
    features: [
      '36m Clear-span Steel Portal Frames',
      'Laser-screed Super-flat Concrete Slab',
      'Cold Storage Insulation Panels (-20°C rating)',
      'High-capacity Solar Inverter Farm'
    ],
    architect: 'Industrial Planning Partners',
    structuralEngineer: 'Canton Industrial Team',
    durationMonths: 14
  }
];

export const INITIAL_TIMELINE: TimelineMilestone[] = [
  {
    id: 'm1',
    year: '2008',
    title: 'Company Founding & Incorporation',
    category: 'founding',
    description: 'Canton Building & Construction Ltd was established with a focus on structural masonry and residential contracting in Nairobi.',
    impactMetric: 'First 5 Residential Projects Delivered'
  },
  {
    id: 'm2',
    year: '2012',
    title: 'NCA Category 1 Registration',
    category: 'certification',
    description: 'Attained National Construction Authority (NCA 1) registration, enabling participation in unlimited value public and commercial infrastructure tenders.',
    impactMetric: 'Licensed for Unlimited Contract Values'
  },
  {
    id: 'm3',
    year: '2016',
    title: 'Expansion into Heavy Civil & Bridges',
    category: 'expansion',
    description: 'Formed the Heavy Civil Works division and invested $4.5M in high-capacity earthmoving and concrete pumping machinery.',
    impactMetric: 'Over 50km Roadworks Completed'
  },
  {
    id: 'm4',
    year: '2019',
    title: 'ISO 9001 & 45001 Quality Certification',
    category: 'certification',
    description: 'Achieved international accreditation for Quality Management Systems and Workplace Health & Safety Standards.',
    impactMetric: 'Zero Fatal Safety Incident Record'
  },
  {
    id: 'm5',
    year: '2022',
    title: 'Green Building Excellence Award',
    category: 'award',
    description: 'Awarded Regional Sustainability Innovator of the Year for pioneering solar-concrete integrations and EDGE green certified structures.',
    impactMetric: '100% Green Materials Auditing'
  },
  {
    id: 'm6',
    year: '2025',
    title: 'Milestone 250th Completed Project',
    category: 'project',
    description: 'Handed over the iconic Canton Commercial Hub tower, surpassing 2,500,000 square feet of total constructed floor area.',
    impactMetric: '2.5M+ Total Sq. Ft Built'
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Building for Resilience: Climate-Adapted Structural Engineering in East Africa',
    slug: 'climate-adapted-structural-engineering',
    category: 'engineering',
    excerpt: 'How modern concrete mix design, soil stabilization techniques, and solar-reflective curtain walls are revolutionizing urban durability.',
    content: `
### The New Reality of Urban Infrastructure

As rapid urban expansion collides with shifting climate patterns, structural engineers must re-evaluate traditional building materials. In East Africa's major urban centers, heat stress, extreme downpours, and expansive clay soils present distinct engineering challenges.

#### 1. High-Performance C40/C50 Concrete Formulations
Standard C25 concrete is increasingly replaced by tailored high-strength concrete mixes incorporating slag and fly ash. These additives reduce thermal cracking, improve impermeability against groundwater, and reduce embedded carbon by up to 25%.

#### 2. Deep Foundation & Pile Integrity Testing
For high-rise commercial structures exceeding 10 storeys, soil condition variations mandate pile integrity testing (PIT) and high-strain dynamic testing (PDA). Utilizing continuous flight auger (CFA) piling ensures zero soil collapse during execution in water-logged zones.

#### 3. Passive Thermal Architecture
By combining double-glazed thermal break curtain walls with deep cantilever shading louvers, modern commercial office towers achieve ambient interior temperatures up to 6°C cooler than outside, cutting HVAC electrical loads dramatically.

At Canton Construction, our structural teams continue to lead the adoption of EDGE green building protocols across all commercial developments.
    `,
    author: {
      name: 'Eng. Peter Ochieng',
      role: 'Chief Structural Engineer, Canton Co.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishedAt: 'July 18, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    tags: ['Structural Engineering', 'Green Building', 'Concrete Technology', 'EDGE Certification'],
    commentsCount: 8
  },
  {
    id: 'b2',
    title: '2026 Construction Cost Benchmarks: Material Trends & Budget Optimization',
    slug: 'construction-cost-benchmarks-2026',
    category: 'market-trends',
    excerpt: 'An analysis of structural steel, cement, rebar prices, and strategic quantity surveying methods to prevent budget overruns.',
    content: `
### Managing Cost Volatility in Development Projects

Achieving predictability in construction financing requires rigorous Bill of Quantities (BOQ) modeling and strategic material hedging. In early 2026, steel and energy prices experienced stabilization, creating favorable conditions for commercial developers.

#### Key Cost Drivers Analyzed:
- **Deformed Steel Rebar (Grade 500):** Prices stabilized with bulk purchasing agreements.
- **Portland Cement & Ready-Mix Concrete:** Increased availability of localized batching plants reduced logistics overhead by 12%.
- **Finishing & Glazing:** High demand for thermally insulated aluminum profiles has elevated finishing costs to ~35% of total building expenditure.

#### Strategies for Developers:
1. **Early Value Engineering:** Involve your general contractor during the preliminary architectural phase to eliminate unnecessary structural spans.
2. **Fixed-Price Turnkey Contracts:** Mitigate inflationary risk by locking in material supply schedules before site clearance.
3. **BIM-Driven Procurement:** Utilize Building Information Modeling to calculate material quantities with sub-1% wastage margins.
    `,
    author: {
      name: 'Jane Wanjiku, QS',
      role: 'Lead Quantity Surveyor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    },
    publishedAt: 'June 29, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    tags: ['Cost Control', 'Quantity Surveying', 'Real Estate Market', 'BOQ'],
    commentsCount: 5
  },
  {
    id: 'b3',
    title: 'Zero Harm Protocols: Elevating On-Site Safety Standards in Modern High-Rises',
    slug: 'zero-harm-protocols-on-site-safety',
    category: 'safety',
    excerpt: 'Why strict scaffolding inspections, fall arrest systems, and daily toolbox safety talks are non-negotiable for project success.',
    content: `
### Safety as a Core Business Metric

In high-rise structural construction, occupational health and safety is directly linked to productivity and structural quality. At Canton Building & Construction, our "Zero Harm" policy governs every square foot of active sites.

#### Pillars of Our Safety Framework:
- **Systematic Scaffolding Certification:** Mandatory load-testing tags on all tubular and cuplock scaffolding before worker access.
- **Drone Aerial Inspections:** Continuous monitoring of perimeter netting and crane tie-back anchors.
- **Digital Safety Check-Ins:** Real-time logging of PPE compliance, harness tie-offs, and environmental hazards via mobile site audits.
    `,
    author: {
      name: 'Michael Korir',
      role: 'HSE Safety Director',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    publishedAt: 'May 14, 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    tags: ['Safety First', 'HSE Compliance', 'Scaffolding Safety', 'Site Management'],
    commentsCount: 3
  }
];

export const CLIENT_TESTIMONIALS = [
  {
    id: 't1',
    quote: 'Canton Construction handled our 16-storey commercial tower with absolute precision. Their quantity surveying kept us within 1.5% of estimated budget, and the structural finishing is superb.',
    author: 'David Mugo',
    company: 'Apex Capital Holdings',
    role: 'Managing Director',
    rating: 5,
    project: 'Canton Commercial Hub'
  },
  {
    id: 't2',
    quote: 'Building 12 luxury smart villas required complex masonry, custom timber joinery, and automated pool installations. Canton exceeded our expectations on both timeline and quality.',
    author: 'Sarah Ndung’u',
    company: 'Serengeti Living Ltd',
    role: 'Head of Sales & Development',
    rating: 5,
    project: 'The Enclave Luxury Villas'
  },
  {
    id: 't3',
    quote: 'During our hotel structural rehabilitation, Canton worked around live business hours without causing noise disruption to operational guest floors. Highly recommended general contractor.',
    author: 'Robert Mwangi',
    company: 'Heritage Hospitality Group',
    role: 'General Manager',
    rating: 5,
    project: 'The Heritage Hotel & Suites'
  }
];

export const ACCREDITATIONS = [
  { name: 'NCA 1 Registered Contractor', detail: 'National Construction Authority (Category 1 Building & Civil)', icon: 'ShieldCheck' },
  { name: 'ISO 9001:2015 Quality Management', detail: 'Certified Quality Management Systems', icon: 'Award' },
  { name: 'ISO 45001:2018 Safety Standard', detail: 'Occupational Health and Safety Certification', icon: 'HardHat' },
  { name: 'Kenya Green Building Society Member', detail: 'Pioneering Sustainable Architecture', icon: 'Leaf' },
];
