import { PeopleProps } from '@/global/GlobalUtils';
import Image from 'next/image';

const colors = ['#F59E0B', '#22C55E', '#3B82F6', '#F97316'];

interface props {
    item: PeopleProps;
}

const PeopleCard = ({item}: props) => {
  return (
    <div className="flex flex-col gap-2 items-center justify-center border border-[#E5E5E4] px-1 md:px-2 py-6 rounded-3xl">
        <div className='relative'>

      <Image
        src={item.userImage}
        alt={item.name}
        className="relative size-24 md:size-34"
      />
      <Image
        src={item.icon}
        alt="icon"
        className="absolute -right-1 md:right-0 bottom-0 size-8 md:size-12"
      />
        </div>
      <div className='flex flex-col gap-1 justify-center items-center'>

      <p className='text-[#3D3936] text-[16px] font-semibold'>{item.name}</p>
      <p className='text-[#947550] text-[14px] font-normal'>{item.role}</p>

      <div className="flex items-center justify-center gap-2 mt-2">
        {colors.map((color, i) => (
          <span
            key={i}
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      </div>
    </div>
  );
};

export default PeopleCard;
