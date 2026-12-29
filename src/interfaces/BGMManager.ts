import { BaseScene } from "./BaseScene";
import { soundManager } from "./SoundManager";

// 원작의 장면별 배경음악 표를 그대로 옮겼다. (원작: Main/BGMManager.pde)
const BGM_VOLUME = 0.1;

interface BGMSequence {
    scenes: string[];
    bgmPath: string;
}

const sequences: BGMSequence[] = [
    { scenes: ["Scene_Intro_New"], bgmPath: "res/sound/bgm/오프닝.mp3" },
    { scenes: ["Scene_101", "Scene_102", "Scene_103"], bgmPath: "res/sound/bgm/튜토리얼.mp3" },
    { scenes: ["Scene_104"], bgmPath: "res/sound/bgm/미니게임용3.mp3" },
    { scenes: ["Scene_105"], bgmPath: "res/sound/bgm/튜토리얼.mp3" },
    { scenes: ["Scene_106", "Scene_107", "Scene_108"], bgmPath: "res/sound/bgm/저녁숲속게임.mp3" },
    { scenes: ["Scene_109"], bgmPath: "res/sound/bgm/게임.mp3" },
    { scenes: ["Scene_110", "Scene_111", "Scene_112", "Scene_113", "Scene_114"], bgmPath: "res/sound/bgm/무시무시.mp3" },
    { scenes: ["Scene_201"], bgmPath: "res/sound/bgm/기본.mp3" },
    { scenes: ["Scene_202"], bgmPath: "res/sound/bgm/긴급한분위기.mp3" },
    { scenes: ["Scene_203", "Scene_204", "Scene_205", "Scene_206", "Scene_207", "Scene_208", "Scene_209", "Scene_210", "Scene_211", "Scene_212"], bgmPath: "res/sound/bgm/기본.mp3" },
    { scenes: ["Scene_213", "Scene_214", "Scene_215", "Scene_216"], bgmPath: "res/sound/bgm/튜토리얼.mp3" },
    { scenes: ["Scene_217"], bgmPath: "res/sound/bgm/추가엔딩.mp3" },
    { scenes: ["Scene_218", "Scene_219", "Scene_220"], bgmPath: "res/sound/bgm/기본.mp3" },
    { scenes: ["Scene_221", "Scene_222", "Scene_301", "Scene_302"], bgmPath: "res/sound/bgm/긴장되는분위기.mp3" },
    { scenes: ["Scene_303"], bgmPath: "res/sound/bgm/미니게임용3.mp3" },
    { scenes: ["Scene_304", "Scene_305", "Scene_306", "Scene_307"], bgmPath: "res/sound/bgm/긴급한분위기.mp3" },
    { scenes: ["Scene_308"], bgmPath: "res/sound/bgm/미니게임용2.mp3" },
    { scenes: ["Scene_309", "Scene_310", "Scene_311"], bgmPath: "res/sound/bgm/저녁숲속게임.mp3" },
    { scenes: ["Scene_312"], bgmPath: "res/sound/bgm/기본.mp3" },
    { scenes: ["Scene_313"], bgmPath: "res/sound/bgm/미니게임용2.mp3" },
    { scenes: ["Scene_314", "Scene_315", "Scene_316", "Scene_317"], bgmPath: "res/sound/bgm/긴급한분위기.mp3" },
    { scenes: ["Scene_318"], bgmPath: "res/sound/bgm/배드엔딩.mp3" },
    { scenes: ["Scene_319", "Scene_320", "Scene_321", "Scene_322"], bgmPath: "res/sound/bgm/기본.mp3" },
    { scenes: ["Scene_323", "Scene_324", "Scene_325", "Scene_326", "Scene_327"], bgmPath: "res/sound/bgm/긴장되는분위기.mp3" },
    { scenes: ["Scene_328", "Scene_329"], bgmPath: "res/sound/bgm/엔딩.mp3" },
    { scenes: ["Scene_330"], bgmPath: "res/sound/bgm/튜토리얼.mp3" },
    { scenes: ["Scene_Ending"], bgmPath: "res/sound/bgm/엔딩크레딧.mp3" },
];

export class BGMManager {
    private currentSequence: BGMSequence | undefined;

    public onSceneLoaded(newScene: BaseScene): void {
        const sceneName = newScene.constructor.name;
        const targetSequence = sequences.find((sequence) => sequence.scenes.includes(sceneName));

        // 같은 곡 묶음 안에서 이동하면 끊지 않고 이어서 재생한다.
        if (targetSequence === this.currentSequence) return;

        this.currentSequence = targetSequence;
        if (targetSequence) {
            soundManager.playBgm(targetSequence.bgmPath, BGM_VOLUME);
        } else {
            soundManager.stopBgm();
        }
    }
}

export const bgmManager = new BGMManager();
