"use client";

import { usePathname } from "next/navigation";

const Breadcrumbs = () => {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav className="flex items-center gap-1 text-[#3D3936] font-medium">
      {segments.length === 0 && <span>Home</span>}

      {segments.map((seg, i) => (
        <span key={i} className="capitalize text-16px">
          {i > 0 && <span className="mx-2 text-[#9A9794]">&gt;</span>}
          {seg.replace("-", " ")}
        </span>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
