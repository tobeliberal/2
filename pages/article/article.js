// const { ETextureFormat } = require("WechatXrFrame")

// pages/article/article.js
const app = getApp()
const DOMAIN = app.globalData.DOMAIN;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    id:0,
    article:[],
    article_lst:[],
    height:'',
    load_aritcle:false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      id:options.id
    })
    console.log(this.data.id)
    this.getArticle()
    
  },

  getArticle(){
    var id=this.data.id
    wx.request({
      url: `${DOMAIN}/test/getArticle/?id=${id}`,
      method:'GET',
      success:(res) =>{
        this.setData({
          article:res.data,
          load_aritcle:true
        })
        console.log(this.data.article)
        this.parserImage()
      }
    })
  },
  parserImage(){
    console.log("parserImage start.")
    var waitParser=this.data.article[0].content
    console.log("parserImage waitParser:",waitParser,this.data.article)
    var i=0,n=0
    var len=waitParser.length
    console.log("parserImage 2.",len)
    var alt_left=0,alt_right=0,url_left=0,url_right=0,text_left=-1,text_right=0
    var image_name=''
    var image_path=''
    var lst=[]
    console.log(1,waitParser,len)
    for(var i=0;i<len;i++){
      var target=waitParser.charAt(i)
      if (target=='['){
        n=0
        n+=1
        alt_left=i
        text_right=i
      }
      if (target==']'){
        n+=1
        alt_right=i
        
      }
      if (target=='(' & alt_right==i-1){
        n+=1
        url_left=i
      }
      if (target==')'){
        n+=1
        url_right=i
      }
      if (n==4){
        image_name=waitParser.substring(alt_left+1,alt_right),
        image_path=waitParser.substring(url_left+1,url_right)
        lst.push(['text',waitParser.substring(text_left+1,text_right)])
        text_left=url_right
        lst.push(['image_path',image_path])
        lst.push(['image_name',image_name])
        // lst.push(['text',waitParser.substring(url_right+1)])
        console.log(image_name,image_path,lst)
        n=0
        alt_left=i

      }
    
    }
    lst.push(['text',waitParser.substring(text_left+1,)])
    this.setData({
      article_lst:lst
    })
    console.log(this.data.article_lst)
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow(){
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