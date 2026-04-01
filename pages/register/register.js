// pages/register/register.js
const app = getApp()
const DOMAIN = app.globalData.DOMAIN;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    student_id:'',
    name:'',
    message:'',
    message_color:'red',
    sex_list:['男','女'],
    index:0,
    sex:'男',
    userInfo:{},
    response:{},
    // nickName:'',
    wx_info:{}
  },
  // 获取用户昵称和头像
  // getUserProfile(e) {
  //   // 推荐使用wx.getUserProfile获取用户信息，开发者每次通过该接口获取用户个人信息均需用户确认，开发者妥善保管用户快速填写的头像昵称，避免重复弹窗
  //   wx.getUserProfile({
  //     desc: '展示用户信息', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
  //     success: (res) => {
  //       console.log(res)
  //       this.setData({
  //         userInfo: res.userInfo,
  //         hasUserInfo: true
  //       })
  //     }
  //   })
    
  // },
  // getUserInfo(e) {
  //   // 不推荐使用getUserInfo获取用户信息，预计自2021年4月13日起，getUserInfo将不再弹出弹窗，并直接返回匿名的用户个人信息
  //   console.log(e)
  //   this.setData({
  //     userInfo: e.detail.userInfo,
  //     hasUserInfo: true
  //   })
  //   console.log(this.data.userInfo)
  // },
  // gotoback(){
  //   wx.navigateBack()
  // },
  idInput: function(e){
    this.setData({
      student_id:e.detail.value
    })
  },

  // 姓名获取
  nameInput:function(e){
    this.setData({
      name:e.detail.value
    })
   
  },
  sexInput:function(e){
    this.setData({
      sex:this.data.sex_list[e.detail.value]
    })

  },
  confirm_Registration(){
    console.log(this.data.student_id,this.data.name,this.data.sex)
    console.log(this.data.userInfo)
    if (this.data.student_id .length==0 | this.data.name.length==0 | this.data.length==0){
      this.setData({
      message:'信息不能为空'
    })
    }
    
    else if (this.data.student_id.length<6){
      this.setData({
        message:'学号不得小于6位'
      })
    }
    else if (this.data.name<2){
      this.setData({
        message:'姓名不得小于2位'
      })
    }
    // 查找账号是否存在
    // else if(){}
    // 将数据提交给数据库，并跳回到登录界面
    else{
      console.log('向数据库发请求')
      wx.request({
        url: `${DOMAIN}/weixin/register`,
        method:"POST",
        data:{'wxid':this.data.userInfo.wxid,'user_sex':this.data.sex,'student_id':this.data.student_id,'username':this.data.name},
        success:(res) =>{
          console.log('请求成功：',res.data)
          this.setData({
            response:res.data
          })
        },
        fail:(res) =>{
          // console.log('请求失败：',data)
          this.setData({
            message:'保存失败'
          })
        }
        
      })
      console.log('请求结束---')
      if (JSON.stringify(this.data.response)){
        this.setData({
          message:'信息保存成功',
          message_color:'green'})
      

      // 提示框
      wx.showToast({
        title: '注册成功',
        icon: 'success',
        duration: 2000 // 提示框持续的时间
      })
      // 注册成功后一段时间后退回上级界面
          setTimeout(()=>{
        this.gotoback();
      },3000)
      }
      else{
        this.setData({
          message:'用户名已存在',
          message_color:'red'})
      }
      
      
    }
    console.log('response:',this.data.response)
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // wx.getStorage({
    //   key:'app_openid',//获取key值
    //   success: function(res) {
    //     console.log('wxid信息：',res)
    //     this.setData({'wxid': res.data,})
    var wxid=options.wxid
    var that=this
    var userInfo=that.data.userInfo
    userInfo.wxid=wxid
    that.setData({
      userInfo:userInfo
    })
    console.log('初始参数：',that.data.userInfo)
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