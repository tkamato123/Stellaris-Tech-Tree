(() => {
 'use strict';
 const host=window.AtlasAndroid;
 if(!host || window!==window.top || location.href!=='https://appassets.androidplatform.net/index.html')return;
 const unpack=s=>{if(s?.[0]!=='+')throw Error(s?.slice(1)||'文件操作未完成');return s.slice(1)};
 let ready=false;
 Object.defineProperty(window,'atlas',{value:Object.freeze({
  async readBackup(){
   ready=false;
   const json=unpack(host.read());
   if(!json){ready=true;return null}
   try {
    const data=JSON.parse(json);
    if(!data||typeof data!=='object'||Array.isArray(data))throw Error();
    ready=true;return data;
   }catch{throw Error('备份内容损坏，已停止覆盖。请导出当前档案。')}
  },
  async backup(data){
   if(!ready)throw Error('原备份尚未成功读取，本次未写入。');
   if(!data||typeof data!=='object'||Array.isArray(data))throw Error('存档格式错误。');
   unpack(host.save(JSON.stringify(data)));return true;
  },
  exportBackup(previous){unpack(host.exportBackup(previous))},
  async exportFile(file,name){
   unpack(host.startExport());
   try{
    const step=98304;
    for(let i=0;i<file.size;i+=step){
     const data=new Uint8Array(await file.slice(i,i+step).arrayBuffer());
     let binary='';
     for(let j=0;j<data.length;j+=8192)binary+=String.fromCharCode(...data.subarray(j,j+8192));
     unpack(host.append(btoa(binary)));
    }
    unpack(host.finish(name));
   }catch(e){host.cancel();throw e}
  }
 })});
})();
