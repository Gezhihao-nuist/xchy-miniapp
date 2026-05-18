Page({
  data: {
    isTopup: false,
    amount: 0,
    serviceName: '',
    provider: '',
    method: 'wechat',
    balance: 200.00
  },
  onLoad(o) {
    const isTopup = o.type === 'topup';
    const amount = parseFloat(o.amount) || 0;
    this.setData({
      isTopup,
      amount,
      serviceName: decodeURIComponent(o.service || ''),
      provider: decodeURIComponent(o.provider || '')
    });
  },
  onAmount(e) {
    this.setData({ amount: parseFloat(e.detail.value) || 0 });
  },
  onPreset(e) {
    this.setData({ amount: parseInt(e.currentTarget.dataset.v) });
  },
  onMethod(e) {
    this.setData({ method: e.currentTarget.dataset.m });
  },
  onPay() {
    if (!this.data.amount || this.data.amount <= 0) {
      return wx.showToast({ title: '请输入金额', icon: 'none' });
    }

    // 余额支付检查
    if (this.data.method === 'balance' && this.data.amount > this.data.balance) {
      return wx.showToast({ title: '余额不足，请选择其他方式', icon: 'none' });
    }

    wx.showLoading({ title: '支付中...' });

    // 模拟支付流程
    setTimeout(() => {
      wx.hideLoading();

      if (this.data.method === 'wechat') {
        // 模拟调起微信支付
        wx.showModal({
          title: '微信支付',
          content: `确认支付 ¥${this.data.amount}？\n(演示模式)`,
          confirmText: '确认支付',
          success: r => {
            if (r.confirm) this.paySuccess();
          }
        });
      } else if (this.data.method === 'alipay') {
        wx.showModal({
          title: '支付宝支付',
          content: `确认支付 ¥${this.data.amount}？\n(演示模式)`,
          confirmText: '确认支付',
          success: r => { if (r.confirm) this.paySuccess(); }
        });
      } else {
        // 余额支付直接成功
        this.paySuccess();
      }
    }, 1500);
  },
  paySuccess() {
    wx.showToast({ title: '支付成功', icon: 'success' });
    setTimeout(() => {
      wx.navigateBack({ delta: 2 });
    }, 1500);
  }
});
