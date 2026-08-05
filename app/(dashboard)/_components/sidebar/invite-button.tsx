//this is the invite members button present on navbar
"use client";

import { Plus, XIcon } from "lucide-react";
import { OrganizationProfile, useOrganization } from "@clerk/nextjs";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const InviteButton = () => {
  const { organization } = useOrganization();
  if (organization)
    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Invite members
          </Button>
        </DialogTrigger>

        <DialogContent
          className="
          w-fit max-w-[min(95vw,880px)] max-h-[90vh] overflow-hidden
          p-0 bg-transparent border-none shadow-none
          top-[5vh] left-1/2 -translate-x-1/2 translate-y-0
          sm:max-w-[min(95vw,880px)]
          [&>button]:hidden
        "
        >
          <div className="relative">
            <DialogClose className="absolute right-4 top-4 z-10 rounded-sm opacity-70 hover:opacity-100">
              <XIcon className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </DialogClose>

            <DialogTitle className="sr-only">Organization members</DialogTitle>

            <OrganizationProfile
              routing="hash"
              appearance={{
                elements: {
                  rootBox: { width: "100%" },
                  cardBox: {
                    width: "100%",
                    maxHeight: "85vh",
                    overflow: "auto",
                  },
                },
              }}
            />
          </div>
        </DialogContent>
      </Dialog>
    );
};
