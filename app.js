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
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })
  },
  globalData: {
    user_Info: null,
    user_id:null,
    is_login:false,
    submit:false,
    total_score:0,
    DOMAIN:"https://www.translateserver.top",
    // "https://3864a6j133.zicp.fun"
    // https://www.translateserver.top'
    // DOMAIN:'http://101.34.38.50:8000',
    subjectList:[],
    start:''
  }
})
