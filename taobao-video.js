// 淘宝底栏视频隐藏（萱萱）
(function(){
  let obj; try{ obj=JSON.parse($response.body); }catch(e){ $done({}); return; }
  function clean(o){
    if(Array.isArray(o)){
      for(let i=o.length-1;i>=0;i--){
        const v=o[i];
        if(v && typeof v==="object" && (v.title==="视频"||v.name==="视频"||v.tabName==="视频"||v.text==="视频")) o.splice(i,1);
        else clean(v);
      }
    } else if(o && typeof o==="object"){ for(const k in o) clean(o[k]); }
  }
  clean(obj);
  $done({body: JSON.stringify(obj)});
})();
