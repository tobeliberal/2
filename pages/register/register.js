// pages/register/register.js
const app = getApp()
const DOMAIN = app.globalData.DOMAIN;
Page({
  /**
   * 页面的初始数据
   */
  data: {
    student_id: '',
    name: '',
    message: '',
    message_color: 'red',
    sex_list: ['男', '女'],
    index: 0,
    sex: '男',
    userInfo: {},
    response: {},
  },
  idInput(e) {
    this.setData({
      student_id: e.detail.value,
    });
  },

  // 姓名获取
  nameInput(e) {
    this.setData({
      name: e.detail.value,
    });
  },

  sexInput(e) {
    this.setData({
      sex: this.data.sex_list[e.detail.value],
    });
  },

  confirm_Registration() {
    if (this.data.student_id.length === 0 || this.data.name.length === 0 || this.data.sex.length === 0) {
      this.setData({
        message: '信息不能为空',
        message_color: 'red',
      });
    } else if (this.data.student_id.length < 6) {
      this.setData({
        message: '学号不得小于6位',
        message_color: 'red',
      });
    } else if (this.data.name.length < 2) {
      this.setData({
        message: '姓名不得小于2位',
        message_color: 'red',
      });
    } else {
      wx.request({
        url: `${DOMAIN}/weixin/register`,
        method: 'POST',
        data: {
          wxid: this.data.userInfo.wxid,
          user_sex: this.data.sex,
          student_id: this.data.student_id,
          username: this.data.name,
        },
        success: (res) => {
          console.log('请求成功：', res.data);
          if (res.data.status === 'success') {
            this.setData({
              response: res.data,
              message: '信息保存成功',
              message_color: 'green',
            });

            wx.showToast({
              title: '注册成功',
              icon: 'success',
              duration: 2000,
            });

            setTimeout(() => {
              wx.navigateBack();
            }, 2000);
          } else if (res.data.status === 'failed') {
            this.setData({
              response: res.data,
              message: '用户名已存在',
              message_color: 'red',
            });
          } else {
            this.setData({
              message: '未知错误',
              message_color: 'red',
            });
          }
        },
        fail: (res) => {
          console.log('请求失败：', res);
          this.setData({
            message: '保存失败',
            message_color: 'red',
          });
        },
      });
    }
  },
  /* 生命周期函数--监听页面加载*/
  onLoad(options) {
    var wxid = options.wxid;
    var userInfo = this.data.userInfo;
    userInfo.wxid = wxid;
    this.setData({
      userInfo: userInfo,
    });
    console.log('初始参数：', this.data.userInfo);
  },
  /*生命周期函数--监听页面初次渲染完成*/
  onReady() {
  },
  /*生命周期函数--监听页面显示*/
  onShow() {
  },
  /* 生命周期函数--监听页面隐藏*/
  onHide() {
  },
  /* 生命周期函数--监听页面卸载*/
  onUnload() {
  },
  /*页面相关事件处理函数--监听用户下拉动作 */
  onPullDownRefresh() {
  },
  /*页面上拉触底事件的处理函数*/
  onReachBottom() {
  },
  /*用户点击右上角分享*/
  onShareAppMessage() {
  }
})