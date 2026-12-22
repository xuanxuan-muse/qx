// 贴吧我的页精简（萱萱）
(function(){
  let obj; try{ obj=JSON.parse($response.body); }catch(e){ $done({}); return; }
  delete obj.duxiaoman_entry; delete obj.duxiaoman; delete obj.finance_tab;
  delete obj.recom_naws_list; delete obj.namoaixud_entry; delete obj.uc_card;
  const bad={commerce:1,banner:1,game:1};
  function clean(z){
    if(!z||typeof z!=="object") return;
    for(const k in z) if(bad[k]) delete z[k];
    if(z.common_func) for(const key of ["common_func_other","common_func_other_new","common_func_noraml"])
      if(Array.isArray(z.common_func[key])) z.common_func[key]=z.common_func[key].filter(f=>f && f.name!=="兑换商城" && f.name!=="印记中心" && !(f.name||"").includes("贴贝") && f.name!=="创建智能体");
  }
  if(Array.isArray(obj.zone_info)){ obj.zone_info=obj.zone_info.filter(z=>z && !bad[z.type]); obj.zone_info.forEach(clean); }
  else if(obj.zone_info){ for(const k in obj.zone_info){ const z=obj.zone_info[k]; if(z && bad[z.type]) delete obj.zone_info[k]; else clean(z); } }
  if(Array.isArray(obj.custom_grid)) obj.custom_grid=obj.custom_grid.filter(g=>g && g.title!=="游戏大厅" && g.title!=="领话费" && g.title!=="短故事");
  $done({body: JSON.stringify(obj)});
})();
