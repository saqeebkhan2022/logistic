export const site = {
  name: '5PL Logistics Solutions',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://5plsolutions.com').replace(/\/$/, ''),
  email: 'info@5plsolutions.com',
  phone: '+971 2 582 4006',
  tel: '+97125824006',
  address: 'Plot No. 426, Mafraq, PO Box 39248, Abu Dhabi, UAE',
  description: 'Integrated logistics, freight forwarding, customs clearance, temperature-controlled warehousing and business centre services in Abu Dhabi, UAE.',
};
export const services = [
  {slug:'multimodal-logistics', title:'End-to-end multimodal', image:'hero', icon:'Globe2', summary:'Air, sea and land freight coordinated as one operation, from the first pickup to the final mile.', details:['Route and mode planning','Air, ocean and road coordination','Project cargo and regional distribution'], cta:'Plan a shipment'},
  {slug:'customs-brokerage', title:'Customs brokerage', image:'containers', icon:'FileCheck2', summary:'Import and export declarations coordinated end to end, with clear communication at every step.', details:['Import and export documentation','Customs clearance coordination','Permit and declaration support'], cta:'Clear your goods'},
  {slug:'freight-forwarding', title:'Global forwarding', image:'aircraft', icon:'Plane', summary:'From consolidated shipments to express airfreight, we connect your cargo to regional and global markets.', details:['Air freight and ocean freight','Consolidated cargo','Time-sensitive transport'], cta:'Book freight'},
  {slug:'warehousing', title:'Warehousing & distribution', image:'warehouse', icon:'Warehouse', summary:'Temperature-controlled storage, RFID visibility and distribution from our Mafraq facility.', details:['11,000 m² of temperature-controlled storage','Temperature range of −18 to +23 °C','Inventory visibility and fleet coordination'], cta:'Explore storage'},
  {slug:'cold-chain', title:'Cold chain logistics', image:'pharma', icon:'Thermometer', summary:'Carefully monitored movement and storage for temperature-sensitive cargo.', details:['Temperature mapping and monitoring','Pharmaceutical and perishable handling','Product integrity planning'], cta:'Protect your cargo'},
];
export const advanced = [
  {title:'Return to service', icon:'Timer', text:'Time-sensitive recovery logistics to get critical operations moving again.', metric:'Priority recovery', value:'24/7'},
  {title:'Active security', icon:'ShieldCheck', text:'Visibility, monitoring and practical contingency planning for valuable shipments.', metric:'Security status',value:'Monitored'},
  {title:'Precise product integrity',icon:'PackageCheck', text:'Protect sensitive goods with monitoring throughout the shipment journey.',metric:'Product integrity',value:'Protected'},
  {title:'Cold chain live management',icon:'Thermometer',text:'Temperature visibility helps protect sensitive cargo from origin to destination.',metric:'Temperature',value:'4.1 °C'},
  {title:'Reverse logistics',icon:'RotateCcw',text:'Coordinate returns, recovery and return-to-origin movements.',metric:'Return status',value:'In progress'},
  {title:'Supply chain risk management',icon:'ShieldAlert',text:'A coordinated approach to shipment risks and contingency plans along the route.',metric:'Lane risk',value:'Low'},
];
export const industries = [
  {slug:'pharma-life-sciences',title:'Pharma & life sciences',image:'pharma',summary:'Temperature-aware logistics for vaccines, biologics and medical devices.',details:['Cold chain handling','Product integrity and visibility','Time-sensitive distribution']},
  {slug:'aerospace',title:'Aerospace',image:'aircraft',summary:'AOG response, MRO support and spare parts movement against the clock.',details:['Urgent spare parts','Specialist handling','Coordinated air and road freight']},
  {slug:'perishables',title:'Perishables',image:'perishables',summary:'Fresh and frozen cargo handled with care from origin to delivery.',details:['Chilled and frozen storage','Temperature monitoring','Distribution planning']},
  {slug:'energy-industrial',title:'Energy & industrial',image:'energy',summary:'Coordinated transport for equipment, industrial supplies and project cargo.',details:['Project cargo coordination','Multimodal planning','Equipment handling']},
  {slug:'fine-arts-exhibitions',title:'Fine arts & exhibitions',image:'arts',summary:'Careful logistics planning for art, exhibitions and special consignments.',details:['Sensitive cargo handling','Exhibition logistics','Transport coordination']},
  {slug:'high-tech-equipment',title:'High-tech equipment',image:'tech',summary:'Secure, carefully coordinated transport for valuable technical equipment.',details:['Equipment handling','Shipment visibility','Inventory and distribution']},
];
export const businessServices=[
 ['Building2','Business centre','Reception, offices and documentation centre.'],
 ['UsersRound','Meeting room for 40','For client reviews, audits and training.'],
 ['ContactRound','PRO services','Visas, ministry approvals and attestation support.'],
 ['BriefcaseBusiness','Shared support','Accounting, legal, HR, IT and payroll.'],
 ['BadgeCheck','Licensing support','Trade licence set-up and renewals.'],
 ['Landmark','Banking support','Partner bank, ATM and cheque deposit on site.'],
];
export const plans=[
 {name:'Diamond',summary:'Office, warehouse and shared services',features:['Private office suite','100 m² dedicated warehouse','Full shared support services','PRO and licensing support']},
 {name:'Gold',summary:'Private office with shared services',features:['Private office','Shared business support']},
 {name:'Silver',summary:'Shared office with PRO support',features:['Shared office','PRO support']},
 {name:'Bronze',summary:'Flexible desk and business address',features:['Flexible desk','Business address']},
];
export const values=[['ShieldCheck','Integrity'],['CircleCheck','Accountability'],['Zap','Reactivity'],['UsersRound','Team spirit'],['Heart','Commitment'],['Lightbulb','Innovation'],['ShieldAlert','Safety focus'],['Leaf','Social responsibility']];
