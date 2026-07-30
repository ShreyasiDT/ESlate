"use client";

import { useState } from "react";
import { useOrganizationList } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

type Step = "create" | "invite";

export function CreateOrgFlow({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<Step>("create");
  const [name, setName] = useState("");
  const [emails, setEmails] = useState("");
  const [createdOrg, setCreatedOrg] = useState<Awaited<
    ReturnType<
      NonNullable<ReturnType<typeof useOrganizationList>["createOrganization"]>
    >
  > | null>(null);

  const { isLoaded, createOrganization, setActive, userMemberships } =
    useOrganizationList();

  if (!isLoaded) return null;

  const finishFlow = async () => {
    if (!createdOrg) return;
    await setActive({ organization: createdOrg.id });
    await userMemberships?.revalidate?.();
    onComplete();
  };

  if (step === "create") {
    return (
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const org = await createOrganization?.({ name: name.trim() });
          if (!org) return;
          setCreatedOrg(org);
          setStep("invite");
        }}
        className="bg-white rounded-lg p-6 w-80 space-y-4"
      >
        <h2 className="font-semibold">Create organization</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Organization name"
          className="w-full border rounded-md px-3 py-2"
          required
        />
        <Button type="submit" className="w-full">
          Continue
        </Button>
      </form>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const list = emails
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean);
        if (list.length > 0) {
          await createdOrg!.inviteMembers({
            emailAddresses: list,
            role: "org:member",
          });
        }
        await finishFlow();
      }}
      className="bg-white rounded-lg p-6 w-80 space-y-4"
    >
      <h2 className="font-semibold">Invite members</h2>
      <textarea
        value={emails}
        onChange={(e) => setEmails(e.target.value)}
        placeholder="email@example.com, email2@example.com"
        className="w-full border rounded-md px-3 py-2 min-h-24"
      />
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={finishFlow}
          className="flex-1"
        >
          Skip
        </Button>
        <Button type="submit" className="flex-1">
          Send invites
        </Button>
      </div>
    </form>
  );
}
