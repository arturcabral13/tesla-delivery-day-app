/* Photos are stored locally; this code never sends a file over the network. */
(() => {
  const ITEM_LIMIT=3, VEHICLE_LIMIT=60;
  const STORE="attachments";
  let connection;
  function database(){
    if(connection)return connection;
    connection=new Promise((resolve,reject)=>{
      const request=indexedDB.open("tesla-delivery-local-photos",1);
      request.onupgradeneeded=()=>{
        const store=request.result.createObjectStore(STORE,{keyPath:"id"});
        store.createIndex("vehicle","vehicle");
        store.createIndex("item",["vehicle","item"]);
      };
      request.onsuccess=()=>{
        const db=request.result;
        db.onversionchange=()=>{db.close();connection=undefined;};
        resolve(db);
      };
      request.onerror=()=>reject(request.error);
      request.onblocked=()=>reject(new Error("Photo storage is busy. Close the other checklist tab and try again."));
    }).catch(error=>{connection=undefined;throw error;});
    return connection;
  }
  async function transact(mode, work){
    const db=await database();
    return new Promise((resolve,reject)=>{
      const tx=db.transaction(STORE,mode);
      let result,reason;
      tx.oncomplete=()=>resolve(result);
      tx.onabort=()=>reject(reason||tx.error||new Error("Photo storage was interrupted."));
      const set=value=>{result=value;};
      const fail=error=>{reason=error;tx.abort();};
      try{work(tx.objectStore(STORE),set,fail);}catch(e){fail(e);}
    });
  }
  function list(vehicle){
    return transact("readonly",(store,set)=>{
      const q=store.index("vehicle").getAll(vehicle);
      q.onsuccess=()=>set(q.result.sort((a,b)=>a.createdAt-b.createdAt));
    });
  }
  function add(vehicle,item,blob){
    return transact("readwrite",(store,set,fail)=>{
      const num=store.index("item").count([vehicle,item]), total=store.index("vehicle").count(vehicle);
      total.onsuccess=()=>{
        if(num.result>=ITEM_LIMIT){fail(new Error("This item already has 3 photos. Remove one first."));return;}
        if(total.result>=VEHICLE_LIMIT){fail(new Error("This inspection already has 60 photos. Export a copy and remove some before adding more."));return;}
        const record={id:crypto.randomUUID(),vehicle,item,blob,createdAt:Date.now()};
        store.add(record);
        set(record);
      };
    });
  }
  function remove(vehicle,id){
    return transact("readwrite",store=>{
      const query=store.get(id);
      query.onsuccess=()=>{if(query.result?.vehicle===vehicle)store.delete(id);};
    });
  }
  function clear(vehicle){
    return transact("readwrite",store=>{
      const cursor=store.index("vehicle").openKeyCursor(IDBKeyRange.only(vehicle));
      cursor.onsuccess=()=>{
        if(!cursor.result)return;
        store.delete(cursor.result.primaryKey);cursor.result.continue();
      };
    });
  }

  async function loadImage(file){
    if(typeof createImageBitmap==="function"){
      try{return await createImageBitmap(file,{imageOrientation:"from-image"});}catch{ /* try native image decoder */ }
    }
    const url=URL.createObjectURL(file);
    try{
      const image=new Image();
      image.src=url;
      await image.decode();
      return image;
    }finally{URL.revokeObjectURL(url);}
  }
  async function normalize(file){
    if(!file.size||file.size>40*1024*1024)throw new Error("Choose an image under 40 MB.");
    if((file.type&&!file.type.startsWith("image/"))||/svg/i.test(file.type)||/\.svgz?$/i.test(file.name)){
      throw new Error("Choose a camera photo, JPEG, PNG, or WebP image.");
    }
    let image;
    try{image=await loadImage(file);}
    catch{throw new Error("This browser couldn’t open that photo. Try taking a new one or choosing a JPEG or PNG.");}
    const canvas=document.createElement("canvas");
    try{
      const ratio=Math.min(1,1920/Math.max(image.width,image.height));
      canvas.width=Math.max(1,Math.round(image.width*ratio));
      canvas.height=Math.max(1,Math.round(image.height*ratio));
      const ctx=canvas.getContext("2d",{alpha:false});
      if(!ctx)throw new Error("Couldn’t prepare this photo.");
      ctx.fillStyle="white";ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(image,0,0,canvas.width,canvas.height);
      const encode=quality=>new Promise((res,rej)=>canvas.toBlob(
        blob=>blob?res(blob):rej(new Error("Couldn’t prepare this photo.")),"image/jpeg",quality
      ));
      const first=await encode(.87);
      return first.size>1_500_000?await encode(.73):first;
    }finally{image.close?.();canvas.width=canvas.height=1;}
  }
  function dataURL(blob){
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }
  window.deliveryPhotos={list,add,remove,clear,normalize,dataURL,ITEM_LIMIT};
})();
