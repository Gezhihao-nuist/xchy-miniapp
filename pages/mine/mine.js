const app = getApp();
Page({
  data: {
    user: { name:'星辰用户', phone:'138****8888', level:1, balance:200.00, couponCount:3, companionHours:36, orderCount:12 }
  },
  onShow() {
    if (app.globalData.userInfo) this.setData({ user: app.globalData.userInfo });
  },
  goWallet() { wx.navigateTo({ url: '/pages/wallet/wallet' }); },
  goOrders() { wx.navigateTo({ url: '/pages/orders/orders' }); },
  goSettings() { wx.navigateTo({ url: '/pages/settings/settings' }); },
  goCoupon() { wx.showToast({ title: '优惠券', icon: 'none', duration: 1200 }); },
  goFav() { wx.showToast({ title: '收藏', icon: 'none', duration: 1200 }); },
  goHelp() { wx.showToast({ title: '帮助中心', icon: 'none', duration: 1200 }); },
  goAbout() {
    wx.showModal({
      title: '星宸互娱',
      content: '重新定义陪伴式娱乐\n\n版本 1.0.0\n\n在此，用户无需表现完美，也能被温柔以待。',
      showCancel: false
    });
  }
});
