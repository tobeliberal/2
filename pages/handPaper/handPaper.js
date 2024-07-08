// pages/handPaper/handPaper.js
var app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    subjectList:[],
    currentTab:0,
    score:0,
    right_num:0,
    total_score:0,
    time_interval:''
  },

  // 获取做题时长
  getTimeInterval(){
    console.log('----getTimeInterval---执行')
    let days,hours, minutes, seconds;
    let now = new Date().getTime();
    let start= app.globalData.start
    let leftTime=now-start
    // days = Math.floor(leftTime / 1000 / 60 / 60 / 24);
    hours = Math.floor(leftTime / 1000 / 60 / 60 % 24);
    minutes = Math.floor(leftTime / 1000 / 60 % 60);
    seconds = Math.floor(leftTime / 1000 % 60);
    seconds = seconds < 10 ? "0" + seconds : seconds
    minutes = minutes < 10 ? "0" + minutes : minutes
    hours = hours < 10 ? "0" + hours : hours
    this.setData({
      time_interval: hours + "：" + minutes + "：" + seconds,
    })
    app.globalData.start=''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      subjectList:JSON.parse(options.subjectList),
    })
    var score = 0
    var right_num=0
    var total_score=0
    
    for (var i = 0; i < this.data.subjectList.length; i++) {
      total_score=total_score+this.data.subjectList[i].score
      console.log('循环遍历1',this.data.subjectList[i].correct)
      if (this.data.subjectList[i].correct==1){
        score=score+this.data.subjectList[i].score
        right_num=right_num+1
        console.log('分数2',score)
      }
    }
    // console.log('循环遍历',subjectList[0].correct)
    this.setData({
      currentTab:options.currentTab,
      score:score,
      id:options.id,
      right_num:right_num,
      total_score:total_score,
    })
    this.getTimeInterval()
  },
  simplifyTest(){
    var answer_list=[]
    var testInfo=this.data.subjectList
    var len=testInfo.length
    for(var i=0;i<len;i++){
      var info=testInfo[i]
      var dict={}
      dict['correct']=info['correct']
      dict['score']=info['score']
      dict['useranswer']=info['useranswer']
      dict['checkBut']=info['checkBut']
      answer_list.push(dict)}
    return answer_list
  },
  getClickQuestion(e){
    var answer_list=this.simplifyTest()
    // console.log(answer_list)
    var model=JSON.stringify(answer_list)
    console.log('跳转的题号：',e.target.dataset.question_id)
    this.setData({
      question_id:(e.target.dataset.question_id ? e.target.dataset.question_id:'')
    })
    console.log('que_id',this.data.question_id)
    wx.navigateTo({
      url: `/pages/answer/answer?question_id=${this.data.question_id}&id=${this.data.id}&subjectList_info=${model}`,
    })
  },
  gotoList(){
    var answer_list=this.simplifyTest()
    // console.log(answer_list)
    var model=JSON.stringify(answer_list)
    wx.navigateTo({
      url: `/pages/list/list?subjectList=${model}&currentTab=${this.data.currentTab}&id=${this.data.id}`,
    })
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
    wx.switchTab({
      url: '/pages/practice/practice',
    })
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