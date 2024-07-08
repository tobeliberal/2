// pages/find/find.js
const app = getApp()
const DOMAIN = app.globalData.DOMAIN;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    all_node:[],
    article_list:[],
    currentTab:0,
    id:4,
    tabnav:[],
    child_list:[],
    level_list:[],
    load_aritcle:false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  getComplete(e){
    var id=e.target.dataset.id
    wx.navigateTo({
      url: `/pages/article/article?id=${id}`,
    })
  },

  // 层级标题跳转
  jumpNode(e){
    console.log('jumpNode执行-----')
    var info=e.currentTarget.dataset.info
    var level_list=this.data.level_list
    var index=e.currentTarget.dataset.index
    // console.log(id)
    if (info.type=='n'){
    this.getChild(info.id)}
    if (info.type=='a'){
      this.getArticle(info.id)
    }
    // console.log(this.data.child_list)
    var level_list=level_list.slice(0,index+1)
    console.log(level_list)
    this.setData({
      level_list:level_list
    })
  },

  bindChange: function (e) {
    var father_id=this.data.tabnav[e.detail.current].id
    var father_type=this.data.tabnav[e.detail.current].type
    if (father_type=='n'){
      this.getChild(father_id)}
    if (father_type=='a'){
      this.getArticle(father_id);}
    console.log('-----tabbar跳转的id：',father_id)
    console.log('child_list:',this.data.child_list)
    var that = this;
    that.setData({ currentTab: e.detail.current,level_list:[] });
    
  },
  getTab(){
    console.log('getTab函数执行:',this.data.id)
    var father_id=this.data.id;
    this.getChild(father_id);
    console.log('bar_list:',this.data.child_list)
    var lst=this.data.child_list
    // print(bar_list)
    this.setData({
      tabnav:lst
    })
    var father_id=this.data.tabnav[this.data.currentTab].id
    var father_type=this.data.tabnav[this.data.currentTab].type
    if (father_type=='n'){
    this.getChild(father_id);}
    if (father_type=='a'){
      this.getArticle(father_id);}
  },
  getNextNode(e){
    var info=e.target.dataset.info
    console.log('节点跳转-----：',info)
    if (info.type=='n'){
      this.getChild(info.id)}
      var level_list=this.data.level_list
    level_list.push(info.father)
    this.setData({
      level_list:level_list
    }) 
    if (info.type=='a'){
      this.getArticle(info.id)
    }
  },

  getreturn(){
    console.log('--getreturn--')
    if (this.data.level_list.length>0){
      var level_list=this.data.level_list
    var father_id=level_list.pop()
    // var father_id=father.id
    console.log('--getreturn--','father:',father_id)
    this.getChild(father_id)}
    this.setData({level_list:level_list})
  },


  getChild(father){
    console.log('getchild执行',)
    var level_1=[]
    for(var i=0,len=this.data.all_node.length;i<len;i++){
      var node=this.data.all_node[i]
      console.log(node)
      if (node.father==father){
        level_1.push(node)
      }
    }
    console.log('level_1:',level_1)
    
    this.setData({
      child_list:level_1,
    })
    // return level_1
    
  },
  getArticle(father_id){
    var id=father_id
    wx.request({
      url: `${DOMAIN}/test/getArticle/?father_id=${id}`,
      method:'GET',
      success:(res) =>{
        this.setData({
          child_list:res.data
        })
      }
    })
  },
  getNode(){
    wx.request({
      url: `${DOMAIN}/test/getNode`,
      method:'GET',
      success:(res) =>{
        this.setData({
          all_node:res.data,
          load_aritcle:true
        })
        this.getTab()
      }
    })
  },
  onLoad(options){
    this.getNode()
    // 获取 24.文章集锦 中的文章
    // this.getArticle(24)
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