import { Button } from '@/shadcn/components/ui/button';
import { useMenuStore } from '@/store/useMenuStore';
import { vndCurrFormatter } from '@/util/helpers';
import { X } from 'lucide-react';

const ActiveFilters = () => {
  const {
    stockFilter,
    priceFrom,
    priceTo,
    setPriceFrom,
    setPriceTo,
    resetFilters,
    resetStockFilter,
  } = useMenuStore();

  const activeFilters: { label: string; action: () => void }[] = [];

  if (stockFilter !== 'all')
    activeFilters.push({
      label: stockFilter === 'in' ? 'Còn món' : 'Hết món',
      action: resetStockFilter,
    });

  if (priceFrom && !priceTo)
    activeFilters.push({
      label: `${vndCurrFormatter(priceFrom)} - ?`,
      action: () => {
        setPriceFrom(null);
      },
    });

  if (!priceFrom && priceTo)
    activeFilters.push({
      label: `${vndCurrFormatter(0)} - ${vndCurrFormatter(priceTo)}`,
      action: () => {
        setPriceTo(null);
      },
    });

  if (priceFrom && priceTo)
    activeFilters.push({
      label: `${vndCurrFormatter(priceFrom)} - ${vndCurrFormatter(priceTo)}`,
      action: () => {
        setPriceFrom(null);
        setPriceTo(null);
      },
    });

  if (activeFilters.length === 0) return null;

  return (
    <div className="active-facets mt-4 flex items-center gap-4">
      <Button variant={'link'} className={'hover:text-app-primary'} size="sm" onClick={resetFilters}>
        Clear All
      </Button>

      {activeFilters.map((f, idx) => (
        <div key={idx} className={'flex items-center text-[14px] font-medium'}>
          {f.label} <div className="ml-2 cursor-pointer p-1" onClick={f.action}><X size={14} /></div>
        </div>
      ))}
    </div>
  );
};

export default ActiveFilters;
