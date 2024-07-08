// pages/list/list.js
const app = getApp();
// const subjectList = app.globalData.subjectList;
const submit=app.globalData.submit;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    subjectList:[],
    question_id:3,
    currentTab:0,
    score:0,
    id:0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onReady() {
    
    // this.drawCircle()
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
    if(this.data.currentTab==='11'){
      wx.navigateTo({
        url: `/pages/wrong/wrong?question_id=${this.data.question_id}&user_id=${this.data.id}&subjectList_info=${model}`,
    })}
    else{
    wx.navigateTo({
      url: `/pages/answer/answer?question_id=${this.data.question_id}&id=${this.data.id}&subjectList_info=${model}`,
    })}
  },
  drawCircle() {
    // 通过 SelectorQuery 获取 Canvas 节点
    wx.createSelectorQuery().select('#myCanvas').node(function (res) {
      console.log(res.node) // 节点对应的 Canvas 实例。
      const canvas = res.node
      const ctx = canvas.getContext('2d')
  
      ctx.strokeStyle = 'grey'
      ctx.beginPath()
      //arc(圆心x轴，圆心y轴，半径单位像素，起始角度弧度制从x轴正方向开始，结束角度弧度制，true表示逆时针绘制)
      ctx.arc(canvas.width / 2, canvas.height / 2,20, 0, 2*Math.PI,true)
      ctx.stroke()
  
    }).exec()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onLoad(options) {
    console.log('list界面初始------')
    this.setData({
      subjectList:JSON.parse(options.subjectList),
    })
    console.log(this.data.subjectList)
    console.log('answer传入id:',this.data.id)
    var score = 0
    for (var i = 0; i < this.data.subjectList.length; i++) {
      console.log('循环遍历1',this.data.subjectList[i].correct)
      if (this.data.subjectList[i].correct==1){
        score=score+this.data.subjectList[i].score
        console.log('分数2',score)
      }
    }
    // console.log('循环遍历',subjectList[0].correct)
    this.setData({
      currentTab:options.currentTab,
      score:score,
      id:options.id
    })
    console.log('全局分数',this.data.score)
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.setData({
      submit:app.globalData.submit,
      // total_score:app.globalData.total_score
    })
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
  //   if(app.globalData.submit){
  //   wx.redirectTo({
  //     url: '/pages/practice/practice',
  //   })}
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