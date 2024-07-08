var myFunction={
loadUserInfo1(){
  wx.request({
    url: 'http://101.34.38.50:8000/user/login',
    method:'POST',
    data:{'phone':'222'},
    success:(res) =>{
      console.log(res.data)
      return res.data
    }
  })
  return null
}
}
module.exports={myFunction:myFunction}