// 贴吧我的页精简（萱萱）
(function(){
  let obj; try{ obj=JSON.parse($response.body); }catch(e){ $done({}); return; }
  delete obj.duxiaoman_entry; delete obj.duxiaoman; delete obj.finance_tab;
  delete obj.recom_naws_list; delete obj.namoaixud_entry;
  if(Array.isArray(obj.custom_grid)) obj.custom_grid=obj.custom_grid.filter(g=>g && g.title!=="游戏大厅");
  $done({body: JSON.stringify(obj)});
})();
