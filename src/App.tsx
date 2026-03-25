/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Activity, 
  Users, 
  ShieldCheck, 
  TrendingUp, 
  Database, 
  Cpu, 
  Stethoscope, 
  Globe, 
  Target, 
  Briefcase, 
  Settings, 
  PieChart, 
  Calendar, 
  FileText, 
  Rocket, 
  AlertTriangle, 
  DollarSign,
  CheckCircle2,
  Clock,
  LayoutDashboard
} from 'lucide-react';

// --- Types ---
interface SlideProps {
  children: React.ReactNode;
  isDark?: boolean;
}

// --- Components ---

const Slide: React.FC<SlideProps> = ({ children, isDark = false }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
    className={`slide-content flex flex-col p-12 ${isDark ? 'slide-dark' : 'bg-white'}`}
  >
    {children}
  </motion.div>
);

const SectionCover: React.FC<{ index: string; title: string }> = ({ index, title }) => (
  <Slide isDark>
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-8xl font-bold text-brand-accent mb-6 font-mono"
      >
        {index}
      </motion.div>
      <motion.h2 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-6xl font-bold tracking-tight"
      >
        {title}
      </motion.h2>
    </div>
  </Slide>
);

const Card: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; index?: string }> = ({ title, icon, children, index }) => (
  <div className="card flex flex-col h-full">
    <div className="flex items-center gap-3 mb-4">
      {index && <span className="w-8 h-8 rounded-full bg-brand-accent/20 text-brand-accent flex items-center justify-center font-bold text-sm">{index}</span>}
      <div className="p-2 rounded-lg bg-brand-light/10 text-brand-light">
        {icon}
      </div>
      <h3 className="font-bold text-lg text-brand-deep">{title}</h3>
    </div>
    <div className="text-gray-600 text-sm leading-relaxed flex-1">
      {children}
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Cover
    <Slide isDark key="cover">
      <div className="flex-1 flex flex-col items-center justify-center text-center relative">
        <div className="absolute top-0 left-0 text-sm opacity-60 font-mono">2026 / 03 / 24</div>
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-4 px-4 py-1 rounded-full border border-brand-accent/30 text-brand-accent text-sm font-medium"
        >
          HEALTH TECH INNOVATION
        </motion.div>
        <h1 className="text-7xl font-bold mb-4 tracking-tighter leading-none">
          Linkyun（云联）<br />
          <span className="text-brand-accent">健康科技有限公司</span>
        </h1>
        <p className="text-2xl font-light opacity-80 mb-12 tracking-widest uppercase">项目计划</p>
        <div className="h-px w-24 bg-brand-accent mb-8" />
        <p className="text-xl font-medium">汇报人：郭骐玮</p>
        
        {/* Background Decoration */}
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          <Activity size={400} />
        </div>
      </div>
    </Slide>,

    // Slide 2: TOC
    <Slide key="toc">
      <h2 className="slide-title">CONTENTS 目录</h2>
      <div className="flex-1 flex flex-col justify-center gap-8 max-w-2xl mx-auto w-full">
        {[
          { id: "01", title: "立项依据" },
          { id: "02", title: "计划项目管理" },
          { id: "03", title: "计划项目保障机制" }
        ].map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-8 group cursor-pointer"
            onClick={() => setCurrentSlide(i === 0 ? 2 : i === 1 ? 14 : 18)}
          >
            <span className="text-5xl font-bold text-brand-accent font-mono group-hover:scale-110 transition-transform">{item.id}</span>
            <div className="flex-1 border-b border-gray-100 pb-4">
              <span className="text-3xl font-medium text-brand-deep group-hover:text-brand-light transition-colors">{item.title}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </Slide>,

    // Slide 3: Section 1 Cover
    <SectionCover key="s1-cover" index="01" title="立项依据" />,

    // Slide 4: Entity Info
    <Slide key="entity">
      <h2 className="slide-title">实体运行机构</h2>
      <div className="flex-1 grid grid-cols-2 gap-12 items-center">
        <div>
          <div className="mb-8">
            <h3 className="text-3xl font-bold text-brand-light mb-4">Linkyun（云联）健康科技有限公司</h3>
            <span className="px-3 py-1 bg-brand-accent/10 text-brand-accent rounded text-sm font-bold">拟注册</span>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed">
            本次项目的实体运行机构，目前处于拟注册状态。
            <br /><br />
            依托平台 <span className="text-brand-light font-mono">linkyun.co</span>，围绕健康科技开展相关业务，致力于通过 AI 技术解决医疗资源分配不均的问题。
          </p>
        </div>
        <div className="relative aspect-square flex items-center justify-center">
          <div className="absolute inset-0 bg-brand-deep/5 rounded-full animate-pulse" />
          <div className="relative z-10 p-12 bg-white rounded-full shadow-xl border border-brand-deep/10">
            <Globe size={120} className="text-brand-deep" />
          </div>
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/20 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-light/20 rounded-full blur-3xl" />
        </div>
      </div>
    </Slide>,

    // Slide 5: Background
    <Slide key="background">
      <h2 className="slide-title">项目来源及背景</h2>
      <div className="flex-1 grid grid-cols-2 gap-8">
        <Card title="慢病患者多且医患比失衡" icon={<Users />}>
          我国慢病患者超 <span className="accent-number text-2xl">4亿</span>，每千人仅 <span className="accent-number text-2xl">3.04</span> 名执业医师。
          <br /><br />
          医生日均诊治 <span className="accent-number text-2xl">50余名</span> 患者，难以实现持续健康监测——这正是本项目的核心机遇。
        </Card>
        <Card title="基于已构建的 Linkyun 平台" icon={<Cpu />}>
          本项目基于创始人已构建的 Linkyun 平台，独创<span className="text-brand-deep font-bold">“HAH互动”</span>实时提示词注入技术。
          <br /><br />
          可实现医生对 AI 患者管理 Agent 的毫秒级干预，完整契合 HAH 协议，确保医疗建议的专业性与安全性。
        </Card>
      </div>
    </Slide>,

    // Slide 6: Market
    <Slide key="market">
      <h2 className="slide-title">行业及市场前景</h2>
      <div className="flex-1 grid grid-cols-3 gap-6">
        <div className="card bg-brand-deep text-white border-0">
          <div className="text-brand-accent text-4xl font-bold mb-2">1000亿</div>
          <h3 className="font-bold mb-4">中国智慧医疗市场</h3>
          <p className="text-sm opacity-80">2025年市场规模突破千亿，慢病管理年复合增长率 <span className="text-brand-accent font-bold">28%</span>。</p>
        </div>
        <div className="card">
          <div className="text-brand-light text-4xl font-bold mb-2">450亿</div>
          <h3 className="font-bold mb-4 text-brand-deep">全球AI医疗市场</h3>
          <p className="text-sm text-gray-600">2030年预计达450亿美元，年复合增长率 <span className="text-brand-light font-bold">37.5%</span>。</p>
        </div>
        <div className="card">
          <div className="text-brand-accent text-4xl font-bold mb-2">海南自贸港</div>
          <h3 className="font-bold mb-4 text-brand-deep">先行先试政策</h3>
          <p className="text-sm text-gray-600">乐城国际医疗先行区为本项目提供政策基础，有利于加速推广与落地。</p>
        </div>
      </div>
    </Slide>,

    // Slide 7: Tech/Business Model
    <Slide key="tech">
      <h2 className="slide-title">技术与商业模式</h2>
      <div className="flex-1 grid grid-cols-2 gap-6">
        <Card title="HAH 协议架构" icon={<Activity />} index="01">
          医生通过“HAH互动”管控台实时监控 AI 与患者对话，在关键节点一键介入。
        </Card>
        <Card title="边缘计算私有化部署" icon={<ShieldCheck />} index="02">
          患者数据零出院，满足《个人信息保护法》合规，保障数据安全。
        </Card>
        <Card title="RAG 知识库" icon={<Database />} index="03">
          接入 EMR/HIS，Agent 基于个人病史、用药记录进行个性化对话。
        </Card>
        <Card title="SaaS 订阅制" icon={<DollarSign />} index="04">
          基础版 <span className="text-brand-deep font-bold">9,800 元/年</span>，专业版 <span className="text-brand-deep font-bold">29,800 元/年</span>。
        </Card>
      </div>
    </Slide>,

    // Slide 8: Analysis
    <Slide key="analysis">
      <h2 className="slide-title">创业过程、机会与商业分析</h2>
      <div className="flex-1 flex flex-col gap-6">
        <div className="p-6 bg-brand-accent/5 rounded-xl border-l-4 border-brand-accent">
          <h3 className="font-bold text-brand-deep mb-2 flex items-center gap-2">
            <Target size={20} /> 填补市场空白
          </h3>
          <p className="text-gray-600">现有 AI 医疗产品无法实现医生实时干预，本项目“HAH互动”功能填补这一空白。</p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 bg-gray-50 rounded-xl">
            <h3 className="font-bold text-brand-deep mb-2">竞品分析</h3>
            <p className="text-sm text-gray-600">微脉、京东健康聚焦挂号问诊，不做持续慢病管理；平安健康定制弱且数据在云端。</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl">
            <h3 className="font-bold text-brand-deep mb-2">推广策略</h3>
            <p className="text-sm text-gray-600">院内部署、模块化插件；天使轮聚焦小型医疗机构，以口碑效应撬动市场。</p>
          </div>
        </div>
      </div>
    </Slide>,

    // Slide 9: Team
    <Slide key="team">
      <h2 className="slide-title">创业团队组建</h2>
      <div className="flex-1 grid grid-cols-5 gap-4">
        {[
          { role: "项目负责人", desc: "全栈开发能力，主导 Linkyun 平台开发", icon: <Rocket /> },
          { role: "医学顾问", desc: "临床背景，负责需求调研与合规审核", icon: <Stethoscope /> },
          { role: "前端开发", desc: "负责监控台 UI 及小程序界面开发", icon: <LayoutDashboard /> },
          { role: "市场与商务", desc: "负责医院客户拓展与合作谈判", icon: <Briefcase /> },
          { role: "运营与数据", desc: "负责用户增长、数据分析与客户成功", icon: <TrendingUp /> }
        ].map((member, i) => (
          <div key={i} className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="w-16 h-16 rounded-full bg-brand-deep text-white flex items-center justify-center mb-4 shadow-lg">
              {member.icon}
            </div>
            <h3 className="font-bold text-brand-deep text-sm mb-2">{member.role}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{member.desc}</p>
          </div>
        ))}
      </div>
    </Slide>,

    // Slide 10: Management
    <Slide key="management">
      <h2 className="slide-title">管理模式</h2>
      <div className="flex-1 grid grid-cols-3 gap-8">
        <Card title="扁平化敏捷管理" icon={<Settings />}>
          以 OKR 目标体系追踪季度关键成果，提升项目响应速度与执行效率。
        </Card>
        <Card title="双导师制" icon={<Users />}>
          学校导师提供学术支持，企业导师提供产业资源与商业指导。
        </Card>
        <Card title="复盘与协作" icon={<Activity />}>
          每两周举行项目复盘会议，依托 GitHub 进行代码版本管理与任务协作。
        </Card>
      </div>
    </Slide>,

    // Slide 11: Financing
    <Slide key="financing">
      <h2 className="slide-title">创业投融资计划</h2>
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex gap-6 items-start">
          <div className="w-12 h-12 rounded-full bg-brand-accent text-white flex items-center justify-center shrink-0">1</div>
          <div className="flex-1 p-4 bg-white border rounded-xl">
            <h3 className="font-bold text-brand-deep">现阶段：本次申请资金用途</h3>
            <p className="text-gray-600">申请 <span className="text-brand-accent font-bold">2万元</span>，用于产品开发（API、服务器）及市场调研差旅费。</p>
          </div>
        </div>
        <div className="flex gap-6 items-start">
          <div className="w-12 h-12 rounded-full bg-brand-light text-white flex items-center justify-center shrink-0">2</div>
          <div className="flex-1 p-4 bg-white border rounded-xl">
            <h3 className="font-bold text-brand-deep">中期：融资计划（2027）</h3>
            <p className="text-gray-600">申报海南省扶持基金 <span className="text-brand-light font-bold">50万元</span>，并寻求天使轮融资 <span className="text-brand-light font-bold">100万元</span>。</p>
          </div>
        </div>
        <div className="flex gap-6 items-start">
          <div className="w-12 h-12 rounded-full bg-brand-deep text-white flex items-center justify-center shrink-0">3</div>
          <div className="flex-1 p-4 bg-white border rounded-xl">
            <h3 className="font-bold text-brand-deep">长期：融资计划（2028）</h3>
            <p className="text-gray-600">寻求 A 轮融资 <span className="text-brand-deep font-bold">500万元</span>，用于全国市场渗透。</p>
          </div>
        </div>
      </div>
    </Slide>,

    // Slide 12: Growth
    <Slide key="growth">
      <h2 className="slide-title">企业成长预测</h2>
      <div className="flex-1 grid grid-cols-3 gap-8 items-center">
        {[
          { year: "第一年", range: "2026.07–2027.06", goal: "完成 MVP，签约 3–5家 试点医院，年收入 10–20万元。" },
          { year: "第二年", range: "2027.07–2028.06", goal: "迭代产品，签约 20家 客户，年收入突破 100万元。" },
          { year: "第三年", range: "2028.07–", goal: "扩展至全国，年收入目标 500万元，启动 A 轮融资。" }
        ].map((item, i) => (
          <div key={i} className={`p-8 rounded-2xl flex flex-col gap-4 ${i === 2 ? 'bg-brand-deep text-white' : 'bg-gray-50'}`}>
            <h3 className="text-2xl font-bold">{item.year}</h3>
            <div className="text-xs opacity-60 font-mono">{item.range}</div>
            <p className="text-sm leading-relaxed">{item.goal}</p>
          </div>
        ))}
      </div>
    </Slide>,

    // Slide 13: Risk
    <Slide key="risk">
      <h2 className="slide-title">风险防范</h2>
      <div className="flex-1 grid grid-cols-2 gap-6">
        <Card title="医疗合规风险" icon={<ShieldCheck />}>
          定位为医生管理工具而非诊疗工具，不生成诊断结论，规避法规限制。
        </Card>
        <Card title="数据安全风险" icon={<Database />}>
          边缘计算私有化部署，患者数据零出院，符合《个人信息保护法》。
        </Card>
        <Card title="AI 输出质量风险" icon={<AlertTriangle />}>
          RAG 知识库 + 医生实时干预；红旗症状强制升级为人工接管。
        </Card>
        <Card title="市场推广风险" icon={<TrendingUp />}>
          初期选择合作密切的基层机构试点，以口碑效应降低推广成本。
        </Card>
      </div>
    </Slide>,

    // Slide 14: Benefits
    <Slide key="benefits">
      <h2 className="slide-title">预期效益分析</h2>
      <div className="flex-1 grid grid-cols-3 gap-8">
        <div className="flex flex-col items-center text-center">
          <div className="text-5xl font-bold text-brand-accent mb-4 font-mono">3年</div>
          <h3 className="font-bold text-brand-deep mb-2">经济效益</h3>
          <p className="text-sm text-gray-500">预计3年内实现盈利，验证商业模式可行性。</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="text-5xl font-bold text-brand-accent mb-4 font-mono">↑4倍</div>
          <h3 className="font-bold text-brand-deep mb-2">社会效益</h3>
          <p className="text-sm text-gray-500">单医生服务患者从 50人 提至 200人，节省成本 15%–25%。</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="text-5xl font-bold text-brand-accent mb-4 font-mono">1-2篇</div>
          <h3 className="font-bold text-brand-deep mb-2">学术成果</h3>
          <p className="text-sm text-gray-500">发表学术论文，申请软件著作权 1项。</p>
        </div>
      </div>
    </Slide>,

    // Slide 15: Section 2 Cover
    <SectionCover key="s2-cover" index="02" title="计划项目管理" />,

    // Slide 16: Personnel
    <Slide key="personnel">
      <h2 className="slide-title">计划项目人员组成及分工</h2>
      <div className="flex-1 grid grid-cols-1 gap-4 overflow-y-auto pr-4">
        {[
          { role: "项目负责人", pct: "30%", desc: "全栈开发能力，主导 Linkyun 平台开发及医疗场景定制化。" },
          { role: "医学顾问", pct: "20%", desc: "临床背景，负责需求调研、系统测试与合规审核。" },
          { role: "前端开发", pct: "20%", desc: "负责医生监控台及患者小程序界面开发。" },
          { role: "市场商务", pct: "15%", desc: "承担医院客户拓展及合作谈判工作。" },
          { role: "运营数据", pct: "15%", desc: "负责数据分析、用户反馈整理与报告撰写。" }
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-6 p-4 bg-gray-50 rounded-xl">
            <div className="w-16 text-2xl font-bold text-brand-accent font-mono">{item.pct}</div>
            <div className="flex-1">
              <h3 className="font-bold text-brand-deep">{item.role}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Slide>,

    // Slide 17: Timeline
    <Slide key="timeline">
      <h2 className="slide-title">计划项目时间安排</h2>
      <div className="flex-1 flex flex-col justify-center gap-8 pl-8">
        {[
          { date: "2026.07–2026.09", title: "市场调研", desc: "梳理3家医院需求，完成需求分析文档。" },
          { date: "2026.10–2027.03", title: "核心开发", desc: "完成 HAH 引擎、监控台、小程序开发，试点部署。" },
          { date: "2027.04–2027.09", title: "迭代优化", desc: "扩展至3家医院，完成商业模式验证。" },
          { date: "2027.10–2028.06", title: "规模化运营", desc: "申报知识产权，扩大市场份额，结题报告。" }
        ].map((item, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-dot" />
            <div className="flex items-center gap-4 mb-1">
              <span className="text-brand-accent font-mono font-bold">{item.date}</span>
              <span className="text-xl font-bold text-brand-deep">{item.title}</span>
            </div>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </Slide>,

    // Slide 18: Deliverables
    <Slide key="deliverables">
      <h2 className="slide-title">提供成果的形式</h2>
      <div className="flex-1 grid grid-cols-5 gap-4">
        {[
          { name: "软件产品", icon: <LayoutDashboard />, desc: "智能患者管理平台源码及文档" },
          { name: "知识产权", icon: <ShieldCheck />, desc: "申请软件著作权 1项" },
          { name: "研究报告", icon: <FileText />, desc: "HAH 协议医疗应用研究报告" },
          { name: "学术成果", icon: <Globe />, desc: "学术论文 1篇" },
          { name: "结题报告", icon: <CheckCircle2 />, desc: "完整项目研究报告" }
        ].map((item, i) => (
          <div key={i} className="card flex flex-col items-center text-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-light/10 text-brand-light flex items-center justify-center">
              {item.icon}
            </div>
            <h3 className="font-bold text-brand-deep text-sm">{item.name}</h3>
            <p className="text-xs text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </Slide>,

    // Slide 19: Section 3 Cover
    <SectionCover key="s3-cover" index="03" title="计划项目保障机制" />,

    // Slide 20: Budget
    <Slide key="budget">
      <h2 className="slide-title">经费预算及经费使用</h2>
      <div className="flex-1 grid grid-cols-3 gap-4">
        {[
          { cat: "资料费", amt: "0.2万元", desc: "购买医疗信息化相关文献资料。" },
          { cat: "知识产权事务费", amt: "0.303万元", desc: "软著申请费、论文版面费。" },
          { cat: "差旅费", amt: "0.505万元", desc: "医院走访调研交通及餐饮。" },
          { cat: "专家咨询劳务费", amt: "0.202万元", desc: "医疗专家及技术顾问费用。" },
          { cat: "邮寄费", amt: "0.05万元", desc: "项目材料邮寄费用。" },
          { cat: "其他费用", amt: "0.75万元", desc: "云服务器、API 调用订阅费。" }
        ].map((item, i) => (
          <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="text-xs text-gray-400 font-mono mb-1">#{String(i + 1).padStart(2, '0')}</div>
            <h3 className="font-bold text-brand-deep text-sm mb-1">{item.cat}</h3>
            <div className="text-brand-accent font-bold mb-2">{item.amt}</div>
            <p className="text-xs text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </Slide>,

    // Slide 21: Conditions
    <Slide key="conditions">
      <h2 className="slide-title">已具备的基本条件</h2>
      <div className="flex-1 grid grid-cols-2 gap-6">
        <Card title="技术基础" icon={<Cpu />}>
          Linkyun Agent 平台已上线，具备 AI Agent 创建、实时提示词注入、RAG 等核心功能。
        </Card>
        <Card title="设备条件" icon={<Settings />}>
          团队成员配备个人开发设备，云服务器已完成基础配置，满足开发需求。
        </Card>
        <Card title="指导资源" icon={<Users />}>
          已联系学校医学信息学导师提供学术指导，并积极引入企业导师。
        </Card>
        <Card title="调研资源" icon={<SearchIcon />}>
          已与海口市某社区卫生服务中心初步接触，具备需求调研渠道。
        </Card>
      </div>
    </Slide>,

    // Slide 22: End
    <Slide isDark key="end">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="text-sm opacity-60 font-mono mb-4 tracking-widest">THE END</div>
        <h1 className="text-8xl font-bold mb-12 tracking-tighter">谢谢观看</h1>
        <div className="flex gap-12 items-center opacity-80">
          <div className="flex items-center gap-2">
            <Activity className="text-brand-accent" />
            <span className="font-bold">Linkyun Health</span>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="text-sm">让医疗触手可及</div>
        </div>
      </div>
    </Slide>
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="slide-container bg-gray-900">
      <AnimatePresence mode="wait">
        <div key={currentSlide} className="w-full flex justify-center">
          {slides[currentSlide]}
        </div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 right-8 flex items-center gap-4 z-50">
        <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white font-mono text-sm border border-white/10">
          {currentSlide + 1} / {slides.length}
        </div>
        <button 
          onClick={prevSlide}
          className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors border border-white/10"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="p-3 rounded-full bg-brand-accent text-brand-deep hover:bg-brand-accent/80 transition-colors shadow-lg shadow-brand-accent/20"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-brand-accent transition-all duration-300 z-50" style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }} />
    </div>
  );
}

// Helper icon for Slide 21
function SearchIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  );
}
