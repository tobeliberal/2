// pages/word/word.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    keyword:'',
    word_info:[]

  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      keyword:options.keyword
    })
    this.getDetailed()
  },

  getDetailed(){
    wx.request({
      url: `https://dict.youdao.com/suggest?num=5&ver=3.0&doctype=json&cache=false&le=ja&q=${this.data.keyword}`,
      method:'GET',
      success:(res) =>{
        this.setData({
          word_info:res.data
        })
      }
    })
    console.log(this.data.word_info)
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})