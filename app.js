// app.js
App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)
    // 登录
    wx.login({
      success: res => {
        if (res.code) {
          // 发送 res.code 到后台换取 openId, sessionKey, unionId
          wx.request({
            url: `${this.globalData.DOMAIN}/login`, // 替换为实际的后端登录接口地址
            method: 'POST',
            data: { code: res.code },
            success: (res) => {
              console.log('登录成功，后台返回数据：', res.data);
              // 可根据后端返回的数据更新全局数据
              this.globalData.user_id = res.data.user_id;
              this.globalData.is_login = true;
              // 其他操作，例如保存用户信息到本地缓存等
            },
            fail: (err) => {
              console.error('登录失败：', err);
              // 处理登录失败情况，可能需要用户重新尝试登录或显示错误信息
            }
          });
        } else {
          console.error('登录失败，获取 code 失败');
          // 处理登录失败情况，可能需要用户重新尝试登录或显示错误信息
        }
      }
    });
  },
  globalData: {
    user_info: null,
    user_id: null,
    is_login: false,
    submit: false,
    total_score: 0,
    DOMAIN: "https://www.translateserver.top",
    subjectList: [],
    start: ''
  }
});
