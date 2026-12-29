import { allSceneNumbers, allScenes, createIntroScene } from "../constants/allScenes";
import { Scene_Ending } from "../scenes/Scene_Ending";
import { BaseScene } from "./BaseScene";
import { sceneManager } from "./SceneManager";
import { soundManager } from "./SoundManager";

const chapterNames: Record<string, string> = { "1": "도입", "2": "전개", "3": "결말" };

// 처음 화면 → 101 → … → 330 → 제작진. 분기 장면도 빠짐없이 번호 순서대로 볼 수 있다.
const sceneOrder: { name: string; label: string; create: () => BaseScene }[] = [
    { name: "Scene_Intro_New", label: "처음 화면", create: createIntroScene },
    ...allSceneNumbers.map((n) => ({
        name: `Scene_${n}`,
        label: `${chapterNames[n.toString()[0]]} ${n}`,
        create: () => allScenes[n](),
    })),
    { name: "Scene_Ending", label: "제작진", create: () => new Scene_Ending() },
];

const icon = (paths: string): string =>
    `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const speaker = '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/>';
const icons = {
    previous: icon('<path d="M14.5 6l-6 6 6 6"/>'),
    next: icon('<path d="M9.5 6l6 6-6 6"/>'),
    soundOn: icon(`${speaker}<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>`),
    soundOff: icon(`${speaker}<path d="M16 9.5l5 5M21 9.5l-5 5"/>`),
};

const createButton = (className: string, onClick: () => void): HTMLButtonElement => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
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
    const previous = createButton("scene-button", () => move(-1));
    previous.innerHTML = `${icons.previous}<span>이전</span>`;
    previous.setAttribute("aria-label", "이전 장면");
    const next = createButton("scene-button", () => move(1));
    next.innerHTML = `<span>다음</span>${icons.next}`;
    next.setAttribute("aria-label", "다음 장면");
    const current = document.createElement("span");
    current.className = "scene-label";

    const navigation = document.createElement("div");
    navigation.className = "scene-navigation";
    navigation.append(previous, current, next);

    const sound = createButton("sound-toggle", () => {
        soundManager.setMuted(!soundManager.isMuted());
        refreshSound();
    });
    const refreshSound = () => {
        const label = soundManager.isMuted() ? "소리 켜기" : "소리 끄기";
        sound.innerHTML = soundManager.isMuted() ? icons.soundOff : icons.soundOn;
        sound.setAttribute("aria-label", label);
        sound.title = label;
    };
    refreshSound();

    sceneManager.onSceneLoaded = (scene) => {
        index = sceneOrder.findIndex((item) => item.name === scene.constructor.name);
        current.textContent = sceneOrder[index]?.label ?? "";
        previous.disabled = index <= 0;
        next.disabled = index === sceneOrder.length - 1;
    };

    toolbar.append(navigation, sound);
    document.body.prepend(toolbar);
};
