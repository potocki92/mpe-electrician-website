import { createElement as h } from "react";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET(req: Request, {params}: {params:Promise<{size:string}>}) {
  const size=(await params).size==="512"?512:192;
  const logo=await readFile(path.join(process.cwd(),"public/images/brand.png"));
  return new ImageResponse(h("div",{style:{display:"flex",background:"#09090b",width:"100%",height:"100%",alignItems:"center",justifyContent:"center"}},
    h("img",{src:"data:image/png;base64,"+logo.toString("base64"),width:Math.round(size*.55),height:Math.round(size*.75)})),{width:size,height:size});
}
