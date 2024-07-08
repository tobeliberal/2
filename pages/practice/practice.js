// pages/practice/practice.js
var app = getApp();
const submit=app.globalData.submit;
app.globalData.submit=false
const DOMAIN=app.globalData.DOMAIN
Page({

  data: {
  showtab: 0, //顶部选项卡索引
  all_node:[],
  tabnav: {tabnum: 0,tabitem: []},
  // tabnav:[],
  child_list:[],
  productList: [],
  login:true,
  // tab切换
  currentTab: 0,
  id:1,
  level_list:[],
  // 判断试题是否已加载
  load_node:false,
  but_color:'black',
  topNum:false,
  root_id:3,              
  },
  
  

  // 滑动界面函数
  scrolltoupper:function(e){
    // console.log('scrolltoupper:',e.detail.scrollTop)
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
  returnTop: function (e) {
    // console.log('returnTop------')
    // wx.pageScrollTo({
    //   duration: 0,
    // })
    this.setData({
      topNum: true
    });
  },

  setTab: function (e) {
    var that = this
    that.setData({showtab: e.currentTarget.dataset.tabindex})
    if (this.data.currentTab === e.currentTarget.dataset.tabindex) {
      return false;
    } else {
      that.setData({currentTab: e.currentTarget.dataset.tabindex})
    }
  },
  
  /**
  * 滑动切换tab
  */
  bindChange: function (e) {
    var father_id=this.data.tabnav.tabitem[e.detail.current].id
    this.getChild(father_id)
    // console.log('child_list',this.data.child_list)
    var that = this;
    
    that.setData({ currentTab: e.detail.current, showtab: e.detail.current,
    level_list:[]});
    
  },
  getTab(){
    // console.log('getTab函数执行:',this.data.id)
    var father_id=3
    this.getChild(father_id);
    // console.log('bar_list:',this.data.child_list)
    var lst=this.data.child_list
    // print(bar_list)
    this.setData({
      tabnav:{tabnum: lst.length,tabitem: lst}
    })
    var father_id=this.data.tabnav.tabitem[0].id
  
    this.getChild(father_id);
  },

  // 从数据库获取试题节点
  getNode(){
    wx.request({
      url: `${DOMAIN}/test/getNode`,
      method:'GET',
      success:(res) =>{
        this.setData({
          all_node:res.data,
          load_node:true
        })
        this.getTab();
        // 数据库中的练习节点 id=1
        // var father_id=this.data.tabnav.tabitem[0].id;
        // console.log('1',father_id);
        // this.getChild(father_id);
      }
    })
    // console.log(this.date.all_node);
    
  },

  getreturn(){
    // console.log('--getreturn--')
    if (this.data.level_list.length>0){
      var level_list=this.data.level_list
    var father_id=level_list.pop()
    // var father_id=father.id
    // console.log('--getreturn--','father:',father_id)
    this.getChild(father_id)}
    this.setData({level_list:level_list})
  },

  getself(father_id){
    var level_1=[]
    for(var i=0,len=this.data.all_node.length;i<len;i++){
      var node=this.data.all_node[i]
      // console.log(node)
      if (node.id==father_id){
        level_1.push(node)
        break
      }
    }
    return level_1
  },

  getChild(father_id){
    // console.log('getchild执行',)
    var level_1=[]
    var id_lst=[]
    for(var i=0,len=this.data.all_node.length;i<len;i++){
      var node=this.data.all_node[i]
      if (node.id == father_id){
        id_lst=node.children
      }};
    // console.log('id_lst:',id_lst);
    for(var j=0,len=id_lst.length;j<len;j++){
      var child_id = id_lst[j]
      // console.log('child_id:',child_id);
      for(var i=0,len=this.data.all_node.length;i<len;i++){
        var node=this.data.all_node[i]
        if (node.id == child_id){
          level_1.push(node)
        }}
      }
    //   console.log(node)
    //   if (node.father==father){
    //     level_1.push(node)
    //   }
    // console.log('level_1:',level_1)
    
    this.setData({
      child_list:level_1,
    })
    // return level_1
    
  },
  gotoAnswer(start,info){
    wx.navigateTo({
      url: `/pages/answer/answer?currentTab=${this.data.currentTab}&start=${start}&id=${info.id}`
    })
  },
  gotoIndex(){
    wx.reLaunch({
      url: '/pages/index/index',
    })
  },
  loginPopup(start,info){
    var that = this
    var is_login = 0
    wx.showModal({
      title: '登录保存错题记录',
      content: '马上登录？',
      // showCancel: true,//是否显示取消按钮
      cancelColor:'skyblue',//取消文字的颜色
      confirmColor: 'skyblue',//确定文字的颜色
      success: function(res) {
         if (res.confirm) {
            //点击确定
            // console.log('点击了确定1')
            is_login = 1
            // console.log('点击了确定2')
         } else if (res.cancel) {
          //  点击取消
          is_login= 2
         }
      },
      fail: function (res) {
        that.loginPopup()
        },//接口调用失败的回调函数
      complete: function (res) {
        console.log("is_login: ",is_login)
        if (is_login==1){
          that.gotoIndex()
        }
        else if (is_login==2){
        that.gotoAnswer(start,info)}
      },//接口调用结束的回调函数（调用成功、失败都会执行）
   })
   
  },
  getAnswer(e){
    var info=e.target.dataset.info
    var that=this
    // console.log(info)
    if (info.type=='t'){
    var start = new Date().getTime()
    console.log('用户是否登录：',app.globalData.is_login)
    if (!app.globalData.is_login){
    that.loginPopup(start,info)
  }
  else{
    that.gotoAnswer(start,info)
  }

}
  if (info.type=='n') {
    var level_list=this.data.level_list
    this.getChild(info.id)
    level_list.push(info.father)
    this.setData({
      level_list:level_list
    })
  }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getNode()
    // console.log('------------')
    
  },
  jumpNode(e){
    // console.log('jumpNode执行-----')
    var info=e.currentTarget.dataset.info
    var level_list=this.data.level_list
    var index=e.currentTarget.dataset.index
    // console.log(id)
    this.getChild(info.id)
    // console.log(this.data.child_list)
    var level_list=level_list.slice(0,index+1)
    // console.log(level_list)
    this.setData({
      level_list:level_list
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
    app.globalData.submit=false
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
  // 下拉刷新
   // 刷新将count值清0
   onPullDownRefresh: function(){
    this.getNode()
    // 停止下拉刷新
    wx.stopPullDownRefresh()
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