import { BaseScene } from "./BaseScene";
import { bgmManager } from "./BGMManager";
import { SceneTransition } from "./SceneTransition";
import { soundManager } from "./SoundManager";
import { Util } from "./Util";

export class SceneManager {
  private currentScene: BaseScene | null;
  private nextScene: BaseScene | null;
  private transition: SceneTransition = new SceneTransition();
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

  // 새 장면이 아직 보이지 않는 동안에는 클릭과 키 입력을 장면에 전달하지 않는다.
  isChangingScene(): boolean {
    return this.transition.isHolding();
  }

  // 지난 화면을 지우기 전에 부른다.
  beforeDraw(): void {
    this.transition.beforeDraw();
  }

  draw() {
    const scene = this.currentScene;
    if (scene !== null) {
      this.transition.draw(scene.images.isReady(), () => this.drawScene(scene));
    }
  }

  private drawScene(scene: BaseScene) {
    scene.draw();
    // test: Scene number text
    p.push();
    p.fill(0);
    const sceneNumber = Util.GetSceneNumber(scene);
    if (sceneNumber !== -1) {
      p.text(sceneNumber.toString(), p.width - 50, 20, 25);
    }
    p.pop();
  }

  loadScene(scene: BaseScene, doFade?: boolean): void {
    doFade;
    const previousScene = this.currentScene;
    this.currentScene = scene;
    soundManager.stopSceneSounds();
    this.currentScene.setup();
    bgmManager.onSceneLoaded(this.currentScene);
    this.onSceneLoaded?.(this.currentScene);
    previousScene?.images.release();
    this.transition.start();
    console.log("debug loadScene", { scene });
  }
}

export const sceneManager = new SceneManager();
