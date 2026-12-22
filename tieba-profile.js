// 贴吧我的页精简（萱萱）
(function(){
  let obj; try{ obj=JSON.parse($response.body); }catch(e){ $done({}); return; }
  delete obj.vip_banner; delete obj.banner; delete obj.duxiaoman_entry; delete obj.duxiaoman;
  delete obj.url_map; delete obj.user_agent_info; delete obj.bubble_info; delete obj.uc_card; delete obj.ala_live_info; delete obj.finance_tab; delete obj.recom_naws_list; delete obj.namoaixud_entry;
  if(obj.user){ delete obj.user.user_growth; delete obj.user.consume_info; }
  const bad={commerce:1,banner:1,game:1};
  function cleanZone(z){
    if(!z||typeof z!=="object") return;
    for(const k in z){ if(bad[k]) delete z[k]; }
    if(z.common_func){
      for(const key of ["common_func_other","common_func_other_new"]){
        if(Array.isArray(z.common_func[key])) z.common_func[key]=z.common_func[key].filter(f=>f && f.name!=="兑换商城" && f.name!=="印记中心" && !(f.name||"").includes("贴贝"));
      }
    }
  }
  if(Array.isArray(obj.zone_info)){
    obj.zone_info=obj.zone_info.filter(z=>z && !bad[z.type]);
    obj.zone_info.forEach(cleanZone);
  } else if(obj.zone_info && typeof obj.zone_info==="object"){
    delete obj.zone_info["1"]; delete obj.zone_info["2"]; for(const k in obj.zone_info){
      const z=obj.zone_info[k];
      if(z && typeof z==="object" && (bad[z.type] || Object.keys(z).some(x=>bad[x] && Object.keys(z).length===1))) delete obj.zone_info[k];
      else cleanZone(z);
    }
  }
  if(Array.isArray(obj.custom_grid)) obj.custom_grid=obj.custom_grid.filter(g=>g && g.title!=="游戏大厅");
  $done({body: JSON.stringify(obj)});
})();
