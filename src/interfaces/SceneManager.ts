import { BaseScene } from "./BaseScene";
import { bgmManager } from "./BGMManager";
import { releaseSceneImages } from "./ImageMemory";
import { soundManager } from "./SoundManager";
import { Util } from "./Util";

export class SceneManager {
  private currentScene: BaseScene | null;
  private nextScene: BaseScene | null;
  // 장면이 바뀐 뒤 불린다. 화면 밖 버튼을 갱신할 때 쓴다.
  public onSceneLoaded: ((scene: BaseScene) => void) | null = null;

  constructor() {
    this.currentScene = null;
    this.nextScene = null;
  }

  getCurrentScene(): BaseScene | null {
    return this.currentScene;
  }

  getNextScene(): BaseScene | null {
    return this.nextScene;
  }

  draw() {
    // 현재 화면 그리기
    if (this.currentScene !== null) {
      this.currentScene.draw();
      // test: Scene number text
      p.push();
      p.fill(0);
      const sceneNumber = Util.GetSceneNumber(this.currentScene);
      if (sceneNumber !== -1) {
        p.text(sceneNumber.toString(), p.width - 50, 20, 25);
      }
      p.pop();
    }
  }

  loadScene(scene: BaseScene, doFade?: boolean): void {
    doFade;
    const previousScene = this.currentScene;
    this.currentScene = scene;
    soundManager.stopSceneSounds();
    this.currentScene.setup();
    bgmManager.onSceneLoaded(this.currentScene);
    this.onSceneLoaded?.(this.currentScene);
    if (previousScene) releaseSceneImages(previousScene.images);
    console.log("debug loadScene", { scene });
  }
}

export const sceneManager = new SceneManager();
