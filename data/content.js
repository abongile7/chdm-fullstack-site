
const siteMeta = {
  title: 'Chris Hani District Municipality',
  shortTitle: 'CHDM',
  phone: '0800 100 100',
  email: 'customercare@chrishanidm.gov.za',
  fraudPhone: '0800 701 701',
  address: '15 Bells Road, Komani, Eastern Cape, South Africa',
  complaintsUrl: 'https://complaints.chrishanidm.gov.za',
  wardLookupUrl: 'https://www.elections.org.za/pw/voter/Who-Is-My-Ward-Councillor',
  demarcationUrl: 'https://www.demarcation.org.za/ward-delimitation-2024-2026/',
  logoPath: '/assets/img/chdm-official-logo.png',
  heroImage: '/assets/img/queenstown-wallpaper.jpg',
  population: '828 387',
  councillors: '42',
  municipalities: '6',
  satelliteOffices: '16',
  strapline: 'Serving communities across Chris Hani District'
};

const leadership = [
  {
    name: 'Cllr Lusanda Sizani',
    role: 'Executive Mayor',
    email: 'lsizani@chrishanidm.gov.za',
    office: 'Office of the Executive Mayor',
    summary: 'Leads the district’s political programme, public participation agenda and service-delivery coordination across the six local municipalities.',
    accent: 'mayor',
    image: 'https://www.chrishanidm.gov.za/wp-content/uploads/2023/10/Exec.jpg'
  },
  {
    name: 'Cllr Noncedo September-Caba',
    role: 'Deputy Executive Mayor',
    email: 'nseptember@chrishanidm.gov.za',
    office: 'Office of the Deputy Executive Mayor',
    summary: 'Supports district leadership and frequently fronts community engagements, roadshows and acting executive responsibilities.',
    accent: 'deputy',
    image: 'https://www.chrishanidm.gov.za/wp-content/uploads/2022/01/CLLR-NONCEDO-SEPTEMBER-CABA-DEPUTY-EXECUTIVE-MAYOR.jpg'
  },
  {
    name: 'Cllr Jongumzi Cengani',
    role: 'Speaker',
    email: 'jcengani@chrishanidm.gov.za',
    office: 'Office of the Speaker',
    summary: 'Presides over council sittings and public participation processes, including water and community-engagement programmes.',
    accent: 'speaker',
    image: 'https://www.chrishanidm.gov.za/wp-content/uploads/2022/01/CLLR-JONGUMZI-CENGANI-COUNCIL-SPEAKER.jpg'
  },
  {
    name: 'Cllr Nobantu Macingwane',
    role: 'Chief Whip',
    email: 'nmacingwane@chrishanidm.gov.za',
    office: 'Office of the Chief Whip',
    summary: 'Coordinates council discipline, accountability and constituency support across district structures.',
    accent: 'whip',
    image: 'https://www.chrishanidm.gov.za/wp-content/uploads/2022/01/CLLR-NOBANTU-MACINGWANE-CHIEF-WHIP.jpg'
  },
  {
    name: 'Cllr Sinomtha Lali',
    role: 'Portfolio Head: Budget & Treasury',
    email: 'slali@chrishanidm.gov.za',
    office: 'Mayoral Committee',
    summary: 'Budget and Treasury leadership, with recent visibility in agricultural-show and community engagement programmes.',
    accent: 'portfolio',
    image: 'https://www.chrishanidm.gov.za/wp-content/uploads/2022/01/CLLR-SINOMTHA-LALI-PORTFOLIO-HEAD-HEALTH-AND-COMMUNITY-SERVICES.jpg'
  },
  {
    name: 'Cllr Thumeka Bikwana',
    role: 'Portfolio Head: Corporate Services',
    email: 'tbikwana@chrishanidm.gov.za',
    office: 'Mayoral Committee',
    summary: 'Corporate Services political head and regular participant in district outreach programmes and community activations.',
    accent: 'portfolio',
    image: 'https://www.chrishanidm.gov.za/wp-content/uploads/2022/01/CLLR-THUMEKA-BIKWANA-PORTFOLIO-HEAD-CORPORATE-SERVICES.jpg'
  },
  {
    name: 'Cllr Bongeka Nobuntu',
    role: 'Portfolio Head: Infrastructure',
    email: 'bnobuntu@chrishanidm.gov.za',
    office: 'Mayoral Committee',
    summary: 'Infrastructure portfolio lead linked to district project oversight and community service-delivery programmes.',
    accent: 'portfolio',
    image: 'https://www.chrishanidm.gov.za/wp-content/uploads/2022/01/CLLR-BONGEKA-NOBUNTU-PORTFOLIO-HEAD-INFRASTRUCTURE.jpg'
  },
  {
    name: 'Cllr Nosipho F. Papiyana',
    role: 'Portfolio Head: Integrated Planning & Economic Development',
    email: 'npapiyana@chrishanidm.gov.za',
    office: 'Mayoral Committee',
    summary: 'Integrated Planning and Economic Development portfolio lead, suitable to feature prominently in the new leadership experience.',
    accent: 'portfolio',
    image: 'https://www.chrishanidm.gov.za/wp-content/uploads/2022/01/CLLR-NOSIPHO-F.-PAPIYANA.jpg'
  },
  {
    name: 'Cllr Pateka Makaphela',
    role: 'Chairperson: MPAC',
    email: 'pmakaphela@chrishanidm.gov.za',
    office: 'Municipal Public Accounts Committee',
    summary: 'Public-accounts oversight leader featured in accountability and annual-report sessions.',
    accent: 'portfolio',
    image: 'https://www.chrishanidm.gov.za/wp-content/uploads/2022/01/CLLR-PATEKA-MAKAPHELA-CHAIRPERSON-MPAC.jpg'
  }
];

const news = [
  {
    title: 'Municipal Public Accounts Committee is currently in session',
    date: '2026-02-16',
    category: 'Notice',
    summary: 'MPAC proceedings are underway as part of the district’s oversight and accountability programme.',
    link: 'https://www.chrishanidm.gov.za/municipal-public-accounts-committee-is-currently-in-session/'
  },
  {
    title: 'Komani Smart Water Meter Installations',
    date: '2026-02-15',
    category: 'Notice',
    summary: 'CHDM reported progress on smart water meter installations in Komani as part of improving water management, leak reduction and billing accuracy.',
    link: 'https://www.chrishanidm.gov.za/komani-smart-water-meter-installations/'
  },
  {
    title: 'Level 2 warning for severe thunderstorms',
    date: '2026-02-13',
    category: 'Alert',
    summary: 'Residents were advised to remain alert and follow weather safety guidance during severe-thunderstorm conditions.',
    link: 'https://www.chrishanidm.gov.za/level-2-warning-for-severe-thunderstorms/'
  },
  {
    title: 'IDP Consultative Meeting with Enoch Mgijima Local Municipality is in progress in Komani',
    date: '2026-01-28',
    category: 'Consultation',
    summary: 'The meeting focused on 2026/27 service-delivery priorities including bulk water and sanitation infrastructure, economic development and revenue enhancement.',
    link: 'https://www.chrishanidm.gov.za/idp-consultative-meeting-with-enoch-mgijima-local-municipality-is-in-progress-in-komani/'
  },
  {
    title: 'Smart meter rollout resumes in Cradock',
    date: '2026-01-23',
    category: 'Project update',
    summary: 'The municipality resumed the smart water meter rollout in Cradock to support accurate billing and improved water-infrastructure management.',
    link: 'https://www.chrishanidm.gov.za/smart-meter-rollout-2/'
  },
  {
    title: 'Solutions to improve water and sanitation services in Komani',
    date: '2026-02-01',
    category: 'Stakeholder engagement',
    summary: 'Residents and CHDM discussed smart meters, billing issues, indigent registration and practical service-improvement steps.',
    link: 'https://www.chrishanidm.gov.za/solutions-to-improve-water-and-sanitation-services/'
  }
];

const jobs = [
  {
    id: 'JOB-2026-001',
    title: 'Communications Officer',
    department: 'Strategic Manager’s Office',
    location: 'Komani Head Office',
    type: 'Permanent',
    closingDate: '2026-04-18',
    summary: 'Support digital communication, public notices, media liaison, and community information campaigns.',
    requirements: ['Relevant communications qualification', 'Strong writing skills', 'Public-sector communication experience preferred']
  },
  {
    id: 'JOB-2026-002',
    title: 'Customer Care Administrator',
    department: 'Customer Care',
    location: 'Komani',
    type: 'Permanent',
    closingDate: '2026-04-20',
    summary: 'Coordinate service requests, resident communication, and complaint-case administration.',
    requirements: ['Administration qualification or equivalent experience', 'Call-centre/customer-care exposure', 'Data capture and case tracking']
  },
  {
    id: 'JOB-2026-003',
    title: 'Water Services Technician',
    department: 'Engineering & Water Services',
    location: 'District Operations',
    type: 'Contract',
    closingDate: '2026-04-24',
    summary: 'Support field operations, smart water meter rollouts, and water-services maintenance coordination.',
    requirements: ['Technical qualification', 'Driver’s licence', 'Municipal services experience preferred']
  }
];

const documents = [
  { title: 'Final Draft Audited Consolidated Annual Report 2024/2025', category: 'Annual Report', year: 2026, status: 'Latest', url: 'https://www.chrishanidm.gov.za/wp-content/uploads/2026/02/Final-Draft-Audited-Consolidated-Annual-Report-2024.2025-28.01.2026-1.pdf' },
  { title: 'CHDM 2025/2026 Process Plan', category: 'Planning', year: 2025, status: 'Current', url: 'https://www.chrishanidm.gov.za/external_file_link/chdm-2025-2026-process-plan/' },
  { title: 'Draft IDP 2026/2027 Consultation Material', category: 'IDP', year: 2026, status: 'Consultation', url: 'https://www.chrishanidm.gov.za/' },
  { title: 'Customer Complaints Management Procedure', category: 'Policy', year: 2017, status: 'Reference', url: 'https://www.chrishanidm.gov.za/complaints-management-procedure/' }
];

const tenders = [
  {
    title: 'External Vacancy / Recruitment Bulletin',
    category: 'HR',
    closingDate: '2026-04-18',
    status: 'Open',
    url: 'https://www.chrishanidm.gov.za/careers/'
  },
  {
    title: 'Supplier and Quotation Opportunities',
    category: 'Procurement',
    closingDate: '2026-04-16',
    status: 'Open',
    url: 'https://www.chrishanidm.gov.za/tenders/'
  },
  {
    title: 'Awarded Tenders Archive',
    category: 'Procurement',
    closingDate: '2026-03-02',
    status: 'Awarded archive',
    url: 'https://www.chrishanidm.gov.za/' 
  }
];

const wards = [
  {
    municipality: 'Enoch Mgijima Local Municipality',
    area: 'Komani',
    ward: 'Ward 15',
    councillor: 'Official ward lookup via IEC',
    notes: 'Recent official updates highlight water and sanitation engagements, smart meters, billing issues and indigent support in Komani.',
    focus: 'Water, billing and smart meters'
  },
  {
    municipality: 'Enoch Mgijima Local Municipality',
    area: 'Whittlesea',
    ward: 'Ward 26',
    councillor: 'Official ward lookup via IEC',
    notes: 'The municipality has recently highlighted ward-level engagement on water infrastructure, billing and indigent registration.',
    focus: 'Ward engagement and household services'
  },
  {
    municipality: 'Dr AB Xuma Local Municipality',
    area: 'Engcobo',
    ward: 'Use IEC lookup',
    councillor: 'Official ward lookup via IEC',
    notes: 'Roadshows, annual-report participation and service-delivery feedback are core public-improvement needs here.',
    focus: 'Roadshows and service feedback'
  },
  {
    municipality: 'Intsika Yethu Local Municipality',
    area: 'Cofimvaba',
    ward: 'Use IEC lookup',
    councillor: 'Official ward lookup via IEC',
    notes: 'Community meetings and district project information should be surfaced in a cleaner ward-and-community experience.',
    focus: 'Project updates and participation'
  },
  {
    municipality: 'Sakhisizwe Local Municipality',
    area: 'Cala / Khowa',
    ward: 'Use IEC lookup',
    councillor: 'Official ward lookup via IEC',
    notes: 'Ward committee notices, councillor contacts and project handovers need to be easier for communities to find.',
    focus: 'Councillor visibility and notices'
  },
  {
    municipality: 'Emalahleni Local Municipality',
    area: 'Lady Frere / Dordrecht',
    ward: 'Use IEC lookup',
    councillor: 'Official ward lookup via IEC',
    notes: 'The redesigned ward page should help residents find representation, meeting notices and service pathways faster.',
    focus: 'Representation and service access'
  }
];

const localMunicipalities = [
  'Dr AB Xuma Local Municipality',
  'Sakhisizwe Local Municipality',
  'Intsika Yethu Local Municipality',
  'Emalahleni Local Municipality',
  'Inxuba Yethemba Local Municipality',
  'Enoch Mgijima Local Municipality'
];

module.exports = {
  siteMeta,
  leadership,
  news,
  jobs,
  documents,
  tenders,
  wards,
  localMunicipalities
};
