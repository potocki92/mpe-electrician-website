export const categories=["Instalacje mieszkaniowe","Modernizacje","Oświetlenie","Gniazda i łączniki","Rozdzielnice","Pozostałe"];
export type Project={id:string;title:string;description:string;city:string;photos:string[];category:string;published:boolean;updated_at:string};
export const bucket="mpe-portfolio";
export const objectKey=(project:string,photo:string)=>project+"/"+photo+".jpg";
export const photoUrl=(project:string,photo:string)=>"/realizacje/zdjecie/"+project+"/"+photo;
export const uuid=(s:string)=>/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(s);
export function dimensions(w:number,h:number,max=1800){
  if(!(w>0&&h>0))throw Error("Nieprawidłowy rozmiar zdjęcia.");
  const ratio=Math.min(1,max/Math.max(w,h));
  return {width:Math.max(1,Math.round(w*ratio)),height:Math.max(1,Math.round(h*ratio))};
}
export async function compress(file:File){
  if(file.size>30000000||!file.type.startsWith("image/")||file.type==="image/svg+xml")throw Error("Wybierz zdjęcie do 30 MB.");
  const url=URL.createObjectURL(file);
  const image=new Image();
  const canvas=document.createElement("canvas");
  try{
    image.src=url;
    try{await image.decode();}catch{throw Error("Nie udało się otworzyć zdjęcia. Wybierz JPEG, PNG lub WebP.");}
    for(const max of [1800,1440,1080]){
      const {width,height}=dimensions(image.naturalWidth,image.naturalHeight,max);
      canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext("2d")!;
      ctx.fillStyle="#fff";ctx.fillRect(0,0,width,height);
      ctx.drawImage(image,0,0,width,height);
      const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/jpeg",.84));
      if(blob&&blob.size<=2097152)return blob;
    }
    throw Error("Nie udało się zmniejszyć pliku do 2 MB.");
  }finally{canvas.width=0;canvas.height=0;URL.revokeObjectURL(url);}
}
