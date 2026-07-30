"use client";

import { Plus, XIcon } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
  DialogTitle,
} from "@/components/ui/dialog";
import { Hint } from "@/components/hint";
import { CreateOrgFlow } from "./create-org-flow";
// import { CreateOrganization } from "@clerk/nextjs";
export const NewButton = () => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div className="aspect-square">
          <Hint
            label="create organization"
            side="right"
            align="start"
            sideOffset={18}
          >
            <button className="bg-white/25 h-full w-full rounded-md flex items-center justify-center opacity-60 hover:opacity-100 transition">
              <Plus className="text-white" />
            </button>
          </Hint>
        </div>
      </DialogTrigger>
      <DialogContent className="w-fit p-0 bg-transparent border-none shadow-none [&>button]:hidden">
        <div className="relative">
          <DialogClose className="absolute right-4 top-4 z-10 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring">
            <XIcon className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
          <DialogTitle className="sr-only">Create organization</DialogTitle>
          <CreateOrgFlow key={String(open)} onComplete={() => setOpen(false)} />
          {/* <CreateOrganization /> */}
        </div>
      </DialogContent>
    </Dialog>
  );
};
