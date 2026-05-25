import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  SquarePen,
  LibraryBig,
  Bot,
  Image as ImageIcon,
  MessageSquare,
  BarChart3,
  Settings,
  Sun,
  Moon,
  ShieldCheck,
  Copy,
  LogOut,
  Search,
  Plus,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  LayoutGrid,
  List,
  Mail,
  Lock,
  ArrowRight,
  User as UserIcon,
  Filter,
  RefreshCcw,
  Eye,
  EyeOff,
  Download,
  X,
  Check,
  FileText,
  Paperclip,
  Share2,
  BookOpen,
  History,
  Bookmark,
  Users,
  HelpCircle,
  Mic,
  Sparkles,
  PlayCircle,
  Bell,
  Brain,
  Cpu,
  Sliders,
  Languages,
  GitFork,
  Scale,
  Pin,
  Minimize2,
  Maximize2,
  Monitor,
  Lightbulb,
  Play,
  Pause,
  Tv,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { cn } from "./lib/utils";
import { View, User, Agent, UsageLog, MediaAsset, HistoryItem } from "./types";
import { BookmarkPanel, BookmarkItem } from "./components/BookmarkPanel";
import {
  NotificationPanel,
  NotificationItem,
} from "./components/NotificationPanel";
import {
  AGENTS,
  SPECIAL_AGENTS,
  MEDIA_ASSETS,
  USERS,
  USAGE_LOGS,
} from "./constants";
import {
  generateUsers,
  generateBUMetrics,
  DEPARTMENTS,
  GM_CONFIGS,
} from "./mockUsers";

// --- Shared Utils ---

const formatBranchName = (name: string) => {
  return name.replace(/^\d+\s+/, "");
};

const isAgentActive = (
  user: User,
  agentName: string,
  permissions: Record<string, Record<string, boolean>>,
) => {
  if (user.role === "ADMIN") return true;
  const userPerms = permissions[user.email.toLowerCase()];
  if (!userPerms) {
    // Default fallback if no entry in state yet (matches old hardcoded logic for wallada)
    if (user.email.toLowerCase() === "wallada.pras@metrocat.com") {
      const activeAgents = [
        "1 Parts Sales",
        "2 Parts Warehouse and Logistics",
        "3 Parts Marketing",
        "4 Service",
        "5 RI. And Cement Product Support",
        "6 Machine",
        "7 Power and Energy",
        "8 Lao Metro",
      ];
      return activeAgents.includes(agentName);
    }
    // Automatically match the user's primary department (e.g. user.department = "Parts Sales", matches "1 Parts Sales")
    if (user.department && agentName.toLowerCase().includes(user.department.toLowerCase())) {
      return true;
    }
    return false;
  }
  return userPerms[agentName] || false;
};

const isSpecialAgent = (agent: Agent) => {
  return SPECIAL_AGENTS.some((sa) => sa.id === agent.id || sa.name === agent.name);
};

const AgentModernIcon = ({ agent, size = "md" }: { agent: Agent; size?: "sm" | "md" }) => {
  const iconSizeClass = size === "sm" ? "w-4 h-4" : "w-5 h-5";
  const containerSizeClass = size === "sm" 
    ? "w-8 h-10 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%]" 
    : "w-12 h-14 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%]";
  
  let LucideIcon = Bot;
  switch (agent.id) {
    case "1": LucideIcon = HelpCircle; break;
    case "2": LucideIcon = FileText; break;
    case "3": LucideIcon = ShieldCheck; break;
    case "4": LucideIcon = LayoutGrid; break;
    case "5": LucideIcon = PlayCircle; break;
    case "6": LucideIcon = Users; break;
    case "7": LucideIcon = Cpu; break;
    case "8": LucideIcon = Languages; break;
    case "9": LucideIcon = HelpCircle; break;
    case "10": LucideIcon = BarChart3; break;
    case "11": LucideIcon = Mic; break;
    case "12": LucideIcon = Sliders; break;
    case "13": LucideIcon = ImageIcon; break;
    case "14": LucideIcon = FileText; break;
    case "15": LucideIcon = GitFork; break;
    case "16": LucideIcon = List; break;
    case "17": LucideIcon = SquarePen; break;
    case "18": LucideIcon = Scale; break;
    case "19": LucideIcon = Users; break;
  }

  return (
    <div 
      className={cn(
        "relative flex items-center justify-center text-white shrink-0 shadow-lg transition-all duration-300 group-hover:scale-110",
        containerSizeClass
      )}
      style={{ 
        backgroundColor: agent.color,
        boxShadow: `0 8px 24px -4px ${agent.color}44, inset 0 -4px 10px rgba(0,0,0,0.25), inset 0 4px 10px rgba(255,255,255,0.4)`
      }}
    >
      {/* Glossy light glaze sheen at the top of the egg */}
      <div className="absolute top-[2px] left-1/2 -translate-x-1/2 w-3/4 h-[35%] bg-gradient-to-b from-white/45 to-transparent rounded-[50%_50%_30%_30%_/_60%_60%_40%_40%] pointer-events-none" />
      <div className="absolute inset-[1.5px] bg-white/10 rounded-[inherit] backdrop-blur-[0.5px]" />
      <LucideIcon className={cn("relative z-10 mt-[2px]", iconSizeClass)} />
    </div>
  );
};

// --- Shared Helper for General Claude-like AI Chat responses ---
const generateGeneralAIResponse = (question: string, model: string): string => {
  const norm = question.toLowerCase().trim();
  
  // Custom responses based on keywords
  if (norm.includes("แผน") || norm.includes("กลยุทธ์") || norm.includes("plan") || norm.includes("strategy")) {
    return `💡 **แผนกลยุทธ์และแนวทางพัฒนาตามข้อเสนอแนะของคุณ [ประมวลผลโดย ${model}]**
    
จากการวิเคราะห์คำถามเกี่ยวกับแผนงานหรือกลยุทธ์ของคุณ ขออนุญาตจัดสรรโครงสร้างแนวคิดเพื่อนำไปปรับใช้จริงเป็น 4 ขั้นตอนสำคัญดังนี้ค่ะ:

### 1. การกำหนดเป้าหมายหลัก (Target Identification)
* **Objective:** ระบุค่าเป้าหมายที่ชัดเจน วัดผลได้จริง (KPIs)
* **Metrics:** ใช้เครื่องมือวัดอัตรายอดเติบโต เช่น อัตราการใช้งานเพิ่มขึ้น 15% รายไตรมาส

### 2. กลุ่มเป้าหมายและวิเคราะห์พฤติกรรม (Audience Insight)
* ดำเนินกิจกรรมเชิงรุกตามประวัติการสั่งซื้อ และกลุ่มความประสงค์แยกประเภท
* สื่อสารอย่างตรงจุดผ่านช่องทางที่รวดเร็ว (เช่น ข้อมูลเชิงลึกผ่านการสัมมนา หรือระบบให้คำปรึกษาออนไลน์)

### 3. แผนทรัพยากรและการจัดการความเสี่ยง (Resource & Risk)
* ป้องกันและระบุจุดคอขวดของการเตรียมอะไหล่และอุปกรณ์
* ตรวจสอบเกณฑ์การควบคุมและการปฏิบัติตามกฎระเบียบ (PDPA/Governance)

### 4. แผนการวัดผลและประเมินผลต่อเนื่อง (Feedback Loop)
* จัดทำ Dashboard สรุปข้อมูลประสิทธิภาพแบบ Real-time รายสัปดาห์
* นำข้อแนะนำจากผู้ใช้งานเพื่อนำมาสรุปและปรับทิศทางทางกระบวนการต่อไป

หากต้องการให้ฉันจัดระเบียบ Rationale หรือแบรนดิ้งในแง่มุมย่อยเพิ่มเติม แจ้งได้ทันทีเลยนะคะ!`;
  }
  
  if (norm.includes("เขียน") || norm.includes("ร่าง") || norm.includes("write") || norm.includes("draft") || norm.includes("email") || norm.includes("จดหมาย")) {
    return `📝 **ฉบับร่างเอกสารสารสนเทศหลัก [เขียนโดย ${model}]**

ฉันได้ประมวลผลและสร้างเนื้อหาร่างตามความประสงค์ของคุณแบบเป็นทางการ เรียบร้อยแล้วดังนี้ค่ะ:

---

**หัวข้อ:** ขอเรียนเชิญเข้าร่วมการเสนอความคิดเห็นและระเบียบประเด็นเชิงรุกร่วมกัน
**เรียน:** สมาชิกทีมงานและผู้เกี่ยวข้องทุกท่าน

ตามที่หน่วยงานของเรามุ่งมั่นในการสลับขีดความสามารถการใช้เครื่องมือปัญญาประดิษฐ์และยกระดับประสิทธิภาพของกระบวนการเชิงโครงสร้าง ทางเราขอเชิญทุกภาคส่วนแสดงคิดเห็นและมุมมองร่วมกัน โดยสรุปใจความเป้าหมายสำคัญในเนื้อหาถัดไปนี้:

1. **ส่งเสริมความโปร่งใส:** ทุกขั้นตอนดำเนินงานสามารถสรุปสถิตเพื่อนำมาเปิดเผยในระบบวิเคราะห์ Dashboard
2. **รักษาความคุ้มค่าระยะยาว:** มุ่งเน้นการจัดเตรียมอะไหล่เชิงคุณภาพและอะไหล่แท้เพื่อให้ขีดความคงทนสมบูรณ์สูงสุด
3. **ลดจุดเสียเวลาสะสม:** ปรับระบบจัดการและหยิบข้อมูลด่วนให้ทันต่อเวลาและกระชับรัดกุมที่สุด

หวังเป็นอย่างยิ่งว่าจะได้รับการตอบรับและร่วมมือจากท่าน ในลำดับการขออนุมัติใช้งานในกระบวนการถัดไป

---

คุณต้องการให้ฉันปรับแต่งคำศัพท์เฉพาะทาง หรือเปลี่ยนระดับความเป็นทางการ (Tone) เป็นกึ่งทางการเพิ่มเติมจุดไหนไหมคะ?`;
  }

  if (norm.includes("โค้ด") || norm.includes("เขียนโปรแกรม") || norm.includes("code") || norm.includes("html") || norm.includes("css") || norm.includes("javascript") || norm.includes("react") || norm.includes("typescript")) {
    return `💻 **โครงสร้างตัวอย่างโค้ดแอปพลิเคชันของคุณ [ประมวลผลโดย ${model}]**

เนื่องจากคุณถามเกี่ยวกับเรื่องโครงสร้างชุดคำสั่งหรือสคริปต์ ฉันได้ร่างโครงสร้างตัวอย่างสำหรับการแสดงผลและควบคุมข้อมูลเบื้องต้นให้สามารถนำไปพัฒนาต่อได้ง่ายขึ้นค่ะ:

\`\`\`typescript
import React, { useState } from 'react';

interface ModelSelectorProps {
  currentModel: string;
  onSelect: (modelName: string) => void;
}

export const ModelSelector: React.FC<ModelSelectorProps> = ({ currentModel, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative border border-gray-150 rounded-2xl p-4 bg-white shadow-xs">
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Active AI Engine</span>
          <h4 className="text-sm font-black text-[#152A55]">{currentModel}</h4>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="px-4 py-2 bg-[#1A3263] text-white text-xs font-bold rounded-xl hover:bg-opacity-95 transition-all"
        >
          {isOpen ? 'Close' : 'Select'}
        </button>
      </div>
      
      {isOpen && (
        <div className="mt-4 flex flex-col gap-2 pt-3 border-t border-gray-100">
          <button onClick={() => { onSelect('Claude Model Sonnet 4.6'); setIsOpen(false); }} className="text-left text-xs text-[#152A55] hover:bg-gray-50 p-2 rounded-lg">Claude Model Sonnet 4.6</button>
          <button onClick={() => { onSelect('Gemini Model Flash 2.5'); setIsOpen(false); }} className="text-left text-xs text-[#152A55] hover:bg-gray-50 p-2 rounded-lg">Gemini Model Flash 2.5</button>
        </div>
      )}
    </div>
  );
};
\`\`\`

**คุณสมบัติเด่นของตัวอย่างโค้ด:**
1. **TypeScript Type Safety**: มีการนิยาม Interface สำหรับคุม Props และ Model Selection
2. **Tailwind CSS Elements**: จัดวางความโค้งระดับ \`rounded-2xl\` และมีโทนสี \`color-[#152A55]\` ที่เป็นเอกลักษณ์ตามธีมที่คุณใช้งาน
3. **State Management**: ใช้ React Hook \`useState\` คุมสถานะการเปิดปิดและการเลือกได้อย่างมีประสิทธิภาพ

ต้องการให้ฉันอธิบายส่วนใดในรายละเอียด หรือแปลงเป็นภาษาอื่นๆ เพิ่มเติมหรือไม่คะ?`;
  }

  // Fallback general friendly assistant answer response
  return `✨ **คำตอบจากผู้ช่วยอัจฉริยะระบบอัจฉริยะ (Claude Q&A) [ประมวลผลโดย ${model}]**

สวัสดีค่ะ! ฉันยินดีตอบคำถามและให้ข้อมูลช่วยเหลืออย่างครอบคลุมในประเด็นที่คุณสงสัยเกี่ยวกับ **"${question}"** เรียบร้อยแล้วนะคะ 

จากหัวข้อตามที่ถามมา ฉันขอประมวลสรุปประเด็นหลักและจุดสำคัญเพื่อตอบกลับเป็นข้อๆ ดังนี้เพื่อให้ง่ายต่อความเข้าใจและพร้อมนำไปประยุกต์ใช้งานจริงค่ะ:

### 🎯 จุดเชื่อมโยงเชิงโครงสร้างที่สำคัญ (Core Focal Points)
* **ความสะดวกและการทำงานแบบรวมศูนย์ (Unified Experience):** ความสอดคล้องของโปรแกรมได้รับการออกแบบมาให้ตอบสนองความเร็วเปรียบเหมือนกับ Claude ทำให้คุณถามตอบเรื่องเอกสาร ข้อมูล หรือแผนงานภายในหน่วยงานได้ในหน้าเดียวทันใจ
* **ความปลอดภัยของสิทธิ์การตัดสินใจ (Governance & Safety):** การคุ้มครองข้อมูลส่วนบุคคล (PDPA) รวมถึงสิทธิ์การเข้าใช้งานของแต่ละกลุ่มงานได้รับการวิเคราะห์ก่อนสั่งดำเนินการ
* **การคัดเสนอเกรดพรีเมียม (Premium Execution):** มุ่งเน้นการเสนอข้อมูลอย่างเป็นระบบ เรียบเรียงอย่างสละสลวย และสามารถเลือกจัดรูปแบบใน Tone ที่เป็นทางการได้ทันที

### 📈 แนวทางปฏิบัติเชิงประยุกต์ (Actionable Roadmaps)
1. **คัดกรองเป้าหมาย:** ทำการจัดทำโครงร่างงานเบื้องต้นโดยการสอบถามไอเดียนำเสนอจากระบบสรุป Agent คณะต่างๆ
2. **ขยายสู่การใช้งานจริง:** มีกลุ่มคนทำงานหรือผู้ปฏิบัติการส่วนอื่นๆ ที่อยากให้เห็นภาพจำลอง ให้แนะนำการใช้ปุ่มสร้างรายงานหรือการจัดแชร์ไฟล์ภาพผ่านคลังในระบบได้ทันที
3. **ปรับเปลี่ยน Model เชิงลึก:** สามารถทำการคลิกเปลี่ยนตัวประมวลผลกลาง (Model Selector) เพื่อให้เลือกตัวอัจฉริยะที่ถนัดสอดคล้องกับตัวคำถามของคุณได้ข้ามเครือข่าย

หากคุณต้องการคำปรึกษา คำแนะนำประกอบคำถามข้ออื่น หรือต้องการแก้ไขฉบับร่างโครงสร้างให้รัดกุมเข้มข้นยิ่งขึ้น สามารถพิมพ์บอกรายละเอียดคำขอเพิ่มเติมให้ฉันวิเคราะห์ปรับปรุงแก้ไขต่อได้เลยนะคะ! ยินดีให้บริการด้วยความเต็มใจแบบเต็มความสามารถค่ะ`;
};

// --- Shared Components ---

const Button = ({
  children,
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost";
}) => {
  const variants = {
    primary: "bg-brand-blue text-white hover:bg-opacity-90",
    secondary: "bg-brand-yellow text-brand-blue hover:bg-opacity-90",
    outline: "border border-gray-200 text-brand-blue hover:bg-gray-50",
    ghost: "text-brand-blue hover:bg-gray-100",
  };

  return (
    <button
      className={cn(
        "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};

const Card = ({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) => (
  <div
    className={cn("bg-white rounded-[2rem] p-6 card-shadow", className)}
    onClick={onClick}
  >
    {children}
  </div>
);

// --- Login View ---

const ALL_SIMULATED_USERS = generateUsers();

const LoginView = ({ onLogin }: { onLogin: (user: User) => void }) => {
  const [email, setEmail] = useState("admin@metrocat.com");
  const [password, setPassword] = useState("********");

  const handleLogin = () => {
    const foundUser = ALL_SIMULATED_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );
    if (foundUser) {
      onLogin(foundUser);
    } else {
      // Fallback if not found: try matching by email prefix or fall back to system admin
      const prefixMatch = ALL_SIMULATED_USERS.find((u) =>
        u.email.toLowerCase().includes(email.toLowerCase()),
      );
      onLogin(prefixMatch || ALL_SIMULATED_USERS[0]);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-bg-beige relative overflow-hidden">
      {/* Background patterns could go here */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-[400px] bg-white rounded-3xl overflow-hidden shadow-2xl relative z-10"
      >
        <div className="bg-brand-blue p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
          <div className="inline-block mb-10 relative">
            <img
              src="/metro.png"
              alt="Metro Cat Hub"
              className="h-8 object-contain"
            />
          </div>
          <h1 className="text-white text-2xl font-bold tracking-tight mb-2">
            METRO CAT HUB
          </h1>
          <p className="text-brand-slate text-[10px] tracking-[0.3em] font-bold uppercase">
            Enterprise AI Portal
          </p>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-slate w-4 h-4" />
              <input
                type="text"
                placeholder="USER"
                className="w-full bg-gray-50 border-none rounded-xl py-4 pl-12 pr-4 text-xs font-semibold focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-slate w-4 h-4" />
              <input
                type="password"
                placeholder="PASSWORD"
                className="w-full bg-gray-50 border-none rounded-xl py-4 pl-12 pr-4 text-xs font-semibold focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full py-4 rounded-xl text-xs uppercase tracking-widest font-black"
            onClick={handleLogin}
          >
            LOGIN <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="px-8 pb-8 flex justify-between items-center text-[8px] font-bold text-gray-400 uppercase tracking-widest">
          <span>Alpha Version 0.1.0</span>
          <span>Secured Layer</span>
        </div>
      </motion.div>

      {/* Authorized Access Card (Absolute positioned as in screenshot) */}
      <div className="absolute bottom-10 right-10 w-[240px] bg-brand-blue p-6 rounded-2xl shadow-xl text-white text-[9px] font-bold">
        <h3 className="text-brand-yellow text-[10px] mb-4 uppercase tracking-wider">
          Authorized Access
        </h3>
        <div className="space-y-4">
          <div>
            <p className="text-brand-slate mb-1">STANDARD ACCESS (NEW)</p>
            <div className="flex justify-between">
              <span>USER:</span>
              <span className="text-brand-yellow">
                wallada.pras@metrocat.com
              </span>
            </div>
            <div className="flex justify-between">
              <span>PASSWORD:</span>
              <span className="text-brand-yellow">Mmc#2026</span>
            </div>
          </div>
          <div className="h-[1px] bg-white opacity-10" />
          <div>
            <p className="text-brand-slate mb-1">ADMIN ACCESS</p>
            <div className="flex justify-between">
              <span>USER:</span>
              <span>admin@metrocat.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Loading View ---

const LoadingView = ({
  user,
  progress,
  status,
}: {
  user: User;
  progress: number;
  status: string;
}) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-bg-beige relative overflow-hidden font-sans">
      {/* Dynamic abstract grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(26,50,99,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(26,50,99,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-70 pointer-events-none" />

      {/* Decorative pulse glow in the center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-[450px] bg-white rounded-[2.5rem] p-10 shadow-2xl relative z-10 text-center border border-gray-100/30"
      >
        {/* Core Rotating/Pulsing Visual Area */}
        <div className="relative w-36 h-36 mx-auto mb-10 flex items-center justify-center">
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="44"
              className="stroke-gray-100 fill-none"
              strokeWidth="5"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="44"
              className="stroke-brand-yellow fill-none"
              strokeWidth="5"
              strokeDasharray="276"
              animate={{ strokeDashoffset: 276 - (276 * progress) / 100 }}
              transition={{ ease: "easeInOut" }}
            />
          </svg>

          {/* Inner logo */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-24 h-24 rounded-full bg-brand-blue/5 flex items-center justify-center p-4 relative z-10"
          >
            <img
              src="/metro.png"
              alt="Metro Logo"
              className="w-16 h-16 object-contain"
            />
          </motion.div>
        </div>

        {/* Title */}
        <h2 className="text-[#152A55] text-xl font-black tracking-tight mb-2 uppercase">
          Initializing System Launch
        </h2>
        <p className="text-brand-slate text-[9px] tracking-[0.3em] font-black uppercase mb-8">
          Metro Cat AI Platform
        </p>

        {/* Progress Value Counter */}
        <div className="flex items-baseline justify-center gap-1.5 mb-2">
          <span className="text-4xl font-black text-[#152A55] tracking-tighter">
            {progress}
          </span>
          <span className="text-sm font-black text-brand-yellow">%</span>
        </div>

        {/* Real-time Status */}
        <div className="h-6 flex items-center justify-center">
          <motion.p
            key={status}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-bold text-brand-slate"
          >
            {status}
          </motion.p>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mt-6 mb-8">
          <motion.div
            className="h-full bg-[#152A55]"
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>

        {/* Sub Information */}
        <div className="grid grid-cols-2 gap-4 border-t border-gray-100/50 pt-6 text-[9px] font-bold text-left uppercase text-brand-slate">
          <div>
            <p className="opacity-40 mb-1">Authenticated Account</p>
            <p className="text-[#152A55] font-black truncate">{user.name}</p>
          </div>
          <div>
            <p className="opacity-40 mb-1">Subsystem Layer</p>
            <p className="text-[#152A55] font-black truncate">{user.role}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// --- Sidebar Specific Sub-components ---

const SecondarySidebarContent = ({
  user,
  permissions,
  onAgentClick,
  onManagePermissions,
  onToggleBookmarks,
  bookmarkCount = 0,
  historyList = [],
  onHistoryClick,
  selectedBranch,
  deptAgentCounts = {},
}: {
  user: User;
  permissions: Record<string, Record<string, boolean>>;
  onAgentClick: (agent: Agent) => void;
  onManagePermissions: () => void;
  onToggleBookmarks?: () => void;
  bookmarkCount?: number;
  historyList?: HistoryItem[];
  onHistoryClick?: (item: HistoryItem) => void;
  selectedBranch: Agent | null;
  deptAgentCounts?: Record<string, number>;
}) => {
  const [isAgentsCollapsed, setIsAgentsCollapsed] = useState(false);
  const [agentListHeight, setAgentListHeight] = useState(320);
  const [isDragging, setIsDragging] = useState(false);

  const isResizingRef = React.useRef(false);

  const getAgentStatus = (agentName: string) => {
    return isAgentActive(user, agentName, permissions) ? "Active" : "Inactive";
  };

  const startResizing = (e: React.PointerEvent) => {
    e.preventDefault();
    isResizingRef.current = true;
    setIsDragging(true);
    const startY = e.clientY;
    const startHeight = agentListHeight;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!isResizingRef.current) return;
      const deltaY = moveEvent.clientY - startY;
      const newHeight = Math.max(120, Math.min(600, startHeight + deltaY));
      setAgentListHeight(newHeight);
    };

    const handlePointerUp = () => {
      isResizingRef.current = false;
      setIsDragging(false);
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerup", handlePointerUp);
    };

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6 px-1 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-tight text-brand-blue">
            Metro Agents
          </span>
          <span className="text-[10px] font-black tracking-wider text-red-500 bg-red-50 px-2 py-0.5 rounded border border-red-100 uppercase font-mono">
            Alpha 0.1.0
          </span>
        </div>
        <button
          onClick={() => setIsAgentsCollapsed(!isAgentsCollapsed)}
          className="w-6 h-6 flex items-center justify-center text-brand-slate hover:bg-gray-100 rounded-full transition-all"
        >
          <motion.div animate={{ rotate: isAgentsCollapsed ? -90 : 0 }}>
            <ChevronDown className="w-3.5 h-3.5" />
          </motion.div>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {!isAgentsCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="flex flex-col overflow-hidden shrink-0"
          >
            <div
              style={{ maxHeight: agentListHeight }}
              className={cn(
                "overflow-y-auto scrollbar-custom pr-2 space-y-2",
                !isDragging && "transition-[max-height] duration-200",
              )}
            >
              {/* Summary Agent Button */}
              <button
                onClick={() =>
                  onAgentClick({
                    id: "summary",
                    name: "Summary Agent",
                    description: "All AI Agents",
                    icon: "Σ",
                    color: "#003366",
                    author: "System",
                  })
                }
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all group mb-2 text-left",
                  selectedBranch === null
                    ? "bg-brand-blue text-white border-brand-blue/20 shadow-md shadow-brand-blue/10"
                    : "bg-brand-blue/5 border-brand-blue/10 hover:bg-brand-blue/10 text-brand-slate"
                )}
              >
                <div className={cn(
                  "w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-black transition-all shrink-0",
                  selectedBranch === null
                    ? "bg-brand-yellow text-brand-blue font-sans"
                    : "bg-brand-blue text-white font-sans group-hover:bg-brand-blue/80"
                )}>
                  Σ
                </div>
                <span className={cn(
                  "text-[11px] font-black uppercase tracking-wider",
                  selectedBranch === null ? "text-white" : "text-brand-blue"
                )}>
                  Summary Agent
                </span>
                <ArrowRight className={cn(
                  "w-3 h-3 ml-auto transition-all shrink-0",
                  selectedBranch === null ? "text-white opacity-100 translate-x-1" : "opacity-40 group-hover:opacity-100 group-hover:translate-x-1"
                )} />
              </button>

              {AGENTS.filter((branch) => isAgentActive(user, branch.name, permissions)).map((branch) => {
                const isSelected = selectedBranch?.id === branch.id;
                return (
                  <button
                    key={branch.id}
                    onClick={() => onAgentClick(branch)}
                    className={cn(
                      "w-full flex items-center justify-between group px-2.5 py-2 transition-all cursor-pointer rounded-lg text-left",
                      isSelected
                        ? "bg-brand-blue text-white shadow-md shadow-brand-blue/10"
                        : "hover:bg-brand-blue/5 text-brand-slate"
                    )}
                  >
                    <div className="flex items-center justify-between w-full gap-2 overflow-hidden">
                      <div className="flex items-center gap-2 overflow-hidden min-w-0 flex-1">
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full transition-all shrink-0",
                          isSelected ? "bg-brand-yellow" : "bg-brand-blue/30 group-hover:bg-brand-blue"
                        )} />
                        <span className={cn(
                          "text-[11px] font-bold transition-all truncate",
                          isSelected ? "text-white" : "text-brand-slate group-hover:text-brand-blue"
                        )}>
                          {formatBranchName(branch.name)}
                        </span>
                      </div>
                      
                      {/* Count Badge of agents available for the department */}
                      <span className={cn(
                        "text-[10px] font-black font-mono px-1.5 py-0.5 rounded-md shrink-0 transition-all shadow-sm",
                        isSelected
                          ? "bg-brand-yellow text-[#1A3263]"
                          : "bg-brand-blue/5 text-brand-blue group-hover:bg-brand-blue/10"
                      )}>
                        {deptAgentCounts[branch.name] ?? 19}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resizable Divider Handle */}
      {!isAgentsCollapsed && (
        <div
          onPointerDown={startResizing}
          className={cn(
            "group/divider cursor-ns-resize py-3 my-2 -mx-2 flex flex-col justify-center items-center touch-none select-none relative z-10 transition-all shrink-0",
            isDragging ? "opacity-100" : "opacity-60 hover:opacity-100",
          )}
        >
          {/* Main Visual Line */}
          <div
            className={cn(
              "w-full h-[2px] transition-all duration-200",
              isDragging
                ? "bg-brand-blue"
                : "bg-gray-100 group-hover/divider:bg-brand-blue/40",
            )}
          />

          {/* Custom Draggable Horizontal Grip Handle */}
          <div
            className={cn(
              "absolute -translate-y-1/2 top-1/2 px-2.5 py-0.5 rounded-full border bg-white flex items-center justify-center gap-1 shadow-sm transition-all duration-200",
              isDragging
                ? "border-brand-blue text-brand-blue scale-105"
                : "border-gray-200 text-gray-400 group-hover/divider:border-brand-blue/30 group-hover/divider:text-brand-blue",
            )}
          >
            <div className="w-1 h-1 rounded-full bg-current animate-pulse" />
            <div className="w-1.5 h-1 rounded-full bg-current" />
            <div className="w-1 h-1 rounded-full bg-current animate-pulse" />
          </div>
        </div>
      )}

      <div className="flex gap-2 mb-6 shrink-0">
        <button className="flex-1 h-11 text-[10px] rounded-xl font-black bg-white border border-gray-100 text-brand-blue shadow-sm hover:bg-gray-50 transition-all uppercase tracking-widest cursor-pointer">
          Chat History
        </button>
        <button
          onClick={onToggleBookmarks}
          className="flex-1 h-11 text-[10px] rounded-xl font-black text-brand-slate hover:bg-gray-50 border border-transparent hover:border-gray-200/50 transition-all uppercase tracking-widest relative cursor-pointer flex items-center justify-center gap-1.5"
        >
          <span>Bookmarks</span>
          {bookmarkCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-brand-yellow text-brand-blue text-[8px] font-black flex items-center justify-center animate-pulse">
              {bookmarkCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden min-h-[140px]">
        <div className="flex items-center gap-2 mb-4 text-[9px] font-black text-brand-slate tracking-tighter uppercase opacity-60 px-1 shrink-0">
          <History className="w-3.5 h-3.5" /> History
        </div>
        {historyList && historyList.length > 0 ? (
          <div className="flex-1 overflow-y-auto scrollbar-custom space-y-2 px-1 pr-1.5 pb-2">
            {historyList.map((item) => {
              const matchingAgent =
                SUMMARY_TABLE_AGENTS.find((a) => a.id === item.agentId) ||
                SPECIAL_AGENTS.find((sa) => sa.id === item.agentId);
              const matchingBranch = AGENTS.find((b) => b.id === (item.branchId || item.agentId));
              const color = matchingAgent?.color || matchingBranch?.color || "#003366";
              const displayName = matchingAgent
                ? (matchingBranch ? `${matchingAgent.name} (${matchingBranch.name})` : matchingAgent.name)
                : (matchingBranch ? matchingBranch.name : "System");

              return (
                <button
                  key={item.id}
                  onClick={() => onHistoryClick && onHistoryClick(item)}
                  className="w-full text-left p-3 rounded-xl bg-gray-50/50 hover:bg-brand-blue/5 border border-gray-100/50 hover:border-brand-blue/10 transition-all duration-200 group flex items-start gap-2.5 cursor-pointer shadow-sm active:scale-[0.98]"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 transition-all group-hover:scale-125"
                    style={{ backgroundColor: color }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10.5px] font-extrabold text-brand-slate group-hover:text-brand-blue leading-snug line-clamp-2">
                      {item.title}
                    </p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[7.5px] font-black text-gray-400 uppercase tracking-tight">
                        {displayName}
                      </span>
                      <span className="text-[7.5px] font-bold text-gray-400">
                        {item.timestamp}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center text-center py-6 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200 mx-1">
            <p className="text-[10px] font-black text-brand-slate/40">
              No history yet
            </p>
          </div>
        )}
      </div>

      <div className="mt-auto pt-6 border-t border-gray-100">
        {/* Token Usage Bar */}
        <div className="mb-6 px-1">
          <div className="flex justify-between items-end mb-2">
            <span className="text-[9px] font-black text-brand-slate uppercase tracking-widest opacity-60">
              Token Usage
            </span>
            <span className="text-[10px] font-black text-brand-blue">68%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "68%" }}
              className="h-full bg-brand-yellow rounded-full"
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between items-center mt-1.5">
            <p className="text-[8px] font-bold text-gray-400 leading-tight">
              680k / 1.0M Tokens
            </p>
            <span className="text-[8px] font-black text-brand-yellow uppercase">
              Pro Plan
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-6 px-1">
          <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-100">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <UserIcon className="w-5 h-5 text-brand-slate/40" />
            )}
          </div>
          <div className="overflow-hidden">
            <p className="text-[10px] font-black text-brand-slate uppercase truncate leading-none mb-1.5 opacity-60 tracking-wider">
              {user.email}
            </p>
            <p className="text-[11px] font-black text-brand-blue truncate leading-none">
              {user.name}
            </p>
          </div>
        </div>
        <Button
          variant="primary"
          className="w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-wider h-12 shadow-lg shadow-blue-900/10"
          onClick={onManagePermissions}
        >
          Manage Permissions
        </Button>
      </div>
    </>
  );
};

// --- Main Application View Wrapper ---

const MainLayout = ({
  user,
  permissions,
  currentView,
  setView,
  onLogout,
  onAgentClick,
  onManagePermissions,
  onToggleBookmarks,
  bookmarkCount = 0,
  historyList = [],
  onHistoryClick,
  onToggleNotifications,
  unreadNotificationsCount = 0,
  selectedBranch,
  deptAgentCounts = {},
  onOpenVideoTutorial,
  children,
}: {
  user: User;
  permissions: Record<string, Record<string, boolean>>;
  currentView: View;
  setView: (v: View) => void;
  onLogout: () => void;
  onAgentClick: (agent: Agent) => void;
  onManagePermissions: () => void;
  onToggleBookmarks?: () => void;
  bookmarkCount?: number;
  historyList?: HistoryItem[];
  onHistoryClick?: (item: HistoryItem) => void;
  onToggleNotifications?: () => void;
  unreadNotificationsCount?: number;
  selectedBranch: Agent | null;
  deptAgentCounts?: Record<string, number>;
  onOpenVideoTutorial?: () => void;
  children: React.ReactNode;
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const sidebarItems = [
    { view: "dashboard", icon: SquarePen, label: "New Chat" },
    { view: "media", icon: LibraryBig, label: "Media Library" },
    { view: "chat", icon: Bot, label: "All AI Agent" },
    { view: "search", icon: Search, label: "Search History" },
    { view: "usage", icon: BarChart3, label: "Usage Analysis" },
    { view: "settings", icon: Settings, label: "Settings" },
    ...(user.role === "ADMIN"
      ? [{ view: "admin", icon: ShieldCheck, label: "Admin Terminal" }]
      : []),
  ];

  return (
    <div className="flex h-screen bg-bg-beige overflow-hidden">
      {/* Sidebar (Main) */}
      <aside className="w-20 bg-brand-blue flex flex-col items-center py-8 shrink-0 z-40 font-sans">
        <button
          onClick={() => setView("dashboard")}
          className="mb-10 hover:scale-105 transition-all cursor-pointer flex items-center justify-center w-[74px] h-[74px] shrink-0"
        >
          <img
            src="/metro.png"
            alt="Metro"
            className="w-[74px] h-[74px] object-contain"
          />
        </button>

        <nav className="flex-1 flex flex-col gap-6">
          {sidebarItems.map((item) => (
            <div key={item.view} className="relative group">
              <button
                onClick={() => setView(item.view as View)}
                className={cn(
                  "p-3 rounded-xl transition-all duration-200 relative",
                  currentView === item.view
                    ? "bg-white/10 text-white"
                    : "text-white/40 hover:text-white hover:bg-white/5",
                )}
              >
                <item.icon className="w-5 h-5" />
                {currentView === item.view && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-brand-yellow rounded-r-full"
                  />
                )}
              </button>
              {/* Tooltip */}
              <div className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 bg-[#E8E2DB] text-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded flex items-center gap-2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 whitespace-nowrap z-[100] shadow-xl">
                <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#E8E2DB] rotate-45" />
                {item.label}
              </div>
            </div>
          ))}
        </nav>

        <div className="relative group">
          <button
            onClick={onLogout}
            className="p-3 rounded-xl text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-all mt-auto"
          >
            <LogOut className="w-5 h-5" />
          </button>
          <div className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 whitespace-nowrap z-[100]">
            <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-red-500 rotate-45" />
            Logout
          </div>
        </div>
      </aside>

      {/* Secondary Navigation Wrapper */}
      <div className="flex relative">
        <motion.aside
          initial={false}
          animate={{
            width: isSidebarOpen ? 280 : 0,
            opacity: isSidebarOpen ? 1 : 0,
          }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="bg-white border-r border-gray-100 flex flex-col overflow-hidden shrink-0"
        >
          <div className="w-[280px] h-full flex flex-col p-6 overflow-hidden">
            <SecondarySidebarContent
              user={user}
              permissions={permissions}
              onAgentClick={onAgentClick}
              onManagePermissions={onManagePermissions}
              onToggleBookmarks={onToggleBookmarks}
              bookmarkCount={bookmarkCount}
              historyList={historyList}
              onHistoryClick={onHistoryClick}
              selectedBranch={selectedBranch}
              deptAgentCounts={deptAgentCounts}
            />
          </div>
        </motion.aside>

        {/* Improved Toggle Handle (Point 2) */}
        <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-50">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-6 h-14 bg-white border border-gray-200 rounded-full shadow-sm flex items-center justify-center text-brand-slate hover:text-brand-blue hover:bg-gray-50 transition-all group"
          >
            <motion.div
              animate={{ rotate: isSidebarOpen ? 0 : 180 }}
              className="group-hover:scale-110 transition-transform"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main
        className={cn(
          "flex-1 overflow-y-auto scrollbar-custom relative",
          currentView === "chat-session" ? "p-0" : "p-12",
        )}
      >
        {currentView !== "chat-session" && (
          <header className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-black text-brand-blue mb-1">
                {currentView === "dashboard" && "New Chat"}
                {currentView === "media" && "Media Library"}
                {currentView === "chat" && "All AI Agent"}
                {currentView === "usage" && "Usage Analysis & Logs"}
                {currentView === "settings" && "Settings"}
                {currentView === "admin" && "Admin Terminal"}
                {currentView === "search" && "Search your chat history"}
                {currentView === "agent-egg" && "Agent Details"}
              </h2>
              <p className="text-[9px] font-bold text-brand-slate uppercase tracking-[0.2em]">
                {currentView === "media" &&
                  "Generated Assets & Corporate Resources"}
                {currentView === "chat" &&
                  "Access and Manage Authorized Enterprise AI Agents"}
                {currentView === "usage" &&
                  "Performance, Utilization & Detailed Activity"}
                {currentView === "settings" &&
                  "Personalize your Enterprise AI Experience"}
                {currentView === "admin" &&
                  "Enterprise Access & Identity Management"}
                {currentView === "search" &&
                  "Review and search through your previous interactions"}
                {currentView === "agent-egg" &&
                  "In-depth configuration and performance metrics"}
              </p>
            </div>

            <div className="flex items-center gap-4">




              {currentView === "admin" && (
                <div className="bg-white border border-gray-100 rounded-lg px-4 py-2 flex items-center gap-3">
                  <div className="flex flex-col items-end">
                    <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
                      Security Status
                    </span>
                    <span className="text-[10px] font-bold text-green-500 leading-none">
                      Operational
                    </span>
                  </div>
                </div>
              )}

              {/* Vdo สอนการใช้งาน Button */}
              <button
                onClick={onOpenVideoTutorial}
                className="h-11 px-5 rounded-2xl bg-brand-yellow/10 border border-brand-yellow/30 text-brand-blue flex items-center gap-2 shadow-sm hover:bg-brand-yellow/20 hover:scale-105 active:scale-95 transition-all cursor-pointer group relative overflow-hidden"
                title="วีดีโออธิบายและสอนการใช้งานระบบอย่างละเอียด"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="relative">
                  <Lightbulb className="w-5 h-5 text-brand-yellow fill-brand-yellow/30 group-hover:scale-110 transition-transform duration-300" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                </div>
                <span className="text-xs font-black tracking-tight text-brand-blue flex items-center gap-1">
                  Vdo สอนใช้งาน <span className="text-[10px] opacity-75 font-normal">(Tutorial)</span>
                </span>
              </button>

              {/* Elegant Floating Notifications Bell */}
              <button
                onClick={onToggleNotifications}
                className="w-11 h-11 rounded-2xl bg-white border border-gray-100 text-[#152A55] flex items-center justify-center relative shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer group"
                title="การอัปเดตระบบและฟีเจอร์ใหม่"
              >
                <Bell className="w-5 h-5 text-brand-slate group-hover:text-brand-yellow/90 group-hover:fill-brand-yellow/10 transition-colors" />
                {unreadNotificationsCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-brand-yellow border-2 border-white flex items-center justify-center text-[9px] font-black text-brand-blue animate-pulse">
                    {unreadNotificationsCount}
                  </div>
                )}
              </button>
            </div>
          </header>
        )}

        {children}
      </main>
    </div>
  );
};

// --- Model Selector Constants & Components ---

const OpenAIIcon = ({ className = "w-4 h-4", color = "#10A37F" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 24 24" fill={color} className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
  </svg>
);

const GoogleIcon = ({ className = "w-4 h-4", color }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="google-gemini-grad-brand" x1="15%" y1="15%" x2="85%" y2="85%">
        <stop offset="0%" stopColor="#FA3F70" />
        <stop offset="35%" stopColor="#AA4AF4" />
        <stop offset="70%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
    </defs>
    <path
      d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z"
      fill={color === "#FFFFFF" ? "#FFFFFF" : "url(#google-gemini-grad-brand)"}
    />
  </svg>
);

const AnthropicIcon = ({ className = "w-4 h-4", color = "#CC7A50" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 12C11.6 9.8 12.3 6.8 12 4" />
      <path d="M12 12C13.5 10.3 14.9 7.9 16.7 5.5" />
      <path d="M12 12C14.4 11.5 16.9 10.5 19.6 9.6" />
      <path d="M12 12C14.6 12.7 17.1 13.5 19.6 14.4" />
      <path d="M12 12C13.6 14.2 15.0 16.2 16.7 18.5" />
      <path d="M12 12C12.4 14.3 11.7 17.2 12 20" />
      <path d="M12 12C10.4 14.2 9.0 16.2 7.3 18.5" />
      <path d="M12 12C9.4 12.7 6.9 13.5 4.4 14.4" />
      <path d="M12 12C9.6 11.5 7.1 10.5 4.4 9.6" />
      <path d="M12 12C10.4 10.3 9.0 7.9 7.3 5.5" />
    </g>
  </svg>
);

const ACTIVE_MODELS = [
  "Gemini Model Flash 2.5",
  "Claude Model Sonnet 4.6",
  "Ollama Model llama3.2"
];

const PROVIDERS = [
  {
    name: "OpenAI",
    count: "20 models",
    models: [
      "GPT 5.5",
      "GPT-Image-2",
      "GPT 5.4 mini",
      "GPT 5.4",
      "GPT 5.4 pro",
      "GPT 5.3 Chat",
      "GPT-Image-1.5",
      "GPT-5.2",
      "GPT 5.1",
      "GPT 5",
      "GPT 5 mini",
      "GPT 5 nano",
      "GPT-Image-1",
      "o4-mini-reasoning",
      "GPT-4.1",
      "GPT-4.1 mini",
      "GPT-4.1 nano",
      "o3-reasoning",
      "GPT-4o mini",
      "GPT-4o",
    ],
  },
  {
    name: "Google",
    count: "17 models",
    models: [
      "Gemini 3.5 Flash",
      "Gemini 3.1 Flash Lite",
      "Nano Banana 2",
      "Gemini 3.1 Pro",
      "Gemini 3 Flash",
      "Nano Banana Pro",
      "Veo 3.1",
      "Veo 3.1 - Fast",
      "Veo 3 - Fast",
      "Nano Banana",
      "Gemini 2.5 Flash-Lite",
      "Gemini Model Flash 2.5",
      "Gemini 2.5 Pro",
      "imagen-4.0",
      "Veo 3",
      "Gemini 2.0 Flash-Lite",
      "Gemini 2.0 Flash",
    ],
  },
  {
    name: "Anthropic",
    count: "9 models",
    models: [
      "Claude Opus 4.7",
      "Claude Model Sonnet 4.6",
      "Claude Opus 4.6",
      "Claude Opus 4.5",
      "Claude Haiku 4.5",
      "Claude Sonnet 4.5",
      "Claude Opus 4.1",
      "Claude Opus 4",
      "Claude Sonnet 4",
    ],
  },
  {
    name: "Ollama",
    count: "1 model",
    models: [
      "Ollama Model llama3.2",
    ],
  },
];

const getProviderIcon = (modelName: string, className = "w-3.5 h-3.5") => {
  const nameLower = modelName.toLowerCase();
  if (nameLower.includes("claude")) {
    return <AnthropicIcon className={className} color="#CC7A50" />;
  }
  if (
    nameLower.includes("gpt") ||
    nameLower.startsWith("o3") ||
    nameLower.startsWith("o4")
  ) {
    return <OpenAIIcon className={className} color="#10A37F" />;
  }
  if (nameLower.includes("ollama") || nameLower.includes("llama")) {
    return <Cpu className={cn(className, "text-[#D946EF]")} style={{ strokeWidth: 2.5 }} />;
  }
  return <GoogleIcon className={className} />;
};

const getDropdownProviderIcon = (providerName: string, className = "w-5 h-5", color?: string) => {
  if (providerName === "Anthropic") return <AnthropicIcon className={className} color={color || "#CC7A50"} />;
  if (providerName === "OpenAI") return <OpenAIIcon className={className} color={color || "#10A37F"} />;
  if (providerName === "Ollama") return <Cpu className={className} style={{ color: color || "#D946EF" }} />;
  return <GoogleIcon className={className} color={color} />;
};

const ModelDropdown = ({
  isOpen,
  onClose,
  selectedModel,
  onSelectModel,
  align = "down",
}: {
  isOpen: boolean;
  onClose: () => void;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  align?: "up" | "down";
}) => {
  const [expandedProvider, setExpandedProvider] = useState<string>("Anthropic");
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllModels, setShowAllModels] = useState(false);

  const filteredModels = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    let result: { provider: string; name: string }[] = [];
    if (!query) {
      // Return flat list of all models
      PROVIDERS.forEach((prov) => {
        prov.models.forEach((mod) => {
          result.push({ provider: prov.name, name: mod });
        });
      });
    } else {
      PROVIDERS.forEach((prov) => {
        prov.models.forEach((mod) => {
          if (
            mod.toLowerCase().includes(query) ||
            prov.name.toLowerCase().includes(query)
          ) {
            result.push({ provider: prov.name, name: mod });
          }
        });
      });
    }
    // Sort so that active models are placed at the top first
    return [...result].sort((a, b) => {
      const aIsActive = ACTIVE_MODELS.includes(a.name);
      const bIsActive = ACTIVE_MODELS.includes(b.name);
      if (aIsActive && !bIsActive) return -1;
      if (!aIsActive && bIsActive) return 1;
      return 0;
    });
  }, [searchQuery]);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: align === "up" ? 15 : -15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: align === "up" ? 15 : -15 }}
        className={cn(
          "absolute bg-white border border-gray-100 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.15)] rounded-3xl p-4 w-[340px] z-[60] flex flex-col gap-2",
          align === "up" ? "bottom-full mb-4 right-4" : "top-[calc(100%+16px)] right-4"
        )}
      >
        <div className="px-2 pt-1 pb-2 flex justify-between items-center border-b border-gray-100/60">
          <span className="text-xs font-black text-brand-blue uppercase tracking-wider">Select AI Model</span>
          <button
            onClick={() => setShowAllModels(!showAllModels)}
            className="flex items-center gap-1.5 px-2 py-1 bg-brand-blue/5 hover:bg-brand-blue/10 text-brand-blue text-[10px] font-black rounded-lg transition-all cursor-pointer border border-brand-blue/15 shadow-xs active:scale-95 duration-200"
            title={showAllModels ? "แสดงเฉพาะ Active" : "แสดงทั้งหมด"}
          >
            {showAllModels ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>แสดงเฉพาะ Active</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>ดูทั้งหมด</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-col gap-1.5 mt-1">
          {!showAllModels ? (
            <div className="flex flex-col gap-1.5 mt-0.5">
              {PROVIDERS.flatMap(p => p.models)
                .filter(m => ACTIVE_MODELS.includes(m))
                .map((model) => {
                  const isSelected = selectedModel === model;
                  const providerName = PROVIDERS.find(p => p.models.includes(model))?.name || "";
                  const modelIcon = getDropdownProviderIcon(providerName, "w-4 h-4", isSelected ? "#FFFFFF" : undefined);
                  return (
                    <button
                      key={model}
                      onClick={() => {
                        onSelectModel(model);
                        onClose();
                      }}
                      className={cn(
                        "flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-black transition-all cursor-pointer border border-transparent",
                        isSelected
                          ? "bg-brand-blue text-white shadow-md shadow-brand-blue/15"
                          : "text-brand-blue bg-gray-50/50 hover:bg-gray-100/60"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className={isSelected ? "text-white" : ""}>{modelIcon}</span>
                        <div className="flex flex-col">
                          <span className={cn("text-xs font-black leading-none", isSelected ? "text-white" : "text-[#152A55]")}>{model}</span>
                          <span className={cn("text-[9px] mt-1 font-extrabold leading-none uppercase tracking-wider", isSelected ? "text-white/75" : "text-gray-400")}>{providerName}</span>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px] font-extrabold text-white">✓</div>
                      )}
                    </button>
                  );
                })}
            </div>
          ) : (
            PROVIDERS.map((provider) => {
              const displayModels = [...provider.models].sort((a, b) => {
                const aIsActive = ACTIVE_MODELS.includes(a);
                const bIsActive = ACTIVE_MODELS.includes(b);
                if (aIsActive && !bIsActive) return -1;
                if (!aIsActive && bIsActive) return 1;
                return 0;
              });
              const isExpanded = expandedProvider === provider.name;
              const currentSelectedIcon = getDropdownProviderIcon(provider.name, "w-5 h-5");

              return (
                <div key={provider.name} className="flex flex-col border border-gray-50/70 rounded-2xl overflow-hidden bg-gray-50/20">
                  {/* Header/Trigger */}
                  <button
                    onClick={() => setExpandedProvider(isExpanded ? "" : provider.name)}
                    className={cn(
                      "flex items-center justify-between p-3.5 hover:bg-gray-50/80 transition-all text-left cursor-pointer",
                      isExpanded && "bg-gray-50/50"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-white border border-gray-100/50 flex items-center justify-center shadow-xs">
                        {currentSelectedIcon}
                      </div>
                      <span className="text-sm font-black text-[#152A55] tracking-tight">{provider.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-2.5 py-1 rounded-full">
                        {provider.count}
                      </span>
                      <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform duration-300", isExpanded && "rotate-180")} />
                    </div>
                  </button>

                  {/* Expanded Models Grid */}
                  {isExpanded && (
                    <div className="p-3 bg-white/70 border-t border-gray-50/50 grid grid-cols-1 gap-1">
                      {displayModels.map((model) => {
                        const isSelected = selectedModel === model;
                        const isActive = ACTIVE_MODELS.includes(model);
                        const modelIcon = getDropdownProviderIcon(provider.name, "w-4 h-4", isSelected ? "#FFFFFF" : isActive ? undefined : "#9CA3AF");
                        return (
                          <button
                            key={model}
                            disabled={!isActive}
                            onClick={() => {
                              if (isActive) {
                                onSelectModel(model);
                                onClose();
                              }
                            }}
                            className={cn(
                              "flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-black transition-all",
                              isSelected
                                ? "bg-brand-blue text-white shadow-md shadow-brand-blue/15 scale-[1.01]"
                                : isActive
                                  ? "text-brand-blue hover:bg-gray-50 cursor-pointer"
                                  : "text-gray-350 bg-gray-50/30 cursor-not-allowed opacity-45"
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <span className={isSelected ? "text-white" : ""}>{modelIcon}</span>
                              <span className={cn(isSelected ? "text-white" : isActive ? "text-[#152A55]" : "text-gray-450")}>{model}</span>
                            </div>
                            {isSelected && (
                              <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px] font-extrabold text-white">✓</div>
                            )}
                            {!isActive && (
                              <span className="text-[8px] font-bold text-gray-400 bg-gray-100/75 px-1.5 py-0.5 rounded uppercase tracking-wider scale-90">Locked</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom bar with Search Button at the bottom-right */}
        <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100/60 px-1 shrink-0">
          <span className="text-[10px] font-bold text-gray-400">
            ปัจจุบัน: {selectedModel}
          </span>
          <button
            onClick={() => {
              setIsSearchModalOpen(true);
              setSearchQuery("");
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-xl text-xs font-black transition-all cursor-pointer shadow-sm hover:scale-[1.02] active:scale-[0.98]"
          >
            <Search className="w-3.5 h-3.5" />
            <span>ค้นหา...</span>
          </button>
        </div>
      </motion.div>

      {/* Centered Search Popup Modal */}
      <AnimatePresence>
        {isSearchModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setIsSearchModalOpen(false)}
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-[2rem] shadow-[0_30px_70px_rgba(0,0,0,0.22)] border border-gray-100 p-6 w-full max-w-[540px] max-h-[85vh] flex flex-col gap-4 relative z-10"
            >
              {/* Header */}
              <div className="flex justify-between items-center pb-3 border-b border-gray-100/60">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <Sparkles className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-[#152A55] leading-tight">ค้นหาและเลือก AI Model</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Search & Select Models</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsSearchModalOpen(false)}
                  className="p-1.5 hover:bg-gray-100 rounded-full cursor-pointer text-gray-400 hover:text-gray-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search input */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="พิมพ์โมเดล... (เช่น GPT, Claude, Gemini)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-10 py-3 bg-gray-50 border border-transparent rounded-2xl text-xs font-bold text-[#152A55] placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-brand-blue/30 transition-all shadow-inner"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-gray-450 hover:text-gray-700 rounded-full hover:bg-gray-150 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Recommendation filter tags */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-1">กรองด่วน:</span>
                {["OpenAI", "Google", "Anthropic", "Ollama"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className={cn(
                      "text-[10px] font-extrabold px-3 py-1 rounded-full transition-all cursor-pointer",
                      searchQuery.toLowerCase().trim() === tag.toLowerCase()
                        ? "bg-brand-blue text-white shadow-xs"
                        : "bg-gray-50 border border-gray-100 text-gray-600 hover:bg-brand-blue/10 hover:text-brand-blue"
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Scrollable Model Results */}
              <div className="flex-1 overflow-y-auto pr-1 max-h-[460px] scrollbar-none flex flex-col gap-1.5 mt-1">
                {filteredModels.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-2">
                      <Search className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-black text-[#152A55]">ไม่พบโมเดลที่คุณค้นหา</p>
                    <p className="text-[10px] font-bold text-gray-400 mt-0.5">กรุณาลองระบุคำค้นอื่น</p>
                  </div>
                ) : (
                  filteredModels.map((item) => {
                    const isSelected = selectedModel === item.name;
                    const isActive = ACTIVE_MODELS.includes(item.name);
                    const icon = getDropdownProviderIcon(item.provider, "w-4 h-4", isSelected ? "#FFFFFF" : isActive ? undefined : "#9CA3AF");
                    return (
                      <button
                        key={item.name}
                        disabled={!isActive}
                        onClick={() => {
                          if (isActive) {
                            onSelectModel(item.name);
                            setIsSearchModalOpen(false);
                            onClose();
                          }
                        }}
                        className={cn(
                          "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-all border border-transparent",
                          isSelected
                            ? "bg-brand-blue text-white shadow-md shadow-brand-blue/15"
                            : isActive
                              ? "bg-gray-50 hover:bg-gray-100/80 border-gray-100 text-brand-blue cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
                              : "bg-gray-50/50 border-gray-100 text-gray-400 cursor-not-allowed opacity-45"
                        )}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={cn(
                            "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                            isSelected ? "bg-white/20" : "bg-white border border-gray-100 shadow-xs"
                          )}>
                            {icon}
                          </div>
                          <div className="flex flex-col">
                            <span className={cn("text-xs font-black leading-none", isSelected ? "text-white" : isActive ? "text-[#152A55]" : "text-gray-450")}>{item.name}</span>
                            <span className={cn("text-[9px] mt-1.5 font-extrabold leading-none uppercase tracking-wider", isSelected ? "text-white/75" : "text-gray-400")}>{item.provider}</span>
                          </div>
                        </div>
                        {isSelected && (
                          <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px] font-extrabold text-white">✓</div>
                        )}
                        {!isActive && (
                          <span className="text-[8px] font-bold text-gray-400 bg-gray-100/75 px-1.5 py-0.5 rounded uppercase tracking-wider scale-90">Locked</span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

const AgentCard = ({
  agent,
  idx,
  isPinned,
  onTogglePin,
  onRequest,
  onShowGuide,
  onOpenVideoTutorial,
}: {
  agent: Agent;
  idx: number;
  isPinned: boolean;
  onTogglePin: (id: string) => void;
  onRequest: (agent: Agent) => void;
  onShowGuide?: (agent: Agent) => void;
  onOpenVideoTutorial?: () => void;
}) => {
  const isComingSoon = ["4", "12", "13", "15", "19"].includes(agent.id);

  // Model colors
  let modelBadgeStyle = "bg-neutral-50 text-neutral-600 border border-neutral-100";
  if (agent.llm?.toLowerCase().includes("gemini")) {
    modelBadgeStyle = "bg-indigo-50/80 text-[#4338CA] border border-indigo-100/50";
  } else if (agent.llm?.toLowerCase().includes("claude")) {
    modelBadgeStyle = "bg-amber-50/80 text-[#A16207] border border-amber-100/50";
  } else if (agent.llm?.toLowerCase().includes("ollama")) {
    modelBadgeStyle = "bg-slate-50 text-[#334155] border border-slate-200/50";
  }

  return (
    <motion.div
      key={agent.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.3) }}
      className={cn(
        "rounded-[100px_100px_60px_60px] border p-8 pt-10 pb-9 flex flex-col justify-between relative overflow-hidden group transition-all duration-500",
        isComingSoon
          ? "bg-[#F8FAFC]/90 border-slate-200/60 shadow-sm cursor-not-allowed select-none opacity-85"
          : "bg-white border-gray-200/50 shadow-lg hover:shadow-[0_30px_65px_-12px_rgba(21,42,85,0.15)] hover:border-brand-blue/30 hover:-translate-y-2"
      )}
    >
      {/* Decorative vertical egg accent element */}
      <div 
        className="absolute top-0 inset-x-0 h-1.5 opacity-80 group-hover:opacity-100 transition-opacity z-10" 
        style={{ backgroundColor: isComingSoon ? "#CBD5E1" : agent.color }}
      />

      {/* Top light reflection creating a physical egg gloss illusion */}
      <div className="absolute top-1 inset-x-1 h-1/3 bg-gradient-to-b from-white/70 via-white/10 to-transparent rounded-t-[100px] pointer-events-none z-10" />

      {/* Gloss reflection border (inner glow) on hover */}
      {!isComingSoon && (
        <div className="absolute inset-0 rounded-[100px_100px_60px_60px] border-[1.5px] border-transparent group-hover:border-white/50 transition-all duration-300 pointer-events-none z-10" />
      )}

      {/* Core egg yolk glowing background orb */}
      {!isComingSoon && (
        <div 
          className="absolute -top-6 -left-6 w-32 h-36 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%] filter blur-2xl opacity-10 transition-all duration-700 group-hover:scale-110 group-hover:opacity-20 pointer-events-none" 
          style={{ backgroundColor: agent.color }}
        />
      )}

      {/* Bottom helper glowing egg yolk */}
      {!isComingSoon && (
        <div 
          className="absolute -bottom-10 -right-10 w-28 h-32 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%] filter blur-2xl opacity-[0.06] transition-all duration-700 group-hover:scale-125 group-hover:opacity-15 pointer-events-none" 
          style={{ backgroundColor: agent.color }}
        />
      )}

      <div className="relative z-10">
        {/* Header info */}
        <div className="flex items-start justify-between gap-3 mb-6 pl-4 pr-1">
          <div className={cn(isComingSoon && "filter grayscale opacity-45")}>
            <AgentModernIcon agent={agent} />
          </div>
          
          <div className="flex flex-col items-end gap-2 mt-1 min-w-[130px]">
            {/* Model Name showing on its own full line */}
            <span className={cn(
              "text-[8px] font-black tracking-widest px-2.5 py-1 rounded-lg font-mono uppercase shadow-2xs text-center w-full block truncate", 
              isComingSoon ? "bg-slate-100 text-slate-400 border border-slate-200" : modelBadgeStyle
            )}>
              {agent.llm || "Standard Model"}
            </span>

            {/* Action buttons side by side */}
            <div className="flex items-center gap-1.5 self-end">
              <span className="text-[10px] font-mono font-black text-brand-slate/40 mr-1">#{idx + 1}</span>
              {!isComingSoon && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onTogglePin(agent.id);
                    }}
                    className={cn(
                      "p-1.5 rounded-xl transition-all cursor-pointer hover:bg-gray-100 flex items-center justify-center",
                      isPinned ? "text-[#D97706] bg-amber-50/65" : "text-gray-300 hover:text-gray-500 hover:bg-gray-50"
                    )}
                    title={isPinned ? "ถอนหมุดออก" : "ปักหมุดเป็นผู้ช่วยใช้งานบ่อย"}
                  >
                    <Pin className={cn("w-3.5 h-3.5 stroke-[2.5]", isPinned && "fill-[#F59E0B]")} />
                  </button>

                  {onOpenVideoTutorial && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenVideoTutorial();
                      }}
                      className="p-1.5 rounded-xl transition-all cursor-pointer bg-brand-yellow/10 hover:bg-brand-yellow/20 flex items-center justify-center text-brand-yellow hover:scale-105 active:scale-95 relative group/bulb border border-brand-yellow/20"
                      title="วีดีโออธิบายและสอนการใช้งานระบบอย่างละเอียด"
                    >
                      <Lightbulb className="w-3.5 h-3.5 fill-brand-yellow/35 group-hover/bulb:scale-110 transition-transform duration-300 shrink-0" />
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-550 rounded-full" />
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Agent Title & Description */}
        <div className="pl-4 pr-2">
          <h3 className={cn(
            "text-base font-extrabold mb-3 flex items-center gap-2 tracking-tight transition-colors",
            isComingSoon ? "text-slate-400" : "text-[#152A55] group-hover:text-brand-blue"
          )}>
            <span className="truncate">{agent.name}</span>
          </h3>

          {agent.bulletPoints && agent.bulletPoints.length > 0 ? (
            <ul className={cn(
              "space-y-2 text-xs font-medium mb-6 leading-relaxed select-none",
              isComingSoon ? "text-slate-400 opacity-60" : "text-brand-slate"
            )}>
              {agent.bulletPoints.map((pt, index) => (
                <li key={index} className="flex items-start gap-1.5">
                  <ChevronRight className="w-4 h-4 mt-0.5 text-brand-blue/50 shrink-0" />
                  <span className="opacity-80 truncate max-w-[210px]">{pt}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={cn(
              "text-xs font-medium leading-relaxed mb-6 whitespace-pre-line select-none",
              isComingSoon ? "text-slate-400 opacity-60" : "text-brand-slate opacity-80"
            )}>
              {agent.description}
            </p>
          )}
        </div>
      </div>

      {/* Action Buttons split */}
      <div className="pt-2 px-2 relative z-10 flex gap-2 w-full">
        {isComingSoon ? (
          <div className="w-full text-center py-3.5 rounded-[22px] text-[11px] font-black tracking-widest text-slate-400 bg-slate-100 border border-slate-200 flex items-center justify-center gap-1.5 select-none font-mono">
            <span>Coming Soon</span>
          </div>
        ) : (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onShowGuide?.(agent);
              }}
              className="w-[43%] text-center py-3.5 rounded-[22px] text-[11px] font-black tracking-widest text-[#152A55] border border-gray-250 bg-white hover:bg-gray-50/90 transition-all duration-300 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1 group/guide"
              title="อธิบายวิธีการใช้งานผู้ช่วยคนนี้"
            >
              <HelpCircle className="w-3.5 h-3.5 text-brand-blue/70 group-hover/guide:scale-110 transition-transform duration-300 shrink-0" />
              <span>วิธีใช้งาน</span>
            </button>

            <button
              onClick={() => onRequest(agent)}
              className="w-[57%] text-center py-3.5 rounded-[22px] text-[11px] font-black tracking-widest text-brand-blue bg-brand-yellow hover:bg-[#FCD34D] shadow-md shadow-brand-yellow/15 hover:shadow-brand-yellow/35 transition-all duration-300 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5 group/btn relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none" />
              <span>Request</span>
              <Sparkles className="w-3.5 h-3.5 text-brand-blue group-hover/btn:rotate-12 transition-transform duration-300 shrink-0" />
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
};

// --- View Content Components ---

const DashboardView = ({
  user,
  permissions,
  onAgentClick,
  selectedModel,
  onSelectModel,
  deptAgentCounts = {},
  deptEnabledAgents = {},
  onStartGeneralChat,
  pinnedAgentIds = [],
  onTogglePinAgent = () => {},
  onOpenVideoTutorial,
}: {
  user: User;
  permissions: Record<string, Record<string, boolean>>;
  onAgentClick: (agent: Agent) => void;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  deptAgentCounts?: Record<string, number>;
  deptEnabledAgents?: Record<string, string[]>;
  onStartGeneralChat?: (question: string) => void;
  pinnedAgentIds?: string[];
  onTogglePinAgent?: (id: string) => void;
  onOpenVideoTutorial?: () => void;
}) => {
  const [search, setSearch] = useState("");
  const [isAttachmentMenuOpen, setIsAttachmentMenuOpen] = useState(false);
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false);
  const [attachments, setAttachments] = useState<
    { id: string; name: string; type: "file" | "photo" | "library" | "sharepoint" }[]
  >([]);
  const [requestingAgent, setRequestingAgent] = useState<Agent | null>(null);
  const [selectedGuideAgent, setSelectedGuideAgent] = useState<Agent | null>(null);

  const handleConfirm = () => {
    if (requestingAgent) {
      onAgentClick(requestingAgent);
      setRequestingAgent(null);
    }
  };

  const handleConfirmGuideSelect = (agent: Agent) => {
    onAgentClick(agent);
  };

  const addMockAttachment = (type: "file" | "photo" | "library" | "sharepoint") => {
    const id = Date.now().toString();
    let name = "";
    if (type === "file") name = "Project_Metrics.xlsx";
    else if (type === "photo") name = "Engine_Part_v2.png";
    else if (type === "library") name = "Safety_Guideline_Manual.pdf";
    else if (type === "sharepoint") name = "MetroCat_Specs_Sharepoint.xlsx";

    setAttachments((prev) => [...prev, { id, name, type }]);
    setIsAttachmentMenuOpen(false);
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-16 py-12">
      {/* Gemini Style Greeting */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-5xl font-bold tracking-tight text-brand-blue">
          สวัสดี คุณ {user.name.split(" ")[0]}
        </h1>
        <h2 className="text-5xl font-bold tracking-tight text-gray-400">
          ทำอะไรกันต่อดี
        </h2>
      </div>

      {/* Gemini Style Input Box */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-blue/10 via-brand-yellow/20 to-brand-blue/10 rounded-[2.5rem] blur opacity-25 group-hover:opacity-100 transition-all duration-700" />
        
        {/* Floating Tool Dropdown Menu */}
        <AnimatePresence>
          {isAttachmentMenuOpen && (
            <>
              {/* Backdrop to close on click outside */}
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setIsAttachmentMenuOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute bottom-[calc(100%+16px)] left-4 bg-white border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] rounded-3xl p-3 w-72 z-20 flex flex-col gap-1"
              >
                {/* Upload Files */}
                <button
                  onClick={() => addMockAttachment("file")}
                  className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer w-full text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100/50 flex items-center justify-center text-[#152A55] shrink-0 group-hover:bg-[#152A55]/5 transition-colors">
                    <Paperclip className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-[#152A55] tracking-tight">
                      Upload Files
                    </span>
                  </div>
                </button>

                {/* Upload Photos */}
                <button
                  onClick={() => addMockAttachment("photo")}
                  className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer w-full text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100/50 flex items-center justify-center text-[#152A55] shrink-0 group-hover:bg-[#152A55]/5 transition-colors">
                    <ImageIcon className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-[#152A55] tracking-tight">
                      Upload Photos
                    </span>
                  </div>
                </button>

                {/* Add from Library */}
                <button
                  onClick={() => addMockAttachment("library")}
                  className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer w-full text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100/50 flex items-center justify-center text-[#152A55] shrink-0 group-hover:bg-[#152A55]/5 transition-colors">
                    <BookOpen className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-[#152A55] tracking-tight">
                      Add from Library
                    </span>
                  </div>
                </button>

                {/* Add from Library Sharepoint */}
                <button
                  onClick={() => addMockAttachment("sharepoint")}
                  className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer w-full text-left group hover:scale-[1.01] active:scale-[0.99]"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100/50 flex items-center justify-center text-[#152A55] shrink-0 group-hover:bg-[#152A55]/5 transition-colors">
                    <Share2 className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-black text-[#152A55] leading-tight tracking-tight">
                      Add from Library Sharepoint
                    </span>
                  </div>
                </button>
              </motion.div>
            </>
          )}
          {isModelMenuOpen && (
            <ModelDropdown
              isOpen={isModelMenuOpen}
              onClose={() => setIsModelMenuOpen(false)}
              selectedModel={selectedModel}
              onSelectModel={onSelectModel}
            />
          )}
        </AnimatePresence>

        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl relative overflow-hidden transition-all group-focus-within:ring-8 group-focus-within:ring-brand-blue/5">
          {/* Attachment Badges Row */}
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 px-6 pt-5 pb-3 border-b border-gray-100 bg-gray-50/50 rounded-t-[2.5rem]">
              {attachments.map((attach) => (
                <motion.div
                  key={attach.id}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center gap-1.5 bg-white border border-gray-200/60 px-3.5 py-1.5 rounded-full text-xs font-black text-[#152A55] shadow-xs"
                >
                  {attach.type === "file" && (
                    <Paperclip className="w-3.5 h-3.5 text-[#152A55]" />
                  )}
                  {attach.type === "photo" && (
                    <ImageIcon className="w-3.5 h-3.5 text-[#152A55]" />
                  )}
                  {attach.type === "library" && (
                    <BookOpen className="w-3.5 h-3.5 text-[#152A55]" />
                  )}
                  {attach.type === "sharepoint" && (
                    <Share2 className="w-3.5 h-3.5 text-[#152A55]" />
                  )}
                  <span className="truncate max-w-[150px]">{attach.name}</span>
                  <button
                    onClick={() => removeAttachment(attach.id)}
                    className="hover:bg-gray-100 p-0.5 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3 text-brand-slate" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}

          <div className="p-4 flex items-center gap-4 animate-fade-in">
            <button 
              onClick={() => setIsAttachmentMenuOpen(!isAttachmentMenuOpen)}
              className="h-14 w-14 rounded-full flex items-center justify-center text-brand-blue hover:bg-gray-50 transition-all shrink-0 cursor-pointer relative z-20 animate-pulse"
            >
              <Plus className={cn("w-6 h-6 stroke-[3] transition-transform duration-300", isAttachmentMenuOpen && "rotate-45")} />
            </button>
            <input
              type="text"
              placeholder="พิมพ์คำถามของคุณที่นี่..."
              className="flex-1 bg-transparent py-8 px-2 text-xl font-medium text-[#152A55] placeholder:text-gray-200 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && search.trim()) {
                  onStartGeneralChat?.(search.trim());
                  setSearch("");
                }
              }}
            />
            <div className="flex items-center gap-4 pr-6">
              <button 
                onClick={() => setIsModelMenuOpen(!isModelMenuOpen)}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-gray-50 text-brand-blue hover:bg-gray-100/80 transition-all cursor-pointer text-xs font-black tracking-wide shrink-0 border border-gray-100"
              >
                {getProviderIcon(selectedModel)}
                <span className="max-w-[125px] truncate text-[#152A55]">{selectedModel}</span>
                <ChevronDown className={cn("w-3.5 h-3.5 text-[#152A55]/60 transition-transform duration-300", isModelMenuOpen && "rotate-180")} />
              </button>
              {search.trim() ? (
                <button
                  onClick={() => {
                    onStartGeneralChat?.(search.trim());
                    setSearch("");
                  }}
                  className="h-12 w-12 flex items-center justify-center rounded-full bg-brand-yellow text-brand-blue shadow-md hover:scale-105 hover:bg-[#FCD34D] transition-all cursor-pointer active:scale-95"
                  title="ส่งคำถามเพื่อถามผู้ช่วยอัจฉริยะ"
                >
                  <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                </button>
              ) : (
                <button className="h-12 w-12 flex items-center justify-center rounded-full text-brand-blue hover:bg-gray-50 transition-all">
                  <Mic className="w-6 h-6 outline-none" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Pinned / Frequently Used Section */}
      {(() => {
        const userBranchName = Object.keys(deptAgentCounts).find(name =>
          user.department && name.toLowerCase().includes(user.department.toLowerCase())
        );
        const enabledIds = userBranchName 
          ? (deptEnabledAgents[userBranchName] || SUMMARY_TABLE_AGENTS.map(a => a.id))
          : SUMMARY_TABLE_AGENTS.map(a => a.id);
        
        const comingSoonIds = ["4", "12", "13", "15", "19"];
        const pinnedAgents = SUMMARY_TABLE_AGENTS.filter(
          agent => enabledIds.includes(agent.id) && pinnedAgentIds.includes(agent.id) && !comingSoonIds.includes(agent.id)
        );

        if (pinnedAgents.length === 0) return null;

        return (
          <section className="border-b border-gray-100 pb-12">
            <div className="flex justify-between items-center mb-8 px-2">
              <div className="flex items-center gap-2">
                <Pin className="w-4 h-4 text-amber-500 fill-amber-500/20 shrink-0" />
                <h3 className="text-[10px] font-black text-brand-slate uppercase tracking-[0.2em] opacity-80 flex items-center gap-1.5">
                  <span>Pinned & Frequently Used</span>
                  <span className="text-gray-400 font-medium">/ ผู้ช่วยที่ใช้งานบ่อย</span>
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pinnedAgents.map((agent, idx) => (
                <AgentCard
                  key={`pinned-${agent.id}`}
                  agent={agent}
                  idx={idx}
                  isPinned={true}
                  onTogglePin={onTogglePinAgent}
                  onRequest={setRequestingAgent}
                  onShowGuide={setSelectedGuideAgent}
                  onOpenVideoTutorial={onOpenVideoTutorial}
                />
              ))}
            </div>
          </section>
        );
      })()}

      {/* Main Agents Grid */}
      <section>
        <div className="flex justify-between items-center mb-8 px-2">
          <h3 className="text-[10px] font-black text-brand-slate uppercase tracking-[0.2em] opacity-40">
            Intelligence Catalog / ผู้ช่วยทั้งหมด
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(() => {
            const userBranchName = Object.keys(deptAgentCounts).find(name =>
              user.department && name.toLowerCase().includes(user.department.toLowerCase())
            );
            const enabledIds = userBranchName 
              ? (deptEnabledAgents[userBranchName] || SUMMARY_TABLE_AGENTS.map(a => a.id))
              : SUMMARY_TABLE_AGENTS.map(a => a.id);
            return SUMMARY_TABLE_AGENTS.filter(agent => enabledIds.includes(agent.id)).map((agent, idx) => {
              const isPinned = pinnedAgentIds.includes(agent.id);
              return (
                <AgentCard
                  key={`all-${agent.id}`}
                  agent={agent}
                  idx={idx}
                  isPinned={isPinned}
                  onTogglePin={onTogglePinAgent}
                  onRequest={setRequestingAgent}
                  onShowGuide={setSelectedGuideAgent}
                  onOpenVideoTutorial={onOpenVideoTutorial}
                />
              );
            });
          })()}
        </div>
      </section>

      <ConfirmRequestModal
        agent={requestingAgent}
        isOpen={!!requestingAgent}
        onClose={() => setRequestingAgent(null)}
        onConfirm={handleConfirm}
        isActive={requestingAgent ? isAgentActive(user, requestingAgent.name, permissions) : false}
      />

      <AgentGuideModal
        agent={selectedGuideAgent}
        isOpen={!!selectedGuideAgent}
        onClose={() => setSelectedGuideAgent(null)}
        onSelectAndStart={handleConfirmGuideSelect}
      />
    </div>
  );
};

const UsageView = () => {
  const [buMetrics] = useState(() => generateBUMetrics());
  const [selectedBU, setSelectedBU] = useState<string>("ALL");
  const [buMetric, setBuMetric] = useState<"tokens" | "requests">("tokens");
  const [buSearch, setBuSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;

  // Filter 21 BUs based on user search
  const filteredBUs = DEPARTMENTS.filter((dept) =>
    dept.toLowerCase().includes(buSearch.toLowerCase()),
  );

  const activeBUData = useMemo(() => {
    if (selectedBU === "ALL") {
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const trend = days.map((day) => {
        let valueSum = 0;
        buMetrics.forEach((m) => {
          const t = m.trend.find((item) => item.day === day);
          if (t) {
            valueSum += t.value;
          }
        });
        return { day, value: valueSum };
      });

      const totalTokens = buMetrics.reduce((sum, item) => sum + item.tokens, 0);
      const totalRequests = buMetrics.reduce(
        (sum, item) => sum + item.requests,
        0,
      );
      const totalActiveUsers = buMetrics.reduce(
        (sum, item) => sum + item.activeUsers,
        0,
      );

      return {
        department: "All Strategic BUs (รวมทีมปฏิบัติการทั้งหมด)",
        tokens: totalTokens,
        requests: totalRequests,
        activeUsers: totalActiveUsers,
        color: "#BE123C", // elegant burgundy crimson for global
        trend,
      };
    }
    return buMetrics.find((m) => m.department === selectedBU) || buMetrics[0];
  }, [buMetrics, selectedBU]);

  // Find supervisors
  const activeGM = useMemo(() => {
    if (selectedBU === "ALL") return null;
    return GM_CONFIGS.find((cfg) =>
      cfg.departments.includes(selectedBU as any),
    );
  }, [selectedBU]);

  const supervisor = activeGM;

  // Total active users and department size from simulated directory
  const deptUsers = useMemo(() => {
    if (selectedBU === "ALL") {
      return ALL_SIMULATED_USERS;
    }
    return ALL_SIMULATED_USERS.filter((u) => u.department === selectedBU);
  }, [selectedBU]);

  const activeUsersCount = useMemo(() => {
    return deptUsers.filter((u) => u.status === "Active").length;
  }, [deptUsers]);

  const totalCombinedAmount = useMemo(() => {
    const totalTokens = buMetrics.reduce((sum, item) => sum + item.tokens, 0);
    const totalRequests = buMetrics.reduce(
      (sum, item) => sum + item.requests,
      0,
    );
    return buMetric === "tokens"
      ? `${(totalTokens / 1000).toFixed(0)}K`
      : `${totalRequests}`;
  }, [buMetrics, buMetric]);

  // Global totals for stats
  const globalStats = useMemo(() => {
    const totalTokens = buMetrics.reduce((sum, item) => sum + item.tokens, 0);
    const totalRequests = buMetrics.reduce(
      (sum, item) => sum + item.requests,
      0,
    );
    return [
      {
        label: "TEXT INPUT & OUTPUT",
        value: `${(totalTokens / 1000).toFixed(0)}K`,
        icon: MessageSquare,
        sub: "Global Utilized Tokens",
      },
      {
        label: "IMAGES GENERATE",
        value: "142",
        icon: ImageIcon,
        sub: "Generated Asset Files",
      },
      {
        label: "VOICE CHANNELS",
        value: "4.2h",
        icon: Sparkles,
        sub: "Acoustic Processing Time",
      },
      {
        label: "GLOBAL TRANSACTION QTY",
        value: totalRequests.toLocaleString(),
        icon: RefreshCcw,
        sub: "Global Multi-Agent Queries",
      },
    ];
  }, [buMetrics]);

  // Custom division metadata
  const getCorporateDivisionName = (dept: string) => {
    if (dept.toLowerCase().includes("all strategic") || dept === "ALL")
      return "Metrocat Strategic Alliance (ภาพรวมทุกกลุ่มปฏิบัติการ)";
    if (dept.includes("Parts"))
      return "Parts Business Division (ส่วนงานธุรกิจอะไหล่)";
    if (dept.includes("Service") || dept.includes("Cement"))
      return "Technical Support & Operations (ส่วนงานบริการและสนับสนุนเทคนิค)";
    if (dept.includes("Machine") || dept.includes("Power"))
      return "Heavy Machinery & Power Systems (ส่วนงานเครื่องจักรกลและวิศวกรรมพลังงาน)";
    if (
      dept.includes("IT") ||
      dept.includes("Digital") ||
      dept.includes("Data")
    )
      return "Digital Solutions & Information Tech (เทคโนโลยีสารสนเทศและโซลูชันระบบ)";
    if (
      dept.includes("Managing") ||
      dept.includes("Executive") ||
      dept.includes("Planning")
    )
      return "Executive Secretariat & Planning (สำนักบริหารและยุทธศาสตร์องค์กร)";
    return "Human Capital & Treasury Administration (ส่วนงานธุรการ การเงิน และทรัพยากรบุคคล)";
  };

  // Generate logs matching the simulated users in this department
  const localizedLogs = useMemo(() => {
    // Return realistic logs for the selected BU's users
    return deptUsers.slice(0, 15).map((user, idx) => {
      const scale = idx % 2 === 0 ? 1.5 : 0.8;
      const tokVal = Math.round(5000 * scale + idx * 400);
      const reqVal = Math.round(15 * scale + idx * 2);
      return {
        id: `log-${user.email}-${idx}`,
        user: user.name,
        email: user.email,
        title: user.title,
        department: user.department,
        type:
          idx % 3 === 0 ? "Image Gen" : idx % 3 === 1 ? "Voice/Audio" : "Text",
        utilization:
          idx % 3 === 0
            ? "1 image"
            : idx % 3 === 1
              ? "3 mins"
              : `${tokVal.toLocaleString()} tokens`,
        consumption:
          idx % 3 === 0 ? "1,500" : idx % 3 === 1 ? "450" : reqVal.toString(),
        timestamp: user.lastLogin,
      };
    });
  }, [deptUsers]);

  const totalPages = Math.ceil(localizedLogs.length / itemsPerPage);
  const paginatedLogs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return localizedLogs.slice(start, start + itemsPerPage);
  }, [localizedLogs, currentPage, itemsPerPage]);

  return (
    <div className="space-y-10 pb-20">
      {/* Top row showing dynamic summaries */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {globalStats.map((stat, i) => (
          <Card
            key={i}
            className="flex flex-col p-8 bg-white border border-gray-50 shadow-sm hover:shadow-md transition-all group overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-all">
              <stat.icon className="w-20 h-20 rotate-12" />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand-blue/5 flex items-center justify-center text-brand-blue mb-6 border border-brand-blue/5">
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">
                {stat.label}
              </p>
              <p className="text-4xl font-black text-brand-blue leading-none mb-3">
                {stat.value}
              </p>
              <p className="text-[9px] font-bold text-brand-slate opacity-40 uppercase tracking-widest">
                {stat.sub}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Main interactive split workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: interactive 21 BU selector */}
        <div className="lg:col-span-4 bg-white border border-gray-50 card-shadow rounded-[2rem] p-6 space-y-4">
          <div className="flex flex-col gap-2">
            <h3 className="text-md font-black text-brand-blue uppercase tracking-wider">
              Business Units (21)
            </h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              คลิกเพื่อดูกราฟวิเคราะห์ของแต่ละหน่วยงานหลัก
            </p>
          </div>

          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search business unit..."
              value={buSearch}
              onChange={(e) => setBuSearch(e.target.value)}
              className="w-full bg-gray-50 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold focus:ring-1 focus:ring-brand-blue/20 outline-none border-none"
            />
          </div>

          <div className="max-h-[500px] overflow-y-auto pr-1 space-y-1.5 scrollbar-thin">
            {/* "All" Selection Option */}
            {(!buSearch ||
              "all".includes(buSearch.toLowerCase()) ||
              "แสดงทั้งหมด".includes(buSearch.toLowerCase()) ||
              "รวม".includes(buSearch.toLowerCase())) && (
              <button
                onClick={() => {
                  setSelectedBU("ALL");
                  setCurrentPage(1);
                }}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between gap-3 border border-transparent",
                  selectedBU === "ALL"
                    ? "bg-brand-blue text-white shadow-md shadow-brand-blue/15 font-black"
                    : "bg-amber-500/10 hover:bg-amber-500/15 text-brand-blue border-amber-500/20",
                )}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        selectedBU === "ALL" ? "#ffffff" : "#f59e0b",
                    }}
                  />
                  <div className="min-w-0 font-sans">
                    <p className="text-xs font-black truncate leading-tight">
                      All Business Units (แสดงทั้งหมด/รวม BU)
                    </p>
                    <p
                      className={cn(
                        "text-[9px] font-bold uppercase tracking-wider mt-0.5",
                        selectedBU === "ALL"
                          ? "text-white/70"
                          : "text-amber-600/80",
                      )}
                    >
                      Consolidated Corporate Operations
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    "text-[10px] font-black shrink-0",
                    selectedBU === "ALL" ? "text-white" : "text-brand-blue/80",
                  )}
                >
                  {totalCombinedAmount} {buMetric === "tokens" ? "Tkn" : "Req"}
                </span>
              </button>
            )}

            {filteredBUs.map((dept, idx) => {
              const active = dept === selectedBU;
              const meta = buMetrics.find((m) => m.department === dept);
              const totalAmount = meta
                ? buMetric === "tokens"
                  ? `${(meta.tokens / 1000).toFixed(0)}K`
                  : `${meta.requests}`
                : "0";
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedBU(dept);
                    setCurrentPage(1);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between gap-3 border border-transparent",
                    active
                      ? "bg-brand-blue text-white shadow-md shadow-brand-blue/15"
                      : "bg-gray-50/50 hover:bg-gray-50 border-gray-100/50",
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: active ? "#ffffff" : meta?.color,
                      }}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-black truncate leading-tight">
                        {dept}
                      </p>
                      <p
                        className={cn(
                          "text-[9px] font-bold uppercase tracking-wider mt-0.5",
                          active ? "text-white/70" : "text-gray-400",
                        )}
                      >
                        {activeGM &&
                        activeGM.name &&
                        activeGM.departments.includes(dept as any)
                          ? "Supervised"
                          : "General BU"}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-black shrink-0",
                      active ? "text-white" : "text-brand-blue/80",
                    )}
                  >
                    {totalAmount} {buMetric === "tokens" ? "Tkn" : "Req"}
                  </span>
                </button>
              );
            })}
            {filteredBUs.length === 0 && (
              <div className="text-center py-10">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  No Business Units found
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Visual Graph & Governance Hierarchy for Selected BU */}
        <div className="lg:col-span-8 space-y-8">
          {/* Main Visual Graph Card */}
          <Card className="p-8 bg-white border border-gray-50 shadow-sm relative overflow-hidden flex flex-col">
            <div
              className="absolute top-0 left-0 w-full h-1"
              style={{ backgroundColor: activeBUData?.color || "#1e295b" }}
            />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-gray-50">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black shadow-sm shrink-0"
                  style={{ backgroundColor: activeBUData?.color || "#1e295b" }}
                >
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-black text-brand-blue uppercase tracking-wider">
                    {selectedBU}
                  </h3>
                  <p className="text-[10px] font-bold text-gray-400 tracking-wider mt-0.5">
                    {getCorporateDivisionName(selectedBU)}
                  </p>
                </div>
              </div>

              {/* Toggle switch for metric */}
              <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-2xl border border-gray-100 shrink-0">
                <button
                  onClick={() => setBuMetric("tokens")}
                  className={cn(
                    "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all",
                    buMetric === "tokens"
                      ? "bg-white text-brand-blue shadow-sm font-black"
                      : "text-brand-slate/40 hover:text-brand-blue",
                  )}
                >
                  Tokens
                </button>
                <button
                  onClick={() => setBuMetric("requests")}
                  className={cn(
                    "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all",
                    buMetric === "requests"
                      ? "bg-white text-brand-blue shadow-sm font-black"
                      : "text-brand-slate/40 hover:text-brand-blue",
                  )}
                >
                  Requests
                </button>
              </div>
            </div>

            {/* Department mini metrics block */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  Simulated Directory Staff
                </p>
                <p className="text-lg font-black text-brand-blue">
                  {deptUsers.length} Users
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  Active Staff
                </p>
                <p className="text-lg font-black text-green-500">
                  {activeUsersCount} Active
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  Total Token Draw
                </p>
                <p className="text-lg font-black text-brand-blue">
                  {(activeBUData?.tokens).toLocaleString()}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  API Requests Count
                </p>
                <p className="text-lg font-black text-brand-blue">
                  {activeBUData?.requests}
                </p>
              </div>
            </div>

            {/* The Graph of usage for EACH BU */}
            <div className="mb-2">
              <h4 className="text-xs font-black text-brand-blue uppercase tracking-widest mb-1">
                Weekly Utilization Profile
              </h4>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                ปริมาณทราฟฟิกแยกรายวันของฝ่าย {selectedBU} (Weekly trend
                telemetry)
              </p>
            </div>

            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={activeBUData?.trend || []}
                  margin={{ left: 0, right: 10, top: 10, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id={`colorGrad-${selectedBU.replace(/\s+/g, "-")}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor={activeBUData?.color || "#1e295b"}
                        stopOpacity={0.2}
                      />
                      <stop
                        offset="95%"
                        stopColor={activeBUData?.color || "#1e295b"}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="4 4"
                    vertical={false}
                    stroke="#f5f5f5"
                  />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 9, fill: "#64748b", fontWeight: 900 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 9, fill: "#64748b", fontWeight: 900 }}
                    tickFormatter={(v) =>
                      buMetric === "tokens"
                        ? `${(v / 1000).toFixed(0)}K`
                        : `${v}`
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(30,41,91,0.1)",
                      padding: "12px",
                    }}
                    formatter={(v) => [
                      buMetric === "tokens"
                        ? `${(v as number).toLocaleString()} tokens`
                        : `${v} requests`,
                      "Draw",
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={activeBUData?.color || "#1e295b"}
                    strokeWidth={3}
                    fillOpacity={1}
                    fill={`url(#colorGrad-${selectedBU.replace(/\s+/g, "-")})`}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Org structure Supervision & Hierarchy Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Reporting GM Supervision Card */}
            <Card className="p-6 bg-white border border-gray-50 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-brand-yellow/30" />
              <div>
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  Direct Department Supervisor
                </h4>
                <p className="text-xs font-black text-brand-blue uppercase tracking-widest mb-4">
                  หัวหน้าผู้รักษาการและผู้ควบคุมดูแลฝ่าย
                </p>

                {supervisor ? (
                  <div className="flex items-center gap-4 bg-gray-50/50 p-3.5 rounded-2xl border border-gray-100">
                    <div className="w-12 h-12 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-md shrink-0">
                      {supervisor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-black text-brand-blue truncate">
                        {supervisor.name}
                      </p>
                      <p className="text-[9px] font-bold text-amber-500 uppercase tracking-widest mt-0.5">
                        GENERAL MANAGER
                      </p>
                      <p className="text-[9px] font-medium text-gray-400 truncate mt-0.5">
                        {supervisor.email}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4 bg-orange-50/20 p-3.5 rounded-2xl border border-orange-100/50">
                    <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 text-brand-yellow flex items-center justify-center font-black text-md shrink-0">
                      MD
                    </div>
                    <div>
                      <p className="text-xs font-black text-brand-blue">
                        Managing Director Office
                      </p>
                      <p className="text-[9px] font-bold text-brand-yellow uppercase tracking-widest mt-0.5">
                        Immediate Oversight
                      </p>
                      <p className="text-[9px] font-medium text-gray-400">
                        Reports directly to Managing Director
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-wider">
                  Supervised Authority Span
                </span>
                <span className="text-[9px] font-bold text-brand-blue bg-blue-50 px-2 py-0.5 rounded-md">
                  {supervisor
                    ? `${supervisor.departments.length} BUs overseen`
                    : "1 Direct BU"}
                </span>
              </div>
            </Card>

            {/* Ultimate MD Reporting Card */}
            <Card className="p-6 bg-white border border-gray-50 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-teal-300" />
              <div>
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  Ultimate Corporate Authority
                </h4>
                <p className="text-xs font-black text-brand-blue uppercase tracking-widest mb-4">
                  กรรมการผู้จัดการอาวุโสสูงสุดสำนักงานใหญ่
                </p>

                <div className="flex items-center gap-4 bg-gray-50/50 p-3.5 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-teal-500 text-white flex items-center justify-center font-black text-md shrink-0 shadow-sm shadow-teal-500/10">
                    PS
                  </div>
                  <div>
                    <p className="text-xs font-black text-brand-blue">
                      Phornit Srisai
                    </p>
                    <p className="text-[9px] font-bold text-teal-600 uppercase tracking-widest mt-0.5">
                      MANAGING DIRECTOR (MD)
                    </p>
                    <p className="text-[9px] font-medium text-gray-400">
                      phornit.s@metrocat.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-wider">
                  Metropolitain Dealer Scope
                </span>
                <span className="text-[9px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md uppercase tracking-wider text-[8px] font-black">
                  ALL 21 BUs (1,020 STAFF)
                </span>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Localized Usage Logs Table based on Selected BU's simulated users */}
      <Card className="p-0 overflow-hidden bg-white border border-gray-50 shadow-sm">
        <div className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center bg-white border-b border-gray-50 gap-4">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center border border-orange-100 shadow-sm shadow-orange-500/10 shrink-0">
              <List className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h3 className="text-lg font-black text-brand-blue">
                BU Localized Telemetry Logs
              </h3>
              <p className="text-[10px] font-bold text-brand-slate opacity-40 uppercase tracking-widest mt-1">
                Transaction history specifically details for {selectedBU} staff
                members
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Button
              variant="outline"
              className="text-[9px] font-black uppercase tracking-widest h-10 px-6 rounded-xl shrink-0"
            >
              Filter Division
            </Button>
            <Button
              variant="primary"
              className="text-[9px] font-black uppercase tracking-widest h-10 px-6 rounded-xl bg-orange-400 group shrink-0"
            >
              <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-all" />{" "}
              Export Local Archive
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-10 py-5 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  Staff Profile
                </th>
                <th className="px-10 py-5 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  Service Layer
                </th>
                <th className="px-10 py-5 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  Utilization Details
                </th>
                <th className="px-10 py-5 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  Resource Draw
                </th>
                <th className="px-10 py-5 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  Timestamp
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedLogs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-all cursor-pointer group"
                >
                  <td className="px-10 py-6">
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-brand-blue leading-tight">
                        {log.user}
                      </span>
                      <span className="text-[9px] font-medium text-gray-400 mt-0.5">
                        {log.email}
                      </span>
                      <span className="text-[9px] font-bold text-brand-yellow/80 uppercase tracking-widest mt-0.5">
                        {log.title}{" "}
                        {log.department ? `• ${log.department}` : ""}
                      </span>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center opacity-40 group-hover:opacity-100 transition-all border border-gray-100">
                        {log.type === "Text" && (
                          <MessageSquare className="w-3.5 h-3.5 text-brand-blue" />
                        )}
                        {log.type === "Image Gen" && (
                          <ImageIcon className="w-3.5 h-3.5 text-brand-yellow" />
                        )}
                        {log.type === "Voice/Audio" && (
                          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                        )}
                      </div>
                      <span className="text-xs font-black text-brand-blue">
                        {log.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex flex-col">
                      <span className="text-[11px] font-black text-brand-blue">
                        {log.utilization}
                      </span>
                      <div className="w-16 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width:
                              log.type === "Image Gen"
                                ? "100%"
                                : log.type === "Voice/Audio"
                                  ? "40%"
                                  : "75%",
                            backgroundColor: activeBUData?.color || "#feba34",
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-[11px] font-black text-brand-blue">
                      {log.consumption}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-[10px] font-bold text-gray-300 uppercase tracking-tighter">
                      {log.timestamp}
                    </span>
                  </td>
                </tr>
              ))}
              {paginatedLogs.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-10 py-12 text-center text-xs font-bold text-gray-400 uppercase tracking-widest"
                  >
                    No log packets recorded for this Business Unit
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="p-10 flex flex-col md:flex-row justify-between items-center bg-white border-t border-gray-50 gap-6">
            <div className="flex flex-col">
              <span className="text-[11px] font-black text-brand-blue uppercase tracking-widest leading-none mb-2">
                Showing Transactions
              </span>
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                Items {(currentPage - 1) * itemsPerPage + 1} to{" "}
                {Math.min(currentPage * itemsPerPage, localizedLogs.length)} of{" "}
                {localizedLogs.length}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center text-brand-blue hover:bg-gray-50 transition-all disabled:opacity-20 shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="hidden md:flex items-center gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={cn(
                      "w-10 h-10 rounded-xl text-xs font-black transition-all border",
                      currentPage === i + 1
                        ? "bg-brand-blue text-white border-brand-blue shadow-xl shadow-blue-900/20"
                        : "text-brand-blue hover:bg-gray-50 border-gray-50 shadow-sm",
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center text-brand-blue hover:bg-gray-50 transition-all disabled:opacity-20 shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

const SelectAgentsModal = ({
  branch,
  isOpen,
  onClose,
  enabledAgentIds = [],
  onToggleAgent,
  onSelectAll,
  onClearAll,
}: {
  branch: Agent | null;
  isOpen: boolean;
  onClose: () => void;
  enabledAgentIds: string[];
  onToggleAgent: (agentId: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
}) => {
  const [search, setSearch] = useState("");
  if (!branch) return null;

  const filteredAgents = SUMMARY_TABLE_AGENTS.filter((agent) =>
    agent.name.toLowerCase().includes(search.toLowerCase()) ||
    (agent.llm && agent.llm.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-blue/35 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[85vh] border border-gray-100"
          >
            <div className="bg-gradient-to-r from-[#11364d] to-brand-blue p-6 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-xs shrink-0 shadow-inner"
                  style={{ backgroundColor: branch.color }}
                >
                  {branch.icon}
                </div>
                <div>
                  <h3 className="text-base font-black uppercase tracking-wide">
                    {formatBranchName(branch.name)} - สิทธิ์ AI Agents
                  </h3>
                  <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest leading-none mt-1">
                    เลือกเปิดใช้งานเครื่องมือ AI ที่ต้องการอนุญาต
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50/50 shrink-0">
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-slate/40" />
                <input
                  type="text"
                  placeholder="ค้นหาชื่อ Agent หรือรุ่น Model..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-blue/30 leading-none bg-white font-sans"
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onSelectAll}
                  className="flex-1 sm:flex-none text-[10px] font-black uppercase tracking-wider text-brand-blue hover:text-brand-blue/80 border border-brand-blue/20 bg-white px-3 py-2 rounded-lg transition-all cursor-pointer shadow-xs"
                >
                  เปิดทั้งหมด
                </button>
                <button
                  type="button"
                  onClick={onClearAll}
                  className="flex-1 sm:flex-none text-[10px] font-black uppercase tracking-wider text-red-600 hover:text-red-700 border border-red-100 bg-white px-3 py-2 rounded-lg transition-all cursor-pointer shadow-xs"
                >
                  ปิดทั้งหมด
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-3 flex-1 bg-white">
              {filteredAgents.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-xs text-gray-400 font-bold">ไม่พบ Agent ที่ตรงกับคำค้นหาของคุณ</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
                  {filteredAgents.map((agent) => {
                    const isChecked = enabledAgentIds.includes(agent.id);
                    return (
                      <div
                        key={agent.id}
                        onClick={() => onToggleAgent(agent.id)}
                        className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between select-none ${
                          isChecked
                            ? "border-brand-blue/40 bg-brand-blue/5 shadow-xs hover:bg-brand-blue/10"
                            : "border-gray-100 bg-white hover:bg-gray-50/50"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all shrink-0 ${
                            isChecked 
                              ? "bg-brand-blue border-brand-blue text-white" 
                              : "border-gray-300 bg-white"
                          }`}>
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>

                          <div 
                            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-[10px] shrink-0"
                            style={{ backgroundColor: agent.color }}
                          >
                            {agent.icon}
                          </div>

                          <div className="min-w-0">
                            <span className="block text-xs font-black text-[#152A55] truncate">
                              {agent.name}
                            </span>
                            <span className="block text-[8px] font-black text-brand-slate/40 uppercase font-mono tracking-wider mt-0.5">
                              {agent.llm || "Standard Model"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="p-5 border-t border-gray-100 flex justify-end bg-gray-50/70 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl text-[10px] uppercase font-black tracking-widest shrink-0 shadow-lg bg-brand-blue hover:bg-brand-blue/95 text-white cursor-pointer active:scale-95 transition-all"
              >
                บันทึกการตั้งค่า
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const AdminView = ({
  users = [],
  onEditPermissions,
  onRegisteredUser,
  deptAgentCounts = {},
  onUpdateDeptQuota,
  deptEnabledAgents = {},
  onUpdateDeptEnabledAgents,
}: {
  users?: User[];
  onEditPermissions: (u: User) => void;
  onRegisteredUser?: (newUser: User) => void;
  deptAgentCounts?: Record<string, number>;
  onUpdateDeptQuota: (deptName: string, newQuota: number) => void;
  deptEnabledAgents?: Record<string, string[]>;
  onUpdateDeptEnabledAgents: (deptName: string, enabledAgentIds: string[]) => void;
}) => {
  const [activeAdminTab, setActiveAdminTab] = useState<"users" | "departments">("users");
  const [selectingAgentsBranch, setSelectingAgentsBranch] = useState<Agent | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<"ALL" | "ADMIN" | "USER">("ALL");
  const [deptFilter, setDeptFilter] = useState<string>("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  // New user registration fields
  const [newRegName, setNewRegName] = useState("");
  const [newRegEmail, setNewRegEmail] = useState("");
  const [newRegRole, setNewRegRole] = useState<"USER" | "ADMIN">("USER");
  const [newRegDept, setNewRegDept] = useState<string>(DEPARTMENTS[0]);
  const [newRegTitle, setNewRegTitle] = useState("Staff Engineer");

  const itemsPerPage = 20;

  // Filtered users
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.title.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRole = roleFilter === "ALL" || user.role === roleFilter;
      const matchesDept =
        deptFilter === "ALL" || user.department === deptFilter;

      return matchesSearch && matchesRole && matchesDept;
    });
  }, [users, searchTerm, roleFilter, deptFilter]);

  // Pagination bounds
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage, itemsPerPage]);

  // Adjust page if limits overflow
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const handleRegisterUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRegName || !newRegEmail) return;

    const newUser: User = {
      name: newRegName,
      email: newRegEmail.toLowerCase(),
      role: newRegRole,
      status: "Active",
      lastLogin: "Just Registered",
      title: newRegTitle,
      department: newRegDept as any,
    };

    if (onRegisteredUser) {
      onRegisteredUser(newUser);
    }

    // Reset fields
    setNewRegName("");
    setNewRegEmail("");
    setNewRegRole("USER");
    setNewRegTitle("Staff Engineer");
    setIsRegisterOpen(false);
  };

  const activeAdminsCount = useMemo(
    () => users.filter((u) => u.role === "ADMIN").length,
    [users],
  );

  return (
    <div className="space-y-8">
      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex items-center gap-6 p-8 bg-white border border-gray-50 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-brand-blue" />
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-brand-blue border border-gray-100">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-3xl font-black text-brand-blue leading-none mb-2">
              {users.length.toLocaleString()}
            </p>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Global Simulated Directory
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-6 p-8 bg-white border border-gray-50 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-brand-yellow" />
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-brand-yellow border border-gray-100">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <p className="text-3xl font-black text-brand-blue leading-none mb-2">
              {activeAdminsCount}
            </p>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Privileged Administrator Roles
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-6 p-8 bg-white border border-gray-50 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-teal-400" />
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-teal-400 border border-gray-100">
            <LayoutGrid className="w-8 h-8" />
          </div>
          <div>
            <p className="text-3xl font-black text-brand-blue leading-none mb-2">
              21
            </p>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Active Business Units (BAs)
            </p>
          </div>
        </Card>
      </div>

      {/* Modern Sliding Tab Selector */}
      <div className="flex bg-gray-100/85 backdrop-blur-md rounded-2xl p-1.5 gap-1.5 max-w-md border border-gray-100 shadow-xs shrink-0 font-sans">
        <button
          onClick={() => {
            setActiveAdminTab("users");
            setCurrentPage(1);
          }}
          className={cn(
            "flex-1 py-3 px-4 rounded-xl text-xs font-black tracking-wider uppercase transition-all cursor-pointer flex items-center justify-center gap-2",
            activeAdminTab === "users"
              ? "bg-white text-brand-blue shadow-lg shadow-blue-950/5 border border-gray-100 font-extrabold"
              : "text-brand-slate hover:text-brand-blue font-bold opacity-75"
          )}
        >
          <Users className="w-3.5 h-3.5" />
          <span>User Directory</span>
        </button>
        <button
          onClick={() => setActiveAdminTab("departments")}
          className={cn(
            "flex-1 py-3 px-4 rounded-xl text-xs font-black tracking-wider uppercase transition-all cursor-pointer flex items-center justify-center gap-2",
            activeAdminTab === "departments"
              ? "bg-white text-brand-blue shadow-lg shadow-blue-950/5 border border-gray-100 font-extrabold"
              : "text-brand-slate hover:text-brand-blue font-bold opacity-75"
          )}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Department Quotas</span>
        </button>
      </div>

      {activeAdminTab === "users" ? (
        /* Directory Filtering and table actions */
        <Card className="p-0 overflow-hidden bg-white border border-gray-50 shadow-sm">
        {/* Interactive Filtering Row */}
        <div className="p-6 border-b border-gray-50 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 bg-white">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            {/* General Term Search */}
            <div className="relative min-w-[200px] flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search directory by name, email, title..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-gray-50 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold focus:ring-1 focus:ring-brand-blue/20 outline-none border-none"
              />
            </div>

            {/* Role Filter Selector */}
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="bg-gray-50 border border-transparent rounded-xl px-3 py-2 text-xs font-semibold text-brand-blue focus:ring-1 focus:ring-brand-blue/20 outline-none cursor-pointer"
            >
              <option value="ALL">All Roles</option>
              <option value="ADMIN">ADMIN</option>
              <option value="USER">USER</option>
            </select>

            {/* Business Unit Selector */}
            <select
              value={deptFilter}
              onChange={(e) => {
                setDeptFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-gray-50 border border-transparent rounded-xl px-3 py-2 text-xs font-semibold text-brand-blue max-w-[240px] focus:ring-1 focus:ring-brand-blue/20 outline-none cursor-pointer"
            >
              <option value="ALL">All Departments (21)</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>

            {(searchTerm || roleFilter !== "ALL" || deptFilter !== "ALL") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setRoleFilter("ALL");
                  setDeptFilter("ALL");
                  setCurrentPage(1);
                }}
                className="text-[10px] font-black text-brand-yellow hover:underline cursor-pointer uppercase tracking-widest pl-2"
              >
                Clear Filters
              </button>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setRoleFilter("ALL");
                setDeptFilter("ALL");
                setCurrentPage(1);
              }}
              className="h-10 px-3 hover:bg-gray-50 border-gray-100 shrink-0"
              title="Reset Table"
            >
              <RefreshCcw className="w-4 h-4 text-brand-blue" />
            </Button>
            <Button
              variant="primary"
              onClick={() => setIsRegisterOpen(true)}
              className="h-10 rounded-xl px-6 text-xs font-black uppercase tracking-widest bg-brand-blue text-white hover:bg-brand-blue/90 font-black shrink-0"
            >
              <Plus className="w-4 h-4 mr-1 inline" /> Register User
            </Button>
          </div>
        </div>

        {/* Directory Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-4.5 text-[9px] font-black text-gray-400 uppercase tracking-widest pl-10">
                  User Profile / Info
                </th>
                <th className="px-8 py-4.5 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                  Strategic Business Unit
                </th>
                <th className="px-8 py-4.5 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                  Security Role
                </th>
                <th className="px-8 py-4.5 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                  Account Status
                </th>
                <th className="px-8 py-4.5 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                  Last Access Sequence
                </th>
                <th className="px-8 py-4.5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right pr-10">
                  Administrative Control
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((user) => (
                <tr
                  key={user.email}
                  className="border-b border-gray-50 hover:bg-gray-50/50 transition-all cursor-pointer group"
                  onClick={() => onEditPermissions(user)}
                >
                  <td className="px-8 py-4 pl-10">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-xs shadow-sm capitalize shrink-0">
                        {user.name
                          .split(" ")
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-black text-brand-blue leading-tight mb-1 truncate">
                          {user.name}
                        </p>
                        <p className="text-[10px] font-semibold text-gray-400 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex flex-col min-w-[150px]">
                      <span className="text-[11px] font-black text-brand-blue leading-tight truncate">
                        {user.department}
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-tight truncate">
                        {user.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span
                      className={cn(
                        "text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider",
                        user.role === "ADMIN"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800",
                      )}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-1.5">
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full",
                          user.status === "Active"
                            ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
                            : "bg-gray-300",
                        )}
                      />
                      <span
                        className={cn(
                          "text-[10px] font-bold",
                          user.status === "Active"
                            ? "text-green-500"
                            : "text-gray-400",
                        )}
                      >
                        {user.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className="text-[10px] font-bold text-gray-400 opacity-80 uppercase tracking-wide">
                      {user.lastLogin}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-right pr-10">
                    <Button
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditPermissions(user);
                      }}
                      className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border-gray-200 text-brand-blue hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all"
                    >
                      Audit Access
                    </Button>
                  </td>
                </tr>
              ))}
              {paginatedUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-10 py-16 text-center text-xs font-bold text-gray-400 uppercase tracking-widest"
                  >
                    No simulated users matching search criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Directory Pagination row */}
        <div className="p-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-brand-blue uppercase tracking-widest mb-1.5">
              Simulated User Matrix
            </span>
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider leading-none">
              Page {currentPage} of {totalPages} (Viewing{" "}
              {(currentPage - 1) * itemsPerPage + 1} -{" "}
              {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}{" "}
              filtered users)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center text-brand-blue hover:bg-gray-50 transition-all disabled:opacity-20 shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Pagination Indices limits */}
            <div className="hidden md:flex items-center gap-1.5">
              {Array.from({ length: Math.min(5, totalPages) }).map((_, idx) => {
                // Sliding window index logic around current page
                let targetPage = idx + 1;
                if (currentPage > 3 && totalPages > 5) {
                  if (currentPage + 2 <= totalPages) {
                    targetPage = currentPage - 2 + idx;
                  } else {
                    targetPage = totalPages - 4 + idx;
                  }
                }
                return (
                  <button
                    key={targetPage}
                    onClick={() => setCurrentPage(targetPage)}
                    className={cn(
                      "w-9 h-9 rounded-xl text-xs font-black transition-all border",
                      currentPage === targetPage
                        ? "bg-brand-blue text-white border-brand-blue shadow-lg shadow-blue-900/15"
                        : "text-brand-blue hover:bg-gray-50 border-gray-50 shadow-sm",
                    )}
                  >
                    {targetPage}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center text-brand-blue hover:bg-gray-50 transition-all disabled:opacity-20 shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Card>
      ) : (
        <div className="space-y-6">
          {/* Informational Policy Banner Card */}
          <Card className="p-8 bg-gradient-to-r from-brand-blue to-blue-950 border-none text-white relative overflow-hidden rounded-[2rem] shadow-xl">
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="bg-brand-yellow text-brand-blue text-[9px] font-black uppercase px-2.5 py-1 rounded-full tracking-widest font-mono">
                  SBU Agent Allocation Control
                </span>
                <h3 className="text-xl font-bold tracking-tight mt-3 mb-1">
                  การตั้งค่าโควตาและสิทธิ์เข้าใช้งานหน่วยงาน (SBU Agent Quota Configurations)
                </h3>
                <p className="text-xs text-white/70 max-w-2xl font-medium leading-relaxed font-sans">
                  ผู้ดูแลระบบสามารถปรับแต่งจำนวน Agent สูงสุด (จาก 19 ตัวหลักของระบบ) ที่บุคลากรในแต่ละหน่วยงานย่อยสามารถมองเห็นและเรียกใช้งานได้ทันที มีการตรวจสอบสิทธิ์ความปลอดภัยในระดับโครงสร้างองค์กร
                </p>
              </div>
              <div className="bg-white/10 shrink-0 border border-white/15 px-4 py-3 rounded-2xl flex items-center gap-3">
                <Sliders className="w-5 h-5 text-brand-yellow shrink-0" />
                <span className="text-xs font-bold font-mono">System Engine Live</span>
              </div>
            </div>
          </Card>

          {/* Department Quota List Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AGENTS.map((branch) => {
              const currentQuota = deptAgentCounts[branch.name] ?? 19;
              return (
                <div 
                  key={branch.id}
                  className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
                >
                  <div>
                    {/* Top Accent Strip */}
                    <div 
                      className="absolute top-0 left-0 w-full h-1" 
                      style={{ backgroundColor: branch.color }}
                    />
                    
                    {/* SBU Badge */}
                    <div className="flex items-center gap-3 mb-4">
                      <div 
                        className="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-white text-xs shadow-sm font-sans shrink-0 animate-fade-in"
                        style={{ backgroundColor: branch.color }}
                      >
                        {branch.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[9px] font-black uppercase text-brand-slate opacity-40 font-mono tracking-wider">Strategic SBU</div>
                        <h4 className="text-xs font-black text-brand-blue truncate" title={formatBranchName(branch.name)}>
                          {formatBranchName(branch.name)}
                        </h4>
                      </div>
                    </div>

                    <p className="text-[10px] text-brand-slate font-bold leading-relaxed mb-6 h-12 overflow-y-auto pr-1">
                      {branch.description}
                    </p>
                  </div>

                  {/* Quota Interaction Panel */}
                  <div className="border-t border-gray-50 pt-5 space-y-4">
                    <div className="flex justify-between items-center bg-gray-50/80 rounded-2xl px-4 py-3">
                      <span className="text-[10px] font-black uppercase text-brand-slate tracking-widest font-mono">Agents Quota</span>
                      <div className="flex items-center gap-1">
                        <span className="text-xl font-black font-mono text-brand-blue">{currentQuota}</span>
                        <span className="text-[9px] font-bold text-gray-400">/ 19</span>
                      </div>
                    </div>

                    {/* SELECT AGENTS BUTTON - User requested feature */}
                    <button
                      type="button"
                      onClick={() => setSelectingAgentsBranch(branch)}
                      className="w-full py-2.5 px-3.5 rounded-xl border border-brand-blue/20 bg-brand-blue/5 hover:bg-brand-blue/10 hover:border-brand-blue/45 text-brand-blue transition-all duration-200 text-[11px] font-black flex items-center justify-between cursor-pointer group shadow-xs hover:shadow-sm active:scale-98"
                    >
                      <span className="flex items-center gap-2">
                        <Sliders className="w-3.5 h-3.5 text-brand-blue group-hover:rotate-45 transition-transform duration-300" />
                        <span className="tracking-wider uppercase font-sans">Request / จัดการสิทธิ์</span>
                      </span>
                      <span className="bg-brand-blue/15 text-brand-blue border border-brand-blue/10 px-2.5 py-0.5 rounded-lg text-[10px] font-black font-mono">
                        {(deptEnabledAgents[branch.name] ?? SUMMARY_TABLE_AGENTS.map(a => a.id)).length} / 19
                      </span>
                    </button>

                    {/* Stepper controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onUpdateDeptQuota(branch.name, Math.max(1, currentQuota - 1))}
                        disabled={currentQuota <= 1}
                        className="flex-1 py-2.5 rounded-xl border border-gray-100 text-brand-blue hover:bg-gray-50 active:scale-95 transition-all text-xs font-black tracking-widest uppercase disabled:opacity-30 cursor-pointer text-center select-none"
                      >
                        - Reduce
                      </button>
                      <button
                        onClick={() => onUpdateDeptQuota(branch.name, Math.min(19, currentQuota + 1))}
                        disabled={currentQuota >= 19}
                        className="flex-1 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blue/95 border border-brand-blue text-white active:scale-95 transition-all text-xs font-black tracking-widest uppercase disabled:opacity-30 cursor-pointer text-center select-none"
                      >
                        + Increase
                      </button>
                    </div>

                    {/* Progress Bar Visualizer */}
                    <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full transition-all duration-300"
                        style={{ 
                          width: `${(currentQuota / 19) * 100}%`,
                          backgroundColor: branch.color
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <SelectAgentsModal
        branch={selectingAgentsBranch}
        isOpen={!!selectingAgentsBranch}
        onClose={() => setSelectingAgentsBranch(null)}
        enabledAgentIds={selectingAgentsBranch ? (deptEnabledAgents[selectingAgentsBranch.name] ?? SUMMARY_TABLE_AGENTS.map(a => a.id)) : []}
        onToggleAgent={(agentId) => {
          if (selectingAgentsBranch) {
            const currentSelected = deptEnabledAgents[selectingAgentsBranch.name] ?? SUMMARY_TABLE_AGENTS.map(a => a.id);
            const nextSelected = currentSelected.includes(agentId)
              ? currentSelected.filter(id => id !== agentId)
              : [...currentSelected, agentId];
            onUpdateDeptEnabledAgents(selectingAgentsBranch.name, nextSelected);
          }
        }}
        onSelectAll={() => {
          if (selectingAgentsBranch) {
            onUpdateDeptEnabledAgents(selectingAgentsBranch.name, SUMMARY_TABLE_AGENTS.map(a => a.id));
          }
        }}
        onClearAll={() => {
          if (selectingAgentsBranch) {
            onUpdateDeptEnabledAgents(selectingAgentsBranch.name, []);
          }
        }}
      />

      {/* Slide-over Form / Overlay Drawer for User Registration */}
      {isRegisterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsRegisterOpen(false)}
          />

          <div className="relative w-full max-w-md bg-white h-screen shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-gray-50">
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-base font-black text-brand-blue uppercase tracking-wider">
                    Register Mock User
                  </h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                    เพิ่มพนักงานใหม่เข้าสู่ฐานข้อมูลจำลอง
                  </p>
                </div>
                <button
                  onClick={() => setIsRegisterOpen(false)}
                  className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 hover:text-brand-blue"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleRegisterUserSubmit} className="space-y-5">
                <div>
                  <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                    Full Name (English)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Somchai Devcat"
                    value={newRegName}
                    onChange={(e) => setNewRegName(e.target.value)}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 text-xs font-semibold focus:ring-1 focus:ring-brand-blue/30 border-transparent outline-none border"
                  />
                </div>

                <div>
                  <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1 font-black">
                    Corporate Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. somchai.dev@metrocat.com"
                    value={newRegEmail}
                    onChange={(e) => setNewRegEmail(e.target.value)}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 text-xs font-semibold focus:ring-1 focus:ring-brand-blue/30 border-transparent outline-none border"
                  />
                </div>

                <div>
                  <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1 font-black">
                    Designated Security Role
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setNewRegRole("USER")}
                      className={cn(
                        "flex-1 py-3 text-center rounded-xl text-xs font-black uppercase tracking-wider border transition-all",
                        newRegRole === "USER"
                          ? "bg-brand-blue text-white border-brand-blue shadow-md"
                          : "bg-gray-50 text-gray-400 border-transparent",
                      )}
                    >
                      General USER
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewRegRole("ADMIN")}
                      className={cn(
                        "flex-1 py-3 text-center rounded-xl text-xs font-black uppercase tracking-wider border transition-all",
                        newRegRole === "ADMIN"
                          ? "bg-amber-500 text-white border-amber-500 shadow-md"
                          : "bg-gray-50 text-gray-400 border-transparent",
                      )}
                    >
                      ADMIN Privilege
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1 font-black">
                    Business Unit Department
                  </label>
                  <select
                    value={newRegDept}
                    onChange={(e) => setNewRegDept(e.target.value)}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 text-xs font-semibold focus:ring-1 focus:ring-brand-blue/30 border-transparent outline-none cursor-pointer border"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1 font-black">
                    Functional Corporate Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Officer, GM, MD, etc."
                    value={newRegTitle}
                    onChange={(e) => setNewRegTitle(e.target.value)}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 text-xs font-semibold focus:ring-1 focus:ring-brand-blue/30 border-transparent outline-none border"
                  />
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full py-3.5 rounded-xl uppercase tracking-widest font-black text-xs bg-brand-blue text-white hover:bg-brand-blue/90 shadow-lg shadow-blue-500/10 transition-all font-black"
                  >
                    Register Simulated Profile
                  </Button>
                </div>
              </form>
            </div>

            <div className="p-8 bg-gray-50/50 border-t border-gray-100">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest text-center">
                Profile is immediately linked into overall metrics & access
                gates
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const MediaView = () => {
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);

  return (
    <div className="space-y-8">
      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search corporate assets, generated images, reports..."
          className="w-full bg-white border border-gray-100 rounded-[1.5rem] py-6 pl-16 pr-6 text-sm font-medium shadow-sm outline-none focus:ring-2 focus:ring-brand-blue"
        />
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-3">
          <Button
            variant="outline"
            className="h-11 px-6 rounded-xl text-[10px] font-black uppercase tracking-widest border-gray-100 bg-white"
          >
            <Plus className="w-3.5 h-3.5 mr-2" /> Upload Asset
          </Button>
          <div className="w-[1px] h-6 bg-gray-100 mx-2" />
          <Button variant="ghost" className="p-2 h-10 w-10 text-brand-blue">
            <LayoutGrid className="w-4 h-4" />
          </Button>
          <Button variant="ghost" className="p-2 h-10 w-10 text-gray-300">
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-8">
        {MEDIA_ASSETS.map((asset) => (
          <Card
            key={asset.id}
            className="p-0 overflow-hidden group border border-gray-50 bg-white hover:border-brand-blue/10 transition-all flex flex-col"
          >
            <div className="aspect-square bg-gray-50 relative flex items-center justify-center overflow-hidden">
              {asset.imageUrl ? (
                <img
                  src={asset.imageUrl}
                  alt={asset.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                />
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <FileText className="w-16 h-16 text-brand-slate/10" />
                  <span className="text-[10px] font-black text-gray-300 tracking-[0.2em]">
                    {asset.type}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-brand-blue/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-6">
                <div className="flex gap-4">
                  <button
                    onClick={() => setSelectedAsset(asset)}
                    className="w-12 h-12 rounded-2xl bg-white text-brand-blue flex items-center justify-center shadow-2xl hover:scale-110 transition-all active:scale-95"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="w-12 h-12 rounded-2xl bg-brand-yellow text-brand-blue flex items-center justify-center shadow-2xl hover:scale-110 transition-all active:scale-95">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-[10px] font-black text-white uppercase tracking-widest opacity-80">
                  Click to preview details
                </p>
              </div>
            </div>
            <div className="p-6 bg-white flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[8px] font-black bg-brand-blue/5 text-brand-blue px-2.5 py-1 rounded-lg tracking-widest uppercase border border-brand-blue/10">
                  {asset.type}
                </span>
                <span className="text-[9px] font-bold text-gray-300 uppercase tracking-tighter">
                  {asset.date}
                </span>
              </div>
              <h4 className="text-sm font-black text-brand-blue line-clamp-1">
                {asset.title}
              </h4>
              <p className="text-[10px] font-bold text-brand-slate opacity-40 mt-1 leading-relaxed">
                Corporate Resource Instance
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Asset Preview Modal */}
      <AnimatePresence>
        {selectedAsset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAsset(null)}
              className="absolute inset-0 bg-brand-blue/40 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="w-full max-w-6xl bg-white rounded-[3rem] shadow-2xl relative z-10 overflow-hidden flex h-[80vh]"
            >
              <div className="flex-1 bg-gray-50 flex items-center justify-center p-10 overflow-hidden">
                {selectedAsset.imageUrl ? (
                  <img
                    src={selectedAsset.imageUrl}
                    alt={selectedAsset.title}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl shadow-black/20"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-6">
                    <FileText className="w-32 h-32 text-brand-slate/10" />
                    <p className="text-lg font-black text-brand-slate/40 uppercase tracking-widest">
                      Preview unavailable
                    </p>
                  </div>
                )}
              </div>
              <div className="w-[400px] border-l border-gray-100 flex flex-col p-12">
                <button
                  onClick={() => setSelectedAsset(null)}
                  className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-all mb-10 self-end"
                >
                  <X className="w-6 h-6 text-brand-blue" />
                </button>
                <div className="mb-10">
                  <span className="text-[10px] font-black text-brand-blue bg-brand-blue/5 border border-brand-blue/10 px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 inline-block">
                    {selectedAsset.type} Instance
                  </span>
                  <h3 className="text-3xl font-black text-brand-blue leading-tight mb-4">
                    {selectedAsset.title}
                  </h3>
                  <p className="text-sm font-bold text-brand-slate leading-relaxed opacity-60">
                    This asset was generated or uploaded to the corporate
                    library on {selectedAsset.date} for departmental use.
                  </p>
                </div>
                <div className="space-y-6 flex-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                      <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5 leading-none">
                        Security Level
                      </p>
                      <p className="text-xs font-black text-brand-blue leading-none">
                        Standard Internal
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                      <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5 leading-none">
                        Asset ID
                      </p>
                      <p className="text-xs font-black text-brand-blue leading-none">
                        #AR-{selectedAsset.id.padStart(4, "0")}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-auto space-y-4">
                  <Button
                    variant="primary"
                    className="w-full py-5 rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-2xl shadow-blue-900/10"
                  >
                    <Download className="w-4 h-4 mr-3" /> Download Asset
                  </Button>
                  <button className="w-full py-5 rounded-2xl text-[11px] font-black text-brand-blue uppercase tracking-widest border border-gray-100 hover:bg-gray-50 transition-all">
                    Add to Collection
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ConfirmRequestModal = ({
  agent,
  isOpen,
  onClose,
  onConfirm,
  isActive = false,
}: {
  agent: Agent | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isActive?: boolean;
}) => {
  if (!agent) return null;
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-blue/20 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-sm bg-white rounded-[2.5rem] p-10 shadow-2xl relative z-10 text-center"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-gray-300 hover:bg-gray-50 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-20 h-20 rounded-full bg-brand-yellow/10 flex items-center justify-center mx-auto mb-8 border border-brand-yellow/20">
              <div className="w-10 h-10 rounded-full border-2 border-brand-yellow flex items-center justify-center">
                <span className="text-2xl font-black text-brand-yellow">!</span>
              </div>
            </div>
            <h3 className="text-xl font-black text-brand-blue mb-4">
              {isActive ? "Confirm Start" : "Confirm Request"}
            </h3>
            <p className="text-[13px] font-bold text-brand-slate opacity-60 mb-10 leading-relaxed">
              {isActive ? (
                <>
                  ยืนยันที่จะเริ่มต้นใช้งาน{" "}
                  <span className="text-brand-blue font-black">"{agent.name}"</span>{" "}
                  หรือไม่?
                </>
              ) : (
                <>
                  ยืนยันที่จะส่งคำขอใช้บริการ{" "}
                  <span className="text-brand-blue font-black">"{agent.name}"</span>{" "}
                  หรือไม่?
                </>
              )}
            </p>
            <div className="space-y-4">
              <button
                onClick={onConfirm}
                className="w-full py-4 rounded-xl text-[11px] font-black bg-brand-yellow text-brand-blue uppercase tracking-widest shadow-lg shadow-brand-yellow/20 hover:shadow-brand-yellow/40 transition-all active:scale-95"
              >
                {isActive ? "Start" : "Confirm Request"}
              </button>
              <button
                onClick={onClose}
                className="w-full py-4 rounded-xl text-[11px] font-black text-brand-slate uppercase tracking-widest bg-gray-50 hover:bg-gray-100 transition-all"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const AGENT_GUIDES: Record<string, {
  purpose: string;
  inputs: string;
  howToUse: string;
  examplePrompt: string;
  tips: string[];
}> = {
  "1": {
    purpose: "ค้นหาและสอบถามกฎระเบียบ สวัสดิการ วันลา หรือนโยบายบริษัทภายใน เพื่อความสะดวกโดยไม่ต้องรื้อหาเอกสารในตู้หรือแชร์ไดรฟ์ของแผนก",
    inputs: "คีย์เวิร์ดคำค้น หรือข้อมูลอ้างอิงสวัสดิการของหน่วยงาน เช่น อัปโหลดไฟล์คู่มือพนักงาน เพื่อขุดค้นข้อมูลที่มีปริมาณมากได้แม่นยำที่สุด",
    howToUse: "หลังเข้าสู่ห้องแชท ให้ระบุหัวข้อสวัสดิการ หรืออัปโหลดเอกสารนโยบายของแผนก จากนั้นป้อนคำถามเด่นที่อยากให้ถอดรายละเอียด",
    examplePrompt: "สวัสดิการของบริษัทมีอะไรบ้าง",
    tips: [
      "บอกประเภทพนักงาน เช่น 'พนักงานพ้นทดลองงาน' เพื่อให้ AI ตอบได้แม่นยำยิ่งขึ้น",
      "มีระบบอ้างอิงสรุปสไลด์ ช่วยสแกนประเด็นขัดข้องตามดุลภาพได้อย่างรอบด้าน"
    ]
  },
  "2": {
    purpose: "ร่างนโยบายองค์กร เอกสารมาตรการ แผนควบควบคุมความเสี่ยง หรือแบบประเมินวินัยให้สุภาพ เรียบร้อย รัดกุม สอดคล้องกฎหมายความปลอดภัย",
    inputs: "โครงร่างข้อกำหนด ประเด็นหลักที่ต้องการควบคุม หรือมาตรฐานสากลที่ฝ่ายบริหารต้องการให้พนักงานยึดมั่น",
    howToUse: "ระบุกรอบเป้าหมายที่ต้องการให้ระเบียบครอบคลุม แผนกพยาน และหัวข้อย่อย ระบบจะรวบรวมเนื้อหาและคำเตือนเป็นฉบับร่างอย่างเป็นขั้นตอน",
    examplePrompt: "ช่วยเขียนร่างนโยบายการรักษาความปลอดภัยข้อมูลพนักงานฉบับย่อ (Data Retention Policy) ให้สอดคล้องตามเกณฑ์ PDPA และ ISO 27001",
    tips: [
      "ระบุระดับความตึงเครียดหรือโทษทางวินัยหากพนักงานละเมิด เพื่อให้เนื้อหาสมบูรณ์",
      "สามารถสั่งแก้ไขปรับเพิ่มสัดส่วนวรรคเฉพาะ สำหรับกรณีทดลองงานได้ตามใจชอบ"
    ]
  },
  "3": {
    purpose: "วิเคราะห์ ตรวจสอบคัดกรอง และประเมินความมั่นคงทางการเงินและกฎหมายของคู่ค้ารายใหม่ (Vendor Assessment) เพื่อป้องกันความเสี่ยงในการทำสัญญาจ้าง",
    inputs: "เลขประจำตัวผู้เสียภาษี 13 หลัก หรือ ชื่อบริษัทนิติบุคคลที่ประสงค์จะจัดจ้างคู่สัญญา",
    howToUse: "ป้อนข้อมูลจดทะเบียนหรืออัปโหลดผลงานผลประเมินของ Vendor ที่ต้องการประเมิน ระบบจะร่วมดึงข้อมูลมานำเสนอพร้อมสรุปจุดดีและไฟแดงเตือนที่ควรเฝ้าระวัง",
    examplePrompt: "ช่วยประเมินความเสี่ยงและโครงขีดจำกัดงบดุลของ บริษัท โลจิสติกส์ไทยแลนด์ จำกัด จากประวัติล่าสุด เพื่อดูว่าเสถียรพอที่จะทำสัญญาระยะยาว 5 ปีหรือไม่",
    tips: [
      "ตรวจสอบสัดส่วนทุนจดทะเบียนและสัดส่วนหนี้สินรวมก่อน เพื่อเข้าใจกำลังขับเคลื่อน",
      "คัดลอกกราฟและคำตอบไปคุยในบอร์ดจัดซื้อจัดจ้างได้ทันที"
    ]
  },
  "4": {
    purpose: "ร่างแนวคิดโครงสร้างเลย์เอาท์หน้าจอแบบร่าง (Wireframe UI & UX) และองค์ประกอบหน้าเว็บให้ถูกต้องตามเกณฑ์ CI และสไตล์แบรนด์อ้างอิงองค์กร",
    inputs: "วัตถุประสงค์ของเว็บไซต์ สรุปปุ่มฟลักซ์ สัดส่วนเป้าหมาย และระบบการเข้าทำงานที่ต้องการจำลอง",
    howToUse: "เขียนระบุหน้าเพจที่ต้องการร่าง รายการแดชบอร์ดที่จำเป็น และสีหลัก CI ระบบจะร่างเป็นบล็อกดีไซน์ แนวพิกัดปุ่ม และส่วนการนำเสนอบนเพจ",
    examplePrompt: "ออกแบบหน้าแสดงผลสรุปตารางรายงวดประเมินผลผลิตพนักงาน โดยต้องการ 4 การ์ดสรุปด้านบน 1 ตารางใหญ่ด้านล่าง คุมโทนสีประจำองค์กร",
    tips: [
      "ระบุแนวฟีดให้เรียบง่ายลดขยะสีสายตา เพื่อให้ผู้ใช้คีย์ข้อมูลสะดวกที่สุด",
      "แนะนำความกว้างของการ์ดเป็นเปอร์เซ็นต์ เพื่อการนำไปพัฒนาต่อแบบ Responsive CSS"
    ]
  },
  "5": {
    purpose: "สรุปสาระการประชุมทางธุรกิจ ประเด็นโต้เถียงหลัก มติยินยอม และมอบหมายหน้าที่ความรับผิดชอบหลังจบการประชุมเพื่อความเข้าสอดคล้องกัน",
    inputs: "ข้อความถอดเสียงประชุมความยาวดิบ ไฟล์โน้ตยัดประเด็นสั้น หรือภาพถ่ายกระดานระดมสมองของแผนก",
    howToUse: "วางข้อความถอดความดิบลงในกะบะอินพุต กำหนดรูปแบบความยาวที่อยากสรุป (สั้น/ละเอียด) และระบุกลุ่มผู้มีอำนาจเพื่อความสะดวกต่อการอ่าน",
    examplePrompt: "สรุปบันทึกการคุยระดมสมองเรื่องแนวทางแก้ไขปัญหาเครื่องกลพังซ้ำซากนี้ แยกเป็นปัญหารากเหง้า มติแก้ไขด่วน และผู้ดูแลรับผิดชอบ",
    tips: [
      "ระบุวันที่และวันครบกำหนดเพื่อกำกับการสรุปของ AI ให้ระบุกรณีงานส่งได้เด่นชัด",
      "เลือกใช้โทนเน้นกระชับ หากต้องการนำรายละเอียดส่งต่อกลุ่มผู้ถือหุ้นผู้บริหาร"
    ]
  },
  "6": {
    purpose: "ช่วยเหลือ ต้อนรับพนักงานใหม่ และเป็นระบบอัจฉริยะไขข้อข้องใจด้านการปฏิบัติงานและการปฏิบัติตัวในวันเริ่มงานแรกๆ อย่างโปร่งใสและเป็นมิตร",
    inputs: "สอบถามจุดสงสัยในทิศทางอาชีพ แผนก สิทธิรักษาพยาบาล สิทธิเบิกคอมพิวเตอร์ หรือแนวปฏิบัติด้านจิตสำนึกองค์กร",
    howToUse: "พนักงานใหม่พิมพ์ถามปัญหา หรือเลือกหัวข้อเรื่องที่มักจะสับสน เช่น ระบบเบิกค่าเดินทาง ลำดับตำแหน่ง เพื่อรับคำชี้แจงที่เข้าใจง่าย",
    examplePrompt: "การบันทึกชั่วโมงรอบทำงานสำหรับพนักงานขายหน้าเคาน์เตอร์ ต้องทำผ่านแอปพลิเคชันใดในสัปดาห์แรกถัดไป และเบิกสวัสดิการอาหารที่ไหน?",
    tips: [
      "สามารถขอคำปรึกษาเกี่ยวกับขั้นตอน 'ประเมินทดลองงาน 120 วันแรก' เพื่อเตรียมความพร้อม",
      "พนักงานเก่าก็สามารถมาสแกนอ่านขั้นตอนเมื่อมีการสับสัญชาติเปลี่ยนแผนกได้ดี"
    ]
  },
  "7": {
    purpose: "กรอง สอบถามปัญหา และคัดเลเวลระบุประเภทปัญหาแจ้งซ่อมไอทีเบื้องต้น เพื่อลดภาระและจัดคิวส่งเรื่องให้ทีมงาน Technical Helpdesk ประมวลต่อได้รวดเร็ว",
    inputs: "อธิบายอาการเจ็บป่วยของเครื่องคอมพิวเตอร์ โปรแกรมค้าง ไฟล์เปิดไม่ได้ รหัสมอดหมดอายุ หรือสแตนบายเน็ตขัดข้อง",
    howToUse: "ป้อนอาการผิดปกติที่พบ พร้อมระบุว่าเกิดขึ้นบนระบบปฏิบัติการใด ระบบจะเสนอขั้นตอนแก้ไขเบื้องต้นให้ทดลองทำก่อน หากไม่ผ่านจะร่างพิมพ์เนื้อหาแจ้งซ่อมให้เสร็จสรรพ",
    examplePrompt: "โปรแกรมระบบจัดจ่ายวิศวกรโรงงานเปิดขึ้นใช้งานแล้วเด้งดับตลอดเวลา มีรหัสข้อความเตือน Error 0x0014 และขึ้นหน้าจอแดง ต้องแก้ไขเบื้องต้นอย่างไร?",
    tips: [
      "แจ้งรุ่นเครื่อง หรือเวอร์ชันของโปรแกรมที่พัง เพื่อตรวจเกณฑ์บั๊กที่มักจะพบบ่อยได้ไวขึ้น",
      "ลองกดแก้ไขเบื้องต้นตามที่ระบบแนะนำก่อนส่ง เพื่อประหยัดเวลารอคิวทีมงาน IT"
    ]
  },
  "8": {
    purpose: "ถอดความ แปล แปลงเนื้อหารายงาน เอกสารเชิงวิชาการ รายงานการประเมิน หรือคู่มือเทคโนโลยีจากภาษาต่างประเทศให้เป็นสำนวนไทยที่ไหลลื่นเป็นธรรมชาติ",
    inputs: "ประโยค เอกสารรายงาน คู่มือสเปค หรือบล็อกข้อเขียนภาษาอังกฤษที่ต้องการย่อยใจความเป็นไทย",
    howToUse: "ใส่ข้อเขียนที่ต้องการวางแปล กำหนดกลุ่มคนรับฟังหลัก (เช่น วิศวกรหน้างาน หรือผู้จัดการฝ่ายบริหาร) เพื่อที่ AI จะได้กำหนดนิยามคำทับศัพท์ได้เหมาะสมพิกัด",
    examplePrompt: "แปลสเปคเทอร์ไบน์ระบบแรงดึงเครื่องกำเนิดไฟฟ้านี้เป็นภาษาไทย โดยขอรักษาคำทับศัพท์ด้านวิศวกรรมที่ใช้บ่อยในอุตสาหกรรมด้วย",
    tips: [
      "สามารถจำกัด 'คำศัพท์ห้ามแปล' เช่น ยี่ห้อเครื่อง รุ่น อักษรย่อ เพื่อคงความถูกต้องดั้งเดิม",
      "ระบบเหมาะกับการแปลเนื้อหายาวๆ ให้เป็นภาษาไทยแนวเข้าใจง่าย ไม่เหมือนใช้เครื่องมือแปลอัตโนมัติทั่วไป"
    ]
  },
  "9": {
    purpose: "คู่มือแก้สำรองปัญหาฉุกเฉินและระบบ FAQ ประมวลปัญหาทางเทคนิคและเครื่องกลเพื่อช่วยแก้เหตุขัดแย้งเร่งด่วนโดยไม่ต้องเสียเวลารอคิวติดต่อช่างแผนก",
    inputs: "อาการขัดข้อง สรุปไฟสัญญาณ อาการควัน ไส้สึกหรอ หรือเสียงเตือนของเครื่องยนต์โรงกลั่นและอุปกรณ์สำนักงาน",
    howToUse: "ระบุความขัดข้องของยุทโธปกรณ์ที่เจออยู่ ระบบจะค้นคลัง FAQ ทั้งหมดมาแบไต๋วิธีไขปมแบบเขียนเป็นข้อๆ พร้อมข้อระวังความปลอดภัย",
    examplePrompt: "ปั๊มไฮดรอลิกในฝ่ายขนส่ง มีเสียงวิบดังหวีดเสียงดังถี่ขึ้นเรื่อยๆ และแรงดันตกต่ำกว่า 5 บาร์ ต้องตั้งค่าหรือสลับวาล์วฉุกเฉินจุดไหนก่อน?",
    tips: [
      "ระบุชื่อประเภทเครื่องจักร หรือผู้ผลิตให้ชัดเจน เพื่อผลลัพธ์คำแนะนำที่เข้าเป้า",
      "ปฏิบัติตามคำเตือนจุดอันตราย (Warning) เคร่งครัดเพื่อความปลอดภัยทางกายภาพ"
    ]
  },
  "10": {
    purpose: "สแกนไฟล์สถิติจาก Excel หรือ CSV ย่อยตัวเลขจำนวนมหาศาลให้อยู่ในมุมมองรายงานสรุปสาระสำคัญ และชี้แนวโน้มหรือจุดพังที่ควรได้รับแก้ไขด่วน",
    inputs: "ตารางสถิติตัวเลข รายงานสรุปค่าใช้จ่าย ผลผลิตพนักงาน หรือประวัติกำไรขาดทุนสะสม",
    howToUse: "อัปโหลดชีตข้อมูลสถิติที่จัดเตรียมไว้ แล้วพิมพ์บอกแกนประเมินที่สนใจ เช่น 'ต้องการมองหายอดขาดทุนเฉลี่ยรายเดือน' ระบบจะสรุปเป็นพารากราฟและเทเบิลสลักเรียบร้อย",
    examplePrompt: "วิเคราะห์ชีตพัสดุเสียปีที่แล้ว เพื่อดูว่าในสาขาภูมิภาคไหนมีปริมาณวัสดุเสียหายมากที่สุด และคิดเป็นมูลค่าเสียหายเฉลี่ยต่อเดือนประมาณกี่บาท?",
    tips: [
      "ลบแถวว่างเปล่าหรือหัวข้อคอลัมน์ที่ไม่เป็นระเบียบในตารางก่อนอัปโหลด เพื่อกันความสับสนของ AI",
      "สามารถบอกสัดส่วนการมองข้ามค่าที่ผิดปกติ (Outliers) เพื่อไม่ให้สถิติบิดพริ้ว"
    ]
  },
  "11": {
    purpose: "ย่อยถอดบันทึกประชุมข้อความยาว ให้เป็นจดหมายรายงานประชุมมาตรฐานราชการ/สากล มติที่เห็นแย้ง มติยอมรับ และข้อกำหนดข้อบัญญัติเด่นชัดสอดคล้องนโยบาย",
    inputs: "บทถอดความเสวนา หรือรายงานข้อถกเถียงและแนวปรับปรุงผลิตภัณฑ์ที่บันทึกร่วมกัน",
    howToUse: "ส่งคำสัมภาษณ์หรือคำพูดที่ถอดความมา ป้อนประเภทรูปแบบเอกสาร (ทางการ/กึ่งทางการ) ระบบจะเขียนเป็นลำดับตามเทมเพลตมาตรฐานให้อธิบายนิยามแจ่มแจ้ง",
    examplePrompt: "จัดทำเอกสารรายงานมติการพิจารณาแต่งตั้งคณะทำงานพิเศษ เพื่อตรวจสอบสาเหตุการเกิดอุบัติเหตุโรงอาหาร โดยจัดพอร์ตกึ่งทางการสะท้อนวิชาชีพ",
    tips: [
      "ระบุผู้เสนอเรื่องและผู้ลงมติคัดค้านให้ชัดเจนในผลร่าง เพื่อรักษาสิทธิ์ตามบันทึกการประชุม",
      "พิมพ์กำชับ 'คงระดับความลับขั้นสูง' เพื่อให้โทนข้อเขียนรักษากรณีรอบคอบความมั่นคงปลอดภัย"
    ]
  },
  "12": {
    purpose: "วางแนวเลย์เอาท์การจัดวาง Dashboard (Bento Layout) เพื่อจัดกลุ่มรายงานสถิติให้สมมาตร สวยงาม สะท้อนพัฒนาการสำคัญอย่างมืออาชีพ",
    inputs: "รายการดัชนีภาพรวม (KPI) ตัวเลข และชาร์ตแบบที่อยากเปรียบเทียบ เช่น กราฟแท่งเปรียบเทียบเทียบ และจุดสรุปรวมสะสม",
    howToUse: "แจ้งสไตล์ของผู้คุมข้อมูล และรายการยอดสถิติที่อยากส่งมอง ระบบจะแนะแนวการจัดวาง ขนาดการ์ด และจัดมุมมองให้ลื่นไหลสอดรับสายตาผู้บริหาร",
    examplePrompt: "อยากวางบอร์ดหน้าจอ Monitor ความก้าวหน้างานเคลมพาร์ท โดยมี 3 ยอดสะสมด้านข้าง 1 กราฟแนวโน้มคิวด้านขวา และวงรีคิวตกค้างตรงกลาง ช่วยแจกแจงพิกัด",
    tips: [
      "จัดกลุ่มสีตามเลเวลความด่วน เช่น เขียว-เหลือง-แดง เพื่อกระตุ้นรับรู้สถานภาพการซ่อม",
      "เรียงลำดับดัชนีที่สำคัญที่สุดฝั่ง 'ซ้ายบน' เสมอ เพราะเป็นพิกัดแรกที่มนุษย์มักจะกวาดมอง"
    ]
  },
  "13": {
    purpose: "พัฒนาแนวศิลปะการออกแบบ คีย์เวิร์ด และเลย์เอาท์นำเสนองานสร้างสรรค์ เช่น สไลด์พรีเซนต์ อินโฟกราฟิก หรือสื่อประชาสัมพันธ์เชิงสถิติภาพลักษณ์ของกองเรือแบรนด์",
    inputs: "แนวเรื่องหลัก ประเด็นสำคัญ 3 ข้อที่ต้องการแสดง และกลุ่มเป้าหมายผู้รับศึกษาเนื้อหาภาพ",
    howToUse: "บอกเรื่องราวหรือโครงพรีเซนต์ที่ต้องการให้แปลงภาพ ระบบจะประมวลสัดส่วน จัดคีย์สี สรุปคำนำบนกรอบสากล และดีไซน์กรอบนำเสนอให้เรียบร้อย",
    examplePrompt: "ช่วยตั้งแนวองค์ประกอบและคีย์สีสำหรับการทำอินโฟกราฟิก 'ขั้นตอนการส่งพัสดุด่วนภายใน 3 ชม.' ให้กับฝ่ายจัดซื้อของทาง MetroCat โดยเน้นสัดส่วนเรียบหรู",
    tips: [
      "กำหนดลักษณะสิ่งแวดล้อมใช้งานร่วมด้วย เช่น 'สไลด์นำเสอบอร์ดบริหารหน้าจอใหญ่' เพื่อรับคำแนะแนวขนาดฟอนต์กระชับตา",
      "มีระบบช่วยเลือกคีย์ความโปร่งใสและตัดคำส่วนเกิน ช่วยให้อยู่ในกรอบเกณฑ์สากลได้ทันที"
    ]
  },
  "14": {
    purpose: "ร่างหนังสือแผ่นพับบันทึกติดต่อภายในแผนก (Memo) ปรับเกณฑ์สำนวนด่วน ชี้ข้อแนะนำ และส่งสารสอดคล้องตามกรอบเทมเพลตมาตรฐานบริษัท",
    inputs: "สาระสำคัญ ข้อกำหนดที่เจ้านายสั่งลงมา ข้อมูลพนักงานรับทราบ และระดับความตึงเครียด",
    howToUse: "ระบุความมุ่งหมาย ประกาศใช้เมื่อไหร่ ใครดูแลหลัก ระบบจะกรองความหยาบของคีย์ดิบให้ออกมาเป็นโครงร่างจดหมาย Memo ที่เป็นสากลและสุภาพ",
    examplePrompt: "ร่าง Memo ขอความร่วมมือให้ฝ่ายสนับสนุนหน้างานทุกคน ช่วยหมั่นตรวจสัญญาณควันพิกัดห้องเก็บเครื่องกลรายสัปดาห์ โทนเน้นปลุกขวัญกำลังใจวิชาชีพ",
    tips: [
      "กำหนดช่อง 'Action Required' เสมอ พนักงานจะได้อ่านแล้วเข้าใจวิถีปฏิบัติได้ทันควัน",
      "พิมพ์บอกให้ปรับเปลี่ยนประโยคหากต้องการใช้ส่งภายในองค์กรพัสดุคู่สัญญา"
    ]
  },
  "15": {
    purpose: "สร้างแบบเลย์แนวคิดการไหลการทำงาน (Process Flowchart) ปรับมิติวิเคราะห์จุดขัดข้อง และเสนอ Mermaid Code ออโต้สำหรับการวาดแผนที่ออนไลน์",
    inputs: "ขั้นตอนการทำงานแบบปาฐกถา หรือรายการขั้นตอนเบิกพัสดุที่สับสนและอยากดึงดูดเข้าใจง่าย",
    howToUse: "พิมพ์แนวลำดับการทำงานและคนประสานงาน ระบบจะแจกแจงแยกชิ้นเป็นบล็อก มีการตรวจสอบลูปพัง หรือกรณีที่ทางแยกมีเงื่อนไขต่างกันเป็นกระบวนการชัด",
    examplePrompt: "ช่วยวาดโฟลว์เส้นทางการกู้ยืมเครื่องมือวัดค่าพิเศษ แตกแขนงหากเป็นเครื่องวัดคลาส A ต้องยื่นขออธิบัติตามกฎรับรองผู้จัดการใหญ่ก่อนเสมอ",
    tips: [
      "สั่งระบุ Mermaid Diagram เพื่อนำไปก๊อปปี้ใช้วางในแอปภายนอกยอดฮิตเช่น Notion, Draw.io ได้อย่างสวยงาม",
      "ระบุแอปพลิเคชันจุดพยานเพื่อลดกระบวนการที่สูญเปล่าในโฟลว์ (Process Waste)"
    ]
  },
  "16": {
    purpose: "จัดแต่ง ร่าง แบบกล่องแบบฟอร์มตอบคำถาม กำหนดกฎการระบุกรองพิกัดข้อมูล (Validation Rules) และจัดระเบียบส่งเสริมมิติ UX ที่เป็นลื่นไหล",
    inputs: "รายการคำถามกระดาษเดิม หรือขอบเขตคำถามที่ฝ่ายจัดจ้างหรือฝ่ายไอทีประสงค์จะสำรวจความคิดเห็น",
    howToUse: "บอกประโยชน์ฟอร์ม และกลุ่มประชากรตอบกลับ ระบบจะทำการแนะช่องนำเข้า วางขอบเขตเตือน Error หากใส่เกิน และจัดเรียงให้ไม่ยืดยาวสร้างความขี้เกียจ",
    examplePrompt: "ออกแบบช่องกรอกข้อมูลของแอปพลิเคชันมือถือ 'แบบฟอร์มลงประวัติด่วนชิ้นส่วนชำรุด' เพื่อให้ช่างฝ่ายซ่อมบำรุงหน้าสัมผัสใช้ส่งเสร็จใน 3 วินาที",
    tips: [
      "เลือกใช้ฟอร์มประเภทกดติ๊กแทนการเขียนพยัญชนะยาว เพื่อประหยัดเวลากรอกผ่านอุปกรณ์พกพาหน้างาน",
      "ให้คำแนะนำปุ่มกดให้กระชับสั้น เช่น แทนที่จะเขียน 'บันทึก' ลองเปลี่ยนเป็น 'ส่งตรวจสอบด่วน'"
    ]
  },
  "17": {
    purpose: "ร่างแบบ JD ขอบเขตวิชาชีพ คุณสมบัติพนักงาน และพอร์ตเกณฑ์เบสมาตรฐานเทียบในตลาดจัดหางานชั้นนำสะท้อนภาพลักษณ์แบรนด์ก้าวหน้า",
    inputs: "ชื่อสายงาน ระดับชั้นอาวุโส ซอฟต์สกิล และขอบเขตอุตสาหกรรมเป้าหมายขององค์กร",
    howToUse: "ใส่ชื่อตำแหน่งและทักษะพิเศษเฉพาะทาง AI จะร่วมจัดเรียงเป็นสัดส่วนหน้าที่ความรับผิดชอบ ประเด็นความรู้เด่น และคุณสมบัติพนักงานดึงดูดใจผู้สมัคร",
    examplePrompt: "ร่างรายละเอียดหน้าที่พนักงาน (JD) สำหรับสาขาช่างปูนกลเครื่องโรงกลั่นน้ำมัน โดยขอระบุใบเซอร์วิชาชีพที่ต้องครบถ้วนพยานกฎระบียบบริษัท",
    tips: [
      "ตรวจดุลค่าจ้างเทียบเกณฑ์ตลาดกลางเพื่อให้ตำแหน่งและสัดส่วนหน้าที่เป็นความน่าสนใจสูงสุด",
      "บอกระดับอายุงานเป้าหมาย เพื่อคำนวณสัดส่วนซอฟต์สกิลการเป็นผู้นำที่เหมาะสมสำหรับพนักงานนั้นๆ"
    ]
  },
  "18": {
    purpose: "ให้ความรู้ แนะนำกรอบระเบียบวินัย และแนะพิกัดข้อควรระวังในหนังสือสัญญาจัดซื้อจัดจ้าง เอกสารรับเหมา และกฎหมายปกป้องสิทธิ์พัสดุเบื้องต้น",
    inputs: "ข้อความร่างสัญญา วัตถุประสงค์ร่วมค้า หรือรายละเอียดประเด็นที่กังวลว่าองค์กรจะเสียเปรียบกฎหมายแพ่งหรือลิขสิทธิ์",
    howToUse: "คัดลอกส่วนเกณฑ์ความน่าสงสัยหรือสรุปเรื่องเข้ามาถาม AI จะบอกข้อกฎหมายประกอบ และแปลภาษาอังกฤษความเสี่ยงมาเป็นไทยรายงานอย่างสุภาพลื่นไหล",
    examplePrompt: "ในคู่มือระบุคู่ค้าไม่ต้องชดเชยค่าความเสียหายหากพายุพัดโรงซ่อมพัง สัญญาจุดนี้เราควรเรียกร้องขอบข่ายครอบคลุมลักษณะจำกัดความเสียหายระดับใด?",
    tips: [
      "ระบุประเภทเขตแดนธุรกิจหรือจังหวัดหากเป็นกรณีเรื่องสิ่งแวดล้อมและพยานสิ่งก่อสร้างสาธารณะ",
      "ระบบให้คำแนะนำเพื่อเป็นคัมภีร์พิจารณาเบื้องต้น ไม่สามารถอ้างอิงฟ้องร้องชั้นศาลโดยตรงหากยังไม่ได้ผ่านพยานสำนักงานกฎหมายสัญชาติทางการ"
    ]
  },
  "19": {
    purpose: "วิเคราะห์ คัดแยก ย่อยเรซูเม่ของผู้สมัคร และเตรียมแนวคำถามสัมภาษณ์เชิงพฤติกรรม (Behavioral Interview) สอดรับค่านิยมหลักของกลุ่ม MetroCat",
    inputs: "ประวัติตัวตน (Resume/CV) ของผู้สมัคร และสเปคใบพรรณนาหน้าที่พนักงาน (JD) ของแผนกจัดจ้าง",
    howToUse: "ส่งร่างประวัติย่อและขอบเขตตำแหน่ง AI จะทำสรุปจุดเด่นที่เป็นประโยชน์เชิงประจักษ์ จุดตรวจสอบความเสี่ยงที่ระบุไม่ชัดเจน และแนะคำถามซักถามเพื่อทดสอบคนเก่งได้สอดรัก",
    examplePrompt: "วิเคราะห์ประวัติผู้สมัครที่เคยเป็นล่ามปูนซิเมนต์มาก่อนนี้ ว่ามีความน่าสนใจและศักยภาพเพียงพอที่จะย้ายสายงานมาดูแลงานประสานคู่สัญญาจัดซื้อต่างมิติอย่างไร?",
    tips: [
      "สแกนเพื่อคัดออกข้อมูลส่วนบุคคลที่ไม่เกี่ยวข้อง (เช่น อายุ ภาพโปรไฟล์) เพื่อส่งเสริมความยุติธรรมและเสมอภาคด้านความสามารถของบุคคลอย่างเป็นกลางสูงสุด",
      "ขอแนวคำถามเชิงทักษะแก้ปัญหาเฉาะหน้า (Scenario questions) เพื่อสังเกตเชาวน์ปัญญาของคู่สมัคร"
    ]
  }
};

const AgentGuideModal = ({
  agent,
  isOpen,
  onClose,
  onSelectAndStart,
}: {
  agent: Agent | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectAndStart?: (agent: Agent) => void;
}) => {
  const [copied, setCopied] = useState(false);

  if (!agent) return null;

  const guide = AGENT_GUIDES[agent.id] || {
    purpose: "ผู้ช่วยอัจฉริยะปรับแต่งเพื่อแก้ไขปัญหางานและสรุปสถิตินวัตกรรมเฉพาะแผนกขององค์กร",
    inputs: "วิเคราะห์จากข้อความคำถาม และไฟล์แนบอ้างอิงเอกสารที่ต้องการประมวลผล",
    howToUse: "เข้าสู่หน้าแชทกับทีมงานผู้ช่วย กรอกพิมพ์ขอคำสั่ง หรือแนบรูปเพื่อสั่งเริ่มแก้ปัญหายากสลับซับซ้อนให้มีผลทันที",
    examplePrompt: "ช่วยวิเคราะห์ประเด็นผลผลิตงานและสถิติสำคัญ เพื่อมองหาจุดบกพร่องที่ควรประสานการแก้ไขเชิงรุก",
    tips: [
      "ระบุกรอบความมุ่งหมายให้ชัดเจนเพื่อให้ได้คำอบที่สัประโยชน์ที่สุด",
      "แนบตัวอย่างคำคู่มือวิชาชีพสอดข้อยกเว้นเสมอ"
    ]
  };

  const handleCopy = (text: string) => {
    try {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.warn("Failed to copy using clipboard API", e);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 md:p-6 select-none leading-relaxed">
          {/* Backdrop blur effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-blue/30 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="w-full max-w-2xl bg-white rounded-[40px] px-6 py-7 md:p-9 shadow-2xl relative z-10 text-left border border-gray-150 overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Ambient Background decoration (egg orb blur shape) */}
            <div 
              className="absolute -top-32 -left-32 w-72 h-80 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%] filter blur-3xl opacity-[0.08] pointer-events-none"
              style={{ backgroundColor: agent.color }}
            />
            <div 
              className="absolute -bottom-32 -right-32 w-64 h-72 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%] filter blur-3xl opacity-[0.08] pointer-events-none"
              style={{ backgroundColor: agent.color }}
            />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-brand-blue hover:bg-gray-100 transition-all cursor-pointer z-20"
              title="ปิดคู่มือ"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Header / Agent Profile */}
            <div className="flex items-center gap-5 pb-5 border-b border-gray-100 shrink-0 relative z-10">
              <div 
                className="w-14 h-16 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%] relative flex items-center justify-center text-white shrink-0 shadow-lg"
                style={{ 
                  backgroundColor: agent.color,
                  boxShadow: `0 8px 24px -4px ${agent.color}44, inset 0 -4px 10px rgba(0,0,0,0.2), inset 0 4px 10px rgba(255,255,255,0.4)`
                }}
              >
                {/* Sheen gloss reflection */}
                <div className="absolute top-[2px] left-1/2 -translate-x-1/2 w-3/4 h-[35%] bg-gradient-to-b from-white/45 to-transparent rounded-[50%_50%_30%_30%_/_60%_60%_40%_40%] pointer-events-none" />
                <span className="text-sm font-black relative z-10 mt-[2px] font-sans uppercase">
                  {agent.icon || agent.name.slice(0, 2)}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[9px] font-black text-brand-yellow px-2 py-0.5 rounded-md bg-brand-yellow/10 tracking-widest font-mono uppercase border border-brand-yellow/15">
                    Agent Manual
                  </span>
                  <span className="text-[9px] text-[#4338CA]/90 px-2 py-0.5 rounded-md bg-indigo-50/80 tracking-wide font-mono font-black border border-indigo-100/40">
                    {agent.llm || "Standard AI Engine"}
                  </span>
                </div>
                <h3 className="text-xl font-black text-[#152A55] tracking-tight">
                  คู่มือช่วยใช้งาน: {agent.name}
                </h3>
              </div>
            </div>

            {/* Scrollable Content Details */}
            <div className="flex-1 overflow-y-auto pr-2 py-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
              {/* Box 1: Purpose & Input Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50/50 rounded-2xl p-5 border border-gray-100/60">
                  <div className="flex items-center gap-2 text-brand-blue font-black text-xs uppercase tracking-wide mb-2.5 font-sans">
                    <Brain className="w-4 h-4 text-brand-blue/70 shrink-0" />
                    <span>วัตถุประสงค์การใช้</span>
                  </div>
                  <p className="text-xs font-bold text-[#152A55]/80 leading-relaxed">
                    {guide.purpose}
                  </p>
                </div>

                <div className="bg-gray-50/50 rounded-2xl p-5 border border-gray-100/60">
                  <div className="flex items-center gap-2 text-brand-blue font-black text-xs uppercase tracking-wide mb-2.5 font-sans">
                    <FileText className="w-4 h-4 text-brand-blue/70 shrink-0" />
                    <span>ข้อมูลที่ควรเตรียมนำเข้า</span>
                  </div>
                  <p className="text-xs font-bold text-[#152A55]/80 leading-relaxed">
                    {guide.inputs}
                  </p>
                </div>
              </div>

              {/* Box 2: How to use step */}
              <div className="bg-gray-50/20 rounded-2xl p-5 border border-gray-100/40 space-y-2">
                <div className="flex items-center gap-2 text-[#0F766E] font-black text-xs uppercase tracking-wide mb-1 font-sans">
                  <HelpCircle className="w-4 h-4 text-[#0F766E]/70 shrink-0" />
                  <span>ขั้นตอนการสั่งงาน</span>
                </div>
                <p className="text-xs font-bold text-[#152A55]/85 leading-relaxed">
                  {guide.howToUse}
                </p>
              </div>

              {/* Box 3: Example Prompt with Copy Button */}
              <div className="bg-brand-yellow/5 rounded-2xl p-5 border border-brand-yellow/20 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-brand-blue font-black text-xs uppercase tracking-wide font-sans">
                    <Sparkles className="w-4 h-4 text-brand-yellow shrink-0" />
                    <span>ตัวอย่างคำสั่งแนะนำ (Copy & Go)</span>
                  </div>
                  <button
                    onClick={() => handleCopy(guide.examplePrompt)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-[10px] font-black tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer",
                      copied 
                        ? "bg-green-500 text-white shadow-md shadow-green-500/10"
                        : "bg-white border border-gray-200 text-brand-blue hover:bg-gray-50 shadow-xs"
                    )}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 stroke-[2.5]" />
                        <span>คัดลอกเรียบร้อย!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-brand-blue/70" />
                        <span>คัดลอกคำสั่ง</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-white/80 border border-gray-100 rounded-xl p-3.5 text-xs text-[#152A55] font-mono leading-relaxed select-text font-black whitespace-pre-line select-all">
                  "{guide.examplePrompt}"
                </div>
              </div>

              {/* Box 4: Pro Tips */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-brand-blue font-black text-xs uppercase tracking-wide font-sans pl-1">
                  <Lightbulb className="w-4 h-4 text-brand-yellow shrink-0" />
                  <span>เทคนิคเพิ่มเติมเพื่อคำตอบที่ดีที่สุด (Pro Tips)</span>
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-1">
                  {guide.tips.map((tip, index) => (
                    <li 
                      key={index} 
                      className="flex items-start gap-2 bg-gray-50/30 rounded-xl p-3.5 border border-gray-100/50 text-[11px] font-bold text-[#152A55]/85 leading-normal"
                    >
                      <ChevronRight className="w-3.5 h-3.5 mt-0.5 text-brand-yellow shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex items-center gap-3 pt-5 border-t border-gray-100 shrink-0 relative z-10">
              <button
                onClick={onClose}
                className="flex-1 py-4 text-center rounded-[22px] text-xs font-black tracking-widest text-[#152A55] uppercase bg-gray-50 hover:bg-gray-100 transition-all cursor-pointer active:scale-95"
              >
                ย้อนกลับ (Back)
              </button>
              {onSelectAndStart && (
                <button
                  onClick={() => {
                    onSelectAndStart(agent);
                    onClose();
                  }}
                  className="flex-[1.5] py-4 text-center rounded-[22px] text-xs font-black tracking-widest text-brand-blue bg-brand-yellow hover:bg-[#FCD34D] shadow-lg shadow-brand-yellow/15 hover:shadow-brand-yellow/30 transition-all cursor-pointer active:scale-95"
                >
                  ใช้ผู้ช่วยคนนี้เลย (Use This Agent)
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const PermissionManagerModal = ({
  user,
  isOpen,
  onClose,
  userPermissions,
  onSave,
}: {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  userPermissions: Record<string, boolean>;
  onSave: (perms: Record<string, boolean>) => void;
}) => {
  const [localPerms, setLocalPerms] = useState<Record<string, boolean>>({});

  // Initialize local perms when modal opens/user changes
  React.useEffect(() => {
    if (user) {
      setLocalPerms(userPermissions);
    }
  }, [user, userPermissions, isOpen]);

  if (!user) return null;

  const togglePermission = (agentName: string) => {
    setLocalPerms((prev) => ({ ...prev, [agentName]: !prev[agentName] }));
  };

  const handleReset = () => {
    const allAgents = [...AGENTS, ...SPECIAL_AGENTS];
    const resetPerms = allAgents.reduce(
      (acc, a) => ({ ...acc, [a.name]: true }),
      {},
    );
    setLocalPerms(resetPerms);
  };

  const isAllAccess = [...AGENTS, ...SPECIAL_AGENTS].every(
    (a) => localPerms[a.name],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-blue/20 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl relative z-10 overflow-hidden"
          >
            <div className="bg-brand-blue p-8 flex justify-between items-center text-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-brand-yellow" />
                </div>
                <div>
                  <h3 className="text-lg font-black uppercase tracking-tight">
                    Permission Manager
                  </h3>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                    Configure User Access Level & Visibility
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-10 space-y-10">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="text-[9px] font-bold text-brand-blue uppercase tracking-widest block mb-2">
                    Full Name
                  </label>
                  <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
                    <UserIcon className="w-4 h-4 text-gray-300" />
                    <span className="text-xs font-bold text-brand-blue">
                      {user.name}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-[9px] font-bold text-brand-blue uppercase tracking-widest block mb-2">
                    Email Address
                  </label>
                  <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
                    <Mail className="w-4 h-4 text-gray-300" />
                    <span className="text-xs font-bold text-brand-blue">
                      {user.email}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-[9px] font-bold text-brand-blue uppercase tracking-widest">
                    Agent Access Control (Business Units & Specialists)
                  </h4>
                  <button
                    onClick={handleReset}
                    className="text-[8px] font-black text-brand-yellow uppercase tracking-widest"
                  >
                    Reset to all
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-200">
                  <button
                    onClick={handleReset}
                    className={cn(
                      "flex items-center gap-3 border rounded-xl px-4 py-4 transition-all group",
                      isAllAccess
                        ? "bg-brand-blue text-white border-brand-blue"
                        : "bg-gray-50 border-gray-100",
                    )}
                  >
                    <ShieldCheck
                      className={cn(
                        "w-4 h-4",
                        isAllAccess
                          ? "text-brand-yellow"
                          : "text-brand-blue opacity-40 group-hover:opacity-100",
                      )}
                    />
                    <span className="text-[10px] font-bold">
                      Full Enterprise Access (All)
                    </span>
                  </button>

                  {[...AGENTS, ...SPECIAL_AGENTS].map((agent) => {
                    const isActive = localPerms[agent.name];
                    return (
                      <button
                        key={agent.id}
                        onClick={() => togglePermission(agent.name)}
                        className={cn(
                          "flex items-center justify-between gap-3 border rounded-xl px-4 py-4 transition-all group",
                          isActive
                            ? "bg-brand-blue/90 border-brand-blue"
                            : "bg-gray-50 border-transparent hover:border-brand-blue",
                        )}
                      >
                        <div className="flex items-center gap-3 overflow-hidden text-left">
                          <div
                            className={cn(
                              "w-1.5 h-1.5 rounded-full shrink-0",
                              isActive ? "bg-brand-yellow" : "bg-gray-300",
                            )}
                          />
                          <span
                            className={cn(
                              "text-[10px] font-bold truncate",
                              isActive ? "text-white" : "text-brand-blue",
                            )}
                          >
                            {agent.name}
                          </span>
                        </div>
                        {isActive && (
                          <ShieldCheck className="w-4 h-4 text-white" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-center items-center gap-6 pt-4">
                <button
                  onClick={onClose}
                  className="text-[10px] font-black text-brand-blue uppercase tracking-widest"
                >
                  Cancel
                </button>
                <Button
                  variant="primary"
                  className="py-4 px-10 rounded-2xl shadow-xl shadow-blue-900/20"
                  onClick={() => onSave(localPerms)}
                >
                  <Bookmark className="w-4 h-4 mr-2" /> Save Permissions
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const VideoTutorialModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [copiedText, setCopiedText] = useState(false);
  const [activeTab, setActiveTab] = useState<"video" | "pactice">("video");
  const [practicePrompt, setPracticePrompt] = useState("");
  const [practiceStatus, setPracticeStatus] = useState<"idle" | "typing" | "done">("idle");
  const [practiceResult, setPracticeResult] = useState("");

  const duration = 100; // 1:40 (100 seconds)

  // Auto-tick timer
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= duration) {
          setIsPlaying(false);
          return 0; // Reset at end
        }
        return prev + 1;
      });
    }, 1000 / playbackSpeed);

    return () => clearInterval(interval);
  }, [isOpen, isPlaying, playbackSpeed]);

  if (!isOpen) return null;

  // Chapters definition
  const chapters = [
    { start: 0, end: 15, title: "1. ภาพรวมระบบพอร์ทัล MetroCat", desc: "แนะนำระบบและประมวลผล 19 ผู้ช่วย AI อัจฉริยะ" },
    { start: 15, end: 45, title: "2. บริการปุ่ม 'วิธีใช้งาน' บนการ์ด", desc: "การถอดอ่านคัมภีร์ข้อมูลนำเข้า และตัวอย่างคำสั่งที่คัดลอกได้" },
    { start: 45, end: 75, title: "3. ระบบพิมพ์แชทและแนบสแกนเอกสาร", desc: "การร่วมมือวิเคราะห์ชีตพัสดุเสีย นโยบายบริษัท และสูตรเครื่องยนต์" },
    { start: 75, end: 100, title: "4. ปรับตารางขนาดหน้าจอ & การจัดการ", desc: "ปรับปรุง Zoom 90%-110% และตรวจสอบประวัติล็อกวิชาชีพอย่างรวดเร็ว" },
  ];

  const currentChapterIndex = chapters.findIndex(
    (c) => currentTime >= c.start && currentTime < c.end
  ) !== -1 ? chapters.findIndex((c) => currentTime >= c.start && currentTime < c.end) : 0;

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handlePracticeSubmit = () => {
    if (!practicePrompt.trim()) return;
    setPracticeStatus("typing");
    setPracticeResult("");
    
    setTimeout(() => {
      setPracticeStatus("done");
      if (practicePrompt.includes("สวัสดิการ") || practicePrompt.includes("ลา")) {
        setPracticeResult("จากคู่มือพนักงานข้อที่ 4.2: พนักงานประจำมีสิทธิ์ลาพักร้อนปีละ 12 วันทำการ หลังผ่านทดลองงาน โดยการยื่นขออนุญาตผ่านระบบ ERP ล่วงหน้าไม่น้อยกว่า 3 วัน...");
      } else if (practicePrompt.includes("สถิติ") || practicePrompt.includes("วิเคราะห์")) {
        setPracticeResult("ผลวิเคราะห์จำลอง: อัตราของเสียชิ้นส่วนคันบังคับไฮดรอลิกเฉลี่ยต่อเดือนอยู่ที่ 2.4% สูงที่สุดในเขตภาคกลาง ขอแนะนำให้วางการสับเปลี่ยนวาล์วรอบพิเศษทันที...");
      } else {
        setPracticeResult("ระบบจำลองตอบกลับอัจฉริยะ: ได้รับคำสั่งสั่งการแล้ว! ในระบบจริง MetroCat AI Agent ตัวที่คุณเลือกจะนำประเด็นที่คุณเขียนร่วมกับไฟล์แนบ มาวิเคราะห์ด้วยเทคโนโลยี Gemini 2.5 Flash / Claude Sonnet ทันทีเพื่อความแม่นยำสูงสุด");
      }
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 md:p-6 select-none font-sans leading-relaxed">
        {/* Backdrop filter overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-blue/35 backdrop-blur-md"
        />

        {/* Modal Main container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="w-full max-w-4xl bg-[#152A55] rounded-[44px] shadow-2xl relative z-10 text-left border border-white/10 overflow-hidden flex flex-col md:flex-row h-[85vh] md:h-[680px]"
        >
          {/* Subtle decoration nodes */}
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-brand-yellow/10 filter blur-3xl opacity-40 pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-blue-400/10 filter blur-3xl opacity-30 pointer-events-none" />

          {/* Left panel: Video Content & Interactive Play area (70% width) */}
          <div className="flex-1 p-6 md:p-8 flex flex-col relative z-10 border-b md:border-b-0 md:border-r border-white/5">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-yellow/15 flex items-center justify-center border border-brand-yellow/20">
                  <Lightbulb className="w-5 h-5 text-brand-yellow animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black tracking-widest text-[#FCD34D] bg-[#FCD34D]/10 font-mono px-2 py-0.5 rounded border border-[#FCD34D]/25 uppercase">
                      Interactive Manual
                    </span>
                    <span className="text-[9px] font-bold text-gray-300 font-sans">
                      MetroCat AI Tooltips
                    </span>
                  </div>
                  <h3 className="text-base font-black text-white tracking-tight">
                    วีดีโอสอนแนะนำการใช้งานระบบพอร์ทัล
                  </h3>
                </div>
              </div>

              {/* Close in small screen toggle */}
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer md:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Video Player Screen Display */}
            <div className="relative flex-1 bg-black rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col justify-between group">
              {/* Overlay Top Bar inside Video */}
              <div className="absolute top-0 inset-x-0 p-4 bg-gradient-to-b from-black/85 to-transparent flex justify-between items-center z-20 opacity-100 transition-opacity">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[10px] font-bold tracking-wider uppercase text-gray-300 font-mono leading-none">
                    PLAYING SIMULATOR • CH {currentChapterIndex + 1}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-black text-[#FCD34D] bg-black/40 px-2 py-1 rounded">
                  {playbackSpeed}x SPEED
                </span>
              </div>

              {/* Simulated Scene Visuals based on Timestamp */}
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-white select-none relative bg-gradient-to-tr from-[#1E293B] via-[#0F172A] to-[#1E293B]">
                {/* Simulated Audio Spectrum Wavelet moving while isPlaying */}
                {isPlaying && (
                  <div className="absolute bottom-6 right-6 flex items-end gap-[3px] h-6">
                    {[1, 2, 3, 4, 5, 4, 3, 2, 4, 5, 3, 2, 1, 3, 4, 2].map((val, idx) => (
                      <motion.div
                        key={idx}
                        animate={{ height: [8, val * 5, 8] }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.6 + (idx % 3) * 0.15,
                          ease: "easeInOut"
                        }}
                        className="w-[1.5px] bg-brand-yellow/70 rounded-full"
                      />
                    ))}
                  </div>
                )}

                {/* Animated Graphics Display depending on chapter */}
                <AnimatePresence mode="wait">
                  {currentTime < 15 && (
                    <motion.div
                      key="scene1"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="space-y-4"
                    >
                      <div className="relative mx-auto w-24 h-28 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%] bg-brand-yellow flex items-center justify-center text-[#152A55] font-black text-2xl shadow-2xl shadow-brand-yellow/20">
                        <div className="absolute inset-0.5 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%] border-2 border-white/60 pointer-events-none" />
                        <span>AI</span>
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-white tracking-tight mb-2">
                          พอร์ทัลรวบรวมผู้ช่วย MetroCat AI
                        </h4>
                        <p className="text-[11px] text-gray-400 font-bold max-w-sm mx-auto leading-relaxed">
                          เชื่อมต่อวิถีทำงานอัจฉริยะในที่เดียวด้วยเอเจนต์เชี่ยวชาญพิเศษ 19 สายงานองค์กร
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {currentTime >= 15 && currentTime < 45 && (
                    <motion.div
                      key="scene2"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="space-y-4 w-full px-4"
                    >
                      {/* Interactive cards animation mimicking button click */}
                      <div className="mx-auto max-w-md bg-white/5 border border-white/10 rounded-2xl p-4 flex gap-4 items-center">
                        <div className="w-10 h-10 rounded-full bg-brand-yellow/15 flex items-center justify-center text-brand-yellow border border-brand-yellow/20 shrink-0">
                          <HelpCircle className="w-5 h-5 animate-bounce" />
                        </div>
                        <div className="text-left flex-1 min-w-0">
                          <div className="h-3 w-28 bg-brand-yellow/20 rounded mb-2 animate-pulse" />
                          <div className="h-2 w-full bg-white/10 rounded mb-1" />
                          <div className="h-2 w-3/4 bg-white/10 rounded" />
                        </div>
                        <div className="px-3 py-1.5 bg-[#4F46E5] text-white text-[9px] font-black rounded-lg">
                          คัดลอกคำสั่ง
                        </div>
                      </div>
                      <div>
                        <h4 className="text-md font-black text-brand-yellow tracking-tight mb-1.5">
                          ปุ่ม "วิธีใช้งาน" ช่วยร่างคำสั่งสะดวกรวดเร็ว
                        </h4>
                        <p className="text-[11px] text-gray-400 font-bold max-w-sm mx-auto leading-relaxed">
                          ระบุวัตถุประสงค์ ข้อมูลที่ต้องเตรียมอ้างอิง และตัวอย่างพร้อมปุ่มดึงข้อมูลคีย์ในคลิกเดียว
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {currentTime >= 45 && currentTime < 75 && (
                    <motion.div
                      key="scene3"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="space-y-4 w-full px-4"
                    >
                      <div className="mx-auto max-w-md bg-[#1E293B] border border-white/10 rounded-2xl p-4 text-left font-mono text-[10px] space-y-2">
                        <div className="flex justify-between text-gray-500 border-b border-white/5 pb-1 select-none">
                          <span>👤 USER_PROMPT</span>
                          <span>📄 sheet_defect.xlsx</span>
                        </div>
                        <p className="text-brand-yellow leading-relaxed">
                          "ช่วยสรุปสถิติจุดท่อน้ำมันรั่วในโรงบดปูน จากสถิติ Excel แนบตัวนี้ให้นิดนึง"
                        </p>
                        <hr className="border-white/5" />
                        <p className="text-green-400 font-bold leading-relaxed">
                          🤖 ดึงโมเดล Gemini Flash: จากการแสกนคอลัมน์ O... พบเหตุขัดข้องสะสมที่หัววาล์วหลักแผนกที่ 3...
                        </p>
                      </div>
                      <div>
                        <h4 className="text-md font-black text-white tracking-tight mb-1.5">
                          แนบระบุส่งสแกนเอกสารได้ไม่จำกัด
                        </h4>
                        <p className="text-[11px] text-gray-400 font-bold max-w-sm mx-auto leading-relaxed">
                          ส่งตาราง Excel, PDF สัญญาจัดจ้าง หรือภาพหน้าปัดวาล์วชำรุดเข้ามาประมวลคำตอบแบบเรียลไทม์
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {currentTime >= 75 && (
                    <motion.div
                      key="scene4"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="space-y-4"
                    >
                      <div className="flex justify-center gap-3">
                        <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-gray-400">
                          90% Compact
                        </div>
                        <div className="px-4 py-2 rounded-xl bg-brand-yellow/10 border border-brand-yellow/30 text-xs font-black text-brand-yellow">
                          100% Default
                        </div>
                        <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-gray-400">
                          110% Spacious
                        </div>
                      </div>
                      <div>
                        <h4 className="text-md font-black text-[#FCD34D] tracking-tight mb-1.5">
                          ปรับความกว้างหน้าจอและสแกนประวัติ
                        </h4>
                        <p className="text-[11px] text-gray-400 font-bold max-w-sm mx-auto leading-relaxed">
                          ไปที่ส่วนสถิติหรือเมนูการตั้งค่า เพื่อปรับแต่งระบบการสะท้อนอักษรกว้างขวาง และเช็คยอดรายงานวินิจฉัยของคุณ
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Progress Slider Bar Area */}
              <div className="p-4 bg-black/85 backdrop-blur-md relative z-20 space-y-2.5">
                <div className="flex items-center gap-3 text-white">
                  <span className="text-[10px] font-mono font-bold w-8 text-right opacity-80">
                    {formatTime(currentTime)}
                  </span>
                  
                  <input
                    type="range"
                    min="0"
                    max={duration}
                    value={currentTime}
                    onChange={handleSeek}
                    className="flex-1 accent-brand-yellow h-1.5 bg-white/20 rounded-full cursor-pointer opacity-90 hover:opacity-100 transition-opacity"
                  />

                  <span className="text-[10px] font-mono font-bold w-8 text-left opacity-80">
                    {formatTime(duration)}
                  </span>
                </div>

                {/* Bottom Controls */}
                <div className="flex justify-between items-center text-white">
                  <div className="flex items-center gap-4">
                    {/* Play/Pause Button */}
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1.5 rounded-full hover:bg-white/15 active:scale-90 transition-all cursor-pointer text-brand-yellow"
                    >
                      {isPlaying ? <Pause className="w-5 h-5 fill-brand-yellow" /> : <Play className="w-5 h-5 fill-brand-yellow" />}
                    </button>

                    {/* Speed Modifier */}
                    <button
                      onClick={() => setPlaybackSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1))}
                      className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-[9px] font-mono font-black transition-colors"
                    >
                      {playbackSpeed}x SPEED
                    </button>
                  </div>

                  <span className="text-[10px] text-gray-400 font-bold max-w-[200px] truncate">
                    บทเรียน: {chapters[currentChapterIndex].title}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Sidebar Chapter navigation & Hands-on Practice Playground (30% width) */}
          <div className="w-full md:w-80 bg-[#112244] p-6 hover:p-6 transition-all flex flex-col justify-between shrink-0 relative z-10 overflow-y-auto">
            {/* Upper Section tabs list */}
            <div className="space-y-5">
              <div className="flex border-b border-white/5 pb-2">
                <button
                  onClick={() => setActiveTab("video")}
                  className={cn(
                    "flex-1 text-center py-2 text-xs font-black tracking-tight transition-all",
                    activeTab === "video"
                      ? "text-brand-yellow border-b-2 border-brand-yellow"
                      : "text-gray-400 hover:text-white"
                  )}
                >
                  หัวข้อบทเรียน
                </button>
                <button
                  onClick={() => setActiveTab("pactice")}
                  className={cn(
                    "flex-1 text-center py-2 text-xs font-black tracking-tight transition-all",
                    activeTab === "pactice"
                      ? "text-brand-yellow border-b-2 border-brand-yellow animate-pulse"
                      : "text-gray-400 hover:text-white"
                  )}
                >
                  ทดลองสั่ง AI
                </button>
              </div>

              {activeTab === "video" ? (
                /* Chapter Items list view */
                <div className="space-y-3.5">
                  {chapters.map((ch, idx) => {
                    const isActive = idx === currentChapterIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setCurrentTime(ch.start);
                          setIsPlaying(true);
                        }}
                        className={cn(
                          "w-full text-left p-3.5 rounded-2xl border transition-all text-xs flex flex-col gap-1.5 cursor-pointer",
                          isActive
                            ? "bg-brand-yellow/10 border-brand-yellow text-white font-black"
                            : "bg-white/5 hover:bg-white/10 border-white/5 text-gray-400 hover:text-white"
                        )}
                      >
                        <div className="flex justify-between items-center">
                          <span className={cn(
                            "text-[10px] font-black font-sans uppercase",
                            isActive ? "text-[#FCD34D]" : ""
                          )}>
                            {ch.title}
                          </span>
                          <span className="text-[9px] font-mono opacity-80">
                            {formatTime(ch.start)}
                          </span>
                        </div>
                        <p className="text-[10px] font-medium leading-relaxed opacity-90">
                          {ch.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Interactive Sandbox playground */
                <div className="space-y-4 text-xs font-sans text-white/90">
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-black text-brand-yellow uppercase tracking-widest font-mono">
                      SANDBOX WORKSPACE (จำลอง)
                    </span>
                    <p className="text-[10px] text-gray-400 font-bold leading-normal">
                      พยานลื่นไหล ลองพิมพ์ถามระบบจำลองในช่องป้อน เพื่อเรียนรู้การประมวลผลของ AI เช่น ค้นหาสวัสดิการ หรือสั่งวิเคราะห์ตาราง
                    </p>
                  </div>

                  <div className="space-y-2">
                    <textarea
                      value={practicePrompt}
                      onChange={(e) => setPracticePrompt(e.target.value)}
                      placeholder="พิมพ์คำถาม เช่น 'สวัสดิการลาพักร้อน' หรือ 'สรุปวิเคราะห์สถิติประเมิน'"
                      className="w-full bg-black/40 border border-white/15 h-20 rounded-xl p-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-yellow/60 text-left font-sans text-wrap"
                    />

                    <button
                      onClick={handlePracticeSubmit}
                      disabled={practiceStatus === "typing"}
                      className="w-full py-2.5 rounded-xl text-[10px] font-black tracking-wider uppercase bg-brand-yellow text-brand-blue hover:bg-[#FCD34D] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      {practiceStatus === "typing" ? (
                        <>
                          <div className="w-3.5 h-3.5 rounded-full border-2 border-brand-blue/30 border-t-brand-blue animate-spin" />
                          <span>AI กำลังประมวลจำลอง...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>เริ่มวิเคราะห์จำลอง</span>
                        </>
                      )}
                    </button>
                  </div>

                  {practiceResult && (
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl space-y-1.5 animate-fadeIn">
                      <div className="flex items-center gap-1.5 text-[9px] text-[#FCD34D] font-mono uppercase font-black">
                        <Brain className="w-3.5 h-3.5" />
                        <span>MOCK AI ANSWER:</span>
                      </div>
                      <p className="text-[10px] text-gray-300 leading-normal font-medium">
                        {practiceResult}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Downward close footer */}
            <div className="pt-6 border-t border-white/5 text-center">
              <button
                onClick={onClose}
                className="w-full py-3.5 rounded-2xl text-[11px] font-black tracking-widest text-[#152A55] bg-white hover:bg-gray-50 hover:scale-[1.01] transition-all cursor-pointer active:scale-[0.98]"
              >
                เสร็จสิ้น / Close Manual
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const SUMMARY_TABLE_AGENTS: Agent[] = [
  {
    id: "1",
    name: "ถาม-ตอบ นโยบายองค์กร",
    description: "Agent ถาม-ตอบนโยบายองค์กร โดยดึงข้อมูลเอกสารมาวิเคราะห์และตอบคำถามได้อย่างถูกต้องและแม่นยำ",
    icon: "ถาม",
    color: "#1E3A8A",
    author: "System",
    llm: "Gemini Model Flash 2.5",
  },
  {
    id: "2",
    name: "เขียน นโยบายเอกสารต่างๆ",
    description: "สร้าง policy structure (scope / rule / control)\nวิเคราะห์ risk (privacy / security / bias)\nแนะนำ best practice (เช่น PDPA, governance)\nแปลง policy → checklist / control requirement",
    icon: "เขียน",
    color: "#0F766E",
    author: "System",
    llm: "Gemini Model Flash 2.5",
    bulletPoints: [
      "สร้าง policy structure (scope / rule / control)",
      "วิเคราะห์ risk (privacy / security / bias)",
      "แนะนำ best practice (เช่น PDPA, governance)",
      "แปลง policy → checklist / control requirement"
    ]
  },
  {
    id: "3",
    name: "วิเคราะห์จ้าง Vendor",
    description: "ระบบเชื่อมโยงและดึงข้อมูลจากกรมพัฒนาธุรกิจการค้า (DBD) เพื่อวิเคราะห์ประเมินความเสี่ยงและช่วยคัดกรองความเสี่ยงในการจ้างงานคู่ค้า (Vendor Assessment)",
    icon: "วิ",
    color: "#B45309",
    author: "System",
    llm: "Gemini Model Flash 2.5",
  },
  {
    id: "4",
    name: "AI ออกแบบเว็บไซต์",
    description: "ช่วยให้ผู้ใช้งานออกแบบหน้าจอ UI และระบบงานที่ต้องการได้อย่างสร้างสรรค์ภายในแผนก โดยอ้างอิงจาก Template CI เกณฑ์สีและอัตลักษณ์ขององค์กรอย่างครบถ้วน",
    icon: "เว็บ",
    color: "#6D28D9",
    author: "System",
    llm: "Gemini Model Flash 2.5",
  },
  {
    id: "5",
    name: "AI Meeting",
    description: "สรุปประเด็นเนื้อหาระเบียบการประชุมร่วมกันจากรายละเอียดข้อมูลหรือสรุปเสียงบันทึก เพื่อความเข้าใจอย่างรอบด้านและสอดคล้องกัน",
    icon: "Meet",
    color: "#DB2777",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
  },
  {
    id: "6",
    name: "AI Onboarding Guide",
    description: "ระบบแนะนำและถามตอบข้อมูลช่วยเหลือพนักงานใหม่สำหรับการร่วมงานและปรับตัวเข้าสู่องค์กรอย่างเหมาะสมและรวดเร็ว",
    icon: "On",
    color: "#059669",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
  },
  {
    id: "7",
    name: "AI IT Request Form",
    description: "ระบบช่วยเหลือและฝากคำถามไอที (Helpdesk) เบื้องต้น เพื่อตอบและวิเคราะห์ปัญหาก่อนนำส่งเรื่องแจ้งปัญหาให้กับฝ่ายเทคนิค IT และผู้ปฏิบัติงานต่อไป",
    icon: "IT",
    color: "#2563EB",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
  },
  {
    id: "8",
    name: "AI แปลภาษา",
    description: "ถอดความและระเบียบภาษาแปลเนื้อหาสำคัญ แปลเอกสารเชิงวิชาการหรือวิศวกรรมจากภาษาอังกฤษให้อยู่ในโครงสร้างรูปแบบภาษาไทยที่เป็นธรรมชาติ",
    icon: "แปล",
    color: "#4F46E5",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
  },
  {
    id: "9",
    name: "AI FAQ Troubleshooting",
    description: "ระบบคำถามที่พบบ่อย (FAQ) และคู่มือตอบปัญหาเบื้องต้นสำหรับกรณีทีมงานพบปัญหาเครื่องมือ อุปกรณ์เสียหาย หรือระบบขัดข้อง โดยไม่ต้องติดต่อแผนก IT โดยตรง",
    icon: "FAQ",
    color: "#DC2626",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
  },
  {
    id: "10",
    name: "AI report",
    description: "ประมวลผลวิเคราะห์และสรุปไฟล์สถิตินำเสนอ Excel หรือ CSV แปลงข้อมูลออกมาเป็นทัศนภาพ Dashboard สรุปผลลัพธ์ประสิทธิภาพสำคัญเบื้องต้น",
    icon: "Rep",
    color: "#0891B2",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
  },
  {
    id: "11",
    name: "AI Minutes of Meeting",
    description: "แปลงและถอดเสียงการบันทึกประชุมมาเป็นรายงานสรุปประเด็น สำนวนข้อตกลงและใจความสำคัญอย่างลื่นไหลและกระชับรัดกุม",
    icon: "Min",
    color: "#7C3AED",
    author: "System",
    llm: "Ollama Model Llama 3.2",
  },
  {
    id: "12",
    name: "AI Layout Dashboard",
    description: "ช่วยออกแบบการจัดสรรพิกัดภาพและการแสดงเนื้อหาแดชบอร์ด รายสัปดาห์หรือรายเดือนจากกลุ่มแนวข้อมูลสถิติที่สำคัญ",
    icon: "Lay",
    color: "#D97706",
    author: "System",
    llm: "Ollama Model Llama 3.2",
  },
  {
    id: "13",
    name: "Generate Image,Video,Infographic",
    description: "แปลง \"ข้อความ → ภาพ\" (เช่น requirement → infographic)\nสร้าง visual concept หลายแบบในไม่กี่วินาที\nช่วยคิด layout / composition / color theme\nสร้าง content สำหรับ Presentation ได้ทันที",
    icon: "Gen",
    color: "#BE123C",
    author: "System",
    llm: "Gemini Model Flash 2.5",
    bulletPoints: [
      "แปลง \"ข้อความ → ภาพ\" (เช่น requirement → infographic)",
      "สร้าง visual concept หลายแบบในไม่กี่วินาที",
      "ช่วยคิด layout / composition / color theme",
      "สร้าง content สำหรับ Presentation ได้ทันที"
    ]
  },
  {
    id: "14",
    name: "เขียน Memo",
    description: "สรุปเนื้อหายาว → memo สั้น กระชับ\nปรับ tone (ทางการ / กึ่งทางการ)\nจัด structure ให้ครบ (Purpose / Action / Summary)\nช่วย rewrite ภาษาอังกฤษ\nตาม Template ที่องค์กรกำหนด",
    icon: "Memo",
    color: "#15803D",
    author: "System",
    llm: "Gemini Model Flash 2.5",
    bulletPoints: [
      "สรุปเนื้อหายาว → memo สั้น กระชับ",
      "ปรับ tone (ทางการ / กึ่งทางการ)",
      "จัด structure ให้ครบ (Purpose / Action / Summary)",
      "ช่วย rewrite ภาษาอังกฤษ",
      "ตาม Template ที่องค์กรกำหนด"
    ]
  },
  {
    id: "15",
    name: "เขียน Flowchart",
    description: "แปลง requirement → process flow\nช่วยแตก decision / condition\nGenerate Mermaid / diagram structure\nตรวจ logic (missing step / edge case)",
    icon: "Flow",
    color: "#0969DA",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
    bulletPoints: [
      "แปลง requirement → process flow",
      "ช่วยแตก decision / condition",
      "Generate Mermaid / diagram structure",
      "ตรวจ logic (missing step / edge case)"
    ]
  },
  {
    id: "16",
    name: "ออกแบบ Form",
    description: "Suggest field ที่ควรมี\nกำหนด validation rule\nแนะนำ UX เช่น required field / error message\nแปลง business requirement → form structure",
    icon: "Form",
    color: "#4338CA",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
    bulletPoints: [
      "Suggest field ที่ควรมี",
      "กำหนด validation rule",
      "แนะนำ UX เช่น required field / error message",
      "แปลง business requirement → form structure"
    ]
  },
  {
    id: "17",
    name: "ออกแบบ Concept งาน (JD)",
    description: "เขียน JD ครบ (role / responsibility / skill)\nBenchmark จาก market\nปรับ tone ให้ดู professional\nSuggest skill ที่ควรมี",
    icon: "JD",
    color: "#A21CAF",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
    bulletPoints: [
      "เขียน JD ครบ (role / responsibility / skill)",
      "Benchmark จาก market",
      "ปรับ tone ให้ดู professional",
      "Suggest skill ที่ควรมี"
    ]
  },
  {
    id: "18",
    name: "AI ที่ปรึกษากฎหมาย",
    description: "ผู้ช่วยวิเคราะห์สัญญา ความเป็นไปได้ และให้คำแนะนำเบื้องต้นด้านวินัยกฎหมายองค์กรเพื่อความโปร่งใสและถูกต้องตามหลักพระราชบัญญัติควบคุม",
    icon: "กฎ",
    color: "#16A34A",
    author: "System",
    llm: "Claude Model Sonnet 4.6",
  },
  {
    id: "19",
    name: "สรรหาบุคลากร",
    description: "ระบบคัดสรรบุคลากรเบื้องต้นโดยใช้ model ที่มีการ train มาแล้วช่วยวิเคราะห์วิถีเบื้องต้นเพื่อความเป็นกลางที่สุด\nเทียบข้อมูล Job Description Requirement กับข้อมูลผู้สมัครได้อย่างถูกต้องแม่นยำ\nมีระบบ LLM ช่วยเขียนคำแนะนำอธิบายแนวประวัติเพื่อนำไปเป็นคู่มือเปรียบเทียบในการคัดเลือกสัมภาษณ์",
    icon: "สรร",
    color: "#BE123C",
    author: "System",
    llm: "Gemini Model Flash 2.5",
    bulletPoints: [
      "ระบบคัดสรรบุคลากรเบื้องต้นโดยใช้ model ที่มีการ train มาแล้วช่วยวิเคราะห์วิถีเบื้องต้นเพื่อความเป็นกลางที่สุด",
      "เทียบข้อมูล Job Description Requirement กับข้อมูลผู้สมัครได้อย่างถูกต้องแม่นยำ",
      "มีระบบ LLM ช่วยเขียนคำแนะนำอธิบายแนวประวัติเพื่อนำไปเป็นคู่มือเปรียบเทียบในการคัดเลือกสัมภาษณ์"
    ]
  }
];

const AllAIAgentView = ({
  user,
  permissions,
  onSelectAgent,
  selectedBranch,
  deptAgentCounts = {},
  deptEnabledAgents = {},
  pinnedAgentIds = [],
  onTogglePinAgent = () => {},
  onOpenVideoTutorial,
}: {
  user: User;
  permissions: Record<string, Record<string, boolean>>;
  onSelectAgent: (a: Agent) => void;
  selectedBranch: Agent | null;
  deptAgentCounts?: Record<string, number>;
  deptEnabledAgents?: Record<string, string[]>;
  pinnedAgentIds?: string[];
  onTogglePinAgent?: (id: string) => void;
  onOpenVideoTutorial?: () => void;
}) => {
  const enabledIds = selectedBranch && deptEnabledAgents
    ? (deptEnabledAgents[selectedBranch.name] || SUMMARY_TABLE_AGENTS.map((a) => a.id))
    : SUMMARY_TABLE_AGENTS.map((a) => a.id);
  const visibleAgents = SUMMARY_TABLE_AGENTS.filter((agent) => enabledIds.includes(agent.id));
  const [requestingAgent, setRequestingAgent] = useState<Agent | null>(null);
  const [selectedGuideAgent, setSelectedGuideAgent] = useState<Agent | null>(null);

  const handleConfirm = () => {
    if (requestingAgent) {
      onSelectAgent(requestingAgent);
      setRequestingAgent(null);
    }
  };

  const handleConfirmGuideSelect = (agent: Agent) => {
    onSelectAgent(agent);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Dynamic Branch Header */}
      <div className="bg-black border border-zinc-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2 text-brand-yellow font-black text-xs uppercase tracking-widest font-mono">
              <span className="w-2 h-2 rounded-full bg-brand-yellow animate-ping shrink-0" />
              Active Workspace
            </div>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight flex items-center gap-3">
              <span>{selectedBranch ? formatBranchName(selectedBranch.name) : "Summary Agent"}</span>
            </h2>
            <p className="text-white/60 text-xs font-bold mt-1.5 leading-relaxed max-w-xl">
              {selectedBranch 
                ? `คุณเข้าใช้งานระบบผู้ช่วย AI สำหรับหน่วยงาน ${formatBranchName(selectedBranch.name)} แล้ว เลือกใช้งานเครื่องมือ AI ทั้ง ${visibleAgents.length} ตัวที่ปรับแต่งเฉพาะหน่วยงานของคุณได้ทันที`
                : "ยินดีต้อนรับสู่หน้ารวมระบบผู้ช่วย AI ขององค์กร Metro Agents"}
            </p>
          </div>
          {selectedBranch && (
            <div className="bg-white/10 backdrop-blur-md border border-white/15 px-5 py-3.5 rounded-2xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-brand-yellow font-black text-brand-blue flex items-center justify-center text-xs font-sans">
                {selectedBranch.icon || selectedBranch.id}
              </div>
              <div>
                <div className="text-[10px] font-black uppercase text-white/50 tracking-wider font-mono">Selected Department</div>
                <div className="text-xs font-extrabold text-white">{formatBranchName(selectedBranch.name)}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Grid of Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleAgents.map((agent, idx) => {
          const isPinned = pinnedAgentIds.includes(agent.id);
          return (
            <AgentCard
              key={agent.id}
              agent={agent}
              idx={idx}
              isPinned={isPinned}
              onTogglePin={onTogglePinAgent}
              onRequest={setRequestingAgent}
              onShowGuide={setSelectedGuideAgent}
              onOpenVideoTutorial={onOpenVideoTutorial}
            />
          );
        })}
      </div>

      <ConfirmRequestModal
        agent={requestingAgent}
        isOpen={!!requestingAgent}
        onClose={() => setRequestingAgent(null)}
        onConfirm={handleConfirm}
        isActive={requestingAgent ? isAgentActive(user, requestingAgent.name, permissions) : false}
      />

      <AgentGuideModal
        agent={selectedGuideAgent}
        isOpen={!!selectedGuideAgent}
        onClose={() => setSelectedGuideAgent(null)}
        onSelectAndStart={handleConfirmGuideSelect}
      />
    </div>
  );
};

// --- View Content Components ---

const ChatSessionView = ({
  agent,
  onBack,
  bookmarks = [],
  onAddBookmark,
  activePrompt,
  onClearActivePrompt,
  initialMessages = [],
  onMessagesChange,
  onToggleBookmarks,
  onToggleNotifications,
  unreadNotificationsCount = 0,
  selectedModel,
  onSelectModel,
  selectedBranch,
}: {
  agent: Agent;
  onBack: () => void;
  bookmarks?: BookmarkItem[];
  onAddBookmark?: (
    title: string,
    type: "prompt" | "image" | "report",
    content: string,
    uri?: string,
  ) => void;
  activePrompt?: string | null;
  onClearActivePrompt?: () => void;
  initialMessages?: { id: string; role: string; content: string }[];
  onMessagesChange?: (
    msgs: { id: string; role: string; content: string }[],
  ) => void;
  onToggleBookmarks?: () => void;
  onToggleNotifications?: () => void;
  unreadNotificationsCount?: number;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  selectedBranch?: Agent | null;
}) => {
  const [messages, setMessages] = useState<
    { id: string; role: string; content: string }[]
  >(() => {
    if (initialMessages && initialMessages.length > 0) return initialMessages;
    
    const branchText = selectedBranch ? ` (${formatBranchName(selectedBranch.name)})` : "";
    return [
      {
        id: "1",
        role: "assistant",
        content: `สวัสดี คุณ wallada! ฉันคือ ${agent.name} ระบบผู้ช่วย AI อัจฉริยะสำหรับหน่วยงานของคุณ${branchText} ยินดีให้บริการค่ะ วันนี้ให้ฉันช่วยสนับสนุนเรื่องอะไรดีคะ?`,
      },
    ];
  });
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false);

  useEffect(() => {
    if (initialMessages && initialMessages.length > 0) {
      setMessages(initialMessages);
    } else {
      const branchText = selectedBranch ? ` (${formatBranchName(selectedBranch.name)})` : "";
      setMessages([
        {
          id: "1",
          role: "assistant",
          content: `สวัสดี คุณ wallada! ฉันคือ ${agent.name} ระบบผู้ช่วย AI อัจฉริยะสำหรับหน่วยงานของคุณ${branchText} ยินดีให้บริการค่ะ วันนี้ให้ฉันช่วยสนับสนุนเรื่องอะไรดีคะ?`,
        },
      ]);
    }
  }, [initialMessages, agent.id, selectedBranch?.id]);

  useEffect(() => {
    if (onMessagesChange) {
      onMessagesChange(messages);
    }
  }, [messages, onMessagesChange]);

  const [input, setInput] = useState("");

  useEffect(() => {
    if (activePrompt) {
      setInput(activePrompt);
      if (onClearActivePrompt) onClearActivePrompt();
    }
  }, [activePrompt, onClearActivePrompt]);
  const [isAttachmentMenuOpen, setIsAttachmentMenuOpen] = useState(false);
  const [attachments, setAttachments] = useState<
    { id: string; name: string; type: string }[]
  >([]);

  const addMockAttachment = (type: string) => {
    let name = "";
    if (type === "file") name = "monthly_report_v2.xlsx";
    else if (type === "photo") name = "screenshot_parts.png";
    else if (type === "library") name = "Safety Guideline Manual.pdf";
    else if (type === "sharepoint") name = "MetroCat_Procurement_SOP.docx";

    setAttachments((prev) => [
      ...prev,
      { id: Date.now().toString(), name, type },
    ]);
    setIsAttachmentMenuOpen(false);
  };

  const handleSend = () => {
    if (!input.trim() && attachments.length === 0) return;

    let finalContent = input;
    if (attachments.length > 0) {
      const names = attachments.map((a) => `📎 ${a.name}`).join("\n");
      finalContent = input.trim()
        ? `${input}\n\n[ไฟล์แนบ]:\n${names}`
        : `[ส่งเฉพาะไฟล์แนบ]:\n${names}`;
    }

    const userMsg = {
      id: Date.now().toString(),
      role: "user",
      content: finalContent,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setAttachments([]);
    setIsAttachmentMenuOpen(false);

    // Mock response
    setTimeout(() => {
      let content = "";
      if (agent.id === "summary") {
        content = generateGeneralAIResponse(finalContent, selectedModel);
      } else {
        content = `ได้รับข้อความและประมวลผลไฟล์แนบในฝ่าย **${agent.name}** เรียบร้อยแล้วค่ะ สำหรับประเด็นคลุมเครือดังกล่าว คุณต้องการให้ฉันวิเคราะห์สรุปความต่อเนื่องในเชิงการขายหรือระเบียบปรับปรุงคลังส่วนย่อยด้านไหนเป็นพิเศษไหมคะ?`;
      }

      const botMsg = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: content,
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  const handleSelectTool = (promptText: string, mockResponse: string) => {
    const userMsg = {
      id: Date.now().toString(),
      role: "user",
      content: promptText,
    };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const assistantMsg = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: mockResponse,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    }, 800);
  };

  return (
    <div className="h-full flex flex-col relative bg-white">
      {/* Header */}
      <header className="px-10 py-6 border-b border-gray-100 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-6">
          <button
            onClick={onBack}
            className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-brand-blue hover:bg-gray-100 transition-all active:scale-95 group shadow-inner"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black text-white shadow-lg"
              style={{ backgroundColor: agent.color }}
            >
              {agent.icon}
            </div>
            <div>
              <h3 className="text-xl font-black text-brand-blue uppercase tracking-tight leading-none mb-1.5">
                {agent.name}
              </h3>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <span className="text-[9px] font-black text-brand-slate uppercase tracking-[0.2em] opacity-40">
                  System Node Operational
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-10 scrollbar-custom space-y-12">
        <div className="max-w-4xl mx-auto space-y-12 pb-32">
          {messages.map((msg) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id}
              className={cn(
                "flex gap-8 group px-6 py-8 rounded-[2.5rem] transition-all",
                msg.role === "user"
                  ? "hover:bg-gray-50 flex-row-reverse text-right"
                  : "bg-white border border-gray-50 shadow-xl shadow-brand-blue/5",
              )}
            >
              <div
                className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg text-lg font-black",
                  msg.role === "user"
                    ? "bg-brand-blue text-white"
                    : "bg-gray-100 text-brand-blue border border-gray-100",
                )}
              >
                {msg.role === "user" ? "W" : agent.icon}
              </div>
              <div className="flex-1 space-y-4">
                <div
                  className={cn(
                    "flex items-center gap-3 mb-2",
                    msg.role === "user" && "flex-row-reverse",
                  )}
                >
                  <span className="text-[10px] font-black text-brand-blue uppercase tracking-widest opacity-30">
                    {msg.role === "user" ? "Wallada" : agent.name}
                  </span>
                  <span className="text-[9px] font-bold text-gray-300 uppercase tracking-tighter">
                    Just now
                  </span>
                </div>
                <div
                  className={cn(
                    "text-base font-bold leading-relaxed markdown-body",
                    msg.role === "user"
                      ? "text-brand-blue text-right"
                      : "text-brand-slate",
                  )}
                >
                  {msg.content.split("\n").map((line, ix) => (
                    <p key={ix} className="mb-2 last:mb-0">
                      {line}
                    </p>
                  ))}
                </div>
                {msg.role === "assistant" && (
                  <div className="pt-6 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all">
                    <button className="text-[10px] font-black text-brand-blue uppercase border-b border-brand-yellow cursor-pointer">
                      Copy
                    </button>
                    <button className="text-[10px] font-black text-brand-blue uppercase border-b border-brand-yellow cursor-pointer">
                      Refine
                    </button>
                    <button className="text-[10px] font-black text-brand-blue uppercase border-b border-brand-yellow cursor-pointer">
                      Export
                    </button>
                    <button
                      onClick={() =>
                        onAddBookmark &&
                        onAddBookmark(
                          msg.content.substring(0, 60) + "...",
                          "report",
                          msg.content,
                        )
                      }
                      className={cn(
                        "text-[10px] font-black uppercase flex items-center gap-1 transition-all cursor-pointer border-b",
                        bookmarks.some((b) => b.content === msg.content)
                          ? "text-brand-yellow border-brand-yellow"
                          : "text-brand-blue/60 hover:text-brand-blue border-transparent hover:border-brand-blue",
                      )}
                    >
                      <Bookmark
                        className={cn(
                          "w-3 h-3",
                          bookmarks.some((b) => b.content === msg.content) &&
                            "fill-brand-yellow",
                        )}
                      />
                      {bookmarks.some((b) => b.content === msg.content)
                        ? "Bookmarked (Pinned)"
                        : "Bookmark"}
                    </button>
                  </div>
                )}
                {msg.role === "user" && (
                  <div className="pt-3 flex items-center justify-end gap-4 opacity-0 group-hover:opacity-100 transition-all">
                    <button
                      onClick={() =>
                        onAddBookmark &&
                        onAddBookmark(msg.content, "prompt", msg.content)
                      }
                      className={cn(
                        "text-[10px] font-black uppercase flex items-center gap-1 transition-all cursor-pointer border-b",
                        bookmarks.some((b) => b.title === msg.content)
                          ? "text-brand-yellow border-brand-yellow"
                          : "text-[#152A55]/60 hover:text-[#152A55] border-transparent hover:border-[#152A55]",
                      )}
                    >
                      <Bookmark
                        className={cn(
                          "w-3 h-3",
                          bookmarks.some((b) => b.title === msg.content) &&
                            "fill-brand-yellow",
                        )}
                      />
                      {bookmarks.some((b) => b.title === msg.content)
                        ? "Bookmarked"
                        : "Bookmark Prompt"}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gemini-like Input */}
      <div className="absolute bottom-0 left-0 w-full p-10 bg-gradient-to-t from-white via-white/95 to-transparent z-30">
        <div className="max-w-4xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-blue/5 via-brand-yellow/10 to-brand-blue/5 rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition-all duration-700" />

          {/* Custom Add Tools Dropup Popover */}
          <AnimatePresence>
            {isAttachmentMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute bottom-full mb-4 left-4 bg-white rounded-[1.5rem] border border-gray-100/80 shadow-[0_15px_40px_rgba(0,0,0,0.12)] p-4 w-72 z-50 flex flex-col gap-1.5 font-sans"
              >
                {/* Upload Files */}
                <button
                  onClick={() => addMockAttachment("file")}
                  className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer w-full text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100/50 flex items-center justify-center text-[#152A55] shrink-0 group-hover:bg-[#152A55]/5 transition-colors">
                    <Paperclip className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-[#152A55] tracking-tight">
                      Upload Files
                    </span>
                  </div>
                </button>

                {/* Upload Photos */}
                <button
                  onClick={() => addMockAttachment("photo")}
                  className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer w-full text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100/50 flex items-center justify-center text-[#152A55] shrink-0 group-hover:bg-[#152A55]/5 transition-colors">
                    <ImageIcon className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-[#152A55] tracking-tight">
                      Upload Photos
                    </span>
                  </div>
                </button>

                {/* Add from Library */}
                <button
                  onClick={() => addMockAttachment("library")}
                  className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer w-full text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100/50 flex items-center justify-center text-[#152A55] shrink-0 group-hover:bg-[#152A55]/5 transition-colors">
                    <BookOpen className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-[#152A55] tracking-tight">
                      Add from Library
                    </span>
                  </div>
                </button>

                {/* Add from Library Sharepoint */}
                <button
                  onClick={() => addMockAttachment("sharepoint")}
                  className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer w-full text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100/50 flex items-center justify-center text-[#152A55] shrink-0 group-hover:bg-[#152A55]/5 transition-colors">
                    <Share2 className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-black text-[#152A55] leading-tight tracking-tight">
                      Add from Library
                    </span>
                    <span className="text-xs font-bold text-[#152A55]/80 leading-tight tracking-tight">
                      Sharepoint
                    </span>
                  </div>
                </button>
              </motion.div>
            )}
            {isModelMenuOpen && (
              <ModelDropdown
                isOpen={isModelMenuOpen}
                onClose={() => setIsModelMenuOpen(false)}
                selectedModel={selectedModel}
                onSelectModel={onSelectModel}
                align="up"
              />
            )}
          </AnimatePresence>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl relative overflow-hidden transition-all group-focus-within:ring-8 group-focus-within:ring-brand-blue/5">
            {/* Attachment Badges Row */}
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 px-6 pt-5 pb-3 border-b border-gray-100 bg-gray-50/50 rounded-t-[2.5rem]">
                {attachments.map((attach) => (
                  <motion.div
                    key={attach.id}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-1.5 bg-white border border-gray-200/60 px-3.5 py-1.5 rounded-full text-xs font-black text-[#152A55] shadow-xs"
                  >
                    {attach.type === "file" && (
                      <Paperclip className="w-3.5 h-3.5 text-[#152A55]" />
                    )}
                    {attach.type === "photo" && (
                      <ImageIcon className="w-3.5 h-3.5 text-[#152A55]" />
                    )}
                    {attach.type === "library" && (
                      <BookOpen className="w-3.5 h-3.5 text-[#152A55]" />
                    )}
                    {attach.type === "sharepoint" && (
                      <Share2 className="w-3.5 h-3.5 text-[#152A55]" />
                    )}
                    <span className="opacity-90">{attach.name}</span>
                    <button
                      onClick={() =>
                        setAttachments((prev) =>
                          prev.filter((x) => x.id !== attach.id),
                        )
                      }
                      className="hover:bg-gray-100 rounded-full p-0.5 text-gray-400 hover:text-red-500 transition-all cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}

            <div className="flex items-center p-3 gap-2">
              {/* Brand Styled "Add Files" toggle button */}
              <button
                onClick={() => setIsAttachmentMenuOpen(!isAttachmentMenuOpen)}
                className="bg-[#152A55] text-white rounded-[1.25rem] px-5 py-3 flex items-center gap-2 font-black text-xs hover:bg-[#1A365D] transition-all shrink-0 h-12 shadow-sm cursor-pointer select-none active:scale-95"
              >
                {isAttachmentMenuOpen ? (
                  <X className="w-4 h-4 stroke-[3.5] text-white" />
                ) : (
                  <Plus className="w-4 h-4 stroke-[3.5] text-white" />
                )}
                <span>Add Files</span>
              </button>

              <textarea
                className="flex-1 bg-transparent py-4 px-3 text-base font-bold text-brand-blue placeholder:text-gray-300 outline-none resize-none max-h-[200px] scrollbar-none align-middle"
                placeholder={
                  agent.name.includes("Parts Sales")
                    ? "พิมพ์ระบุข้อสอบถามข้อมูลอะไหล่และการทำงานของสาขาได้ที่นี่..."
                    : `ถาม ${agent.name}...`
                }
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = "auto";
                  target.style.height = `${target.scrollHeight}px`;
                }}
              />
              <div className="flex items-center gap-4 pr-4">
                <button 
                  onClick={() => setIsModelMenuOpen(!isModelMenuOpen)}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-gray-50 text-brand-blue hover:bg-gray-100/80 transition-all cursor-pointer text-xs font-black tracking-wide shrink-0 border border-gray-100 whitespace-nowrap"
                >
                  {getProviderIcon(selectedModel)}
                  <span className="max-w-[125px] truncate text-[#152A55]">{selectedModel}</span>
                  <ChevronDown className={cn("w-3.5 h-3.5 text-[#152A55]/60 transition-transform duration-300", isModelMenuOpen && "rotate-180")} />
                </button>
                <button className="h-10 w-10 flex items-center justify-center rounded-xl text-brand-blue hover:bg-gray-50 transition-all">
                  <Mic className="w-5 h-5" />
                </button>
                <button
                  onClick={handleSend}
                  disabled={!input.trim() && attachments.length === 0}
                  className={cn(
                    "h-12 w-12 flex items-center justify-center rounded-full transition-all active:scale-90 cursor-pointer",
                    input.trim() || attachments.length > 0
                      ? "bg-brand-blue text-white shadow-xl shadow-blue-900/40"
                      : "bg-gray-100 text-gray-300",
                  )}
                >
                  <ArrowRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 overflow-x-auto scrollbar-none">
            {[
              {
                label: "วิเคราะห์ข้อมูล",
                icon: BarChart3,
                prompt: `[เรียกใช้ Vendor Analysis] 📊 ร้องขอผลวิเคราะห์และประเมินคุณภาพคู่ค้าสำหรับส่วนงาน ${agent.name} ค่ะ`,
                response: `📊 **สรุปรายงานการวิเคราะห์คัดเลือบคู่ค้า [Vendor Analysis]**\n\nจากการประมวลผลข้อมูลคู่สัญญาและผู้เสนอราคาหลักสำหรับ **${agent.name}** ระบบได้วิเคราะห์เปรียบเทียบปัจจัยสำคัญเพื่อเพิ่มความคุ้มค่ากระบวนการจัดจ้างดังเสนอคู่เปรียบเทียบหลักดังนี้:\n\n* **Vendor A (แนะนำสูงสุด):** คะแนนคุณภาพการรับประกันและสถิติการส่งตรงเวลา 98.5% (โดดเด่นสูงสุดด้านเทคนิค)\n* **Vendor B:** เป็นตัวเลือกรอง อัตราค่าบริการเฉลี่ยสมเหตุสมผลสำหรับสัญญาระยะยาว แต่วันส่งมอบเฉลี่ยช้ากว่า 2 วันทำการ\n* **Vendor C:** อัตราราคาเสนอย่อมเยาที่สุด แต่มีความคุ้มครองการรับประกันหลังการขายระดับเริ่มต้น\n\n**ข้อเสนอแนะกลยุทธ์ด้านคุณภาพ:** แนะนำให้ฝ่ายงาน **${agent.name}** วางเป้าหมายจัดซื้อจัดจ้างร่วมกับ **Vendor A** เพื่อความปลอดภัยและคุณภาพระยะยาวในโครงข่ายระบบหลักค่ะ`,
              },
              {
                label: "เขียนร่างจดหมาย",
                icon: FileText,
                prompt: `[เรียกใช้ Draft Memo] 📝 โปรดร่างจดหมายประสานงานและประกาศประเด็นปฏิบัติต่างๆ ของส่วนงาน ${agent.name} ให้หน่อยค่ะ`,
                response: `📝 **ร่างจดหมายประสานงานระบบผู้ช่วย AI [Draft Memo]**\n\n**เรื่อง:** บันทึกข้อความประสานงานข้อมูลการดำเนินงานส่วนฝ่าย ${agent.name}\n**เรียน:** ทีมงานและผู้บริหารฝ่ายประสานงานส่วนเทคนิคเพื่อการรับทราบ\n\nตามที่ผู้รับผิดชอบงานฝ่าย **${agent.name}** ได้ดำเนินการบูรณาการข้อมูลและจัดระเบียบตารางอัปเดตงานนั้น ทางระบบผู้ช่วย AI ได้ร่วมร่างสาระสำคัญเพื่อตอบสนองการเผยแพร่ดังสรุปรายละเอียดหลักดังต่อไปนี้:\n\n1. **วัตถุประสงค์งานรอบสัปดาห์:** ติดตามประสิทธิภาพงานประเมินกระบวนการส่งและบริหารจัดการต้นทุนส่วนสำคัญ\n2. **ผลการปรับปรุงประสิทธิผล:** บูรณาการเครื่องมืออัตโนมัติอัจฉริยะผ่านเทคโนโลยี AI ส่งผลให้ลดระยะเวลาประมวลคำขอสำเร็จเร็วขึ้น 15%\n3. **แนวทางการปฏิบัติในระยะถัดไป:** ขอความอนุเคราะห์เจ้าหน้าที่กรอกสรุปพารามิเตอร์ผ่านคลัง "Library" ก่อนสิ้นสุดสัปดาห์\n\nสามารถคัดลอกร่างข้อความประสานงานไปใช้งานหรือปรับปรุงคำสั่งภาษาเพิ่มเติมได้ทันทีค่ะ`,
              },
              {
                label: "แปลภาษา",
                icon: Bot,
                prompt: `[เรียกใช้ Q&A] 💡 อยากทราบเป้าหมายหลักและคำถามที่พบบ่อย (FAQs) สำหรับสายงาน ${agent.name} ค่ะ`,
                response: `💡 **สถานีความรู้และบริการตอบคำถามอัตโนมัติ [Q&A System]**\n\nระบบตอบรับคำถามอัจฉริยะวิเคราะห์ขอบเขตฝ่ายงาน **${agent.name}** ได้รวบรวมประเด็นที่ค้นหาบ่อยครั้งเพื่ออำนวยความสะดวกดังนี้:\n\n* **Q1: บทบาทสำคัญของระบบเทคโนโลยีปัญญาประดิษฐ์ในฝ่าย ${agent.name} คืออะไร?**\n  *A1: พัฒนาตัวช่วยสนับสนุนการสืบค้นข้อมูลเชิงลึกแบบ Real-time และประมวลความปลอดภัยตามสิทธิ์การเข้าถึง*\n\n* **Q2: หากต้องการยกระดับรายงานความคืบหน้าให้มีประสิทธิภาพสูงสุดต้องประสานงานส่วนใด?**\n  *A2: พนักงานสามารถใช้ Summary Agent ในการสร้างไฟล์สรุปประเด็น หรือดึงข้อมูล PDF จากประวัติเพื่อรายงานได้อย่างถูกต้องภิบาล*\n\nยินดีให้บริการเสมอ หากมีข้อถามหรือส่วนงานย่อยใดๆ เพิ่มเติม ถามได้ทันทีเลยค่ะ!`,
              },
              {
                label: "ช่วยวางแผน",
                icon: LayoutGrid,
                prompt: `[เรียกใช้ Allocate personnel] 👥 ร้องขอแผนประเมินบริหารตารางเวรและการแบ่งกำลังคนสำหรับกลุ่มงาน ${agent.name}`,
                response: `👥 **รายงานแผนพัฒนากำลังคนและจัดวางบุคลากร [Allocate Personnel]**\n\nโครงสร้างการจัดสรรทรัพยากรบุคคลและบริหารทักษะทีมงานในส่วนฝ่าย **${agent.name}** ประจำไตรมาสล่าสุดเสนอแผนดำเนินงานประสิทธิผลสูงสุดดังนี้:\n\n* **ความต้องการบุคลากรเฉียบขาด (Talent Search):** วางแผนคัดสรรผู้เชี่ยวชาญประสานงานด้านดิจิทัล 1 อัตรา และเจ้าหน้าที่ดูแลกระบวนการ Logistics แกนหลัก\n* **สเกลตารางการเรียนรู้ (Upskilling Strategy):** เตรียมการสนับสนุนหลักสูตร "Applied Generative AI Tools" แก่ผู้ใช้เพื่อลดระยะเวลาปฏิบัติงานจำเจ\n* **โครงสร้างการแบ่งเวลาการปฏิบัติงานอัจฉริยะ:**\n  1. ช่วงงานภาคบังคับ (Morning Sync): ติดตามสถานะเชิงโครงสร้างคู่ขนานกับกลุ่ม Metro Catalyst\n  2. ช่วงหมุนเวียนงานปฏิบัติงาน (Afternoon Focus): ดำเนินการวิเคราะห์เคสทางเทคนิครายกลุ่มและสำรองความเสี่ยงระบบ`,
              },
            ].map((suggest) => (
              <button
                key={suggest.label}
                onClick={() =>
                  handleSelectTool(suggest.prompt, suggest.response)
                }
                className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-100 rounded-full text-[10px] font-black text-brand-blue/60 uppercase tracking-widest whitespace-nowrap hover:text-brand-blue hover:border-brand-blue/20 shadow-sm transition-all"
              >
                <suggest.icon className="w-3.5 h-3.5 opacity-60" />{" "}
                {suggest.label}
              </button>
            ))}
          </div>
          <p className="text-center text-[9px] font-bold text-gray-300 mt-6 uppercase tracking-[0.3em]">
            Authorized Corporate Intelligence Layer ● Data-Secured Session
          </p>
        </div>
      </div>
    </div>
  );
};

const SearchView = () => {
  const [query, setQuery] = useState("");

  return (
    <div className="space-y-8">
      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
        <input
          type="text"
          placeholder="Search items in your chat history..."
          className="w-full bg-white border-2 border-brand-blue/5 rounded-[2rem] py-8 pl-18 pr-8 text-xl font-black shadow-xl shadow-brand-blue/5 transition-all focus:border-brand-blue/20 outline-none placeholder:text-gray-200"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
      </div>

      <div className="flex items-center gap-8 text-xs font-bold text-gray-400 px-2">
        <div className="flex items-center gap-2">
          <span className="uppercase tracking-widest text-[8px] font-black">
            Time Period:
          </span>
          <button className="flex items-center gap-2 bg-white border border-gray-100 rounded-lg px-3 py-1.5 text-brand-blue shadow-sm">
            All <ChevronDown className="w-3 h-3" />
          </button>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <span className="uppercase tracking-widest text-[8px] font-black">
            Sort:
          </span>
          <button className="flex items-center gap-2 bg-white border border-gray-100 rounded-lg px-3 py-1.5 text-brand-blue shadow-sm">
            Recent <ChevronDown className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <h4 className="text-[9px] font-black text-gray-300 uppercase tracking-[0.2em] px-2">
          Recent activity
        </h4>
        {[
          "We couldn't complete your request. Please try again.",
          "Business central ใน module service management เปรียบเทียบ d365 Field service management และสร้าง Flow การไหลข้อมูล",
          'Modern minimal logo design for "Metro Hub", internal employee platform, representing communication, news, workspace, application hub, and HR. Use #F5CF27 as primary color, with dark gr...',
        ].map((item, i) => (
          <div
            key={i}
            className="flex gap-6 p-8 bg-white rounded-[2rem] card-shadow group cursor-pointer hover:bg-gray-50 transition-all border border-transparent hover:border-brand-blue/10"
          >
            <div className="w-14 h-14 rounded-full border border-gray-50 flex items-center justify-center shrink-0 bg-gray-50/50">
              <MessageSquare className="w-6 h-6 text-brand-blue opacity-40 group-hover:opacity-100" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-black text-brand-blue leading-relaxed mb-2 line-clamp-2">
                {item}
              </p>
              <div className="flex items-center gap-2 text-[8px] font-black text-gray-300 uppercase tracking-widest">
                <RefreshCcw className="w-3.5 h-3.5" /> Latest 31 MAR 2026 13:45
              </div>
            </div>
            <div className="flex items-center justify-center self-center bg-gray-50 w-10 h-10 rounded-full text-brand-blue opacity-0 group-hover:opacity-100 transition-all">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AgentProfileView = ({
  agent,
  onBack,
}: {
  agent: Agent;
  onBack: () => void;
}) => {
  return (
    <div className="space-y-10">
      <header className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-brand-blue hover:bg-gray-50 transition-all shadow-sm"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-2xl font-black text-brand-blue">
            Intelligence Profile
          </h2>
          <p className="text-sm font-bold text-brand-slate opacity-60">
            Technical specifications and agent metrics
          </p>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-10">
        <div className="col-span-1 space-y-8">
          <Card className="flex flex-col items-center py-12 bg-white relative overflow-hidden group border border-gray-50">
            <div className="absolute top-0 right-0 p-4">
              <div className="w-10 h-10 rounded-full bg-brand-blue/5 flex items-center justify-center text-brand-blue shadow-sm border border-brand-blue/10">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-48 h-48 rounded-[2.5rem] flex items-center justify-center text-8xl font-black text-white mb-10 shadow-2xl relative z-10"
              style={{ backgroundColor: agent.color }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
              <span className="z-10">{agent.icon}</span>
              <div className="absolute inset-4 rounded-[2rem] border-2 border-white/10" />
            </motion.div>
            <h3 className="text-2xl font-black text-brand-blue mb-2">
              {agent.name}
            </h3>
            <div className="flex items-center gap-2 mb-10">
              <div className="bg-brand-blue text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                Enterprise Agent
              </div>
              <div className="bg-green-50 text-green-500 text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-green-100">
                Live
              </div>
            </div>
            <div className="w-full flex gap-3 px-6">
              <button className="flex-1 h-14 rounded-2xl bg-brand-blue text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-900/20 active:scale-95 transition-all">
                Initialize Session
              </button>
              <button className="w-14 h-14 rounded-2xl border border-gray-100 flex items-center justify-center text-brand-blue hover:bg-gray-50 transition-all">
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </Card>

          <Card className="space-y-6">
            <h4 className="text-[10px] font-black text-brand-blue uppercase tracking-widest border-b border-gray-50 pb-4">
              Agent DNA
            </h4>
            <div className="space-y-4">
              {[
                {
                  label: "Intelligence Level",
                  value: "Level 12 / Enterprise",
                  icon: ShieldCheck,
                  color: "text-blue-500",
                },
                {
                  label: "Data Access",
                  value: "High Performance",
                  icon: BarChart3,
                  color: "text-orange-500",
                },
                {
                  label: "Language",
                  value: "Global / Multi",
                  icon: Bot,
                  color: "text-purple-500",
                },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center",
                      stat.color,
                    )}
                  >
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-brand-slate uppercase opacity-40">
                      {stat.label}
                    </p>
                    <p className="text-xs font-bold text-brand-blue">
                      {stat.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-span-2 space-y-8">
          <Card className="p-8">
            <h3 className="text-xl font-black text-brand-blue mb-4">
              Description
            </h3>
            <p className="text-brand-slate font-bold leading-relaxed">
              {agent.description}
            </p>
            <div className="mt-8 pt-8 border-t border-gray-50 grid grid-cols-2 gap-8">
              <div>
                <h5 className="text-[10px] font-black text-brand-blue uppercase tracking-widest mb-4 opacity-40">
                  Configured Capabilities
                </h5>
                <div className="space-y-3">
                  {[
                    "Strategic Analysis",
                    "Predictive Modeling",
                    "Risk Assessment",
                  ].map((cap) => (
                    <div key={cap} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand-yellow" />
                      <span className="text-xs font-bold text-brand-slate">
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h5 className="text-[10px] font-black text-brand-blue uppercase tracking-widest mb-4 opacity-40">
                  Author Info
                </h5>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-blue/5 flex items-center justify-center text-brand-blue font-black border border-brand-blue/10">
                    {agent.author.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-black text-brand-blue">
                      {agent.author}
                    </p>
                    <p className="text-[10px] font-bold text-brand-slate opacity-40">
                      System Administrator
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-8">
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-[10px] font-black text-brand-blue uppercase tracking-widest">
                  Uptime Activity
                </h4>
                <span className="text-[10px] font-bold text-green-500">
                  99.9%
                </span>
              </div>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={[
                      { t: 1, v: 40 },
                      { t: 2, v: 35 },
                      { t: 3, v: 65 },
                      { t: 4, v: 55 },
                      { t: 5, v: 85 },
                    ]}
                  >
                    <Area
                      type="monotone"
                      dataKey="v"
                      stroke="#FEBA34"
                      fill="#FEBA34"
                      fillOpacity={0.1}
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card className="flex flex-col justify-center items-center text-center py-10">
              <div className="w-14 h-14 rounded-2xl bg-brand-blue/5 flex items-center justify-center text-brand-blue mb-4">
                <History className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-black text-brand-blue mb-1">
                Activity Log
              </h4>
              <p className="text-[10px] font-bold text-brand-slate opacity-40">
                Last active 2h ago
              </p>
              <button className="mt-6 text-[10px] font-black border-b-2 border-brand-yellow text-brand-blue uppercase tracking-widest">
                View History
              </button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

const SettingsView = ({
  user,
  theme,
  onThemeChange,
  onUpdateUser,
  screenSize,
  onScreenSizeChange,
}: {
  user: User;
  theme: "light" | "dark";
  onThemeChange: (t: "light" | "dark") => void;
  onUpdateUser: (u: Partial<User>) => void;
  screenSize: "sm" | "md" | "lg";
  onScreenSizeChange: (size: "sm" | "md" | "lg") => void;
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user.name);
  const [editedEmail, setEditedEmail] = useState(user.email);

  useEffect(() => {
    setEditedName(user.name);
    setEditedEmail(user.email);
  }, [user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateUser({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    document.getElementById("profile-upload")?.click();
  };

  const handleSave = () => {
    if (editedName.trim()) {
      onUpdateUser({
        name: editedName.trim(),
        email: editedEmail.trim(),
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedName(user.name);
    setEditedEmail(user.email);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl space-y-10 pb-20">
      <input
        type="file"
        id="profile-upload"
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />
      {/* Profile Section */}
      <Card className="p-10 bg-white border border-gray-50 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
          <div className="relative group/avatar">
            <div
              onClick={triggerUpload}
              className="w-32 h-32 rounded-[2.5rem] bg-gray-50 flex items-center justify-center border-4 border-white shadow-2xl relative overflow-hidden transition-transform duration-500 group-hover/avatar:scale-105 cursor-pointer"
            >
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserIcon className="w-12 h-12 text-brand-slate/20" />
              )}
              <div className="absolute inset-0 bg-brand-blue/60 opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center transition-all">
                <span className="text-[9px] font-black text-white uppercase tracking-widest text-center px-4">
                  Update Profile Picture
                </span>
              </div>
            </div>
            <div
              onClick={triggerUpload}
              className="absolute -bottom-2 -right-2 bg-brand-yellow w-10 h-10 rounded-2xl flex items-center justify-center shadow-xl border-4 border-white cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-brand-blue" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left w-full">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
              {isEditing ? (
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 font-black text-brand-blue text-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 w-full max-w-sm"
                  placeholder="Enter your name"
                />
              ) : (
                <h3 className="text-2xl font-black text-brand-blue">
                  {user.name}
                </h3>
              )}
              <div className="bg-brand-blue/5 text-brand-blue text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-brand-blue/10 shrink-0 self-start md:self-auto">
                {user.role} ACCESS
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-50">
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5 leading-none">
                  Security ID
                </p>
                <p className="text-xs font-black text-brand-blue leading-none">
                  METRO-CAT-88921-X
                </p>
              </div>
              <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-50">
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5 leading-none">
                  Primary Email
                </p>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedEmail}
                    onChange={(e) => setEditedEmail(e.target.value)}
                    className="bg-white border border-gray-200 rounded-lg px-2 py-1 font-black text-brand-blue text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue/20 w-full"
                    placeholder="Enter your email"
                  />
                ) : (
                  <p className="text-xs font-black text-brand-blue leading-none">
                    {user.email}
                  </p>
                )}
              </div>
            </div>
          </div>

          {isEditing ? (
            <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto">
              <Button
                onClick={handleSave}
                className="h-12 px-8 rounded-2xl text-[10px] font-black uppercase tracking-widest bg-brand-blue text-white hover:bg-brand-blue/90"
              >
                Save Changes
              </Button>
              <Button
                variant="outline"
                onClick={handleCancel}
                className="h-12 px-8 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50"
              >
                Cancel
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              onClick={() => setIsEditing(true)}
              className="h-12 px-8 rounded-2xl text-[10px] font-black uppercase tracking-widest self-center hover:bg-brand-blue hover:text-white transition-all shrink-0"
            >
              Edit Baseline
            </Button>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-8">
        {/* Terminal Vitals & Theme */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 px-2">
            <h3 className="text-[10px] font-black text-brand-slate uppercase tracking-[0.2em] opacity-40 font-mono">
              Personalization & Theme
            </h3>
          </div>
          <Card className="p-8 space-y-6 bg-white border border-gray-50 shadow-sm">
            <div>
              <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-3 font-mono">
                System Color Palette
              </p>
              <div className="grid grid-cols-2 gap-4">
                {/* Light Mode */}
                <button
                  onClick={() => onThemeChange("light")}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border transition-all cursor-pointer group hover:scale-[1.02]",
                    theme === "light"
                      ? "border-brand-yellow bg-brand-yellow/5 text-brand-blue shadow-lg shadow-brand-yellow/5"
                      : "border-gray-100 hover:border-gray-200 text-gray-400 bg-gray-50/50",
                  )}
                >
                  <Sun
                    className={cn(
                      "w-6 h-6 mb-2 transition-transform group-hover:rotate-12",
                      theme === "light" ? "text-brand-yellow" : "text-gray-400",
                    )}
                  />
                  <span className="text-xs font-black tracking-tight text-brand-blue">
                    Light Mode
                  </span>
                  <span className="text-[9px] text-gray-400 mt-1">
                    Clean & Soft Sand
                  </span>
                </button>

                {/* Dark Mode */}
                <button
                  onClick={() => onThemeChange("dark")}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border transition-all cursor-pointer group hover:scale-[1.02]",
                    theme === "dark"
                      ? "border-brand-yellow bg-brand-yellow/5 text-brand-yellow shadow-lg shadow-brand-yellow/5"
                      : "border-gray-100/10 hover:border-gray-200/20 text-gray-400 bg-gray-50/5",
                  )}
                >
                  <Moon
                    className={cn(
                      "w-6 h-6 mb-2 transition-transform group-hover:-rotate-12",
                      theme === "dark" ? "text-brand-yellow" : "text-gray-400",
                    )}
                  />
                  <span className="text-xs font-black tracking-tight text-brand-blue">
                    Dark Mode
                  </span>
                  <span className="text-[9px] text-gray-400 mt-1">
                    Professional Deep Slate
                  </span>
                </button>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-3 font-mono">
                Screen Sizing / ขนาดหน้าจอ
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {/* Small Screen Size */}
                <button
                  id="btn-screen-sm"
                  onClick={() => onScreenSizeChange("sm")}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-2xl border transition-all cursor-pointer group hover:scale-[1.02]",
                    screenSize === "sm"
                      ? "border-brand-yellow bg-brand-yellow/5 text-brand-blue shadow-lg shadow-brand-yellow/5"
                      : "border-gray-100 hover:border-gray-100 text-gray-400 bg-gray-50/50",
                  )}
                >
                  <Minimize2
                    className={cn(
                      "w-5 h-5 mb-1.5 transition-transform group-hover:scale-95",
                      screenSize === "sm" ? "text-brand-yellow" : "text-gray-400",
                    )}
                  />
                  <span className="text-xs font-black tracking-tight text-brand-blue">
                    เล็ก / Compact
                  </span>
                  <span className="text-[8px] text-gray-400/80 mt-0.5 font-sans leading-tight text-center">
                    90% Zoom (For smaller displays)
                  </span>
                </button>

                {/* Medium Screen Size */}
                <button
                  id="btn-screen-md"
                  onClick={() => onScreenSizeChange("md")}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-2xl border transition-all cursor-pointer group hover:scale-[1.02]",
                    screenSize === "md"
                      ? "border-brand-yellow bg-brand-yellow/5 text-brand-blue shadow-lg shadow-brand-yellow/5"
                      : "border-gray-100 hover:border-gray-200 text-gray-400 bg-gray-50/50",
                  )}
                >
                  <Maximize2
                    className={cn(
                      "w-5 h-5 mb-1.5 transition-transform group-hover:scale-105",
                      screenSize === "md" ? "text-brand-yellow" : "text-gray-400",
                    )}
                  />
                  <span className="text-xs font-black tracking-tight text-brand-blue">
                    กลาง / Default
                  </span>
                  <span className="text-[8px] text-gray-400/80 mt-0.5 font-sans leading-tight text-center">
                    100% Zoom (Standard layout)
                  </span>
                </button>

                {/* Large Screen Size */}
                <button
                  id="btn-screen-lg"
                  onClick={() => onScreenSizeChange("lg")}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-2xl border transition-all cursor-pointer group hover:scale-[1.02]",
                    screenSize === "lg"
                      ? "border-brand-yellow bg-brand-yellow/5 text-brand-blue shadow-lg shadow-brand-yellow/5"
                      : "border-gray-100/10 hover:border-gray-200/20 text-gray-400 bg-gray-50/5",
                  )}
                >
                  <Monitor
                    className={cn(
                      "w-5 h-5 mb-1.5 transition-transform group-hover:scale-110",
                      screenSize === "lg" ? "text-brand-yellow" : "text-gray-400",
                    )}
                  />
                  <span className="text-xs font-black tracking-tight text-brand-blue">
                    ใหญ่ / Spacious
                  </span>
                  <span className="text-[8px] text-gray-400/80 mt-0.5 font-sans leading-tight text-center">
                    110% Zoom (For larger devices)
                  </span>
                </button>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
              {[
                {
                  label: "Language Protocol",
                  value: "English (US) / Thai",
                  icon: Bot,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-brand-blue/5 transition-all">
                      <item.icon className="w-4 h-4 text-brand-slate opacity-40 group-hover:text-brand-blue transition-all" />
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1 font-mono">
                        {item.label}
                      </p>
                      <p className="text-[11px] font-bold text-brand-blue">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-200 group-hover:text-brand-blue transition-all translate-x-0 group-hover:translate-x-1" />
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* Dispatch Center (Admin Dispatch) */}
        <section className="space-y-6 animate-fade-in delay-100">
          <div className="flex items-center gap-3 px-2">
            <h3 className="text-[10px] font-black text-brand-slate uppercase tracking-[0.2em] opacity-40 font-mono">
              Admin Dispatch
            </h3>
          </div>
          <div className="space-y-4">
            {[
              {
                type: "URGENT",
                msg: "System maintenance scheduled for 02:00 UTC.",
                date: "2 mins ago",
                color: "red",
              },
              {
                type: "UPDATE",
                msg: 'New Intelligence Module: "Market Insight" now live.',
                date: "4 hours ago",
                color: "blue",
              },
              {
                type: "INFO",
                msg: "Security baseline verified for Q3. No action required.",
                date: "1 day ago",
                color: "gray",
              },
            ].map((dispatch, i) => (
              <Card
                key={i}
                className="p-6 bg-white border border-gray-50 shadow-sm hover:shadow-md transition-all relative group h-full"
              >
                {dispatch.type === "URGENT" && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
                )}
                <div className="flex justify-between items-start mb-4">
                  <span
                    className={cn(
                      "text-[8px] font-black px-2.5 py-1 rounded-lg uppercase tracking-widest shadow-sm",
                      dispatch.color === "red"
                        ? "bg-red-50 text-red-500"
                        : dispatch.color === "blue"
                          ? "bg-blue-50 text-blue-500"
                          : "bg-gray-50 text-gray-400",
                    )}
                  >
                    {dispatch.type}
                  </span>
                  <span className="text-[9px] font-bold text-gray-300 uppercase tracking-tighter">
                    {dispatch.date}
                  </span>
                </div>
                <p className="text-[11px] font-bold text-brand-blue leading-relaxed mb-6">
                  {dispatch.msg}
                </p>
                <Button
                  variant="outline"
                  className="w-full py-3 h-auto text-[9px] font-black uppercase tracking-widest bg-gray-50 border-gray-100 hover:bg-brand-blue hover:text-white transition-all group-hover:translate-y-0 translate-y-1 opacity-0 group-hover:opacity-100 duration-300 font-mono"
                >
                  Acknowledge Dispatch
                </Button>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isVideoTutorialOpen, setIsVideoTutorialOpen] = useState(false);
  const [pendingUser, setPendingUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginProgress, setLoginProgress] = useState(0);
  const [loadingStatus, setLoadingStatus] = useState(
    "Initializing terminal connection...",
  );

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([
    {
      id: "b1",
      title:
        "คู่มือถามตอบพนักงานใหม่สำหรับการทำงานทางไกล (Remote Onboarding Guide)",
      type: "prompt",
      timestamp: "Just now",
      agentName: "AI Onboarding Guide",
      content:
        "ขอแนวทางเขียนแบบทดสอบและสิ่งจำเป็นที่พนักงานฝ่ายไอทีจะเข้ามาใหม่ต้องรู้ในวันแรกของการเริ่มงานค่ะ",
    },
    {
      id: "b2",
      title: "สัญญากรอบความปลอดภัยสารสนเทศ (ISO 27001 Base Policy)",
      type: "prompt",
      timestamp: "2 mins ago",
      agentName: "เขียน นโยบายเอกสารต่างๆ",
      content:
        "ช่วยร่างโครงสร้างนโยบายความคุ้มครองข้อมูลส่วนบุคคลและข้อมูลระบบปฏิบัติการไอทีตามเกณฑ์ของ PDPA สำหรับจัดเก็บในฐานระบบคลาวด์",
    },
    {
      id: "b3",
      title: "ภาพอินโฟกราฟิกความรู้การคัดกรองจัดหาบุคลากร (HR Concept Infographic)",
      type: "image",
      timestamp: "1 hour ago",
      agentName: "Generate Image,Video,Infographic",
      content:
        "ภาพผลลัพธ์อินโฟกราฟิกสวยงาม อธิบายกระบวนการใช้ AI คัดประวัติเรซูเม่อย่างยุติธรรมและโปร่งใส",
      imageUri:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=200",
    },
    {
      id: "b4",
      title: "ผลประเมินความเสี่ยงความมั่นคงทางการเงินคู่ค้าวิจัยสรรหา Vendor",
      type: "prompt",
      timestamp: "1 day ago",
      agentName: "วิเคราะห์จ้าง Vendor",
      content:
        "ดึงข้อมูลสรุปผลนิติบุคคลคู่ค้าระดับพรีเมียมจากพอร์ทัล DBD และคำนวณสิทธิดัชนีวัดปริมาณความคุ้มครองความเสี่ยงในสัญญาเชิงลึก",
    },
    {
      id: "b5",
      title: "ร่างบันทึกภายในประกาศยืดหยุ่นวันเข้าสำนักงานเพื่อกระตุ้นพลังบวก",
      type: "prompt",
      timestamp: "2 days ago",
      agentName: "เขียน Memo",
      content:
        "ช่วยเรียบเรียงจดหมายประกาศฝ่ายทรัพยากรบุคคล (Internal Circular Memo) โทนเป็นทางการกึ่งอบอุ่น เกี่ยวกับการเข้าออฟฟิศไฮบริด",
    },
  ]);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [activePrompt, setActivePrompt] = useState<string | null>(null);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "n1",
      title: "ระบบประวัติสนทนา (Chat History) ใหม่ล่าสุด",
      description:
        "ระบบแชทออฟฟิศตอนนี้สามารถขยายและบันทึกประวัติการสนทนาของแต่ละ Agent ได้ทันทีโดยอัตโนมัติแล้ว! คุณสามารถเรียกดูบทสนทนาย้อนหลังได้จากแถบด้านซ้ายมือใต้เมนูหลักได้ในคลิกเดียว",
      type: "feature",
      timestamp: "วันนี้, 10:15 น.",
      version: "v2.5.0",
      isNew: true,
    },
    {
      id: "n2",
      title: "ปรับความเร็วโมเดล AI ในระบบเพิ่มขึ้น 40%",
      description:
        "ปรับปรุงประสิทธิภาพการทำงานเซิร์ฟเวอร์หลังบ้าน ช่วยวิเคราะห์ข้อมูลจำลองและถอดความจากข้อมูลจำเพาะของเครื่องยนต์อะไหล่ได้เร็วขึ้นกว่าสูตรเดิมถึง 40%",
      type: "update",
      timestamp: "วันนี้, 09:00 น.",
      version: "v2.5.0",
      isNew: true,
    },
    {
      id: "n3",
      title: "อัปเกรดระบบตรวจสอบสิทธิ์ระดับ Enterprise Security",
      description:
        "ปรับปรุงความเข้มงวดและมาตรฐานการเข้ารหัสข้อมูลการจัดซื้ออะไหล่และการสื่อสารของ MetroCat ปลอดภัยในระดับสูงสุด",
      type: "security",
      timestamp: "เมื่อวานนี้",
      version: "v2.4.9",
      isNew: true,
    },
    {
      id: "n4",
      title: "หน้าจัดการผู้ใช้งานและการอนุมัติสิทธิ์เต็มรูปแบบ",
      description:
        "เพิ่มฟีเจอร์สำหรับการกำหนดสิทธิ์ประเภทผู้ใช้งานในการดูและใช้งานโมดูลในระบบ โดย System Administrator ทำงานลื่นไหลผ่านหน้าต่างเมนู Admin",
      type: "feature",
      timestamp: "18 พ.ค. 2026",
      version: "v2.4.8",
      isNew: false,
    },
    {
      id: "n5",
      title: "UI ปรับปรุงใหม่ & แอนิเมชันสไตล์เหลว",
      description:
        "การปรับเปลี่ยนหน้าต่างยืดหยุ่น หน้าจอรองรับการพิมพ์อย่างเป็นมิตร รวมถึงสีสันจัดเจน มีความคมชัดและเข้าถึงง่ายขึ้น",
      type: "design",
      timestamp: "17 พ.ค. 2026",
      version: "v2.4.8",
      isNew: false,
    },
  ]);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isNew: false } : n)),
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isNew: false })));
  };

  const [allUsers, setAllUsers] = useState<User[]>(() => ALL_SIMULATED_USERS);
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<Agent | null>(() => AGENTS[0] || null);

  const [historyList, setHistoryList] = useState<HistoryItem[]>([
    {
      id: "h1",
      title: "วิเคราะห์ยอดเสนอราคาอะไหล่กลุ่มลูกค้าอุตสาหกรรม",
      agentId: "1", // ถาม-ตอบ นโยบายองค์กร (id: 1)
      branchId: "1", // 1 Parts Sales (id: 1)
      timestamp: "Today, 10:15",
      messages: [
        {
          id: "m1_1",
          role: "user",
          content:
            "ขอดูสรุปยอดใบเสนอราคาอะไหล่เครื่องยนต์กลุ่มอุตสาหกรรมปูนซีเมนต์ในสัปดาห์นี้หน่อยค่ะ มีสัดส่วนสินค้าแบบไหนเติบโตบ้าง?",
        },
        {
          id: "m1_2",
          role: "assistant",
          content:
            "จากการตรวจสอบระบบจำหน่ายของฝ่าย 1 Parts Sales: สัปดาห์นี้ยอดเสนอขายสะสมรวมอยู่ที่ 4.2 ล้านบาท โดยกลุ่มหลักได้รับแรงสนับสนุนเพิ่มขึ้นจากการประมูลสัญญากลุ่มชิ้นส่วนอะไหล่หัวรถและชุดกรองเกรดพรีเมียม (Premium Cat Parts) ซึ่งเติบโตชี้วัดสุทธิขึ้น 8.3% เมื่อเทียบกับรายสัปดาห์ก่อนหน้าค่ะ ทำการวิเคราะห์แล้วเป็นแนวโน้มบวกสมบูรณ์ดี",
        },
      ],
    },
    {
      id: "h2",
      title: "สลับกระบวนการหยิบสินค้าด่วนคลังบางนา",
      agentId: "2", // เขียน นโยบายเอกสารต่างๆ (id: 2)
      branchId: "2", // 2 Parts Warehouse and Logistics (id: 2)
      timestamp: "Yesterday, 15:40",
      messages: [
        {
          id: "m2_1",
          role: "user",
          content:
            "คลังสินค้า Zone B เจอปัญหาคอขวดขั้นตอนหยิบอะไหล่ชิ้นเล็กประเภทซีลและไส้กรองช่วงโปรโมชัน มีคำแนะนำจัดการอย่างไรบ้างคะ?",
        },
        {
          id: "m2_2",
          role: "assistant",
          content:
            "ฝ่ายจัดการคลังสินค้า 2 Parts Warehouse and Logistics แนะนำขั้นตอนบรรเทาภัยคอขวดเบื้องต้น โดยการสลับโครงสร้างบริเวณทางหยิบแบบรวดเร็ว (Fast Picking Bin) บริเวณตำแหน่งปลายประตูดำเนินรายการจัดส่ง ร่วมกับการย้ายกลุ่มสินค้าหมุนเวียนช้า (Slow-moving) เพื่อขยายพื้นที่ จะช่วยเพิ่มความคล่องตัวและลดการสะสมคอคิวช่วงเวลาเร่งด่วนเดิมได้สูงสุดถึง 18% ค่ะ",
        },
      ],
    },
    {
      id: "h3",
      title: "แผนแคมเปญอะไหล่แท้ MetroCat",
      agentId: "3", // วิเคราะห์จ้าง Vendor (id: 3)
      branchId: "3", // 3 Parts Marketing (id: 3)
      timestamp: "May 18, 09:12",
      messages: [
        {
          id: "m3_1",
          role: "user",
          content:
            "ช่วยสรุปแนวคิดแผนจูงใจแคมเปญกระตุ้นยอดไส้กรองแท้ของ MetroCat ทางช่องทางโซเชียลมีเดียด้วยจุดชูโรงเด่นๆ ทีมาร์เก็ตทีค่ะ",
        },
        {
          id: "m3_2",
          role: "assistant",
          content:
            "แผนก 3 Parts Marketing ยินดีเสนอแนวทางแคมเปญสื่อสารเชิงเปรียบเทียบในชื่องาน \"Clean Engine, Strong Life\" เน้นภาพเปรียบประสิทธิภาพของแท้กับความเสียหายจากคุณภาพปลอม สื่อสารแบรนด์ให้เห็นความคุ้มค่าในระยะยาว และกระตุ้นด้วยโปรส่วนลดพิเศษ 15% สำหรับสมาชิกลูกค้าระดับองค์กรในกลุ่มอุตสาหกรรมหลักค่ะ",
        },
      ],
    },
  ]);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);

  const handleHistoryClick = (item: HistoryItem) => {
    const branch = AGENTS.find((b) => b.id === item.branchId);
    if (branch) {
      setSelectedBranch(branch);
    }

    let agent =
      SUMMARY_TABLE_AGENTS.find((a) => a.id === item.agentId) ||
      SPECIAL_AGENTS.find((sa) => sa.id === item.agentId) ||
      AGENTS.find((a) => a.id === item.agentId);

    if (!agent && item.agentId === "summary") {
      agent = {
        id: "summary",
        name: "Summary Agent",
        description: "ระบบผู้ช่วยตอบคำถามอัจฉริยะแบบ Claude Q&A ถาม-ตอบเรื่องนโยบายและเอกสารทั่วไป",
        icon: "Σ",
        color: "#152A55",
        author: "System",
        llm: selectedModel,
      };
    }

    if (agent) {
      setSelectedAgent(agent);
      setActiveHistoryId(item.id);
      setCurrentView("chat-session");
    }
  };

  const handleStartGeneralChat = (question: string) => {
    // 1. Setup summary agent
    const summaryAgent: Agent = {
      id: "summary",
      name: "Summary Agent (Claude)",
      description: "ระบบผู้ช่วยตอบคำถามอัจฉริยะแบบ Claude Q&A ถาม-ตอบเรื่องนโยบายและเอกสารทั่วไป",
      icon: "Σ",
      color: "#152A55",
      author: "System",
      llm: selectedModel,
    };

    // 2. Set active details
    setSelectedAgent(summaryAgent);
    setSelectedBranch(null);

    // 3. Create a brand new history item so it displays in history AND loads in ChatSessionView
    const newHistoryId = "h_" + Date.now();
    const responseContent = generateGeneralAIResponse(question, selectedModel);

    const newHistoryItem: HistoryItem = {
      id: newHistoryId,
      title: question.length > 25 ? question.slice(0, 25) + "..." : question,
      agentId: "summary",
      timestamp: "Just now",
      messages: [
        {
          id: "m_greet",
          role: "assistant",
          content: `สวัสดี คุณ wallada! ฉันคือ Summary Agent (${selectedModel}) ระบบผู้ช่วย AI อัจฉริยะ ยินดีให้บริการค่ะ วันนี้ให้ฉันช่วยสนับสนุนเรื่องอะไรดีคะ?`,
        },
        {
          id: "m_user",
          role: "user",
          content: question,
        },
        {
          id: "m_assistant",
          role: "assistant",
          content: responseContent,
        },
      ],
    };

    // 4. Update states
    setHistoryList((prev) => [newHistoryItem, ...prev]);
    setActiveHistoryId(newHistoryId);

    // 5. Route to chat-session
    setCurrentView("chat-session");
  };

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("theme") as "light" | "dark") || "light";
  });

  const [screenSize, setScreenSize] = useState<"sm" | "md" | "lg">(() => {
    try {
      const saved = localStorage.getItem("screen_size");
      return (saved as "sm" | "md" | "lg") || "md";
    } catch {
      return "md";
    }
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleScreenSizeChange = (size: "sm" | "md" | "lg") => {
    setScreenSize(size);
    try {
      localStorage.setItem("screen_size", size);
    } catch (e) {
      console.warn("Failed to save screen_size to localStorage", e);
    }
  };

  // Handle Login sequence (with 2 seconds beautiful loader)
  const handleLoginStart = (user: User) => {
    setPendingUser(user);
    setIsLoggingIn(true);
    setLoginProgress(0);
    setLoadingStatus("Initializing terminal connection...");
  };

  useEffect(() => {
    if (!isLoggingIn || !pendingUser) return;

    const statuses = [
      { text: "Connecting to secure port cluster..." },
      { text: "Verifying cryptographic digital signature..." },
      { text: "Synchronizing custom neural enterprise agents..." },
      { text: "Applying role-based access control policies..." },
      { text: "Welcome online, initializing workplace..." },
    ];

    let currentStep = 0;

    // Rotate through status messages
    const statusInterval = setInterval(() => {
      currentStep += 1;
      if (currentStep < statuses.length) {
        setLoadingStatus(statuses[currentStep].text);
      }
    }, 380);

    // Dynamic precise incremental progress tracker over 2 seconds (2000 milliseconds)
    const startTime = Date.now();
    const duration = 2000;
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setLoginProgress(pct);

      if (elapsed >= duration) {
        clearInterval(statusInterval);
        clearInterval(progressInterval);
        setCurrentUser(pendingUser);
        setIsLoggingIn(false);
        setPendingUser(null);
      }
    }, 20);

    return () => {
      clearInterval(statusInterval);
      clearInterval(progressInterval);
    };
  }, [isLoggingIn, pendingUser]);

  // NEW: Permissions State
  const [permissions, setPermissions] = useState<
    Record<string, Record<string, boolean>>
  >({
    "wallada.pras@metrocat.com": {
      "1 Parts Sales": true,
      "2 Parts Warehouse and Logistics": true,
      "3 Parts Marketing": true,
      "4 Service": true,
      "5 RI. And Cement Product Support": true,
      "6 Machine": true,
      "7 Power and Energy": true,
      "8 Lao Metro": true,
      "9 Managing Director Office": true,
      "10 Executive Chairman Office": true,
      "11 Data & Digital": true,
      "12 Information Technology Infrastructure": true,
      "13 Information Technology Solutions": true,
      "14 Corporate Planning": true,
      "15 Human Resource Development": true,
      "16 Human Resource & Employee Relations": true,
      "17 Legal & Risk Management": true,
      "18 Cashier": true,
      "19 Credit": true,
      "20 Accounting": true,
      "21 Finance": true,
      "Generate Image,Video,Infographic": true,
      "เขียน Memo": true,
      "เขียน Flowchart": true,
      "ออกแบบ Form": true,
      "ออกแบบ Concept งาน (JD)": true,
    },
  });

  // NEW: State to store which specific agent IDs are enabled for each SBU (department)
  const [deptEnabledAgents, setDeptEnabledAgents] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    AGENTS.forEach((branch) => {
      initial[branch.name] = SUMMARY_TABLE_AGENTS.map((a) => a.id);
    });
    return initial;
  });

  // NEW: Department Level Agent Quotas State
  const [deptAgentCounts, setDeptAgentCounts] = useState<Record<string, number>>({
    "1 Parts Sales": 19,
    "2 Parts Warehouse and Logistics": 19,
    "3 Parts Marketing": 19,
    "4 Service": 19,
    "5 RI. And Cement Product Support": 19,
    "6 Machine": 19,
    "7 Power and Energy": 19,
    "8 Lao Metro": 19,
    "9 Managing Director Office": 19,
    "10 Executive Chairman Office": 19,
    "11 Data & Digital": 19,
    "12 Information Technology Infrastructure": 19,
    "13 Information Technology Solutions": 19,
    "14 Corporate Planning": 19,
    "15 Human Resource Development": 19,
    "16 Human Resource & Employee Relations": 19,
    "17 Legal & Risk Management": 19,
    "18 Cashier": 19,
    "19 Credit": 19,
    "20 Accounting": 19,
    "21 Finance": 19,
  });

  const handleUpdateDeptQuota = (deptName: string, newQuota: number) => {
    // Synchronize enabled agents with the new quota count
    setDeptEnabledAgents((prev) => {
      const currentIds = prev[deptName] || SUMMARY_TABLE_AGENTS.map((a) => a.id);
      let newIds = [...currentIds];
      
      if (newQuota < currentIds.length) {
        // Decrease: trim the last elements
        newIds = newIds.slice(0, newQuota);
      } else if (newQuota > currentIds.length) {
        // Increase: add missing agents in list order
        const missing = SUMMARY_TABLE_AGENTS.filter((a) => !currentIds.includes(a.id));
        const toAdd = missing.slice(0, newQuota - currentIds.length);
        newIds = [...currentIds, ...toAdd.map((a) => a.id)];
      }
      
      return {
        ...prev,
        [deptName]: newIds,
      };
    });

    setDeptAgentCounts((prev) => ({
      ...prev,
      [deptName]: newQuota,
    }));
  };

  const handleUpdateDeptEnabledAgents = (deptName: string, enabledAgentIds: string[]) => {
    setDeptEnabledAgents((prev) => ({
      ...prev,
      [deptName]: enabledAgentIds,
    }));
    // Synchronize the quota count with the number of enabled agents
    setDeptAgentCounts((prev) => ({
      ...prev,
      [deptName]: enabledAgentIds.length,
    }));
  };

  // NEW: Modal State
  const [isPermissionModalOpen, setIsPermissionModalOpen] = useState(false);
  const [permissionUser, setPermissionUser] = useState<User | null>(null);
  const [selectedModel, setSelectedModel] = useState<string>("Claude Model Sonnet 4.6");

  const [pinnedAgentIds, setPinnedAgentIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("pinned_agents");
      return saved ? JSON.parse(saved) : ["1", "2", "3"]; // Default pinned is 1, 2, 3
    } catch {
      return ["1", "2", "3"];
    }
  });

  const togglePinAgent = (id: string) => {
    setPinnedAgentIds((prev) => {
      const isPinned = prev.includes(id);
      const updated = isPinned ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem("pinned_agents", JSON.stringify(updated));
      return updated;
    });
  };

  const filteredHistoryList = useMemo(() => {
    if (currentView === "chat-session" && selectedAgent) {
      return historyList.filter((item) => {
        const isSpecial = SPECIAL_AGENTS.some((sa) => sa.id === selectedAgent.id);
        if (isSpecial || selectedAgent.id === "summary") {
          return item.agentId === selectedAgent.id;
        }
        if (selectedBranch) {
          return item.agentId === selectedAgent.id && item.branchId === selectedBranch.id;
        }
        return item.agentId === selectedAgent.id;
      });
    }

    if (currentView === "chat" && selectedBranch) {
      return historyList.filter((item) => item.branchId === selectedBranch.id);
    }

    return historyList;
  }, [historyList, currentView, selectedAgent, selectedBranch]);

  if (isLoggingIn && pendingUser) {
    return (
      <LoadingView
        user={pendingUser}
        progress={loginProgress}
        status={loadingStatus}
      />
    );
  }

  if (!currentUser) {
    return <LoginView onLogin={handleLoginStart} />;
  }

  const handleAgentClick = (agent: Agent) => {
    if (agent.id === "summary") {
      setSelectedBranch(null);
      setCurrentView("chat");
      return;
    }
    const isBranch = AGENTS.some((b) => b.id === agent.id && b.name === agent.name);
    if (isBranch) {
      setSelectedBranch(agent);
      setCurrentView("chat");
      return;
    }
    setSelectedAgent(agent);
    setActiveHistoryId(null); // Reset active history on click from main list
    setCurrentView("chat-session"); // Direct to session
  };

  const handleManagePermissions = (targetUser: User) => {
    setPermissionUser(targetUser);
    setIsPermissionModalOpen(true);
  };

  const savePermissions = (newPerms: Record<string, boolean>) => {
    if (permissionUser) {
      setPermissions((prev) => ({
        ...prev,
        [permissionUser.email.toLowerCase()]: newPerms,
      }));
      setIsPermissionModalOpen(false);
    }
  };

  return (
    <div
      style={{
        zoom: screenSize === "sm" ? 0.9 : screenSize === "lg" ? 1.08 : 1.0,
      }}
      className="min-h-screen w-full flex flex-col bg-bg-beige"
    >
      <MainLayout
        user={currentUser}
        permissions={permissions}
        currentView={currentView}
        setView={setCurrentView}
        onLogout={() => setCurrentUser(null)}
        onAgentClick={handleAgentClick}
        onManagePermissions={() => handleManagePermissions(currentUser)}
        onToggleBookmarks={() => setIsBookmarksOpen(!isBookmarksOpen)}
        bookmarkCount={bookmarks.length}
        historyList={filteredHistoryList}
        onHistoryClick={handleHistoryClick}
        onToggleNotifications={() =>
          setIsNotificationsOpen(!isNotificationsOpen)
        }
        unreadNotificationsCount={notifications.filter((n) => n.isNew).length}
        selectedBranch={selectedBranch}
        deptAgentCounts={deptAgentCounts}
        onOpenVideoTutorial={() => setIsVideoTutorialOpen(true)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView + (selectedAgent?.id || "")}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {currentView === "dashboard" && (
              <DashboardView
                user={currentUser}
                permissions={permissions}
                onAgentClick={handleAgentClick}
                selectedModel={selectedModel}
                onSelectModel={setSelectedModel}
                deptAgentCounts={deptAgentCounts}
                deptEnabledAgents={deptEnabledAgents}
                onStartGeneralChat={handleStartGeneralChat}
                pinnedAgentIds={pinnedAgentIds}
                onTogglePinAgent={togglePinAgent}
                onOpenVideoTutorial={() => setIsVideoTutorialOpen(true)}
              />
            )}
            {currentView === "usage" && <UsageView />}
            {currentView === "admin" && (
              <AdminView
                users={allUsers}
                onEditPermissions={handleManagePermissions}
                onRegisteredUser={(newUser) => {
                  setAllUsers((prev) => [newUser, ...prev]);
                }}
                deptAgentCounts={deptAgentCounts}
                onUpdateDeptQuota={handleUpdateDeptQuota}
                deptEnabledAgents={deptEnabledAgents}
                onUpdateDeptEnabledAgents={handleUpdateDeptEnabledAgents}
              />
            )}
            {currentView === "media" && <MediaView />}
            {currentView === "chat" && (
              <AllAIAgentView
                user={currentUser}
                permissions={permissions}
                onSelectAgent={handleAgentClick}
                selectedBranch={selectedBranch}
                deptAgentCounts={deptAgentCounts}
                deptEnabledAgents={deptEnabledAgents}
                pinnedAgentIds={pinnedAgentIds}
                onTogglePinAgent={togglePinAgent}
                onOpenVideoTutorial={() => setIsVideoTutorialOpen(true)}
              />
            )}
            {currentView === "search" && <SearchView />}
            {currentView === "agent-egg" && selectedAgent && (
              <AgentProfileView
                agent={selectedAgent}
                onBack={() => setCurrentView("chat")}
              />
            )}
            {currentView === "chat-session" && selectedAgent && (
              <ChatSessionView
                agent={selectedAgent}
                onBack={() => setCurrentView("dashboard")}
                bookmarks={bookmarks}
                selectedModel={selectedModel}
                onSelectModel={setSelectedModel}
                selectedBranch={selectedBranch}
                onAddBookmark={(title, type, content) => {
                  const exists = bookmarks.some(
                    (b) =>
                      b.content === content ||
                      (type === "prompt" && b.title === title),
                  );
                  if (exists) {
                    setBookmarks((prev) =>
                      prev.filter(
                        (b) => b.content !== content && b.title !== title,
                      ),
                    );
                  } else {
                    setBookmarks((prev) => [
                      {
                        id: "b_" + Date.now(),
                        title,
                        type,
                        timestamp: "Just now",
                        agentName: selectedAgent.name,
                        content,
                      },
                      ...prev,
                    ]);
                  }
                }}
                activePrompt={activePrompt}
                onClearActivePrompt={() => setActivePrompt(null)}
                initialMessages={
                  activeHistoryId
                    ? historyList.find((h) => h.id === activeHistoryId)
                        ?.messages
                    : undefined
                }
                onMessagesChange={(msgs) => {
                  if (activeHistoryId) {
                    setHistoryList((prev) =>
                      prev.map((h) =>
                        h.id === activeHistoryId ? { ...h, messages: msgs } : h,
                      ),
                    );
                  } else if (msgs.length > 1 && selectedAgent) {
                    const newId = "h_" + Date.now();
                    const firstUserMsg = msgs.find((m) => m.role === "user")?.content || "บทสนทนาใหม่";
                    const newHistoryItem: HistoryItem = {
                      id: newId,
                      title: firstUserMsg.length > 35 ? firstUserMsg.slice(0, 35) + "..." : firstUserMsg,
                      agentId: selectedAgent.id,
                      branchId: selectedBranch?.id,
                      timestamp: "Just now",
                      messages: msgs,
                    };
                    setHistoryList((prev) => [newHistoryItem, ...prev]);
                    setActiveHistoryId(newId);
                  }
                }}
                onToggleBookmarks={() => setIsBookmarksOpen(!isBookmarksOpen)}
                onToggleNotifications={() =>
                  setIsNotificationsOpen(!isNotificationsOpen)
                }
                unreadNotificationsCount={
                  notifications.filter((n) => n.isNew).length
                }
              />
            )}
            {currentView === "settings" && (
              <SettingsView
                user={currentUser}
                theme={theme}
                onThemeChange={setTheme}
                screenSize={screenSize}
                onScreenSizeChange={handleScreenSizeChange}
                onUpdateUser={(update) => {
                  if (
                    update.email &&
                    currentUser &&
                    update.email.toLowerCase() !==
                      currentUser.email.toLowerCase()
                  ) {
                    setPermissions((prev) => {
                      const oldEmail = currentUser!.email.toLowerCase();
                      const newEmail = update.email!.toLowerCase();
                      const perms = prev[oldEmail] || {};
                      const next = { ...prev };
                      delete next[oldEmail];
                      next[newEmail] = perms;
                      return next;
                    });
                  }
                  setCurrentUser((prev) =>
                    prev ? { ...prev, ...update } : null,
                  );
                  setAllUsers((prev) =>
                    prev.map((u) =>
                      u.email.toLowerCase() === currentUser?.email.toLowerCase()
                        ? { ...u, ...update }
                        : u,
                    ),
                  );
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </MainLayout>

      <PermissionManagerModal
        user={permissionUser}
        isOpen={isPermissionModalOpen}
        onClose={() => setIsPermissionModalOpen(false)}
        userPermissions={
          permissionUser
            ? permissions[permissionUser.email.toLowerCase()] || {}
            : {}
        }
        onSave={savePermissions}
      />

      <BookmarkPanel
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarks={bookmarks}
        onRemoveBookmark={(id) =>
          setBookmarks((prev) => prev.filter((b) => b.id !== id))
        }
        onUseBookmark={(content) => {
          setActivePrompt(content);
          setIsBookmarksOpen(false);
          if (currentView !== "chat-session") {
            if (!selectedAgent) {
              setSelectedAgent(AGENTS[0]);
            }
            setCurrentView("chat-session");
          }
        }}
      />

      <NotificationPanel
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAsRead={handleMarkAsRead}
        onMarkAllAsRead={handleMarkAllAsRead}
      />

      <VideoTutorialModal
        isOpen={isVideoTutorialOpen}
        onClose={() => setIsVideoTutorialOpen(false)}
      />
    </div>
  );
}
