import { TimesheetSummaryItem } from '@/global/GlobalUtils';

interface props {
  item: TimesheetSummaryItem;
}

const SummaryCard = ({ item }: props) => {
  const Icon = item.icon;
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-[#E5E5E4] p-3 items-start justify-center w-34 h-34">
      <div className="rounded-xl p-2 " style={{ backgroundColor: item.bg }}>
        <Icon size={20} color={item.color} />
      </div>
      
        <p className="text-sm text-[#6B6763]">{item.label}</p>
        <p className="text-2xl font-semibold text-[#3D3936]">{item.value}</p>
      
    </div>
  );
};

export default SummaryCard;
