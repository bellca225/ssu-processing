import { BaseScene } from "../interfaces/BaseScene";
import { CharacterPoseType, CharacterType, loadBackground, objectFactory } from "../interfaces/Objects";
import { soundManager } from "../interfaces/SoundManager";

export class Scene_325 extends BaseScene {
    getPreviousScene(): number { return 324; }

    getNextScene(): number { return 326; }

    setup(): void {
        this.uiManager.dialogUi.enqueueAll(this.uiManager.getDialogForScene(this));
        this.uiManager.dialogUi.next();
        loadBackground("62", this.drawManager);

        let goldRope = objectFactory.create("res/images/character/gold rope handing.png");
        goldRope.setPosition(400, 80);
        goldRope.setScale(0.3, 0.3);
        this.drawManager.addDrawable(goldRope);

        let oldRope = objectFactory.create("res/images/object/rope_weak.png");
        oldRope.setPosition(845, -313);
        oldRope.setScale(0.2, 0.2);
        this.drawManager.addDrawable(oldRope);

        let tiger = objectFactory.createCombination(CharacterType.tiger, CharacterPoseType.climb_rope);
        tiger.setPosition(855, 320);
        tiger.setScale(0.6, 0.6);
        this.drawManager.addDrawable(tiger);

        soundManager.playOnce("res/sound/effect/315.325_밧줄투욱끊어지는소리.mp3");
    }

    draw(): void {
        p.push();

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