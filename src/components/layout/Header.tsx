import Image from 'next/image';
import Breadcrumbs from './BreadCrumbs';
import { Clock, FilePenLine, Inbox } from 'lucide-react';
import UserIcon from '../../assets/images/User.svg';

const Header = () => {
  return (
    <header className="flex justify-between items-center px-4 py-4 rounded-[20px] bg-white">
      <Breadcrumbs />
      <div className="flex gap-2 items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="px-3 py-2.5 rounded-full border border-[#D6D4D1] text-md font-medium text-[#3D3936]">
            MST
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-[40px] border border-[#D6D4D1] text-md font-medium text-[#3D3936]">
            <Clock size={24} />
            02:03:02 
            <div  className='rounded-full bg-[#F7F7F7] p-1 ml-2'>

            <FilePenLine size={20} />
            </div>
          </div>

          <button className="relative px-2.5 py-2.5 rounded-full border border-[#D6D4D1]">
            <Inbox size={24} />
          </button>

          <Image
            src={UserIcon}
            alt="user"
            className="w-12 h-12 rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
