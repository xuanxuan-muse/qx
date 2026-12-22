// 贴吧我的页精简（萱萱）
(function(){
  let obj; try{ obj=JSON.parse($response.body); }catch(e){ $done({}); return; }
  delete obj.duxiaoman_entry; delete obj.duxiaoman; delete obj.finance_tab;
  delete obj.recom_naws_list; delete obj.namoaixud_entry; delete obj.uc_card;
  if(Array.isArray(obj.zone_info)) obj.zone_info=obj.zone_info.filter(z=>z && z.type!=="commerce" && z.type!=="banner" && z.type!=="game");
  if(Array.isArray(obj.custom_grid)) obj.custom_grid=obj.custom_grid.filter(g=>g && g.title!=="游戏大厅" && g.title!=="领话费" && g.title!=="短故事");
  $done({body: JSON.stringify(obj)});
})();
