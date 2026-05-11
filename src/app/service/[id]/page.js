import ServiceDetail from "@/components/Service/ServiceDetail";
import { use } from "react";

export default function Page({ params }) {
  const { id } = use(params);
  return <ServiceDetail id={id} />;
}
