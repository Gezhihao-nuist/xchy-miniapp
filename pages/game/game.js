const api = require('../../utils/api');
Page({
  data:{cat:'',game:'',list:[],games:[],all:[]},
  onLoad(){
    const all=api.getGameStreamers();
    const grads=['linear-gradient(135deg,#2E2218,#3D2A1C)','linear-gradient(135deg,#1E1A2E,#2A1E38)','linear-gradient(135deg,#2A1A24,#34202E)','linear-gradient(135deg,#18222E,#1A2A38)','linear-gradient(135deg,#2E201A,#3D2820)'];
    const inits=['杰','雨','北','柚','K'];
    const enriched=all.map((s,i)=>({...s,init:inits[i]||'?',grad:grads[i]}));
    const gs=new Set();all.forEach(s=>s.games.forEach(g=>gs.add(g)));
    this.setData({all:enriched,list:enriched,games:[...gs]});
  },
  filter(){let l=this.data.all;if(this.data.cat)l=l.filter(s=>s.badge===this.data.cat);if(this.data.game)l=l.filter(s=>s.games.includes(this.data.game));this.setData({list:l});},
  onCat(e){this.setData({cat:e.currentTarget.dataset.cat});this.filter();},
  onGame(e){this.setData({game:e.currentTarget.dataset.game||''});this.filter();},
  onTap(e){wx.navigateTo({url:'/pages/streamer/streamer?id='+e.currentTarget.dataset.id+'&type=game'});}
});
