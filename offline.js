// Assemble the standalone download only on demand.
document.addEventListener("click",async event=>{
  const link=event.target.closest('a[href="FluxGrid.html"]');
  if(!link)return;
  event.preventDefault();
  if(link.dataset.busy)return;
  link.dataset.busy="1";
  link.textContent="Preparing download…";
  try{
    const parts=await Promise.all([0,1,2,3,4].map(async i=>{
      const response=await fetch("offline/part-0"+i+(i===4?"?v=generator1":"?v=checks1"));
      if(!response.ok)throw Error("Offline package missing");
      if(i===4){
        // Bundle the same generator the online board uses, including its texture.
        const model=await fetch("generator.bin");
        if(!model.ok)throw Error("Generator unavailable");
        const data=await model.blob();
        const source=await new Promise((resolve,reject)=>{
          const reader=new FileReader();
          reader.onload=()=>resolve(reader.result);
          reader.onerror=()=>reject(reader.error);
          reader.readAsDataURL(data);
        });
        return (await response.text()).replace('"generator.bin"',JSON.stringify(source));
      }
      return response.blob();
    }));
    const save=document.createElement("a");
    save.href=URL.createObjectURL(new Blob(parts,{type:"text/html"}));
    save.download="FluxGrid.html";
    save.click();
    setTimeout(()=>URL.revokeObjectURL(save.href),60000);
    link.textContent="Save offline game";
  }catch{link.textContent="Retry download"}
  finally{delete link.dataset.busy}
});
