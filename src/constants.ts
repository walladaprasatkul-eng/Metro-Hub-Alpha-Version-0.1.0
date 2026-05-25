import { Agent, MediaAsset, User, UsageLog } from './types';

export const AGENTS: Agent[] = [
  {
    id: '1',
    name: '1 Parts Sales',
    description: 'ผู้ช่วยอัจฉริยะวิเคราะห์ ยอดขายอะไหล่ และประสานงานข้อมูลการขายของ Parts Sales ในองค์กร',
    icon: 'PS',
    color: '#1E3A8A',
    author: 'Metro Corporate AI',
    llm: 'Gemini Model Flash 2.5'
  },
  {
    id: '2',
    name: '2 Parts Warehouse and Logistics',
    description: 'ระบบปัญญาประดิษฐ์จัดการคลังสินค้า อะไหล่ และจัดเตรียมเส้นจัดสรรโลจิสติกส์',
    icon: 'WL',
    color: '#0F766E',
    author: 'Metro Corporate AI',
    llm: 'Gemini Model Flash 2.5'
  },
  {
    id: '3',
    name: '3 Parts Marketing',
    description: 'ประเมินและวางแผนแคมเปญกระตุ้นการตลาดอะไหล่พรีเมียม',
    icon: 'PM',
    color: '#B45309',
    author: 'Metro Corporate AI',
    llm: 'Gemini Model Flash 2.5'
  },
  {
    id: '4',
    name: '4 Service',
    description: 'ระบบวิเคราะห์ข้อมูล และสนับสนุนด้านการซ่อมบำรุงในศูนย์บริการ',
    icon: 'SV',
    color: '#6D28D9',
    author: 'Metro Corporate AI',
    llm: 'Gemini Model Flash 2.5'
  },
  {
    id: '5',
    name: '5 RI. And Cement Product Support',
    description: 'ระบบสนับสนุนงานโปรเจกต์อุตสาหกรรมปูนซีเมนต์ และ RI ขององค์กร',
    icon: 'RI',
    color: '#DB2777',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '6',
    name: '6 Machine',
    description: 'ผู้ช่วยแนะนำ และประมวลเกณฑ์คุณประโยชน์เครื่องจักรกลหนัก',
    icon: 'MC',
    color: '#059669',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '7',
    name: '7 Power and Energy',
    description: 'จัดการข้อมูลวิศวกรรมไฟฟ้า เครื่องกำเนิดไฟฟ้า และโซลูชันพลังงาน',
    icon: 'PE',
    color: '#2563EB',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '8',
    name: '8 Lao Metro',
    description: 'วิเคราะห์การดำเนินการ ประสานงานข้ามเขตลาว และขนส่งแนวชายแดน',
    icon: 'LM',
    color: '#4F46E5',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '9',
    name: '9 Managing Director Office',
    description: 'ระบบสารบรรณและการจัดการ ของสำนักงานกรรมการผู้จัดการ',
    icon: 'MD',
    color: '#DC2626',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '10',
    name: '10 Executive Chairman Office',
    description: 'ผู้ช่วยประสานงาน สรุปข้อมูลประเด็นสำคัญสำหรับที่ประชุมคณะกรรมการ',
    icon: 'EC',
    color: '#0891B2',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '11',
    name: '11 Data & Digital',
    description: 'ระบบวิเคราะห์ข้อมูลเชิงลึก และสรุปแผนภาพ Dashboards สถิติอัจฉริยะ',
    icon: 'DD',
    color: '#7C3AED',
    author: 'Metro Corporate AI',
    llm: 'Ollama Model Llama 3.2'
  },
  {
    id: '12',
    name: '12 Information Technology Infrastructure',
    description: 'ระบบสนับสนุนการตรวจสอบความปลอดภัย เครือข่าย VPN และระบบเน็ตเวิร์ก',
    icon: 'IT',
    color: '#D97706',
    author: 'Metro Corporate AI',
    llm: 'Ollama Model Llama 3.2'
  },
  {
    id: '13',
    name: '13 Information Technology Solutions',
    description: 'ผู้ช่วยพัฒนาและซ่อมบำรุง ระบบซอฟต์แวร์ประยุกต์และคลาวด์องค์กร',
    icon: 'IS',
    color: '#475569',
    author: 'Metro Corporate AI',
    llm: 'Gemini Model Flash 2.5'
  },
  {
    id: '14',
    name: '14 Corporate Planning',
    description: 'ช่วยวิเคราะห์แผนยุทธศาสตร์ เป้าหมายองค์กร และดัชนีชี้วัดความดีเด่น',
    icon: 'CP',
    color: '#0284C7',
    author: 'Metro Corporate AI',
    llm: 'Gemini Model Flash 2.5'
  },
  {
    id: '15',
    name: '15 Human Resource Development',
    description: 'ผู้ช่วยฝึกอบรม วางเกณฑ์พัฒนาศักยภาพ และส่งเรียนหลักสูตรพัฒนา',
    icon: 'HD',
    color: '#E11D48',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '16',
    name: '16 Human Resource & Employee Relations',
    description: 'ระบบจัดการสวัสดิการพนักงาน ข้อมูลสิทธิ์ และข้อหารือแรงงานสัมพันธ์',
    icon: 'HR',
    color: '#4F46E5',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '17',
    name: '17 Legal & Risk Management',
    description: 'ประเมินสัญญาทางกฎหมาย ความเสี่ยง PDPA และระเบียบนิติกรรมข้อบังคับ',
    icon: 'LR',
    color: '#16A34A',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '18',
    name: '18 Cashier',
    description: 'ระบบสรุปยอดรับชำระ ตรวจบัญชีเงินสด และใบนำฝากประจำสาขา',
    icon: 'CS',
    color: '#475569',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '19',
    name: '19 Credit',
    description: 'วิเคราะห์วงเงินกู้ ประเมินสิทธิ์ และตรวจสอบคะแนนเครดิตคู่ค้า',
    icon: 'CR',
    color: '#65A30D',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '20',
    name: '20 Accounting',
    description: 'สรุปบันทึกรายการบัญชี ตรวจสอบเอกสาร และกำกับรายงานทางบัญชี',
    icon: 'AC',
    color: '#0891B2',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  },
  {
    id: '21',
    name: '21 Finance',
    description: 'วิเคราะห์กระแสเงินสด จัดสรรวางคลังบัญชี และแผนวิเคราะห์งบการเงิน',
    icon: 'FN',
    color: '#2563EB',
    author: 'Metro Corporate AI',
    llm: 'Claude Model Sonnet 4.6'
  }
];

export const SPECIAL_AGENTS: Agent[] = [
  {
    id: '13',
    name: 'Generate Image,Video,Infographic',
    description: 'เครื่องมือสร้างภาพวาดจินตนาการและกราฟิกนำเสนอประสิทธิภาพสูงจากแนวคิดข้อความหรือข้อกำหนด Requirement',
    icon: 'ภาพ',
    color: '#BE123C',
    author: 'Parts Marketing',
    llm: 'Gemini Model Flash 2.5',
    bulletPoints: [
      'แปลง "ข้อความ → ภาพ" (เช่น requirement → infographic)',
      'สร้าง visual concept หลายแบบในไม่กี่วินาที',
      'ช่วยคิด layout / composition / color theme',
      'สร้าง content สำหรับ Presentation ได้ทันที'
    ]
  },
  {
    id: '14',
    name: 'เขียน Memo',
    description: 'เรียบเรียงจัดแบ่งส่วนบันทึกข้อความภายในและภายนอกอย่างกระชับ รวดเร็ว และเปี่ยมไปด้วยอัตลักษณ์ที่เป็นทางการหรือกึ่งทางการขององค์กร',
    icon: 'บัน',
    color: '#15803D',
    author: 'Executive Admin',
    llm: 'Gemini Model Flash 2.5',
    bulletPoints: [
      'สรุปเนื้อหายาว → memo สั้น กระชับ',
      'ปรับ tone (ทางการ / กึ่งทางการ)',
      'จัด structure ให้ครบ (Purpose / Action / Summary)',
      'ช่วย rewrite ภาษาอังกฤษ',
      'ตาม Template ที่องค์กรกำหนด'
    ]
  },
  {
    id: '15',
    name: 'เขียน Flowchart',
    description: 'สรรสร้างแบบร่างแผนผังสรุปกระบวนงานและความเคลื่อนไหวการดำเนินงานให้เป็นขั้นตอนที่ชัดเจนและครอบคลุมทุกเงื่อนไขแบบจำลอง',
    icon: 'ผัง',
    color: '#0969DA',
    author: 'Corporate Planning',
    llm: 'Claude Model Sonnet 4.6',
    bulletPoints: [
      'แปลง requirement → process flow',
      'ช่วยแตก decision / condition',
      'Generate Mermaid / diagram structure',
      'ตรวจ logic (missing step / edge case)'
    ]
  },
  {
    id: '16',
    name: 'ออกแบบ Form',
    description: 'แนะแนวขั้นตอนการจัดวางช่องฟอร์มข้อมูลและการกำหนดกฎเกณฑ์ช่องที่ขาดไม่ได้เพื่อประสบการณ์การป้อนข้อมูลที่สมบูรณ์แบบ',
    icon: 'ฟอ',
    color: '#4338CA',
    author: 'Information Technology Solutions',
    llm: 'Claude Model Sonnet 4.6',
    bulletPoints: [
      'Suggest field ที่ควรมี',
      'กำหนด validation rule',
      'แนะนำ UX เช่น required field / error message',
      'แปลง business requirement → form structure'
    ]
  },
  {
    id: '17',
    name: 'ออกแบบ Concept งาน (JD)',
    description: 'เขียนบันทึกความสามารถ หน้าที่ ขีดจำกัดทางตำแหน่ง และดัชนีชี้วัดความดีเด่นให้เกิดภาพลักษณ์ตำแหน่งงานที่เป็นมืออาชีพและดึงดูดผู้สมัคร',
    icon: 'งาน',
    color: '#A21CAF',
    author: 'Human Resource & Employee Relations',
    llm: 'Claude Model Sonnet 4.6',
    bulletPoints: [
      'เขียน JD ครบ (role / responsibility / skill)',
      'Benchmark จาก market',
      'ปรับ tone ให้ดู professional',
      'Suggest skill ที่ควรมี'
    ]
  },
  {
    id: '19',
    name: 'สรรหาบุคลากร',
    description: 'ระบบประเมินคุณลักษณะทักษะและความเหมาะสมของผู้สมัครเพื่อการจัดหาพนักงานที่เอื้ออำนวยความเป็นกลางและเปรียบเทียบกับเกณฑ์คุณสมบัติสรรหา',
    icon: 'สรร',
    color: '#BE123C',
    author: 'Human Resource Team',
    llm: 'Gemini Model Flash 2.5',
    bulletPoints: [
      'ระบบคัดสรรบุคลากรเบื้องต้นโดยใช้ model ที่มีการ train มาแล้วช่วยวิเคราะห์วิถีเบื้องต้นเพื่อความเป็นกลางที่สุด',
      'เทียบข้อมูล Job Description Requirement กับข้อมูลผู้สมัครได้อย่างถูกต้องแม่นยำ',
      'มีระบบ LLM ช่วยเขียนคำแนะนำอธิบายแนวประวัติเพื่อนำไปเป็นคู่มือเปรียบเทียบในการคัดเลือกสัมภาษณ์'
    ]
  }
];

export const MEDIA_ASSETS: MediaAsset[] = [
  { id: '1', title: 'Service Workflow Diagram', type: 'WORKFLOW', date: '31 MAR 2026', imageUrl: 'https://picsum.photos/seed/service/400/300' },
  { id: '2', title: 'Parts Inventory Report Q1', type: 'REPORT', date: '30 MAR 2026' },
  { id: '3', title: 'Machine Maintenance Guide', type: 'GUIDE', date: '29 MAR 2026' },
];

export const USERS: User[] = [
  { name: 'System Administrator', email: 'admin@metrocat.com', role: 'ADMIN', status: 'Active', lastLogin: 'TODAY, 08:30' },
  { name: 'Wallada Pras', email: 'wallada.pras@metrocat.com', role: 'USER', status: 'Active', lastLogin: 'TODAY, 09:15' },
  { name: 'John Doe', email: 'john.d@metrocat.com', role: 'USER', status: 'Active', lastLogin: 'YESTERDAY, 14:20' },
  { name: 'Somsak K.', email: 'somsak.k@metrocat.com', role: 'USER', status: 'Inactive', lastLogin: '2 DAYS AGO' },
];

export const USAGE_LOGS: UsageLog[] = [
  { id: '1', type: 'Text', module: 'ถาม-ตอบ นโยบายองค์กร', utilization: '850,420', consumption: '1,240', timestamp: '2024-05-12 09:45' },
  { id: '2', type: 'Image Gen', module: 'Generate Image,Video,Infographic', utilization: '12 images', consumption: '3,000', timestamp: '2024-05-12 10:20' },
  { id: '3', type: 'Voice/Audio', module: 'AI Minutes of Meeting', utilization: '15 mins', consumption: '750', timestamp: '2024-05-12 11:05' },
  { id: '4', type: 'Text', module: 'AI แปลภาษา', utilization: '125,000', consumption: '180', timestamp: '2024-05-12 13:15' },
];
