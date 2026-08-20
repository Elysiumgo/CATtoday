const CAT_SIZE = 170
const STAGE_WIDTH = 750
const STORAGE_KEY = "cat_today_life"

const clamp = (value, min = 0, max = 100) => Math.max(min, Math.min(max, value))

const TEXT = {
  initial: "",
  room: "\u623f\u95f4",
  toyCorner: "\u73a9\u5177\u89d2",
  feedingCorner: "\u5582\u98df\u89d2",
  sleepCorner: "\u7761\u89c9\u89d2",
  rainWindow: "\u96e8\u5929\u7a97\u8fb9",
  dayRoom: "\u767d\u5929\u623f\u95f4",
  nightRoom: "\u591c\u665a\u623f\u95f4",
  meow: "\u55b5~",
  tasty: "\u597d\u5403",
  play: "\u73a9\uff01",
  caught: "\u6293\u5230",
  pet: "\u732b\u54aa\u88ab\u6478\u5f97\u5f88\u5f00\u5fc3",
  eat: "\u732b\u54aa\u4f4e\u5934\u5403\u8d77\u4e86\u732b\u7cae",
  yarn: "\u732b\u54aa\u8ffd\u7740\u6bdb\u7ebf\u7403\u8df3\u6765\u8df3\u53bb",
  mouse: "\u732b\u54aa\u6251\u5411\u5c0f\u8001\u9f20\u73a9\u5177",
  sleep: "\u732b\u54aa\u5728\u732b\u7a9d\u91cc\u7761\u4e86\u4e00\u5c0f\u4f1a\u513f",
  hungry: "\u732b\u54aa\u6709\u70b9\u997f\u4e86\uff0c\u53ef\u4ee5\u70b9\u732b\u7897\u5582\u98df",
  tired: "\u732b\u54aa\u6709\u70b9\u56f0\u4e86\uff0c\u53ef\u4ee5\u70b9\u732b\u7a9d\u4f11\u606f",
  bored: "\u732b\u54aa\u60f3\u73a9\uff0c\u53ef\u4ee5\u70b9\u73a9\u5177\u966a\u5b83",
  autoDay: "\u73b0\u5728\u662f\u767d\u5929\uff0c\u623f\u95f4\u91cc\u5f88\u660e\u4eae",
  autoNight: "\u73b0\u5728\u662f\u665a\u4e0a\uff0c\u732b\u54aa\u7684\u623f\u95f4\u53d8\u5b89\u9759\u4e86",
  toyScene: "\u732b\u54aa\u6765\u5230\u73a9\u5177\u89d2\uff0c\u597d\u50cf\u60f3\u73a9\u4e00\u4f1a\u513f"
}

Page({
  data: {
    frame: 0,
    walkFrame: 0,

    catX: 300,
    catY: 0,
    floorY: 0,
    floorTop: 0,
    floorBottom: 0,
    roomHeight: 1334,
    catSize: CAT_SIZE,
    hudTop: 32,
    messageTop: 164,
    lifeLogTop: 230,

    bowlX: 594,
    bowlY: 1120,
    bedX: 58,
    bedY: 1080,
    yarnX: 352,
    yarnY: 1160,
    mouseX: 474,
    mouseY: 1166,
    kibbleX: 610,
    kibbleY: 1160,
    showKibble: false,

    currentScene: "room",
    sceneName: TEXT.dayRoom,
    currentBackground: "/images/background/room_day.png",
    showDecorSprites: true,
    menuOpen: false,
    menuOpenClass: "",
    sceneTabs: [
      { id: "room", label: TEXT.room, icon: "\u2302" },
      { id: "toy", label: TEXT.toyCorner, icon: "\u25ce" },
      { id: "feeding", label: TEXT.feedingCorner, icon: "\u25d2" },
      { id: "sleep", label: TEXT.sleepCorner, icon: "\u25d4" },
      { id: "rain", label: TEXT.rainWindow, icon: "\u25cc" }
    ],

    hunger: 72,
    happiness: 68,
    energy: 82,
    affinity: 12,
    message: TEXT.initial,
    lifeLog: "",
    bubbleText: "",

    idleFrames: [
      "/images/cat/LayCat_6.png",
      "/images/cat/LayCat_7.png"
    ],
    layFrames: [
      "/images/cat/LayCat_0.png",
      "/images/cat/LayCat_1.png",
      "/images/cat/LayCat_2.png",
      "/images/cat/LayCat_3.png",
      "/images/cat/LayCat_4.png",
      "/images/cat/LayCat_5.png",
      "/images/cat/LayCat_6.png",
      "/images/cat/LayCat_7.png"
    ],
    walkRightFrames: [
      "/images/cat/WalkRight_0.png",
      "/images/cat/WalkRight_1.png",
      "/images/cat/WalkRight_2.png",
      "/images/cat/WalkRight_3.png"
    ],
    walkLeftFrames: [
      "/images/cat/WalkLeft_0.png",
      "/images/cat/WalkLeft_1.png",
      "/images/cat/WalkLeft_2.png",
      "/images/cat/WalkLeft_3.png"
    ],
    eatRightFrames: [
      "/images/cat/EatRight_0.png",
      "/images/cat/EatRight_1.png",
      "/images/cat/EatRight_2.png",
      "/images/cat/EatRight_3.png",
      "/images/cat/EatRight_4.png",
      "/images/cat/EatRight_5.png"
    ],
    playRightFrames: [
      "/images/cat/PlayRight_0.png",
      "/images/cat/PlayRight_1.png",
      "/images/cat/PlayRight_2.png",
      "/images/cat/PlayRight_3.png",
      "/images/cat/PlayRight_4.png",
      "/images/cat/PlayRight_5.png"
    ],
    playLeftFrames: [
      "/images/cat/PlayLeft_0.png",
      "/images/cat/PlayLeft_1.png",
      "/images/cat/PlayLeft_2.png",
      "/images/cat/PlayLeft_3.png",
      "/images/cat/PlayLeft_4.png",
      "/images/cat/PlayLeft_5.png"
    ],
    sleepFrames: [
      "/images/cat/Sleep_0.png",
      "/images/cat/Sleep_1.png",
      "/images/cat/Sleep_2.png",
      "/images/cat/Sleep_3.png"
    ],
    happyFrames: [
      "/images/cat/Happy_0.png",
      "/images/cat/Happy_1.png",
      "/images/cat/Happy_2.png",
      "/images/cat/Happy_3.png",
      "/images/cat/Happy_4.png",
      "/images/cat/Happy_5.png"
    ],
    cat: "/images/cat/LayCat_6.png"
  },

  onLoad() {
    this.initLayout()
    this.restoreLifeState()
    this.syncSceneWithTime()
    this.startSceneClock()
    this.startIdle()
    this.startNeedsDecay()
    this.startAutonomousLife()
  },

  onShow() {
    this.syncSceneWithTime()
  },

  onHide() {
    this.saveLifeState()
  },

  onUnload() {
    this.saveLifeState()
    this.clearAllTimers()
  },

  initLayout() {
    const system = wx.getSystemInfoSync()
    this.windowWidth = system.windowWidth || 375
    const roomHeight = Math.round((system.windowHeight / this.windowWidth) * STAGE_WIDTH)
    const safeTop = Math.round(((system.statusBarHeight || 0) / this.windowWidth) * STAGE_WIDTH)
    const hudTop = safeTop + 18
    const messageTop = hudTop + 76
    const lifeLogTop = messageTop + 58
    const floorTop = Math.round(roomHeight * 0.66)
    const floorBottom = roomHeight - CAT_SIZE - 26
    const floorY = floorBottom

    this.setData({
      roomHeight,
      floorY,
      floorTop,
      floorBottom,
      catY: floorY,
      hudTop,
      messageTop,
      lifeLogTop
    })
    this.applySceneLayout("room")
  },

  applySceneLayout(scene) {
    const roomHeight = this.data.roomHeight
    const roomLayout = {
      bowlX: STAGE_WIDTH - 156,
      bowlY: roomHeight - 216,
      kibbleX: STAGE_WIDTH - 150,
      kibbleY: roomHeight - 172,
      bedX: 54,
      bedY: roomHeight - 250,
      yarnX: 336,
      yarnY: roomHeight - 144,
      mouseX: 454,
      mouseY: roomHeight - 138
    }
    const bakedLayout = {
      bowlX: STAGE_WIDTH - 132,
      bowlY: roomHeight - 206,
      kibbleX: STAGE_WIDTH - 126,
      kibbleY: roomHeight - 162,
      bedX: 84,
      bedY: 650,
      yarnX: 48,
      yarnY: 884,
      mouseX: STAGE_WIDTH - 168,
      mouseY: 978
    }
    const feedingLayout = {
      bowlX: 218,
      bowlY: 690,
      kibbleX: 244,
      kibbleY: 648,
      bedX: STAGE_WIDTH - 192,
      bedY: 716,
      yarnX: 72,
      yarnY: roomHeight - 152,
      mouseX: STAGE_WIDTH - 170,
      mouseY: roomHeight - 150
    }
    const sleepLayout = {
      bowlX: STAGE_WIDTH - 148,
      bowlY: roomHeight - 198,
      kibbleX: STAGE_WIDTH - 142,
      kibbleY: roomHeight - 154,
      bedX: 56,
      bedY: 552,
      yarnX: STAGE_WIDTH - 182,
      yarnY: 706,
      mouseX: STAGE_WIDTH - 156,
      mouseY: roomHeight - 168
    }
    const rainLayout = {
      bowlX: STAGE_WIDTH - 148,
      bowlY: roomHeight - 198,
      kibbleX: STAGE_WIDTH - 142,
      kibbleY: roomHeight - 154,
      bedX: STAGE_WIDTH - 250,
      bedY: 894,
      yarnX: 78,
      yarnY: roomHeight - 160,
      mouseX: STAGE_WIDTH - 172,
      mouseY: roomHeight - 164
    }

    const layouts = {
      room: roomLayout,
      toy: bakedLayout,
      feeding: feedingLayout,
      sleep: sleepLayout,
      rain: rainLayout
    }

    this.setData(layouts[scene] || roomLayout)
  },

  startSceneClock() {
    clearInterval(this.sceneTimer)
    this.sceneTimer = setInterval(() => {
      this.syncSceneWithTime()
    }, 60000)
  },

  syncSceneWithTime() {
    if (this.data.currentScene !== "room") return

    const night = this.isNightTime()
    this.setData({
      currentBackground: night
        ? "/images/background/room_night.png"
        : "/images/background/room_day.png",
      sceneName: night ? TEXT.nightRoom : TEXT.dayRoom
    })
  },

  switchScene(e) {
    const scene = e.currentTarget.dataset.scene
    this.stopMoving()
    this.applySceneLayout(scene)

    const bakedScenes = {
      toy: { background: "/images/background/toy_corner.png", name: TEXT.toyCorner },
      feeding: { background: "/images/background/feeding_corner.png", name: TEXT.feedingCorner },
      sleep: { background: "/images/background/sleep_corner.png", name: TEXT.sleepCorner },
      rain: { background: "/images/background/rain_window.png", name: TEXT.rainWindow }
    }

    if (bakedScenes[scene]) {
      this.setData({
        currentScene: scene,
        currentBackground: bakedScenes[scene].background,
        sceneName: bakedScenes[scene].name,
        showDecorSprites: false,
        menuOpen: false,
        menuOpenClass: "",
        message: ""
      })
      return
    }

    this.setData({
      currentScene: "room",
      showDecorSprites: true,
      menuOpen: false,
      menuOpenClass: ""
    })
    this.syncSceneWithTime()
    this.showMessage("")
  },

  toggleMenu() {
    const menuOpen = !this.data.menuOpen
    this.setData({
      menuOpen,
      menuOpenClass: menuOpen ? "open" : ""
    })
  },

  openSkinPanel() {
    this.setData({
      menuOpen: false,
      menuOpenClass: "",
      message: "\u732b\u54aa\u7684\u76ae\u80a4\u8863\u67dc\u8fd8\u6ca1\u6536\u62fe\u597d"
    })
  },

  restoreLifeState() {
    const saved = wx.getStorageSync(STORAGE_KEY) || {}
    const now = Date.now()
    const lastLeftAt = saved.lastLeftAt || now
    const awayMinutes = Math.max(0, Math.floor((now - lastLeftAt) / 60000))

    if (saved.stats) {
      this.setData({
        hunger: saved.stats.hunger,
        happiness: saved.stats.happiness,
        energy: saved.stats.energy,
        affinity: saved.stats.affinity
      })
    }

    if (awayMinutes >= 3) {
      const result = this.getOfflineLife(awayMinutes)
      this.adjustStats(result.delta)
      this.setData({
        lifeLog: result.log,
        message: result.log,
        catX: result.catX,
        catY: result.catY
      })
    }
  },

  saveLifeState() {
    wx.setStorageSync(STORAGE_KEY, {
      lastLeftAt: Date.now(),
      stats: {
        hunger: this.data.hunger,
        happiness: this.data.happiness,
        energy: this.data.energy,
        affinity: this.data.affinity
      },
      scene: this.data.currentScene
    })
  },

  getOfflineLife(awayMinutes) {
    const hours = Math.max(1, Math.round(awayMinutes / 60))
    const night = this.isNightTime()

    if (night) {
      return {
        log: `\u4f60\u4e0d\u5728\u7684\u65f6\u5019\uff0c\u732b\u54aa\u7761\u4e86\u5927\u7ea6 ${hours} \u5c0f\u65f6\u3002`,
        delta: { hunger: -Math.min(28, hours * 5), energy: Math.min(22, hours * 8), happiness: 2 },
        catX: 86,
        catY: this.data.floorBottom
      }
    }

    if (awayMinutes > 90 && this.data.happiness < 55) {
      return {
        log: "\u4f60\u4e0d\u5728\u7684\u65f6\u5019\uff0c\u732b\u54aa\u628a\u6bdb\u7ebf\u7403\u63a8\u5230\u4e86\u623f\u95f4\u4e2d\u95f4\u3002",
        delta: { hunger: -10, energy: -8, happiness: 12, affinity: 1 },
        catX: 330,
        catY: this.data.floorBottom - 54
      }
    }

    return {
      log: "\u4f60\u4e0d\u5728\u7684\u65f6\u5019\uff0c\u732b\u54aa\u5728\u7a97\u8fb9\u5f85\u4e86\u4e00\u4f1a\u513f\u3002",
      delta: { hunger: -Math.min(20, hours * 4), energy: -4, happiness: 4 },
      catX: 190,
      catY: this.data.floorTop + 12
    }
  },

  isNightTime() {
    const hour = new Date().getHours()
    return hour >= 18 || hour < 6
  },

  startIdle() {
    this.isBusy = false
    clearInterval(this.idleTimer)
    this.idleTimer = setInterval(() => {
      const next = (this.data.frame + 1) % this.data.idleFrames.length
      this.setData({
        frame: next,
        cat: this.data.idleFrames[next]
      })
    }, 500)
  },

  startWalk(direction) {
    this.isBusy = true
    clearInterval(this.idleTimer)
    clearInterval(this.layTimer)
    clearInterval(this.actionTimer)
    clearTimeout(this.pauseTimer)
    clearInterval(this.walkAnimTimer)

    this.walkAnimTimer = setInterval(() => {
      const next = (this.data.walkFrame + 1) % 4
      const frameList = direction === "right"
        ? this.data.walkRightFrames
        : this.data.walkLeftFrames

      this.setData({
        walkFrame: next,
        cat: frameList[next]
      })
    }, 120)
  },

  stopWalk() {
    clearInterval(this.walkAnimTimer)
  },

  tapFloor(e) {
    if (!this.acceptRequest("move")) {
      this.catDeclines("move")
      return
    }

    const targetX = this.toStageX(e.detail.x) - CAT_SIZE / 2
    const targetY = this.toStageY(e.detail.y) - CAT_SIZE / 2
    this.moveCat(targetX, targetY)
  },

  petCat() {
    if (!this.acceptRequest("pet")) {
      this.catDeclines("pet")
      return
    }

    this.stopMoving()
    this.adjustStats({ happiness: 7, affinity: 4, energy: -2 })
    this.showBubble(TEXT.meow)
    this.playActionFrames(this.data.happyFrames, 2, 110)
  },

  feedCat() {
    if (!this.acceptRequest("feed")) {
      this.catDeclines("feed")
      return
    }

    this.moveCat(this.data.bowlX - 58, this.data.bowlY - CAT_SIZE + 26, () => {
      this.setData({ showKibble: true })
      this.adjustStats({ hunger: 24, happiness: 5, affinity: 3 })
      this.showBubble(TEXT.tasty)
      this.playActionFrames(this.data.eatRightFrames, 3, 130, () => {
        this.setData({ showKibble: false })
      })
    })
  },

  playWithYarn() {
    if (!this.acceptRequest("play")) {
      this.catDeclines("play")
      return
    }

    this.moveCat(this.data.yarnX - 44, this.data.yarnY - CAT_SIZE + 30, () => {
      this.adjustStats({ happiness: 18, energy: -12, affinity: 5, hunger: -4 })
      this.showBubble(TEXT.play)
      this.playActionFrames(this.data.playRightFrames, 3, 105)
    })
  },

  playWithMouse() {
    if (!this.acceptRequest("play")) {
      this.catDeclines("play")
      return
    }

    this.moveCat(this.data.mouseX - 50, this.data.mouseY - CAT_SIZE + 28, () => {
      this.adjustStats({ happiness: 12, energy: -8, affinity: 3, hunger: -3 })
      this.showBubble(TEXT.caught)
      this.playActionFrames(this.data.playLeftFrames, 3, 105)
    })
  },

  restInBed() {
    if (!this.acceptRequest("rest")) {
      this.catDeclines("rest")
      return
    }

    this.moveCat(this.data.bedX + 16, this.data.bedY - 24, () => {
      this.adjustStats({ energy: 24, happiness: 4, hunger: -5 })
      this.showBubble("Zzz")
      this.playActionFrames(this.data.sleepFrames, 5, 220)
    })
  },

  moveCat(targetX, targetY, onArrive) {
    this.stopMoving()

    const target = clamp(targetX, 20, STAGE_WIDTH - CAT_SIZE - 20)
    const targetTop = clamp(targetY, this.data.floorTop, this.data.floorBottom)
    const step = 14
    const direction = target > this.data.catX ? "right" : "left"
    this.startWalk(direction)

    this.moveTimer = setInterval(() => {
      let x = this.data.catX
      let y = this.data.catY

      if (Math.abs(x - target) <= step && Math.abs(y - targetTop) <= step) {
        clearInterval(this.moveTimer)
        this.stopWalk()
        this.setData({ catX: target, catY: targetTop })
        if (onArrive) {
          onArrive()
        } else {
          this.startIdle()
        }
        return
      }

      if (Math.abs(x - target) <= step) {
        x = target
      } else {
        x += x < target ? step : -step
      }

      if (Math.abs(y - targetTop) <= step) {
        y = targetTop
      } else {
        y += y < targetTop ? step : -step
      }

      this.setData({
        catX: x,
        catY: y
      })
    }, 60)
  },

  playActionFrames(frames, cycles = 3, speed = 120, onDone) {
    this.isBusy = true
    clearInterval(this.idleTimer)
    clearInterval(this.actionTimer)
    clearInterval(this.walkAnimTimer)
    clearInterval(this.layTimer)

    let i = 0
    const total = frames.length * cycles
    this.actionTimer = setInterval(() => {
      if (i >= total) {
        clearInterval(this.actionTimer)
        if (onDone) onDone()
        this.isBusy = false
        this.startIdle()
        return
      }

      this.setData({ cat: frames[i % frames.length] })
      i += 1
    }, speed)
  },

  startNeedsDecay() {
    clearInterval(this.needsTimer)
    this.needsTimer = setInterval(() => {
      this.adjustStats({
        hunger: -3,
        happiness: -1,
        energy: this.isNightTime() ? -1 : -2
      })
    }, 8000)
  },

  startAutonomousLife() {
    clearInterval(this.autoTimer)
    this.autoTimer = setInterval(() => {
      this.runAutonomousBehavior()
    }, 11000)
  },

  runAutonomousBehavior() {
    if (this.isBusy) return

    const hunger = this.data.hunger
    const energy = this.data.energy
    const happiness = this.data.happiness

    if (hunger < 32 && Math.random() < 0.7) {
      this.selfFeed()
      return
    }

    if ((this.isNightTime() || energy < 35) && Math.random() < 0.65) {
      this.selfRest()
      return
    }

    if (happiness < 55 && energy > 38 && Math.random() < 0.55) {
      this.selfPlay()
      return
    }

    if (Math.random() < 0.65) {
      this.selfWander()
    } else {
      this.watchWindow()
    }
  },

  selfFeed() {
    this.moveCat(this.data.bowlX - 58, this.data.bowlY - CAT_SIZE + 26, () => {
      this.setData({ showKibble: true })
      this.adjustStats({ hunger: 14, happiness: 2 })
      this.playActionFrames(this.data.eatRightFrames, 2, 145, () => {
        this.setData({ showKibble: false })
      })
    })
  },

  selfRest() {
    this.moveCat(this.data.bedX + 16, this.data.bedY - 24, () => {
      this.adjustStats({ energy: 12, hunger: -3 })
      this.playActionFrames(this.data.sleepFrames, 4, 240)
    })
  },

  selfPlay() {
    const useYarn = Math.random() < 0.5
    const targetX = useYarn ? this.data.yarnX - 44 : this.data.mouseX - 50
    const targetY = useYarn ? this.data.yarnY - CAT_SIZE + 30 : this.data.mouseY - CAT_SIZE + 28
    const frames = useYarn ? this.data.playRightFrames : this.data.playLeftFrames

    this.moveCat(targetX, targetY, () => {
      this.adjustStats({ happiness: 8, energy: -6, hunger: -2 })
      this.playActionFrames(frames, 2, 120)
    })
  },

  selfWander() {
    const x = 40 + Math.random() * (STAGE_WIDTH - CAT_SIZE - 80)
    const y = this.data.floorTop + Math.random() * (this.data.floorBottom - this.data.floorTop)
    this.moveCat(x, y)
  },

  watchWindow() {
    if (this.data.currentScene !== "room") {
      this.selfWander()
      return
    }

    this.moveCat(170, this.data.floorTop + 18, () => {
      const frames = this.isNightTime() ? this.data.sleepFrames : this.data.idleFrames
      this.playActionFrames(frames, 2, this.isNightTime() ? 260 : 420)
    })
  },

  acceptRequest(type) {
    if (this.isBusy && Math.random() < 0.85) return false

    const hunger = this.data.hunger
    const energy = this.data.energy
    const happiness = this.data.happiness
    let chance = 0.72

    if (type === "feed") chance = hunger < 55 ? 0.95 : hunger > 82 ? 0.25 : 0.68
    if (type === "play") chance = energy < 30 ? 0.18 : happiness < 45 ? 0.88 : 0.58
    if (type === "rest") chance = energy < 55 ? 0.9 : 0.35
    if (type === "pet") chance = energy < 22 ? 0.28 : 0.62
    if (type === "move") chance = this.isBusy ? 0.12 : 0.78

    return Math.random() < chance
  },

  catDeclines(type) {
    if (this.isBusy) return

    if (type === "feed" && this.data.hunger > 80) {
      this.showBubble("...")
      this.selfWander()
      return
    }

    if (type === "play" && this.data.energy < 35) {
      this.showBubble("Zzz")
      this.selfRest()
      return
    }

    if (type === "pet") {
      this.selfWander()
      return
    }

    if (Math.random() < 0.5) {
      this.watchWindow()
    } else {
      this.selfWander()
    }
  },

  adjustStats(delta) {
    this.setData({
      hunger: clamp(this.data.hunger + (delta.hunger || 0)),
      happiness: clamp(this.data.happiness + (delta.happiness || 0)),
      energy: clamp(this.data.energy + (delta.energy || 0)),
      affinity: clamp(this.data.affinity + (delta.affinity || 0))
    })
  },

  showMessage(message) {
    this.setData({ message })
  },

  showBubble(text) {
    clearTimeout(this.bubbleTimer)
    this.setData({ bubbleText: text })
    this.bubbleTimer = setTimeout(() => {
      this.setData({ bubbleText: "" })
    }, 1400)
  },

  noop() {},

  toStageX(screenX) {
    return screenX / this.windowWidth * STAGE_WIDTH
  },

  toStageY(screenY) {
    return screenY / this.windowWidth * STAGE_WIDTH
  },

  stopMoving() {
    this.isBusy = false
    clearInterval(this.moveTimer)
    clearInterval(this.walkAnimTimer)
    clearInterval(this.actionTimer)
    clearTimeout(this.pauseTimer)
  },

  clearAllTimers() {
    [
      "idleTimer",
      "walkAnimTimer",
      "layTimer",
      "moveTimer",
      "needsTimer",
      "bubbleTimer",
      "pauseTimer",
      "actionTimer",
      "sceneTimer",
      "autoTimer"
    ].forEach((timerName) => {
      clearInterval(this[timerName])
      clearTimeout(this[timerName])
    })
  }
})
