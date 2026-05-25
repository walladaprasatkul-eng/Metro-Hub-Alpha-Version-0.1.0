import { User } from './types';

export const DEPARTMENTS = [
  'Parts Sales',
  'Parts Warehouse and Logistics',
  'Parts Marketing',
  'Service',
  'RI. And Cement Product Support',
  'Machine',
  'Power and Energy',
  'Lao Metro',
  'Managing Director Office',
  'Executive Chairman Office',
  'Data & Digital',
  'Information Technology Infrastructure',
  'Information Technology Solutions',
  'Corporate Planning',
  'Human Resource Development',
  'Human Resource & Employee Relations',
  'Legal & Risk Management',
  'Cashier',
  'Credit',
  'Accounting',
  'Finance'
] as const;

export type DepartmentType = typeof DEPARTMENTS[number];

// Mapping GMs to their supervised departments
export const GM_CONFIGS = [
  {
    name: 'Somchai Patanapong',
    email: 'somchai.p@metrocat.com',
    title: 'General Manager - Parts Division',
    departments: ['Parts Sales', 'Parts Warehouse and Logistics', 'Parts Marketing'] as DepartmentType[],
  },
  {
    name: 'Anan Silapacheep',
    email: 'anan.s@metrocat.com',
    title: 'General Manager - Technical Support & Services',
    departments: ['Service', 'RI. And Cement Product Support'] as DepartmentType[],
  },
  {
    name: 'Prasert Wongsuwan',
    email: 'prasert.w@metrocat.com',
    title: 'General Manager - Machine & Energy Systems',
    departments: ['Machine', 'Power and Energy'] as DepartmentType[],
  },
  {
    name: 'Sinthu Phommavongsa',
    email: 'sinthu.p@metrocat.com',
    title: 'General Manager - Indochina Regional Division',
    departments: ['Lao Metro'] as DepartmentType[],
  },
  {
    name: 'Vichai Chokwatana',
    email: 'vichai.c@metrocat.com',
    title: 'General Manager - Executive Leadership Office',
    departments: ['Managing Director Office', 'Executive Chairman Office'] as DepartmentType[],
  },
  {
    name: 'Kittipong Techawongse',
    email: 'kittipong.t@metrocat.com',
    title: 'General Manager - Data & Information Technology Solutions',
    departments: ['Data & Digital', 'Information Technology Infrastructure', 'Information Technology Solutions'] as DepartmentType[],
  },
  {
    name: 'Suphachai Chearavanont',
    email: 'suphachai.c@metrocat.com',
    title: 'General Manager - Corporate Strategy & Academy',
    departments: ['Corporate Planning', 'Human Resource Development'] as DepartmentType[],
  },
  {
    name: 'Noppadol Dejdamrong',
    email: 'noppadol.d@metrocat.com',
    title: 'General Manager - Human Capital & Regulatory Risk',
    departments: ['Human Resource & Employee Relations', 'Legal & Risk Management'] as DepartmentType[],
  },
  {
    name: 'Siriporn Kraikit',
    email: 'siriporn.k@metrocat.com',
    title: 'General Manager - Treasury Control',
    departments: ['Cashier', 'Credit'] as DepartmentType[],
  },
  {
    name: 'Chantana Lertvidhaya',
    email: 'chantana.l@metrocat.com',
    title: 'General Manager - Finance & Accounting Controller',
    departments: ['Accounting', 'Finance'] as DepartmentType[],
  },
];

const THAI_FIRST_NAMES = [
  'Arun', 'Boonmee', 'Chaiwat', 'Duangjai', 'Ekkachai', 'Kiatisuk', 'Nattapong', 'Piyabutr', 'Rungroj', 'Somsak',
  'Teerapat', 'Udom', 'Veera', 'Wanchai', 'Yodchai', 'Chanika', 'Apinya', 'Siriporn', 'Sarawut', 'Arthit',
  'Kannika', 'Patchara', 'Suthipong', 'Amara', 'Chalerm', 'Jirayu', 'Kasem', 'Malee', 'Nipa', 'Prasert',
  'Sakda', 'Tawat', 'Wipa', 'Preecha', 'Sompon', 'Woranit', 'Akom', 'Banyat', 'Kitti', 'Chatchai'
];

const THAI_LAST_NAMES = [
  'Srisai', 'Rattana', 'Saelim', 'Wongsuwan', 'Rakthai', 'Panyadee', 'Thongdi', 'Kitti', 'Jaidee', 'Namwong',
  'Suksan', 'Siri', 'Phasuk', 'Charoen', 'Tongdee', 'Boonmee', 'Saetang', 'Chaiyasit', 'Mala', 'Somboon',
  'Phothong', 'Sinthu', 'Lert', 'Raksa', 'Wong', 'Inthara', 'Sripat', 'Nuansri', 'Ketkaew', 'Suwan'
];

// Map each department to realistic, professional corporate job titles
const REALISTIC_TITLES: Record<DepartmentType, string[]> = {
  'Parts Sales': [
    'Parts Sales Representative',
    'Senior Counter Sales Officer',
    'Parts Sales Consultant',
    'Key Account Executive (Parts)',
    'Retail Sales Supervisor'
  ],
  'Parts Warehouse and Logistics': [
    'Inventory Control Specialist',
    'Warehouse Operations Officer',
    'Logistics Coordinator',
    'Fulfillment Supervisor',
    'Parts Receiving Clerk'
  ],
  'Parts Marketing': [
    'Product Marketing Analyst',
    'Digital Content Executive',
    'Parts Promotion Specialist',
    'Marketing Campaign Coordinator'
  ],
  'Service': [
    'Technical Support Engineer',
    'Service Fleet Supervisor',
    'Heavy Equipment Service Technician',
    'Field Service Analyst',
    'Workshop Service Officer'
  ],
  'RI. And Cement Product Support': [
    'Product Support Engineer',
    'RI Technical Consultant',
    'Cement Support Specialist',
    'Industrial Account Advisor'
  ],
  'Machine': [
    'Heavy Machinery Sales Consultant',
    'Product Specialist - Excavators',
    'Equipment Rental Fleet Analyst',
    'Machine Contract Administrator'
  ],
  'Power and Energy': [
    'Power Systems Energy Engineer',
    'Generator Set Sales Specialist',
    'Project Commissioning Engineer',
    'Marine Energy Consultant'
  ],
  'Lao Metro': [
    'Regional Operations Coordinator',
    'Lao Branch Sales Representative',
    'Cross-Border Logistics Officer',
    'Regional Customer Support Advisor'
  ],
  'Managing Director Office': [
    'Executive Assistant',
    'MD Office Secretary',
    'Public Relations Coordinator',
    'Administrative Operations Specialist'
  ],
  'Executive Chairman Office': [
    'Chairman Executive Assistant',
    'Corporate Secretary',
    'Board Relations Liaison'
  ],
  'Data & Digital': [
    'Data Analyst',
    'Digital System Product Owner',
    'Business Intelligence Developer',
    'Enterprise Data Coordinator'
  ],
  'Information Technology Infrastructure': [
    'Network Operations Engineer',
    'Systems Support Administrator',
    'IT Security Engineer',
    'Infrastructure Support Specialist'
  ],
  'Information Technology Solutions': [
    'Enterprise Solutions Developer',
    'Full-Stack Software Specialist',
    'IT Business Solutions Consultant',
    'Application Support Analyst'
  ],
  'Corporate Planning': [
    'Strategic Planning Analyst',
    'Corporate Strategy Specialist',
    'Business Performance Controller'
  ],
  'Human Resource Development': [
    'L&D Program Specialist (Learning & Development)',
    'Corporate Training Coordinator',
    'Organizational Development Officer'
  ],
  'Human Resource & Employee Relations': [
    'Human Resource Generalist',
    'Employee Relations Officer',
    'Compensation & Benefits Specialist',
    'People Operations Analyst'
  ],
  'Legal & Risk Management': [
    'Corporate Legal Counsel',
    'Enterprise Risk Management Analyst',
    'Regulatory Compliance Advisor'
  ],
  'Cashier': [
    'Cash Cashier Specialist',
    'Counter Cashier Supervisor',
    'Payments Audit Specialist'
  ],
  'Credit': [
    'Credit Analyst',
    'Credit Control Officer',
    'Accounts Collection Coordinator',
    'Senior Corporate Credit Analyst'
  ],
  'Accounting': [
    'Accounts Payable Accountant',
    'Accounts Receivable Accountant',
    'General Ledger Accountant',
    'Accounting Ledger Specialist'
  ],
  'Finance': [
    'Financial Planning Analyst',
    'Treasury Operations Analyst',
    'Corporate Finance Officer',
    'Assistant Finance Treasury Manager'
  ]
};

// Generate 1020 users deterministically
export function generateUsers(): User[] {
  const users: User[] = [];

  // 1. System Administrator
  users.push({
    name: 'System Administrator',
    email: 'admin@metrocat.com',
    role: 'ADMIN',
    status: 'Active',
    lastLogin: 'TODAY, 08:30',
    department: 'Information Technology Solutions',
    title: 'IT Lead Admin',
    level: 'EMPLOYEE'
  });

  // 2. Wallada Pras (the primary client profile)
  users.push({
    name: 'Wallada Pras',
    email: 'wallada.pras@metrocat.com',
    role: 'USER',
    status: 'Active',
    lastLogin: 'TODAY, 09:15',
    department: 'Parts Operations',
    title: 'Parts Business Analyst',
    level: 'EMPLOYEE'
  });

  // 3. Managing Director (MD) - Highest role
  users.push({
    name: 'Phornit Srisai',
    email: 'phornit.s@metrocat.com',
    role: 'ADMIN',
    status: 'Active',
    lastLogin: 'TODAY, 08:15',
    department: 'Managing Director Office',
    title: 'Managing Director (MD)',
    level: 'MD'
  });

  // 4. Executive Chairman
  users.push({
    name: 'Chaisit Rattana',
    email: 'chaisit.r@metrocat.com',
    role: 'ADMIN',
    status: 'Active',
    lastLogin: 'YESTERDAY, 09:20',
    department: 'Executive Chairman Office',
    title: 'Executive Chairman',
    level: 'MD'
  });

  // 5. Add GMs
  GM_CONFIGS.forEach((config) => {
    // We treat GMs as ADMINs since they oversee multiple departments
    users.push({
      name: config.name,
      email: config.email,
      role: 'ADMIN',
      status: 'Active',
      lastLogin: 'TODAY, 08:45',
      department: config.departments[0], // primary department
      title: config.title,
      level: 'GM'
    });
  });

  // 6. Generate regular users to make up around ~1,000 users distributed across 21 departments
  // Target counts per department
  const deptsTargetSizes: Record<DepartmentType, number> = {
    'Parts Sales': 118,
    'Parts Warehouse and Logistics': 148,
    'Parts Marketing': 48,
    'Service': 178,
    'RI. And Cement Product Support': 58,
    'Machine': 78,
    'Power and Energy': 38,
    'Lao Metro': 43,
    'Managing Director Office': 8,
    'Executive Chairman Office': 8,
    'Data & Digital': 23,
    'Information Technology Infrastructure': 18,
    'Information Technology Solutions': 28,
    'Corporate Planning': 13,
    'Human Resource Development': 18,
    'Human Resource & Employee Relations': 28,
    'Legal & Risk Management': 13,
    'Cashier': 23,
    'Credit': 33,
    'Accounting': 38,
    'Finance': 18,
  };

  // Keep a loop running to populate each department up to its target size
  let userCount = 0;
  DEPARTMENTS.forEach((dept) => {
    const size = deptsTargetSizes[dept];
    for (let i = 0; i < size; i++) {
      const fnIdx = (userCount + 3) % THAI_FIRST_NAMES.length;
      const lnIdx = (userCount * 7 + 13) % THAI_LAST_NAMES.length;
      const firstName = THAI_FIRST_NAMES[fnIdx];
      const lastName = THAI_LAST_NAMES[lnIdx];
      
      const name = `${firstName} ${lastName.substring(0, 1)}.`;
      const email = `${firstName.toLowerCase()}.${lastName.substring(0, 1).toLowerCase()}${userCount % 10}@metrocat.com`;
      
      // Some percentage of inactive users
      const status = (userCount % 15 === 0) ? 'Inactive' : 'Active';
      
      // Realistic login timestamps
      const lastLoginOpts = [
        'TODAY, 09:20', 'TODAY, 10:15', 'YESTERDAY, 11:30', 
        'YESTERDAY, 16:45', '2 DAYS AGO', '3 DAYS AGO', '5 DAYS AGO'
      ];
      const lastLogin = status === 'Active' 
        ? lastLoginOpts[userCount % lastLoginOpts.length] 
        : '14 DAYS AGO';

      const titles = REALISTIC_TITLES[dept] || [];
      const title = titles[userCount % titles.length] || `${dept} Specialist`;

      users.push({
        name,
        email,
        role: 'USER',
        status,
        lastLogin,
        department: dept,
        title,
        level: 'EMPLOYEE'
      });

      userCount++;
    }
  });

  return users;
}

// Generate realistic token & API utilization data per BU for graphing
export interface BUMetricData {
  department: DepartmentType;
  tokens: number;
  requests: number;
  activeUsers: number;
  color: string;
  // Historical trend per BU
  trend: { day: string; value: number }[];
}

const BU_COLORS: Record<DepartmentType, string> = {
  'Parts Sales': '#BE123C',
  'Parts Warehouse and Logistics': '#A78BFA',
  'Parts Marketing': '#60A5FA',
  'Service': '#BEF264',
  'RI. And Cement Product Support': '#2DD4BF',
  'Machine': '#881337',
  'Power and Energy': '#38BDF8',
  'Lao Metro': '#FB923C',
  'Managing Director Office': '#10B981',
  'Executive Chairman Office': '#3B82F6',
  'Data & Digital': '#A855F7',
  'Information Technology Infrastructure': '#F43F5E',
  'Information Technology Solutions': '#EC4899',
  'Corporate Planning': '#14B8A6',
  'Human Resource Development': '#F59E0B',
  'Human Resource & Employee Relations': '#84CC16',
  'Legal & Risk Management': '#64748B',
  'Cashier': '#06B6D4',
  'Credit': '#D946EF',
  'Accounting': '#6366F1',
  'Finance': '#1E293B',
};

export function generateBUMetrics(): BUMetricData[] {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  // Base scales for departments (larger ones use more)
  const baseScale: Record<DepartmentType, number> = {
    'Parts Sales': 3.5,
    'Parts Warehouse and Logistics': 4.1,
    'Parts Marketing': 2.1,
    'Service': 4.8,
    'RI. And Cement Product Support': 2.5,
    'Machine': 3.2,
    'Power and Energy': 1.8,
    'Lao Metro': 2.2,
    'Managing Director Office': 0.8,
    'Executive Chairman Office': 0.6,
    'Data & Digital': 2.8,
    'Information Technology Infrastructure': 1.5,
    'Information Technology Solutions': 2.4,
    'Corporate Planning': 1.1,
    'Human Resource Development': 1.3,
    'Human Resource & Employee Relations': 1.6,
    'Legal & Risk Management': 0.9,
    'Cashier': 1.4,
    'Credit': 2.3,
    'Accounting': 2.0,
    'Finance': 1.7,
  };

  return DEPARTMENTS.map((dept) => {
    const scale = baseScale[dept];
    const tokens = Math.round(scale * 125000 + Math.random() * 20000);
    const requests = Math.round(scale * 380 + Math.random() * 50);
    const activeUsers = Math.round(scale * 24 + Math.random() * 5);
    
    // Generate trend
    const trend = days.map((day, idx) => {
      // Mid-week spike
      const multiplier = idx === 2 || idx === 4 ? 1.4 : idx === 5 || idx === 6 ? 0.4 : 1.0;
      return {
        day,
        value: Math.round(scale * 20000 * multiplier + Math.random() * 3000)
      };
    });

    return {
      department: dept,
      tokens,
      requests,
      activeUsers,
      color: BU_COLORS[dept],
      trend
    };
  });
}
