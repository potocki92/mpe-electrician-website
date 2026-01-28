import { getServices } from "@/lib/supabase/services-queries";
import { ServicesClient } from "./ServicesClient";

export async function Services() {
  const services = await getServices();

  return <ServicesClient services={services} />;
}
