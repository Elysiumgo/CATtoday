// index.js 页面逻辑
Page({
  data:{
    frame:0,
    idleFrames:[
      "/images/cat/IdleCat_0.png",
      "/images/cat/IdleCat_1.png",
      "/images/cat/IdleCat_2.png",
      "/images/cat/IdleCat_3.png",
      "/images/cat/IdleCat_4.png",
      "/images/cat/IdleCat_5.png",
      "/images/cat/IdleCat_6.png"
    ],

    jumpFrames:[
      "/images/cat/JumpCat_00.png",
      "/images/cat/JumpCat_01.png",
      "/images/cat/JumpCat_02.png",
      "/images/cat/JumpCat_03.png",
      "/images/cat/JumpCat_04.png",
      "/images/cat/JumpCat_05.png",
      "/images/cat/JumpCat_06.png",
      "/images/cat/JumpCat_07.png",
      "/images/cat/JumpCat_08.png",
      "/images/cat/JumpCat_09.png",
      "/images/cat/JumpCat_10.png",
      "/images/cat/JumpCat_11.png",
      "/images/cat/JumpCat_12.png"
    ],

    cat:"/images/cat/IdleCat_0.png"
  },

  startIdle(){

    this.timer = setInterval(()=>{

      let next = (this.data.frame + 1) % this.data.idleFrames.length

      this.setData({
        frame:next,
        cat:this.data.idleFrames[next]
      })

    },200)

  },

  onLoad(){
    this.startIdle()
  },

  petCat(){

    clearInterval(this.timer)

    let i = 0

    this.jumpTimer = setInterval(()=>{

      if(i >= this.data.jumpFrames.length){

        clearInterval(this.jumpTimer)
        this.startIdle()
        return
      }

      this.setData({
        cat:this.data.jumpFrames[i]
      })

      i++

    },80)

  }
})

