const app = getApp();
const DOMAIN = app.globalData.DOMAIN;
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0';

Page({
  data: {
    motto: 'Hello World',
    message: '',
    message_color: 'red',
    userInfo: {},
    mysql_info: {},
    wrong_info: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    canIUseGetUserProfile: false,
    canIUseOpenData: false,
    is_login: app.globalData.is_login,
    avatarUrl: defaultAvatarUrl,
    wxid: ''
  },

  onChooseAvatar(e) {
    const { avatarUrl } = e.detail;
    this.setData({
      avatarUrl,
    });
    console.log('获取用户信息', this.data.avatarUrl);
  },

  bindViewTap() {
    wx.navigateTo({
      url: '../logs/logs'
    });
  },

  loadUserInfo() {
    var that = this;
    wx.getStorage({
      key: 'app_openid', //获取key值
      success: function (res) {
        const wxid = res.data;
        console.log('请求前wxid信息：', wxid);
        wx.request({
          url: `${DOMAIN}/weixin/login`,
          method: 'POST',
          data: { 'wxid': wxid },
          success: (res) => {
            console.log(res.data);
            that.setData({
              mysql_info: res.data
            });
            app.globalData.user_id = that.data.mysql_info.id;
            console.log('index界面用户id:', app.globalData.user_id);
            console.log('数据库信息显示：', that.data.mysql_info);
          }
        });
      }
    });

    if (!that.data.mysql_info.student_id) {
      app.globalData.is_login = false;
    } else {
      app.globalData.is_login = true;
    }
    console.log('index界面用户是否登录：', app.globalData.is_login);
  },

  onLoad(options) {
    this.hideTabBar();
    this.getSystemInfo();

    const requestUrl = `${app.globalData.apiBaseUrl}/api/login/code2session`;
    wx.login({
      success: res => {
        wx.request({
          url: requestUrl,
          method: "POST",
          data: {
            "code": res.code
          },
          header: {
            "Content-Type": "application/json"
          },
          success(res) {
            console.log(res);
          }
        });
      }
    });
  },

  getUserInfo(e) {
    console.log(e);
    this.setData({
      userInfo: e.detail.userInfo,
      hasUserInfo: true
    });
    console.log(this.data.userInfo);
  },

  inputUserInfo() {
    wx.getStorage({
      key: 'app_openid',
      success: (res) => {
        const wxid = res.data;
        console.log('wxid信息：', wxid);
        wx.navigateTo({
          url: `/pages/register/register?wxid=${wxid}`
        });
      },
      fail: () => {
        wx.navigateTo({
          url: `/pages/register/register?wxid=${this.data.wxid}`
        });
      }
    });
  },

  nameInput(e) {
    console.log('nameInput执行---');
    this.setData({
      userInfo: e.detail,
      hasUserInfo: true
    });
    console.log('用户昵称：', this.data.userInfo);
    this.loadUserInfo();
  },

  getWrong() {
    console.log(this.data.mysql_info);
    if (!this.data.mysql_info) {
      this.setData({
        message: '请先登录'
      });
    } else if (this.data.mysql_info.student_id == "待完善") {
      this.setData({
        message: '请先注册'
      });
    } else {
      wx.request({
        url: `${DOMAIN}/test/getWrong?user_id=${this.data.mysql_info.id}`,
        method: 'GET',
        success: (res) => {
          console.log(res.data);
          this.setData({
            wrong_info: res.data
          });
          console.log('错题集信息：', this.data.wrong_info);
          const model = JSON.stringify(this.data.wrong_info);
          if (this.data.wrong_info == '请先登录') {
            this.setData({
              message: '请先登录'
            });
          } else {
            wx.navigateTo({
              url: `/pages/wrong/wrong?wrongInfo=${model}&user_id=${this.data.mysql_info.id}`
            });
          }
        },
        fail: () => {
          this.setData({
            message: '请先注册'
          });
        }
      });
    }
  },
});
