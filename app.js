App({
  globalData: {
    userInfo: null,
    isLogin: false,
    baseUrl: 'https://api.xingchenhuyu.com',
    // 模拟用户数据
    mockUser: {
      id: 'u_001',
      name: '星辰用户',
      avatar: '',
      phone: '138****8888',
      level: 1,
      balance: 200.00,
      couponCount: 3,
      orderCount: 12,
      companionHours: 36
    }
  },

  onLaunch() {
    // 检查登录状态
    const loginInfo = wx.getStorageSync('loginInfo');
    if (loginInfo) {
      this.globalData.userInfo = loginInfo;
      this.globalData.isLogin = true;
    }
  },

  // 模拟登录
  login() {
    return new Promise((resolve) => {
      wx.login({
        success: () => {
          this.globalData.userInfo = this.globalData.mockUser;
          this.globalData.isLogin = true;
          wx.setStorageSync('loginInfo', this.globalData.mockUser);
          resolve(this.globalData.mockUser);
        }
      });
    });
  }
});
