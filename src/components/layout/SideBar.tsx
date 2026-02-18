'use client';

import Image from 'next/image';
import CoreImage from '../../assets/images/CoreImage.svg';
import { Bolt, ChevronRight, ChevronsLeft } from 'lucide-react';
import { useState } from 'react';
import { SideBarStateType } from '@/global/GlobalUtils';
import { SideBarItems } from '@/global/NavData';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const initialState: SideBarStateType = {
  isCollapsed: false,
};

const SideBar = () => {
  const router = useRouter();
  const [state, setState] = useState<SideBarStateType>(initialState);
  const { isCollapsed } = state;
  const pathname = usePathname();

  const NavBar = () => {
    const [openGroup, setOpenGroup] = useState<string | null>(null);

    return (
      <div className="flex flex-col gap-3">
        {SideBarItems.map((navItem, index) => {
          const isActive = pathname === navItem.href;
          const isChildActive =
            navItem.children?.some((c) => c.href === pathname) ?? false;

          const isOpen = openGroup === navItem.label || isChildActive;

          return (
            <div key={index} className="w-full ">
              <div
                onClick={() => {
                  if (navItem.children) {
                    const firstChild = navItem.children[0];

                    setOpenGroup((prev) =>
                      prev === navItem.label ? null : navItem.label,
                    );

                    if (firstChild?.href) {
                      router.push(firstChild.href);
                    }
                  } else {
                    router.push(navItem.href!);
                    setOpenGroup(null);
                  }
                }}
                className="cursor-pointer"
              >
                <div className="m-auto w-[85%] flex flex-col gap-4">
                  <div
                    className={`
                    relative flex
                    ${
                      !isCollapsed
                        ? 'justify-between p-1 md:p-3'
                        : 'justify-center p-1 md:py-4 md:p-1'
                    }
                    items-center 
                    rounded-2xl transition-all duration-300 ease-in-out
                    ${
                      isActive
                        ? 'bg-[#E7E6E4] text-[#947550]'
                        : 'text-[#b1b0af]'
                    }
                  `}
                  >
                    {isActive && !isCollapsed && (
                      <div className="absolute -left-5 h-8 w-1.5 rounded-r-md bg-[#E7E6E4]" />
                    )}

                    <div className="flex gap-2 items-center justify-center">
                      <navItem.icon
                        // size={isCollapsed ? 24 : 18}
                          className={`${isCollapsed ? 'w-4 h-4 md:w-6 md:h-6' : 'w-4.5 h-4.5'}`}
                      />
                      {!isCollapsed && (
                        <p className="font-normal">{navItem.label}</p>
                      )}
                    </div>

                    {!isCollapsed && navItem.isNested && (
                      <ChevronRight
                        className={`transition-transform ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      />
                    )}
                  </div>

                  {!isCollapsed && navItem.children && isOpen && (
                    <div className="relative flex flex-col gap-3 w-full justify-between items-start">
                      <div className="absolute left-5 top-2 bottom-6 w-px bg-[#6B6763]" />

                      {navItem.children.map((child, cIndex) => {
                        const childActive = pathname === child.href;

                        return (
                          <Link
                            key={cIndex}
                            href={child.href!}
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenGroup(null);
                            }}
                            className="mr-0 flex gap-6 justify-between items-center w-full"
                          >
                            <div className="relative w-6 h-2 flex items-center justify-center">
                              <div className="absolute left-5 top-0 h-full w-full border-l border-b border-[#6B6763] rounded-bl-[10px]" />
                            </div>

                            <div
                              className={`
                              relative flex justify-between items-center
                              p-3 rounded-2xl w-full text-sm
                              ${
                                childActive
                                  ? 'bg-[#E7E6E4] text-[#947550]'
                                  : 'text-[#b1b0af]'
                              }
                            `}
                            >
                              <span>{child.label}</span>

                              <ChevronRight
                                size={18}
                                className={childActive ? 'text-[#947550]' : ''}
                              />
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
     <aside
        className={`
          ${isCollapsed ? 'w-12 md:w-18' : 'w-70 md:max-w-70 md:w-[30%]'}
           rounded-2xl bg-[#3D3936] flex flex-col justify-between items-center 
          transition-all duration-400 ease-in-out text-[#b1b0af] 
          ${!isCollapsed ? 'fixed left-0 top-0 z-50 md:relative m-2 h-[80%] md:h-full' : 'h-full relative md:relative'}
        `}
      >
      <div className="flex flex-col gap-6 rounded-t-2xl w-full">
        <div
          className={`flex ${isCollapsed ? 'justify-center' : 'justify-between'} items-center px-3 py-4`}
        >
          {!isCollapsed && (
            <Image src={CoreImage} alt="logo" className="w-18 md:w-24 h-9" />
          )}

          <ChevronsLeft
            className="cursor-pointer"
            onClick={() =>
              setState((prevState) => ({
                ...prevState,
                isCollapsed: !isCollapsed,
              }))
            }
          />
        </div>

        {NavBar()}
      </div>

      <div className="px-3 w-full py-3">
        <button
          className={`${isCollapsed ? ` py-0 px-1 md:py-3 md:px-2` : `p-4`} rounded-2xl text-white flex items-center ${isCollapsed ? `justify-center` : `justify-start`} text-center gap-3 border w-full border-[#ffffff1A]`}
        >
          <Bolt   className={`
    ${isCollapsed ? 'w-24 h-12' : 'w-6 h-6'}
    md:w-4 md:h-4
  `} />
          {!isCollapsed && <span>Settings</span>}
        </button>
      </div>
    </aside>
  );
};

export default SideBar;