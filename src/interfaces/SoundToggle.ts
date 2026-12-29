import { soundManager } from "./SoundManager";

// 캔버스 밖에 두는 소리 켜기/끄기 버튼
export const createSoundToggle = (): void => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sound-toggle";

    const refresh = () => {
        button.textContent = soundManager.isMuted() ? "🔇 소리 켜기" : "🔊 소리 끄기";
    };

    button.addEventListener("click", (event) => {
        soundManager.setMuted(!soundManager.isMuted());
        refresh();
        // 마우스로 누른 뒤 스페이스바 미니게임을 할 때 버튼이 다시 눌리지 않게 한다.
        if (event.detail > 0) button.blur();
    });

    // 버튼을 눌러도 게임이 다음 대사로 넘어가지 않게 한다.
    ["mousedown", "mouseup", "touchstart", "touchend", "keydown", "keypress", "keyup"].forEach((type) =>
        button.addEventListener(type, (event) => event.stopPropagation())
    );

    refresh();
    document.body.appendChild(button);
};
