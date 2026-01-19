import { useEffect, useState } from "react";

export function DefectBadge() {
  const [openDefects, setOpenDefects] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const reports = JSON.parse(localStorage.getItem("defectReports") || "[]");
      const openCount = reports.filter((r: any) => r.status === "open").length;
      setOpenDefects(openCount);
    };

    updateCount();

    // Update count when localStorage changes
    const interval = setInterval(updateCount, 1000);

    return () => clearInterval(interval);
  }, []);

  if (openDefects === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
      {openDefects}
    </span>
  );
}
