import React, { useState } from 'react';
import {
  Search,
  Send,
  ShieldCheck,
  CreditCard,
  PackageCheck,
  ArrowLeft,
  Clock,
} from 'lucide-react';

interface WorkflowStepNode {
  id: number;
  title: string;
  actor: string;
  slaSeconds: number;
  slaLabel: string;
  inputArtifact: string;
  outputArtifact: string;
  icon: React.ElementType;
}

const WORKFLOW_NODES: WorkflowStepNode[] = [
  {
    id: 0,
    title: 'جستجو و تخمین هزینه',
    actor: 'بیمار',
    slaSeconds: 45,
    slaLabel: '۴۵ ثانیه',
    inputArtifact: 'نام دارو + نوع بیمه',
    outputArtifact: 'پیش‌برآورد ریالی',
    icon: Search,
  },
  {
    id: 1,
    title: 'ثبت نسخه و OCR',
    actor: 'بیمار / سرور',
    slaSeconds: 30,
    slaLabel: '۳۰ ثانیه',
    inputArtifact: 'کد بیمه یا تصویر',
    outputArtifact: 'سفارش کد عددی',
    icon: Send,
  },
  {
    id: 2,
    title: 'تایید بالینی و انبار',
    actor: 'داروساز مسئول',
    slaSeconds: 90,
    slaLabel: '۹۰ ثانیه',
    inputArtifact: 'سفارش ثبت‌شده',
    outputArtifact: 'رزرو قطعی و پیامک',
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: 'تسویه شفاف / BNPL',
    actor: 'درگاه / اقساط',
    slaSeconds: 20,
    slaLabel: '۲۰ ثانیه',
    inputArtifact: 'پیش‌فاکتور نهایی',
    outputArtifact: 'رسید پرداخت / قسط',
    icon: CreditCard,
  },
  {
    id: 4,
    title: 'تحویل باجه اکسپرس',
    actor: 'باجه ۲ دقیقه‌ای',
    slaSeconds: 120,
    slaLabel: '۱۲۰ ثانیه',
    inputArtifact: 'بارکد و کد سلامت',
    outputArtifact: 'تحویل بدون صف',
    icon: PackageCheck,
  },
];

/**
 * Standalone Interactive Workflow Diagram & SLA Telemetry Table
 */
export const WorkflowDiagramSection: React.FC = () => {
  const [activeFlowStep, setActiveFlowStep] = useState<number>(2);
  const inspectedFlow = WORKFLOW_NODES[activeFlowStep] || WORKFLOW_NODES[0];
  const totalSlaMinutes = Math.round(
    WORKFLOW_NODES.reduce((acc, s) => acc + s.slaSeconds, 0) / 60
  );

  return (
    <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 sm:p-8 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-6 text-right animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f3e5f0] dark:border-[#590d22]">
        <h3 className="text-lg sm:text-xl font-black text-[#38040e] dark:text-white">
          نمودار گردش‌کار تعاملی (Workflow)
        </h3>
        <div className="px-4 py-1.5 rounded-2xl bg-[#fdf0f7] dark:bg-[#38040e] border border-[#e0b1cb] dark:border-[#7209b7] text-xs font-black text-[#f72585] flex items-center gap-1.5">
          <Clock size={14} />
          <span>مجموع SLA چرخه: ~{totalSlaMinutes} دقیقه</span>
        </div>
      </div>

      {/* Connected Horizontal Flowchart Diagram */}
      <div className="p-4 sm:p-6 rounded-3xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] overflow-x-auto">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2 min-w-[640px] lg:min-w-0">
          {WORKFLOW_NODES.map((node, idx) => {
            const Icon = node.icon;
            const isActive = activeFlowStep === node.id;
            const isCompleted = node.id < activeFlowStep;
            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => setActiveFlowStep(node.id)}
                  className={`flex-1 p-4 rounded-2xl border-2 text-right transition-all cursor-pointer relative ${
                    isActive
                      ? 'bg-gradient-to-br from-[#590d22] to-[#7209b7] text-white border-transparent shadow-lg scale-[1.03]'
                      : isCompleted
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-900 dark:text-emerald-200'
                      : 'bg-white dark:bg-[#1f0714] border-[#ecd3e5] dark:border-[#590d22] text-[#38040e] dark:text-white hover:border-[#f72585]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon
                      size={18}
                      className={
                        isActive ? 'text-white' : isCompleted ? 'text-emerald-600' : 'text-[#f72585]'
                      }
                    />
                    <span className="text-[10px] font-mono font-black opacity-85">{node.slaLabel}</span>
                  </div>
                  <h5 className="text-xs font-black">{node.title}</h5>
                  <span className="text-[10px] opacity-80 block mt-1">{node.actor}</span>
                </button>

                {idx < WORKFLOW_NODES.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center shrink-0 text-[#f72585]">
                    <ArrowLeft size={18} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Interactive SLA Telemetry Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
        <table className="w-full text-right text-xs">
          <thead className="bg-[#f7eef7] dark:bg-[#2b091f] text-[#38040e] dark:text-white font-black">
            <tr>
              <th className="p-3">گام</th>
              <th className="p-3">نقش مسئول</th>
              <th className="p-3">ورودی مرحله</th>
              <th className="p-3">خروجی نهایی</th>
              <th className="p-3 text-center">زمان هدف SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22]">
            {WORKFLOW_NODES.map((node) => {
              const isSelected = node.id === inspectedFlow.id;
              return (
                <tr
                  key={node.id}
                  onClick={() => setActiveFlowStep(node.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#fdf0f7] dark:bg-[#38040e]'
                      : 'hover:bg-[#FCF9F5] dark:hover:bg-[#250918]'
                  }`}
                >
                  <td className="p-3 font-black text-[#590d22] dark:text-[#f72585]">
                    {node.id + 1}. {node.title}
                  </td>
                  <td className="p-3 font-bold text-[#7209b7] dark:text-white">{node.actor}</td>
                  <td className="p-3 text-[#6e5564] dark:text-[#d8b4cc]">{node.inputArtifact}</td>
                  <td className="p-3 text-emerald-700 dark:text-emerald-400 font-bold">
                    {node.outputArtifact}
                  </td>
                  <td className="p-3 text-center font-mono font-black text-[#38040e] dark:text-white">
                    {node.slaLabel}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
