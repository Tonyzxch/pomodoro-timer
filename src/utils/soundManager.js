// 音效管理类
class SoundManager {
  constructor() {
    this.audioContext = null
    this.sounds = {}
    this.isEnabled = true
    this.init()
  }

  async init() {
    try {
      // 创建音频上下文
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
      
      // 预加载音效
      await this.loadSounds()
    } catch (error) {
      console.warn('音频初始化失败:', error)
    }
  }

  async loadSounds() {
    const soundFiles = {
      complete: '/audio/notification.mp3', // 现有的音频文件
      tick: null, // 程序生成的嘀嗒声
      start: null, // 程序生成的开始声
      pause: null  // 程序生成的暂停声
    }

    // 加载现有音频文件
    if (soundFiles.complete) {
      try {
        this.sounds.complete = new Audio(soundFiles.complete)
        this.sounds.complete.preload = 'auto'
      } catch (error) {
        console.warn('加载完成音效失败:', error)
      }
    }

    // 生成程序化音效
    this.generateSyntheticSounds()
  }

  generateSyntheticSounds() {
    if (!this.audioContext) return

    // 生成嘀嗒声
    this.sounds.tick = this.createTickSound()
    
    // 生成开始声 (上升音调)
    this.sounds.start = this.createToneSequence([440, 554, 659], 0.1)
    
    // 生成暂停声 (下降音调)
    this.sounds.pause = this.createToneSequence([659, 554, 440], 0.1)
  }

  createTickSound() {
    // 创建一个简短的嘀嗒声
    return () => {
      if (!this.audioContext || !this.isEnabled) return

      const oscillator = this.audioContext.createOscillator()
      const gainNode = this.audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(this.audioContext.destination)

      oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime)
      gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1)

      oscillator.start(this.audioContext.currentTime)
      oscillator.stop(this.audioContext.currentTime + 0.1)
    }
  }

  createToneSequence(frequencies, duration) {
    return () => {
      if (!this.audioContext || !this.isEnabled) return

      frequencies.forEach((freq, index) => {
        const startTime = this.audioContext.currentTime + (index * duration)
        const oscillator = this.audioContext.createOscillator()
        const gainNode = this.audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(this.audioContext.destination)

        oscillator.frequency.setValueAtTime(freq, startTime)
        oscillator.type = 'sine'

        gainNode.gain.setValueAtTime(0, startTime)
        gainNode.gain.linearRampToValueAtTime(0.2, startTime + 0.01)
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration - 0.01)

        oscillator.start(startTime)
        oscillator.stop(startTime + duration)
      })
    }
  }

  async playSound(soundType) {
    if (!this.isEnabled) return

    try {
      // 确保音频上下文已恢复
      if (this.audioContext && this.audioContext.state === 'suspended') {
        await this.audioContext.resume()
      }

      const sound = this.sounds[soundType]
      if (!sound) return

      if (typeof sound === 'function') {
        // 程序生成的音效
        sound()
      } else {
        // 音频文件
        sound.currentTime = 0
        await sound.play()
      }
    } catch (error) {
      console.warn(`播放音效失败 (${soundType}):`, error)
    }
  }

  setEnabled(enabled) {
    this.isEnabled = enabled
  }

  // 播放不同类型的音效
  playComplete() {
    this.playSound('complete')
  }

  playTick() {
    this.playSound('tick')
  }

  playStart() {
    this.playSound('start')
  }

  playPause() {
    this.playSound('pause')
  }
}

// 创建全局实例
export const soundManager = new SoundManager()

// 导出音效管理 hook
export function useSoundManager() {
  const playComplete = () => soundManager.playComplete()
  const playTick = () => soundManager.playTick()
  const playStart = () => soundManager.playStart()
  const playPause = () => soundManager.playPause()
  const setEnabled = (enabled) => soundManager.setEnabled(enabled)

  return {
    playComplete,
    playTick,
    playStart,
    playPause,
    setEnabled
  }
}
