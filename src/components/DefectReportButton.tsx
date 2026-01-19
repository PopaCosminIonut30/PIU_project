import { useState } from "react";
import { Button } from "./ui/button";
import { AlertCircle } from "lucide-react";
import { DefectReportDialog } from "./DefectReportDialog";

export function DefectReportButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed right-6 bottom-24 z-40 rounded-full shadow-lg h-14 w-14 p-0 bg-red-600 hover:bg-red-700"
        title="Report an Issue"
      >
        <AlertCircle className="h-6 w-6" />
      </Button>
      <DefectReportDialog isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
