const api = require('../../utils/api');

Page({
  data: {
    statusBarH: 44, unread: 1,
    banners: [], streamers: [], hot: []
  },

  onLoad() {
    const sys = wx.getSystemInfoSync();
    this.setData({ statusBarH: sys.statusBarHeight || 44 });

    const raw = api.getGameStreamers();
    const grads = [
      'linear-gradient(135deg,#2E2218,#3D2A1C)',
      'linear-gradient(135deg,#1E1A2E,#2A1E38)',
      'linear-gradient(135deg,#2A1A24,#34202E)',
      'linear-gradient(135deg,#18222E,#1A2A38)',
    ];
    const inits = ['杰','雨','北','柚'];
    const streamers = raw.slice(0,4).map((s,i) => ({...s,init:inits[i],grad:grads[i]}));

    const hot = [
      { id:'c004',type:'companion',name:'定制哄睡',desc:'ASMR · 定制故事 · 放松引导',price:'50',iconBg:'#1E1A2E',shape:'moon'},
      { id:'l001',type:'local',name:'饭搭子陪吃',desc:'专属陪吃 · 氛围拉满',price:'150',iconBg:'#2E2218',shape:'food'},
      { id:'c003',type:'companion',name:'树洞深度聊',desc:'共情倾听 · 安全释放',price:'80',iconBg:'#2A1A24',shape:'heart'},
      { id:'l005',type:'local',name:'健身搭子',desc:'陪跑撸铁 · 陪坚持',price:'100',iconBg:'#18222E',shape:'bolt'},
    ];
    this.setData({ streamers, hot });
  },

  onSearch() { wx.navigateTo({ url:'/pages/search/search' }); },
  onMsg() { wx.switchTab({ url:'/pages/messages/messages' }); },
  onGameTap() { wx.switchTab({ url:'/pages/game/game' }); },
  onCompanionTap() { wx.navigateTo({ url:'/pages/companion/companion' }); },
  onLocalTap() { wx.navigateTo({ url:'/pages/local/local' }); },
  onStreamer(e) { wx.navigateTo({ url:'/pages/streamer/streamer?id='+e.currentTarget.dataset.id+'&type=game' }); },
  onHot(e) {
    const { id, type } = e.currentTarget.dataset;
    wx.navigateTo({ url:'/pages/order/order?id='+id+'&type='+type });
  }
});
