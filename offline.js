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
      const response=await fetch("offline/part-0"+i+"?v=checks1");
      if(!response.ok)throw Error("Offline package missing");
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
