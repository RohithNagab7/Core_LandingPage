import Image from 'next/image';
import Breadcrumbs from './BreadCrumbs';
import { Clock, FilePenLine, Inbox } from 'lucide-react';
import UserIcon from '../../assets/images/User.svg';

const Header = () => {
  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-center px-2 py-2 gap-2 md:gap-0 md:px-4 md:py-4 rounded-[20px] bg-white">
      <Breadcrumbs />

      <div className="flex justify-between items-center md:justify-end md:items-center gap-1 md:gap-3 w-full">
        <div className="p-1 md:px-3 md:py-2.5 rounded-full border border-[#D6D4D1] text-sm md:text-md font-medium text-[#3D3936]">
          MST
        </div>

        <div className="flex items-center gap-1 p-1 md:gap-2 md:px-3 md:py-2 rounded-[40px] border border-[#D6D4D1] text-sm md:text-md font-medium text-[#3D3936]">
          <Clock size={24} />
          02:03:02
          <div className="rounded-full bg-[#F7F7F7] p-1 ml-2">
            <FilePenLine size={20} />
          </div>
        </div>

        <button className="relative p-1 md:px-2.5 md:py-2.5 rounded-full border border-[#D6D4D1]">
          <Inbox size={24} />
        </button>

        <Image
          src={UserIcon}
          alt="user"
          className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
        />
      </div>
    </header>
  );
};

export default Header;
