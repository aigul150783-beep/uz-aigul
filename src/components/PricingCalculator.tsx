import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface PresetItem {
  label: string;
  material: number;
  hours: number;
  hourlyRate: number;
  packaging: number;
  marginPercent: number;
}

const PRESETS: PresetItem[] = [
  {
    label: 'Саймалуу жоолук',
    material: 650,
    hours: 6,
    hourlyRate: 250,
    packaging: 150,
    marginPercent: 25,
  },
  {
    label: 'Крючок этно-баштык',
    material: 950,
    hours: 10,
    hourlyRate: 250,
    packaging: 200,
    marginPercent: 30,
  },
  {
    label: 'Ажур жака + бирка',
    material: 350,
    hours: 4,
    hourlyRate: 250,
    packaging: 120,
    marginPercent: 25,
  },
];

export function PricingCalculator() {
  const [materialCost, setMaterialCost] = useState<number>(950);
  const [hoursWorked, setHoursWorked] = useState<number>(10);
  const [hourlyRate, setHourlyRate] = useState<number>(250);
  const [packagingCost, setPackagingCost] = useState<number>(200);
  const [marginPercent, setMarginPercent] = useState<number>(30);

  const laborCost = Math.max(0, hoursWorked) * Math.max(0, hourlyRate);
  const baseCost = Math.max(0, materialCost) + laborCost + Math.max(0, packagingCost);
  const brandProfit = Math.round(baseCost * (Math.max(0, marginPercent) / 100));
  const recommendedPrice = Math.round((baseCost + brandProfit) / 50) * 50;
  const totalNetEarnings = laborCost + brandProfit;

  const applyPreset = (preset: PresetItem) => {
    setMaterialCost(preset.material);
    setHoursWorked(preset.hours);
    setHourlyRate(preset.hourlyRate);
    setPackagingCost(preset.packaging);
    setMarginPercent(preset.marginPercent);
  };

  const resetValues = () => {
    applyPreset(PRESETS[1]);
  };

  return (
    <div className="rounded-xl border border-[#E5DEC9] bg-white p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFEAE0] pb-5">
        <div>
          <p className="text-xs font-medium text-[#8C2D2D]">
            Практикалык курал · Ишкердик эсеби
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
            Кол эмгегинин баасын эсептегич
          </h3>
        </div>
        <button
          type="button"
          onClick={resetValues}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] px-3 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#1C1917] hover:text-[#1C1917] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Баштапкы абал
        </button>
      </div>

      <div className="mt-5">
        <p className="text-xs text-[#57534E] mb-2.5">Даяр үлгүнү тандап көрүңүз:</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className="rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#8C2D2D] hover:text-[#8C2D2D] whitespace-nowrap shrink-0"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="block text-xs font-medium text-[#57534E]">
            Жип, кездеме, фурнитура (сом)
          </span>
          <input
            type="number"
            min={0}
            step={50}
            value={materialCost}
            onChange={(e) => setMaterialCost(Number(e.target.value) || 0)}
            className="mt-1.5 w-full rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#1C1917] focus:border-[#8C2D2D] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-medium text-[#57534E]">
            Сарпталган убакыт (саат)
          </span>
          <input
            type="number"
            min={1}
            step={1}
            value={hoursWorked}
            onChange={(e) => setHoursWorked(Number(e.target.value) || 0)}
            className="mt-1.5 w-full rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#1C1917] focus:border-[#8C2D2D] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-medium text-[#57534E]">
            1 сааттык эмгек акыңыз (сом)
          </span>
          <input
            type="number"
            min={50}
            step={50}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value) || 0)}
            className="mt-1.5 w-full rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#1C1917] focus:border-[#8C2D2D] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-medium text-[#57534E]">
            Таңгак, бирка жана открытка (сом)
          </span>
          <input
            type="number"
            min={0}
            step={20}
            value={packagingCost}
            onChange={(e) => setPackagingCost(Number(e.target.value) || 0)}
            className="mt-1.5 w-full rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#1C1917] focus:border-[#8C2D2D] focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-xs font-medium text-[#57534E]">
          <span>Жеке бренд үстөгү (маржа)</span>
          <span className="font-mono tabular-nums text-[#1C1917]">{marginPercent}%</span>
        </div>
        <input
          type="range"
          min={10}
          max={60}
          step={5}
          value={marginPercent}
          onChange={(e) => setMarginPercent(Number(e.target.value))}
          aria-label="Жеке бренд үстөгү пайыз"
          className="mt-2 w-full accent-[#8C2D2D] cursor-pointer"
        />
      </div>

      <div className="mt-6 rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] p-5">
        <div className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between text-[#57534E]">
            <span>Материал жана таңгак чыгымы</span>
            <span className="font-mono tabular-nums text-[#1C1917]">
              {(materialCost + packagingCost).toLocaleString('ru-RU')} сом
            </span>
          </div>
          <div className="flex items-center justify-between text-[#57534E]">
            <span>Сиздин кол эмгегиңиз ({hoursWorked} саат)</span>
            <span className="font-mono tabular-nums text-[#1C1917]">
              {laborCost.toLocaleString('ru-RU')} сом
            </span>
          </div>
          <div className="flex items-center justify-between text-[#57534E]">
            <span>Бренд өнүктүрүү пайдасы ({marginPercent}%)</span>
            <span className="font-mono tabular-nums text-[#1C1917]">
              {brandProfit.toLocaleString('ru-RU')} сом
            </span>
          </div>
        </div>

        <div className="mt-4 border-t border-[#E5DEC9] pt-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-[#8C2D2D]">Сунушталган сатуу баасы</p>
            <p className="mt-0.5 text-xs text-[#57534E]">
              Сизге калчу таза киреше:{' '}
              <span className="font-mono font-medium tabular-nums text-[#1C1917]">
                {totalNetEarnings.toLocaleString('ru-RU')} сом
              </span>
            </p>
          </div>
          <p className="font-serif text-3xl font-bold tabular-nums text-[#1C1917]">
            {recommendedPrice.toLocaleString('ru-RU')} сом
          </p>
        </div>
      </div>
    </div>
  );
}
