import Hero from "@/components/Automation/Hero";
import Overview from "@/components/Automation/Overview";
import Workflow from "@/components/Automation/Workflow";
import Capabilities from "@/components/Automation/Capabilities";
import Technology from "@/components/Automation/Technology";
import ProcessFlow from "@/components/Automation/ProcessFlow";
import Benefits from "@/components/Automation/Benefits";
import Analytics from "@/components/Automation/Analytics";
import Integrations from "@/components/Automation/Integrations";
import Security from "@/components/Automation/Security";
import Industries from "@/components/Automation/Industries";
import Metrics from "@/components/Automation/Metrics";

export const metadata = {
  title: "Finance Automation Solutions | WIPFIN",
  description: "Transform your finance operations with WIPFIN's autonomous automation engine. AI-powered workflows for P2P, O2C, and R2R.",
};

export default function AutomationPage() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Overview />
      <Workflow />
      <Capabilities />
      <Technology />
      <ProcessFlow />
      <Benefits />
      <Analytics />
      <Integrations />
      <Security />
      <Industries />
      <Metrics />
    </main>
  );
}
