import { ResourceList } from "@/components/resource-list";
import { CtaBand } from "@/components/cta-band";
import { pageOg } from "@/data/site";

const description = "15 free playbooks for heads of sales: close rates, forecasting, referrals, coaching and more. Each covers the issue, the principle and steps to run with your team.";

export const metadata = {
  title: "Sales Challenge Playbooks",
  description,
  alternates: { canonical: "/resources" },
  ...pageOg("Sales Challenge Playbooks | Get Client Access", description, "/resources"),
};

export default function Resources() {
  return (
    <>
      <ResourceList />
      <CtaBand title="Don't see your problem here?" sub="These are the common ones. Tell Rex what you're seeing." />
    </>
  );
}
