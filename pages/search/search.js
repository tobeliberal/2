// pages/search/search.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    inputShowed:false,
    inputVal:"",
    focus:false,
    word_info:'',
    list: [],	//这是搜索到的结果
    list2: [],	//这是所有可供查询的记录
    word_lst:[]
  },
  getDetailed(){
    wx.request({
      // url: `https://dict.youdao.com/suggest?num=5&ver=3.0&doctype=json&cache=false&le=ja&q=${this.data.inputVal}`,
      // method:'GET',
      url:`https://dict.youdao.com/jsonapi_s?doctype=json&jsonversion=4&q=${this.data.inputVal}&le=ja&t=4&client=web&keyfrom=webdict`,
      
      method:'POST',
      success:(res) =>{
        // console.log('调用接口成功',res.data.web_trans['web-translation'])
        this.setData({
          word_info:res.data,
          // word_lst:res.data.fanyi.jaTransPjm
        })
      }
    })
    console.log('网易接口输出',this.data.word_info)
  },
  getList(e){
    this.setData({
      inputValue: e.detail.value
  })  //首先回显输入的字符串
    //实现搜索的功能
    // https://dict.youdao.com/suggest?num=5&ver=3.0&doctype=json&cache=false&le=en&q=green
    var list = this.data.list2;		//先把第二条json存起来
    var list2 = [];		//定义一个数组
    //循环去取数据
    for(var i=0;i<list.length;i++){
      var string = list[i].english;
      //查询json里的name是否包含搜索的关键词，如果有就把他装进list2数组
      if(string.indexOf(e.detail.value) >= 0){
        list2.push(list[i]);
      }
    }
    //到这里list2就已经是你查出的数据
    //如果输入的关键词为空就加载原来的全部数据，不是空就加载搜索到的数据
    if(e.detail.value == ""){
      //加载全部
      this.setData({
        list: list
      })
    } else {
      this.setData({
        list: list2
      })
      this.getDetailed()
    }
    console.log(this.data.list)
  },


  showInput: function () {
    this.setData({
      inputShowed: true
    });
  },
  hideInput: function () {
    this.setData({
      inputVal: "",
      inputShowed: false
    });
    // getList(this);
  },
  clearInput: function () {
    this.setData({
      inputVal: ""
    });
    // getList(this);
  },
  inputTyping(e) {
    //搜索数据
    this.setData({
      inputVal: e.detail.value,
      focus:true
    })
    console.log(this.data.inputVal)
    // this.getList(e);
    this.getDetailed()
  },
  /*生命周期函数--监听页面加载*/
  onLoad(options) {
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
  /* 页面相关事件处理函数--监听用户下拉动作 */
  onPullDownRefresh() {
  },
  /* 页面上拉触底事件的处理函数*/
  onReachBottom() {

  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
  }
})