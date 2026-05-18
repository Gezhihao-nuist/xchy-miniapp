Page({
  data: {
    balance: 200.00,
    payMethod: 'wechat',
    txns: [
      { id: 1, title: '充值', time: '2026-05-18 14:00', amount: 200, type: 'in' },
      { id: 2, title: '王者荣耀陪玩 - 阿杰', time: '2026-05-17 20:30', amount: 80, type: 'out' },
      { id: 3, title: '定制哄睡 - 小雨', time: '2026-05-16 23:00', amount: 50, type: 'out' },
    ]
  },
  onTopup() {
    wx.navigateTo({ url: '/pages/pay/pay?type=topup' });
  },
  onWithdraw() {
    wx.showToast({ title: '提现功能开发中', icon: 'none' });
  },
  onPayMethod(e) {
    this.setData({ payMethod: e.currentTarget.dataset.m });
  }
});
