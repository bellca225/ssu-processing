import { allSceneNumbers, allScenes, createIntroScene } from "../constants/allScenes";
import { Scene_Ending } from "../scenes/Scene_Ending";
import { BaseScene } from "./BaseScene";
import { sceneManager } from "./SceneManager";
import { soundManager } from "./SoundManager";

// 처음 화면 → 101 → … → 330 → 제작진. 분기 장면도 빠짐없이 번호 순서대로 볼 수 있다.
const sceneOrder: { name: string; create: () => BaseScene }[] = [
    { name: "Scene_Intro_New", create: createIntroScene },
    ...allSceneNumbers.map((n) => ({ name: `Scene_${n}`, create: () => allScenes[n]() })),
    { name: "Scene_Ending", create: () => new Scene_Ending() },
];

const createButton = (onClick: () => void): HTMLButtonElement => {
    const button = document.createElement("button");
    button.type = "button";
    button.addEventListener("click", (event) => {
        onClick();
        // 마우스로 누른 뒤 스페이스바 미니게임을 할 때 버튼이 다시 눌리지 않게 한다.
        if (event.detail > 0) button.blur();
    });
    return button;
};

// 게임 화면 위에 두는 이전/다음 장면, 소리 버튼
export const createToolbar = (): void => {
    const toolbar = document.createElement("div");
    toolbar.className = "toolbar";
    // 버튼을 눌러도 게임이 다음 대사로 넘어가지 않게 한다.
    ["mousedown", "mouseup", "touchstart", "touchend", "keydown", "keypress", "keyup"].forEach((type) =>
        toolbar.addEventListener(type, (event) => event.stopPropagation())
    );

    let index = 0;
    const move = (step: number) => {
        const target = sceneOrder[index + step];
        if (target) sceneManager.loadScene(target.create());
    };
    const previous = createButton(() => move(-1));
    previous.textContent = "◀ 이전 장면";
    const next = createButton(() => move(1));
    next.textContent = "다음 장면 ▶";

    const refreshSound = () => {
        sound.textContent = soundManager.isMuted() ? "🔇 소리 켜기" : "🔊 소리 끄기";
    };
    const sound = createButton(() => {
        soundManager.setMuted(!soundManager.isMuted());
        refreshSound();
    });
    sound.className = "sound-toggle";
    refreshSound();

    sceneManager.onSceneLoaded = (scene) => {
        index = sceneOrder.findIndex((item) => item.name === scene.constructor.name);
        previous.disabled = index <= 0;
        next.disabled = index === sceneOrder.length - 1;
    };

    toolbar.append(previous, next, sound);
    document.body.prepend(toolbar);
};
