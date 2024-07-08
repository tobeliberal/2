// pages/wrong/wrong.js
var app = getApp();
const DOMAIN=app.globalData.DOMAIN;
Page({
  /**
   * 页面的初始数据
   */
  data: {
    subject_id:1,
  // 判断回答是否正确  0:待回答  1:正确  2.错误
    judge:0,
    but_type:'',
    checkBut:-1,
    testData:{},
    currentTab:1,
    op:'',
    info:'',
    wrongInfo:[],
    subjectList:[],
    question_num:0,
    subjectList_info:[],
    // 用户答题卡要跳转的题
    jump_question_id:0,
    topNum:false,
    cangotop:true,
    user_id:-1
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
    console.log('answer_list',answer_list)
    return answer_list
  },
  gotoList(){
    var answer_list=this.simplifyTest()
    var model=JSON.stringify(answer_list)
    wx.navigateTo({
      url: `/pages/list/list?subjectList=${model}&currentTab=11&id=${this.data.user_id}`,
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    if (options.subjectList_info){
      var subjectList_info=JSON.parse(options.subjectList_info)
      this.setData({
      jump_question_id:Number(options.question_id),
      currentTab:options.currentTab,
      user_id:options.user_id,
    })
    wx.request({
      url: `${DOMAIN}/test/getWrong?user_id=${this.data.user_id}`,
      method:'GET',
      success:(res) =>{
        var testInfo=res.data
        var len=testInfo.length
        // 'correct':0,'checkBut':-1
        for(var i=0;i<len;i++){
          var info=testInfo[i]
          info['choice']=info['choice']
          info['correct']=0;
          info['checkBut']=-1;
          info['useranswer']=''
        }
        if (subjectList_info){
          for(var i=0;i<len;i++){
            var info=testInfo[i]
            info['correct']=subjectList_info[i].correct;
            info['checkBut']=subjectList_info[i].checkBut;
            info['useranswer']=subjectList_info[i].useranswer
          }
          
        }
        this.setData({
          subjectList:testInfo,
          user_id : options.user_id
        })
        console.log('list跳转后获取到的信息：',this.data.subjectList)
      }
    })
    }
    else{
    var testInfo=JSON.parse(options.wrongInfo)
    var len=testInfo.length
    for(var i=0;i<len;i++){
      var info=testInfo[i]
      info['choice']=info['choice']
      info['correct']=0;
      info['checkBut']=-1;
      info['useranswer']=''
    }
    this.setData({
      subjectList:testInfo,
      user_id : options.user_id
    })}
    
    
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

  },
  bindChange: function (e) {
    var that = this;
    that.setData(
      { 
        // subject_id:this.data.subject_id+1,
        currentTab: subject_id-1,
    });
  },
    // 判断答案是否正确
  getChoice(e){
    var list=this.data.subjectList

    // 答对了
    if (e.target.dataset.userans === e.target.dataset.rightans){
      this.setData({
        judge:1,
        but_type:'primary',
        checkBut:e.target.dataset.checkbut,

      })
    }
    else{
      this.setData({
        judge:2,
        but_type:'warn',
        checkBut:e.target.dataset.checkbut,
      })
    }
    console.log('题号信息：',e.target.dataset.question_num)
    list[e.target.dataset.question_num].correct=this.data.judge
    list[e.target.dataset.question_num].checkBut=this.data.checkBut
    list[e.target.dataset.question_num].useranswer=e.target.dataset.userans
    this.setData({
      subjectList:list,
    })
    console.log('getChoice',e.target.dataset)
    console.log('getChoice',this.data.subjectList )
  },
    // 获取下一题
  getpage: function(e){
    var list=this.data.subjectList
    if (list[e.target.dataset.question_num].correct===0){
      this.setData({
        // 题号+1
        judge:0,
        checkBut:-1,
        but_type:''
        })
    }
    console.log('1%s%d',e.currentTarget.dataset.op,this.data.subject_id)
  },
  
  scrolltoupper:function(e){
    console.log('scrolltoupper:',e.detail.scrollTop)
    if (e.detail.scrollTop > 50) {
      this.setData({
        cangotop: false
      });
    } else {
      this.setData({
        cangotop: true
      });
    }
  },
    // 
  returnTop: function (e) {
    console.log('returnTop------')
    this.setData({
      topNum: true
    });
  },
})
