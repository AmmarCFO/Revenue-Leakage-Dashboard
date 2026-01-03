
import React, { useState, useMemo } from 'react';
import Header_ar from './components/Header_ar';
import { Section } from './components/DashboardComponents';
import { FadeInUp } from './components/AnimatedWrappers';
import { motion, AnimatePresence } from 'framer-motion';
import { PortfolioStats, VacantUnit } from './types';
import { SearchIcon, FilterIcon, ChevronDownIcon, ChartBarIcon } from './components/Icons';

const formatCurrency = (value: number) => {
    return `${Math.round(value).toLocaleString('ar-SA')} ريال`;
};

// --- NEW COMPONENT: Unit Mix Analysis (Arabic) ---
const UnitMixAnalysis: React.FC<{ vacantUnits: VacantUnit[] }> = ({ vacantUnits }) => {
    const analysis = useMemo(() => {
        const counts: Record<string, { count: number; value: number; label: string }> = {};
        
        vacantUnits.forEach(unit => {
            let simpleType = unit.type || 'Unknown';
            let label = simpleType;

            // Normalize and Translate
            if (simpleType.includes('Studio')) { simpleType = 'Studio'; label = 'استوديو'; }
            else if (simpleType.includes('Master')) { simpleType = 'Master Room'; label = 'غرفة ماستر'; }
            else if (simpleType.includes('Bedroom')) { simpleType = 'Bedroom'; label = 'غرفة نوم'; }
            else if (simpleType.includes('Suite')) { simpleType = 'Suite'; label = 'جناح'; }
            else if (simpleType.includes('Shared')) { simpleType = 'Shared Room'; label = 'غرفة مشتركة'; }
            
            if (!counts[simpleType]) counts[simpleType] = { count: 0, value: 0, label };
            counts[simpleType].count++;
            counts[simpleType].value += unit.price;
        });

        return Object.entries(counts)
            .sort((a, b) => b[1].value - a[1].value); 
    }, [vacantUnits]);

    const totalValue = analysis.reduce((sum, item) => sum + item[1].value, 0);

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-full text-right">
            <h3 className="text-lg font-bold text-[#1D1D1F] mb-6 flex items-center gap-2">
                <ChartBarIcon className="w-5 h-5 text-gray-400" />
                الشواغر حسب نوع الوحدة
            </h3>
            <div className="space-y-5">
                {analysis.map(([key, data]) => {
                    const percent = (data.value / totalValue) * 100;
                    return (
                        <div key={key}>
                            <div className="flex justify-between text-sm font-medium mb-1.5">
                                <span className="text-gray-700">{data.label} <span className="text-gray-400 text-xs mr-1">({data.count} وحدات)</span></span>
                                <span className="text-gray-900 font-bold">{formatCurrency(data.value)}</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden flex justify-end">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${percent}%` }}
                                    transition={{ duration: 1, ease: 'easeOut' }}
                                    className="bg-rose-500 h-full rounded-full"
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// --- NEW COMPONENT: Executive Alerts (Arabic) ---
const ExecutiveAlerts: React.FC<{ properties: any[] }> = ({ properties }) => {
    const alerts = useMemo(() => {
        const list = [];
        
        const criticalProps = properties.filter(p => p.occupancyRate < 0.70);
        if (criticalProps.length > 0) {
            list.push({
                type: 'critical',
                title: 'خطر الشواغر المرتفع',
                message: `${criticalProps.length} عقارات لديها نسبة إشغال أقل من ٧٠٪. يجب الانتباه لـ ${criticalProps[0].name}.`
            });
        }

        const highLeakage = properties.sort((a, b) => b.monthlyLeakage - a.monthlyLeakage)[0];
        if (highLeakage) {
            list.push({
                type: 'warning',
                title: 'أعلى تسرب للإيرادات',
                message: `${highLeakage.name} يمثل أعلى تسرب شهري بقيمة ${formatCurrency(highLeakage.monthlyLeakage)}.`
            });
        }

        // 3. Shared Room Issue (Heuristic: Look for 'Shared' in property name OR vacant unit type)
        const sharedRoomProp = properties.find(p => 
            p.name.includes('Shared') || 
            p.name.includes('مشتركة') ||
            p.vacantUnitDetails?.some((u: VacantUnit) => u.type.toLowerCase().includes('shared'))
        );
        if (sharedRoomProp && sharedRoomProp.vacantUnits > 5) {
             list.push({
                type: 'info',
                title: 'أداء الوحدات المشتركة',
                message: `السكن المشترك في ${sharedRoomProp.name} به ${sharedRoomProp.vacantUnits} سرير شاغر. يرجى مراجعة استراتيجية التسعير.`
            });
        }

        return list;
    }, [properties]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-right">
            {alerts.map((alert, idx) => (
                <div 
                    key={idx} 
                    className={`p-4 rounded-2xl border-r-4 shadow-sm ${
                        alert.type === 'critical' ? 'bg-rose-50 border-rose-500' :
                        alert.type === 'warning' ? 'bg-amber-50 border-amber-500' :
                        'bg-blue-50 border-blue-500'
                    }`}
                >
                    <h4 className={`font-bold text-sm mb-1 uppercase tracking-wide ${
                         alert.type === 'critical' ? 'text-rose-700' :
                         alert.type === 'warning' ? 'text-amber-700' :
                         'text-blue-700'
                    }`}>{alert.title}</h4>
                    <p className="text-sm text-gray-700 leading-snug">{alert.message}</p>
                </div>
            ))}
        </div>
    );
};

const RevenueLedger: React.FC<{ 
    potential: number; 
    actual: number;
    leakage: number;
}> = ({ potential, actual, leakage }) => {
    
    const actualPercent = potential > 0 ? Math.round((actual / potential) * 100) : 0;
    const leakagePercent = potential > 0 ? Math.round((leakage / potential) * 100) : 0;

    return (
        <div className="w-full space-y-8 text-right">
            {/* Main Big Number */}
            <div className="flex justify-between items-end border-b border-white/10 pb-6">
                <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-rose-400 mb-2 block flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
                        تسرب الإيرادات (يناير ٢٠٢٦)
                    </span>
                    <span className="text-4xl sm:text-6xl font-black text-rose-500 tracking-tighter tabular-nums drop-shadow-[0_0_15px_rgba(244,63,94,0.3)]">
                        {formatCurrency(leakage)}
                    </span>
                </div>
                <div className="text-left">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">الأثر المالي</span>
                    <span className="text-xl font-bold text-white/90">{leakagePercent}% خسارة</span>
                </div>
            </div>
            
            {/* Visual Bar */}
            <div className="relative h-4 bg-white/10 rounded-full overflow-hidden flex flex-row-reverse">
                {/* Captured Revenue */}
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${actualPercent}%` }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                    className="h-full bg-emerald-500 relative group"
                >
                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </motion.div>
                
                {/* Leakage */}
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${leakagePercent}%` }}
                    transition={{ duration: 1.2, delay: 0.5, ease: "circOut" }}
                    className="h-full bg-rose-500 relative shadow-[0_0_15px_rgba(244,63,94,0.5)]"
                >
                    {/* Striped pattern for leakage */}
                     <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(45deg,rgba(0,0,0,.15) 25%,transparent 25%,transparent 50%,rgba(0,0,0,.15) 50%,rgba(0,0,0,.15) 75%,transparent 75%,transparent)', backgroundSize: '8px 8px' }}></div>
                </motion.div>
            </div>

            {/* Breakdown List */}
            <div className="space-y-4 pt-2">
                {/* Captured */}
                <div className="group px-3 py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex justify-between items-center transition-all hover:bg-emerald-500/10">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_currentColor]"></div>
                        <div>
                             <span className="block text-xs font-bold text-emerald-100 uppercase tracking-wider">الإيرادات المحققة</span>
                             <span className="text-[10px] text-emerald-400/60">وحدات مشغولة</span>
                        </div>
                    </div>
                    <div className="text-left">
                        <span className="block text-xl font-bold text-emerald-400 tabular-nums">{formatCurrency(actual)}</span>
                    </div>
                </div>

                {/* Leakage */}
                <div className="group px-3 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20 flex justify-between items-center transition-all hover:bg-rose-500/20 shadow-[0_4px_20px_rgba(244,63,94,0.1)]">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_currentColor] animate-pulse"></div>
                         <div>
                             <span className="block text-xs font-bold text-rose-100 uppercase tracking-wider">تسرب الإيرادات (المفقودة)</span>
                             <span className="text-[10px] text-rose-400/60">وحدات شاغرة</span>
                        </div>
                    </div>
                    <div className="text-left">
                        <span className="block text-xl font-bold text-rose-500 tabular-nums">{formatCurrency(leakage)}</span>
                    </div>
                </div>

                 {/* Total Potential */}
                 <div className="flex justify-between items-center px-3 opacity-60">
                    <span className="text-[10px] uppercase tracking-widest text-white">إجمالي الإيرادات المحتملة</span>
                    <span className="text-sm font-bold text-white">{formatCurrency(potential)}</span>
                </div>
            </div>
        </div>
    );
};

const PropertyRow: React.FC<{ 
    name: string; 
    total: number; 
    vacant: number; 
    leakage: number; 
    vacantDetails?: VacantUnit[];
}> = ({ name, total, vacant, leakage, vacantDetails = [] }) => {
    const [isOpen, setIsOpen] = useState(false);
    const occupancy = total > 0 ? Math.round(((total - vacant) / total) * 100) : 0;
    const isCritical = occupancy < 85;

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex flex-col bg-white rounded-2xl border transition-all duration-300 overflow-hidden text-right ${isOpen ? 'shadow-lg border-rose-200 ring-1 ring-rose-100' : 'shadow-sm border-gray-100 hover:shadow-md'}`}
        >
            {/* Header / Summary Row */}
            <div 
                onClick={() => setIsOpen(!isOpen)}
                className="grid grid-cols-12 gap-4 p-5 cursor-pointer items-center group relative"
            >
                {/* Visual Indicator Strip on Right */}
                <div className={`absolute right-0 top-0 bottom-0 w-1 ${isCritical ? 'bg-rose-500' : 'bg-emerald-500'} opacity-0 group-hover:opacity-100 transition-opacity`}></div>

                {/* Col 1: Name & Basic Stats */}
                <div className="col-span-12 md:col-span-5 flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex shrink-0 items-center justify-center text-sm font-bold ${isCritical ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                        {occupancy}%
                    </div>
                    <div className="min-w-0">
                        <h4 className="font-bold text-[#1D1D1F] text-lg truncate leading-tight" title={name}>{name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{total} وحدة إجمالية</span>
                            {vacant > 0 && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-600">
                                    {vacant} شاغرة
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Col 2: Occupancy Bar */}
                <div className="col-span-12 md:col-span-4 flex flex-col justify-center px-2">
                    <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        <span>نسبة الإشغال</span>
                        <span>{occupancy}%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${occupancy}%` }}
                            className={`h-full rounded-full ${isCritical ? 'bg-rose-500' : 'bg-emerald-500'}`}
                        />
                    </div>
                </div>

                {/* Col 3: Leakage & Toggle */}
                <div className="col-span-12 md:col-span-3 flex items-center justify-between md:justify-end gap-6 text-left">
                    <div>
                        <p className={`text-xl font-black tabular-nums tracking-tight ${leakage > 0 ? 'text-rose-500' : 'text-gray-900'}`}>
                            {formatCurrency(leakage)}
                        </p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                            خسارة الإيرادات
                        </p>
                    </div>
                    <div className={`w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-gray-100' : ''}`}>
                        <ChevronDownIcon className="w-4 h-4 text-gray-500" />
                    </div>
                </div>
            </div>

            {/* Expanded Content: Vacant Unit Grid */}
            <AnimatePresence>
                {isOpen && vacantDetails.length > 0 && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="bg-gray-50/50 border-t border-gray-100"
                    >
                        <div className="p-5 sm:p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h5 className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                                    مخزون الوحدات الشاغرة ({vacant})
                                </h5>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                                {vacantDetails.map((unit, idx) => (
                                    <div key={idx} className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-rose-200 transition-all group/card">
                                        <div className="flex flex-col h-full justify-between">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">الوحدة</span>
                                                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 truncate max-w-[80px]">{unit.type || 'عادي'}</span>
                                                </div>
                                                <p className="font-bold text-gray-800 text-sm truncate mt-1" title={unit.id}>{unit.id}</p>
                                            </div>
                                            <div className="mt-3 pt-3 border-t border-gray-50 text-left">
                                                <p className="text-rose-500 font-black text-lg tabular-nums tracking-tight">
                                                    {Math.round(unit.price).toLocaleString('ar-SA')}
                                                </p>
                                                <p className="text-[10px] text-gray-400 font-medium">ريال / شهرياً</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
                {isOpen && vacantDetails.length === 0 && (
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="bg-emerald-50/30 border-t border-emerald-100/50 p-6 text-center"
                    >
                        <span className="text-sm font-semibold text-emerald-600">جميع الوحدات مشغولة حالياً. أداء ممتاز!</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

interface AppProps {
    onToggleLanguage: () => void;
    portfolioData: PortfolioStats;
}

const App_ar: React.FC<AppProps> = ({ onToggleLanguage, portfolioData }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<'leakage' | 'occupancy' | 'name'>('leakage');

  // Translate Mock Data Names
  const translatePropName = (name: string) => {
      if (name.includes('King Faisal')) return name.replace('King Faisal', 'الملك فيصل');
      if (name.includes('Al Arid')) return name.replace('Al Arid', 'العارض');
      if (name.includes('Al Aqiq')) return name.replace('Al Aqiq', 'العقيق');
      if (name.includes('Al Malqa')) return name.replace('Al Malqa', 'الملقا');
      if (name.includes('Al Yasmin')) return name.replace('Al Yasmin', 'الياسمين');
      if (name.includes('Al Sulaimaniyah')) return name.replace('Al Sulaimaniyah', 'السليمانية');
      if (name.includes('Al Zahrah')) return name.replace('Al Zahrah', 'الزهرة');
      if (name.includes('Al Yarmouk')) return name.replace('Al Yarmouk', 'اليرموك');
      if (name.includes('Al Narjis')) return name.replace('Al Narjis', 'النرجس');
      if (name.includes('Al Nada')) return name.replace('Al Nada', 'الندى');
      if (name.includes('Al Salam')) return name.replace('Al Salam', 'السلام');
      if (name.includes('Al Qayrawan')) return name.replace('Al Qayrawan', 'القيروان');
      if (name.includes('Al Olaya')) return name.replace('Al Olaya', 'العليا');
      if (name.includes('Al Nakheel')) return name.replace('Al Nakheel', 'النخيل');
      if (name.includes('Al Wadi')) return name.replace('Al Wadi', 'الوادي');
      if (name.includes('Al Ta\'awun')) return name.replace('Al Ta\'awun', 'التعاون');
      if (name.includes('Al Murooj')) return name.replace('Al Murooj', 'المروج');
      return name;
  };

  const properties = useMemo(() => {
      const processed = portfolioData.properties.map(p => {
        let monthlyLeakage = 0;
        
        if (p.manualMonthlyLeakage !== undefined) {
            monthlyLeakage = p.manualMonthlyLeakage;
        } else {
            monthlyLeakage = (p.vacantUnits * p.avgAnnualRent) / 12;
        }

        const avgMonthlyRent = p.vacantUnits > 0 
            ? (monthlyLeakage / p.vacantUnits) 
            : (p.avgAnnualRent / 12);

        const monthlyPotential = avgMonthlyRent * p.totalUnits;
        const monthlyActual = monthlyPotential - monthlyLeakage;
        
        return {
            ...p,
            name: translatePropName(p.name),
            monthlyPotential,
            monthlyActual,
            monthlyLeakage,
            occupancyRate: p.totalUnits > 0 ? ((p.totalUnits - p.vacantUnits) / p.totalUnits) : 0
        };
      });
      return processed;
  }, [portfolioData]);

  const filteredProperties = useMemo(() => {
      let result = properties.filter(p => 
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      switch (sortOption) {
          case 'leakage':
              result.sort((a, b) => b.monthlyLeakage - a.monthlyLeakage);
              break;
          case 'occupancy':
              result.sort((a, b) => a.occupancyRate - b.occupancyRate);
              break;
          case 'name':
              result.sort((a, b) => a.name.localeCompare(b.name));
              break;
      }
      return result;
  }, [properties, searchQuery, sortOption]);

  const totals = properties.reduce((acc, curr) => ({
      monthlyPotential: acc.monthlyPotential + curr.monthlyPotential,
      monthlyActual: acc.monthlyActual + curr.monthlyActual,
      monthlyLeakage: acc.monthlyLeakage + curr.monthlyLeakage,
      totalUnits: acc.totalUnits + curr.totalUnits,
      vacantUnits: acc.vacantUnits + curr.vacantUnits,
  }), { monthlyPotential: 0, monthlyActual: 0, monthlyLeakage: 0, totalUnits: 0, vacantUnits: 0 });

  // Gather all vacant units for the mix chart
  const allVacantUnits = useMemo(() => {
      return properties.flatMap(p => p.vacantUnitDetails || []);
  }, [properties]);

  const portfolioOccupancy = totals.totalUnits > 0 ? Math.round(((totals.totalUnits - totals.vacantUnits) / totals.totalUnits) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-cairo overflow-x-hidden selection:bg-rose-500 selection:text-white" dir="rtl">
      <Header_ar onToggleLanguage={onToggleLanguage} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        
        <FadeInUp>
          <div className="text-center pt-12 pb-10 sm:pt-20 sm:pb-12">
             <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 mb-8 px-5 py-2.5 rounded-2xl sm:rounded-full bg-white border border-gray-200 shadow-sm"
            >
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
                    <span className="text-[11px] font-bold tracking-widest uppercase text-gray-900">تقرير يناير ٢٠٢٦</span>
                </div>
                <div className="hidden sm:block w-px h-3 bg-gray-300"></div>
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                    آخر تحديث: ٣ يناير ٢٠٢٦، ٩:٣٠ م
                </span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-7xl font-bold text-[#1D1D1F] tracking-tighter mb-6 leading-[0.9]">
              لوحة مراقبة <span className="text-rose-500 font-medium">تسرب الإيرادات</span>
            </h1>
            
            <p className="text-base sm:text-2xl text-gray-500 max-w-3xl mx-auto font-medium leading-relaxed tracking-tight px-4 mb-10">
                لقطة سريعة للأداء لشهر <strong>يناير ٢٠٢٦</strong> عبر محفظة <span className="text-[#1D1D1F] font-bold">مثوى العقارية</span>.
            </p>
          </div>
        </FadeInUp>

        <Section title="الملخص التنفيذي" className="!mt-0 !pt-0" titleColor="text-[#1D1D1F]">
            
            {/* Executive Alerts */}
            <ExecutiveAlerts properties={properties} />

            <div className="bg-[#050505] text-white rounded-3xl sm:rounded-[2.5rem] shadow-2xl relative overflow-hidden ring-1 ring-white/10 mb-16">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 mix-blend-overlay pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-rose-600/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
                
                {/* Control Bar */}
                <div className="bg-white/5 backdrop-blur-xl border-b border-white/5 p-4 sm:p-6 flex flex-col gap-6 sticky top-0 z-20">
                     <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                             <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10">
                                 <span className="text-xs font-bold text-white/60 uppercase tracking-widest">إجمالي الوحدات</span>
                                 <span className="text-sm font-bold text-white">{totals.totalUnits}</span>
                             </div>
                             <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/20">
                                 <span className="text-xs font-bold text-rose-300 uppercase tracking-widest">شاغرة</span>
                                 <span className="text-sm font-bold text-rose-400">{totals.vacantUnits}</span>
                             </div>
                         </div>
                         <div className="text-xs font-bold text-white/40 uppercase tracking-widest">
                             فترة التقرير: ١ يناير - ٣١ يناير ٢٠٢٦
                         </div>
                     </div>
                </div>

                <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 text-right">
                    <div className="lg:col-span-7 space-y-8">
                        <RevenueLedger 
                            potential={totals.monthlyPotential}
                            actual={totals.monthlyActual}
                            leakage={totals.monthlyLeakage}
                        />
                    </div>
                    <div className="lg:col-span-5 space-y-6">
                            <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 backdrop-blur-md h-full flex flex-col justify-center items-center text-center relative overflow-hidden">
                                <div className="relative w-48 h-48 mb-6">
                                    <svg className="w-full h-full transform -rotate-90">
                                        <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/10" />
                                        <motion.circle 
                                        initial={{ strokeDashoffset: 552 }} 
                                        animate={{ strokeDashoffset: 552 - (552 * portfolioOccupancy) / 100 }}
                                        transition={{ duration: 1.5, ease: "circOut" }}
                                        cx="96" cy="96" r="88" 
                                        stroke="currentColor" strokeWidth="12" 
                                        fill="transparent" 
                                        strokeLinecap="round"
                                        className={`${portfolioOccupancy < 85 ? 'text-rose-500' : 'text-emerald-500'}`}
                                        strokeDasharray="552"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-5xl font-bold text-white tracking-tighter">{portfolioOccupancy}٪</span>
                                        <span className="text-xs font-bold text-white/50 uppercase tracking-widest mt-1">نسبة الإشغال</span>
                                    </div>
                                </div>
                                <p className="text-sm text-white/60 leading-relaxed font-medium max-w-xs">
                                    معدل الإشغال الحالي هو {portfolioOccupancy}٪. 
                                    {portfolioOccupancy < 90 ? 
                                    ` تحسين هذه النسبة بمقدار ٥٪ سيستعيد ${formatCurrency((totals.monthlyPotential * 0.05))} من الإيرادات.` : 
                                    " أداء المحفظة جيد جداً."}
                                </p>
                            </div>
                    </div>
                </div>
            </div>
            
            {/* Vacancy Breakdown Header & Toolbar */}
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row items-start gap-8">
                    {/* Sidebar: Unit Mix Analysis */}
                    <div className="w-full md:w-1/3 md:sticky md:top-24 h-fit">
                        <UnitMixAnalysis vacantUnits={allVacantUnits} />
                    </div>

                    {/* Main Feed: Property List */}
                    <div className="w-full md:w-2/3">
                        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
                            <div>
                                <h3 className="text-2xl font-bold text-[#1D1D1F] tracking-tight">تفاصيل الشواغر</h3>
                                <p className="text-sm text-gray-500 font-medium">تحليل مفصل حسب العقار.</p>
                            </div>
                            
                            <div className="flex items-center gap-3 w-full sm:w-auto">
                                <div className="relative flex-1 sm:w-48">
                                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                        <SearchIcon className="h-4 w-4 text-gray-400" />
                                    </div>
                                    <input
                                        type="text"
                                        className="block w-full pr-9 pl-3 py-2 border border-gray-200 rounded-xl text-sm leading-5 bg-white placeholder-gray-400 focus:outline-none focus:border-rose-500 transition-shadow"
                                        placeholder="ابحث عن عقار..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                                
                                <div className="relative group">
                                    <button className="flex items-center justify-center w-10 h-10 bg-white border border-gray-200 rounded-xl text-gray-600 hover:border-gray-300 transition-colors">
                                        <FilterIcon className="w-4 h-4" />
                                    </button>
                                    <div className="absolute left-0 mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden hidden group-hover:block z-50">
                                        <div className="py-1 text-right">
                                            <button onClick={() => setSortOption('leakage')} className={`block w-full px-4 py-2 text-xs ${sortOption === 'leakage' ? 'bg-rose-50 text-rose-600 font-bold' : 'text-gray-700 hover:bg-gray-50'}`}>الأعلى تسرباً</button>
                                            <button onClick={() => setSortOption('occupancy')} className={`block w-full px-4 py-2 text-xs ${sortOption === 'occupancy' ? 'bg-rose-50 text-rose-600 font-bold' : 'text-gray-700 hover:bg-gray-50'}`}>الأقل إشغالاً</button>
                                            <button onClick={() => setSortOption('name')} className={`block w-full px-4 py-2 text-xs ${sortOption === 'name' ? 'bg-rose-50 text-rose-600 font-bold' : 'text-gray-700 hover:bg-gray-50'}`}>اسم العقار</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-4">
                            {filteredProperties.length > 0 ? (
                                filteredProperties.map((prop) => (
                                    <PropertyRow 
                                        key={prop.id}
                                        name={prop.name}
                                        total={prop.totalUnits}
                                        vacant={prop.vacantUnits}
                                        leakage={prop.monthlyLeakage}
                                        vacantDetails={prop.vacantUnitDetails}
                                    />
                                ))
                            ) : (
                                <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
                                    <p className="text-gray-500 font-medium">لا توجد عقارات مطابقة لبحثك.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
      </main>

      <footer className="py-16 text-center border-t border-gray-200 bg-white">
         <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] font-cairo">
            مراقبة تسرب الإيرادات • {portfolioData.name} • يناير ٢٠٢٦
         </p>
      </footer>
    </div>
  );
};

export default App_ar;
