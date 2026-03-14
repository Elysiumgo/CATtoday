Page({

  data:{
    frame:0,

    catX:300,
    catY:1100,
    floorY:1100,

    // 躺着呼吸
    idleFrames:[
      "/images/cat/LayCat_6.png",
      "/images/cat/LayCat_7.png"
    ],

    // 躺下动画
    layFrames:[
      "/images/cat/LayCat_0.png",
      "/images/cat/LayCat_1.png",
      "/images/cat/LayCat_2.png",
      "/images/cat/LayCat_3.png",
      "/images/cat/LayCat_4.png",
      "/images/cat/LayCat_5.png",
      "/images/cat/LayCat_6.png",
      "/images/cat/LayCat_7.png"
    ],
    walkRightFrames:[
      "/images/cat/WalkRight_0.png",
      "/images/cat/WalkRight_1.png",
      "/images/cat/WalkRight_2.png",
      "/images/cat/WalkRight_3.png"
    ],
    
    walkLeftFrames:[
      "/images/cat/WalkLeft_0.png",
      "/images/cat/WalkLeft_1.png",
      "/images/cat/WalkLeft_2.png",
      "/images/cat/WalkLeft_3.png"
    ],

    walkFrame:0,
    cat:"/images/cat/LayCat_6.png"
  },


  onLoad(){

    this.startIdle()
  
  
  },


  startIdle(){

    clearInterval(this.idleTimer)

    this.idleTimer = setInterval(()=>{

      let next = (this.data.frame + 1) % this.data.idleFrames.length

      this.setData({
        frame:next,
        cat:this.data.idleFrames[next]
      })

    },500)

  },
startWalk(direction){

  clearInterval(this.walkAnimTimer)

  this.walkAnimTimer = setInterval(()=>{

    let next = (this.data.walkFrame + 1) % 4
    let frameList = direction === "right" 
      ? this.data.walkRightFrames 
      : this.data.walkLeftFrames

    this.setData({
      walkFrame:next,
      cat:frameList[next]
    })

  },120)

},

stopWalk(){

  clearInterval(this.walkAnimTimer)

},

  petCat(){

    clearInterval(this.idleTimer)
    clearInterval(this.layTimer)

    // 立刻变成站着
    this.setData({
      cat:this.data.layFrames[0]
    })

    // 站一下
    setTimeout(()=>{
      this.playLay()
    },600)

  },

  tapFloor(e){

    let x = e.detail.x-70
  
    this.moveCat(x)
  
  },

  moveCat(targetX){

    let step = 5
    let floor = this.data.floorY
  
    let direction = targetX > this.data.catX ? "right" : "left"
  
    this.startWalk(direction)
  
    this.moveTimer = setInterval(()=>{
  
      let x = this.data.catX
  
      if(Math.abs(x - targetX) < step){
  
        clearInterval(this.moveTimer)
        this.stopWalk()
        this.startIdle()
        return
      }
  
      if(x < targetX) x += step
      if(x > targetX) x -= step
  
      this.setData({
        catX:x,
        catY:floor
      })
  
    },30)
  
  },

  playLay(){

    let i = 1   // 从第二帧开始

    this.layTimer = setInterval(()=>{

      if(i >= this.data.layFrames.length){

        clearInterval(this.layTimer)

        this.setData({ frame:0 })
        this.startIdle()

        return
      }

      this.setData({
        cat:this.data.layFrames[i]
      })

      i++

    },80)

  }

  

})