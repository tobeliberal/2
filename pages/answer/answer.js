// pages/answer/answer.js
var app = getApp();
const DOMAIN=app.globalData.DOMAIN;
// const subjectList = app.globalData.subjectList;
let util = require('../../utils/util');
// 界面顶部引入操作函数jk,mu 89999999n8
// const time = util.formatTime(new Date());
Page({
  /**
   * 页面的初始数据
   */
  data: {
    subjectList:[],
    // start:'',
  subject_id:1,
  // 判断回答是否正确  0:待回答  1:正确  2.错误
  judge:0,
  but_type:'',
  checkBut:-1,
  testData:{},
  currentTab:0,
  op:'',
  info:'',
  msg:'',
  question_num:0,
  subjectList_info:[],
  // 用户答题卡要跳转的题
  jump_question_id:0,
  topNum:false,
  login:true,
  cangotop:true,
  load_questuin:false,
  // start:new Date().getTime(),
  // nowDate: '2022-12-22 18:00:00', //结束时间
  countdown: '', //倒计时
        days: '00', //天
        hours: '00', //时
        minutes: '00', //分
        seconds: '00', //秒
  },
  countTime() {
    let days,hours, minutes, seconds;
    // let nowDate = this.data.nowDate;
    let start=app.globalData.start
    // console.log(start)
    let that = this;
    let now = new Date().getTime();
    // let end = new Date(nowDate).getTime(); //设置截止时间
    // console.log("开始时间：" + start, "当前时间:" + now);
    let leftTime = start+3600*1000*2-now; //时间差   
    // let leftTime = start+20*1000*1-now;                      
    if (leftTime >=0) {
      days = Math.floor(leftTime / 1000 / 60 / 60 / 24);
      hours = Math.floor(leftTime / 1000 / 60 / 60 % 24);
      minutes = Math.floor(leftTime / 1000 / 60 % 60);
      seconds = Math.floor(leftTime / 1000 % 60);
      seconds = seconds < 10 ? "0" + seconds : seconds
      minutes = minutes < 10 ? "0" + minutes : minutes
      hours = hours < 10 ? "0" + hours : hours
      that.setData({
        countdown: days+":"+hours + "：" + minutes + "：" + seconds,
        days,
        hours,
        minutes,
        seconds
      })
      // console.log(that.data.countdown)
      //递归每秒调用countTime方法，显示动态时间效果
      setTimeout(that.countTime, 1000);
    } else {
      that.setData({
        countdown: '已截止'
      })
      if (!app.globalData.submit){
      this.time_over()}
    }
 },
  /**
  * 滑动切换tab
  */
// 时间截止函数
 time_over(){
   console.log('时间截止函数',this.data.countdown)
  wx.showToast({
    title: '时间截止',
    icon: 'none',
    duration: 2000 // 提示框持续的时间
  })
  // 答题卡界面跳转
      setTimeout(()=>{
        app.globalData.submit=true
        var answer_list=this.simplifyTest()
        var model=JSON.stringify(answer_list)
        wx.redirectTo({
          url: `/pages/list/list?subjectList=${model}&currentTab=${this.data.currentTab}&id=${this.data.id}`,
        })
  },3000)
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
      this.saveWrong(list[e.target.dataset.question_num].id)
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
    // wx.pageScrollTo({
    //   duration: 0,
    // })
    this.setData({
      topNum: true
    });
  },
  // 试题获取
  gettest(){
    wx.request({
      url: 'url',
      method:"POST",
      success:(res) =>{
        this.setData({
          testData:res.data
    })
  }})
  },
  gotoBack(){
    if (this.data.subject_id>1){
    this.setData({
      subject_id:this.data.subject_id-1
    })
  }
  },
  gotopractice(){
    wx.navigateBack({
      delta:1
    })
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
  gotoList(){
    var answer_list=this.simplifyTest()
    // console.log(answer_list)
    var model=JSON.stringify(answer_list)
    wx.navigateTo({
      url: `/pages/list/list?subjectList=${model}&currentTab=${this.data.currentTab}&id=${this.data.id}`,
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('list界面传入参数subjectList_info：',options.subjectList_info)
    if (options.subjectList_info){
      var subjectList_info=JSON.parse(options.subjectList_info)
    }
    if (options.start){
      app.globalData.start=new Date().getTime()
      this.setData({
        start:app.globalData.start
      })
    }
    this.setData({
      jump_question_id:Number(options.question_id),
      currentTab:options.currentTab,
      // start:new Date().getTime(),
      id:options.id,
      submit:app.globalData.submit
      // subjectList_info:JSON.parse(options.subjectList_info)
      // start:options.start
    })
    console.log('初始currentTab  ：'+this.data.currentTab)
    console.log('info:',this.data.id)
    console.log('跳转题号：',this.data.subject_id)
    this.countTime()
    wx.request({
      url: `${DOMAIN}/test/getTest/?id=${this.data.id}`,
      method:'GET',
      success:(res) =>{
        var testInfo=res.data
        var len=testInfo.length
        // 'correct':0,'checkBut':-1
        for(var i=0;i<len;i++){
          var info=testInfo[i]
          info['choice']=info['choice'].split('||')
          info['correct']=0;
          info['checkBut']=-1;
          info['useranswer']=''
        }
        if (subjectList_info){
          // var subjectList_info=this.data.subjectList_info
          for(var i=0;i<len;i++){
            var info=testInfo[i]
            // info['choice']=info['choice'].split('||')
            info['correct']=subjectList_info[i].correct;
            info['checkBut']=subjectList_info[i].checkBut;
            info['useranswer']=subjectList_info[i].useranswer
          }}
        
        this.setData({
          subjectList:testInfo,
          load_questuin:true

        })
        console.log('onLoad:',this.data.subjectList)
      }
    })

    
    

    
  },
  getQuestionId(e){
    var question_num=e.currentTarget.dataset.index
    console.log('获取题号',question_num)
    this.setData({
      question_num:question_num
    })
    // console.log('获取题号',question_num)
  },
  answerInput(e){
    var list=this.data.subjectList
    var useranswer=e.detail.value
    var question_num=this.data.question_num
    console.log('用户输入',useranswer,list[question_num].answer)
    if (useranswer === list[question_num].answer){
      this.setData({
        judge:1,
      })
    }
    else{
      this.setData({
        judge:2,
      })
      console.log('错题id:',list[question_num].id)
      this.saveWrong(list[question_num].id)
    }
    list[question_num].correct=this.data.judge
    list[question_num].useranswer=useranswer
    // list[e.target.dataset.question_num].checkBut=this.data.checkBut
    this.setData({
      subjectList:list,
    })
    }
  ,
  submit_papers(){
    wx.showModal({
      title: '提示',
      content: '确定交卷？',
      complete: (res) => {
        if (res.confirm) {
          // 全局变量修改
          app.globalData.submit=true
          // app.globalData.start=''
          
          var answer_list=this.simplifyTest()
          var model=JSON.stringify(answer_list)
          wx.redirectTo({
            url: `/pages/handPaper/handPaper?subjectList=${model}&currentTab=${this.data.currentTab}&id=${this.data.id}`,
          })
          
          console.log('-------',app.globalData.submit)
        }
        else {
        }
      }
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
    // if (!submit){
    // wx.switchTab({
    //   url: '/pages/practice/practice',
    // })
  // }
  },
  // overBack(){
  //   if (!submit){
  //   wx.switchTab({
  //     url: '/pages/practice/practice',
  //   })
  // }
  // },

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
  // 保存错题
  saveWrong(question_id){
    var user_id = app.globalData.user_id
    console.log('用户id:',user_id)
    wx.request({
      url: `${DOMAIN}/test/saveWrong?question_id=${question_id}&user_id=${user_id}`,
      method:'GET',
      success :(res)=>{
        this.setData({msg:'已保存至错题集'})
        console.log(res)
      }
    })
  }
})