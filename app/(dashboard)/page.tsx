//this component renders when there's organization with no boards
"use client";
import { useOrganization } from "@clerk/nextjs";
import { EmptyOrg } from "./_components/empty-org";
import { useSearchParams } from "next/navigation";
interface DashboardPageProps {
  searchParams: {
    search?: string;
    favourites?: string;
  };
}

const DashboardPage = () => {
  const searchParams = useSearchParams();
  const { organization } = useOrganization();
  const paramsObject = Object.fromEntries(searchParams.entries());
  return (
    <div className=" flex-1 h-[calc(100%-80px)] p-6">
      {JSON.stringify(paramsObject)}
      {!organization ? <EmptyOrg /> : <p>Board List</p>}
    </div>
  );
};
export default DashboardPage;
