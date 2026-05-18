Page({
  data: { phone: '138****8888', cache: '12.3MB' },
  onTap(e) {
    const k = e.currentTarget.dataset.k;
    if (k === 'cache') {
      wx.showModal({ title: '清除缓存', content: '确定清除本地缓存？', success: r => {
        if (r.confirm) { this.setData({ cache: '0KB' }); wx.showToast({ title: '已清除', icon: 'success' }); }
      }});
    } else if (k === 'logout') {
      // handled by onLogout
    } else {
      wx.showToast({ title: '功能开发中', icon: 'none', duration: 1200 });
    }
  },
  onLogout() {
    wx.showModal({
      title: '退出登录', content: '确定要退出登录吗？',
      success: r => {
        if (r.confirm) {
          wx.removeStorageSync('loginInfo');
          wx.showToast({ title: '已退出', icon: 'success' });
        }
      }
    });
  }
});
