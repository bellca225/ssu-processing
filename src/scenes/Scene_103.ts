import { colors } from "../constants/colors";
import { BaseScene } from "../interfaces/BaseScene";
import { CharacterType, CharacterPoseType, objectFactory } from "../interfaces/Objects";
import { loadBackground } from "../interfaces/Objects";

function Scene_103_Setup(drawManager: any) {
    loadBackground("4", drawManager);

    let boy = objectFactory.createCombination(CharacterType.boy, CharacterPoseType.smile);
    boy.setPosition(390, 493);
    boy.setScale(0.7, 0.7);
    drawManager.addDrawable(boy);

    let girl = objectFactory.createCombination(CharacterType.girl, CharacterPoseType.smile);
    girl.setPosition(170, 518);
    girl.setScale(0.7, 0.7);
    drawManager.addDrawable(girl);
    
    let mom = objectFactory.createCombination(CharacterType.mom, CharacterPoseType.smile);
    mom.setPosition(630, 451);
    mom.setScale(1.4, 1.4);
    drawManager.addDrawable(mom);
}

export class Scene_103 extends BaseScene {
  getPreviousScene(): number {
    return 102;
  }

  getNextScene(): number {
    return 104;
  }

  setup(): void {
    this.uiManager.dialogUi.enqueueAll(this.uiManager.getDialogForScene(this));
    this.uiManager.dialogUi.next();

    Scene_103_Setup(this.drawManager);
  }
 
  draw(): void {
    p.push();
    p.background(colors.day_sky);
    
    this.drawManager.drawing();
    this.uiManager.drawing();
    
    p.pop();
  }
  
  mousePressed(): void {
    if (this.uiManager.dialogUi.next()) {
      return;
    }

    this.loadNextScene();
  }
}