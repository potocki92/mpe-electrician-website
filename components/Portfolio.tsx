import {PortfolioGrid} from "./PortfolioGrid";
import type {Project} from "@/lib/portfolio";
export async function renderPortfolio(){
  try{
    const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if(!url||!key)return null;
    const response=await fetch(url+"/rest/v1/mpe_portfolio?select=id,title,city,description,category,photos,published,updated_at&published=eq.true&order=updated_at.desc",{
      headers:{apikey:key},cache:"no-store",signal:AbortSignal.timeout(4500)
    });
    if(!response.ok)return null;
    const projects:Project[]=(await response.json()).filter((p:Project)=>p.published&&p.photos?.length);
    if(!projects.length)return null;
    return <section data-light="portfolio" id="realizacje" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8">
      <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">Realizacje</p>
      <h2 className="mb-7 text-3xl font-bold sm:text-4xl">Moje prace elektryczne</h2>
      <PortfolioGrid projects={projects}/>
    </section>;
  }catch{return null;}
}
