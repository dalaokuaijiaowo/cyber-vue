export class AudioManager {
  private static instance: AudioManager
  private audio: HTMLAudioElement

  private constructor() {
    this.audio = new Audio()
    this.audio.loop = true // 循环播放
  }

  // 获取单例
  static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager()
    }
    return AudioManager.instance
  }

  play(url: string) {
    if (this.audio.src !== url) {
      this.audio.src = url
      this.audio.load()
    }
    this.audio.play().catch((e) => console.log('Autoplay blocked', e))
  }

  stop() {
    this.audio.pause()
    this.audio.currentTime = 0
  }

  setVolume(volume: number) {
    // 0 - 100
    this.audio.volume = volume / 100
  }
}
