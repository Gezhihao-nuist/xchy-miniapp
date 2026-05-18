Component({
  properties: {
    title: { type: String, value: '' },
    showBack: { type: Boolean, value: false },
    transparent: { type: Boolean, value: false }
  },
  data: {
    statusH: 44,
    totalH: 88
  },
  lifetimes: {
    attached() {
      const sys = wx.getSystemInfoSync();
      const sh = sys.statusBarHeight || 44;
      // navbar bar height ≈ 44px → 88rpx
      this.setData({
        statusH: sh,
        totalH: sh + 44
      });
    }
  },
  methods: {
    onBack() {
      const pages = getCurrentPages();
      if (pages.length > 1) {
        wx.navigateBack();
      } else {
        wx.switchTab({ url: '/pages/index/index' });
      }
    }
  }
});
