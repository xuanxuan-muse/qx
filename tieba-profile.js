// 贴吧我的页精简（萱萱）
(function(){
  let obj; try{ obj=JSON.parse($response.body); }catch(e){ $done({}); return; }
  delete obj.vip_banner; delete obj.banner; delete obj.duxiaoman_entry; delete obj.duxiaoman;
  delete obj.finance_tab; delete obj.recom_naws_list; delete obj.namoaixud_entry;
  if(Array.isArray(obj.zone_info)){
    obj.zone_info = obj.zone_info.filter(z => z && z.type!=="commerce" && z.type!=="banner" && z.type!=="game");
    for(const z of obj.zone_info){
      if(z && z.common_func){
        for(const key of ["common_func_other","common_func_other_new"]){
          if(Array.isArray(z.common_func[key])) z.common_func[key]=z.common_func[key].filter(f=>f && f.name!=="兑换商城" && f.name!=="印记中心" && !(f.name||"").includes("贴贝"));
        }
      }
    }
  }
  if(Array.isArray(obj.custom_grid)) obj.custom_grid = obj.custom_grid.filter(g=>g && g.title!=="游戏大厅");
  $done({body: JSON.stringify(obj)});
})();
