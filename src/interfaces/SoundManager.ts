// 웹 버전의 모든 소리를 담당한다. (원작: Main/SoundManager.pde)
// 소리 재생에 실패해도 콘솔에 기록만 남기고, 게임 쪽으로는 절대 예외를 던지지 않는다.

const MUTE_STORAGE_KEY = "ssu-processing:muted";

// 파일 이름에 한글과 괄호가 있어서 주소로 쓸 수 있게 바꾼다.
const toUrl = (path: string): string => path.split("/").map(encodeURIComponent).join("/");

export class SoundManager {
    private context: AudioContext | null = null;
    private master: GainNode | null = null;
    private muted: boolean = false;

    private effectBuffers: Map<string, Promise<AudioBuffer>> = new Map();
    private playingEffects: Set<AudioBufferSourceNode> = new Set();
    // 값이 바뀌면, 그 전에 불러오기 시작한 소리는 늦게 도착해도 재생하지 않는다.
    private effectGeneration: number = 0;

    private playingVoice: AudioBufferSourceNode | null = null;
    private voiceGeneration: number = 0;

    private bgmElement: HTMLAudioElement | null = null;
    private bgmGain: GainNode | null = null;
    private bgm: { path: string; volume: number } | null = null;

    constructor() {
        try {
            this.muted = window.localStorage.getItem(MUTE_STORAGE_KEY) === "true";
        } catch (e) {
            // 저장소를 쓸 수 없는 브라우저에서는 소리 켜짐으로 시작한다.
        }
    }

    // 브라우저는 사용자가 누르기 전에는 소리를 막는다. 첫 클릭이나 키 입력 때 소리를 연다.
    public setup(): void {
        const unlock = () => this.unlock();
        // 게임보다 먼저 실행되도록 capture 단계에서 듣는다.
        ["pointerdown", "pointerup", "touchend", "keydown"].forEach((type) =>
            window.addEventListener(type, unlock, { capture: true })
        );
    }

    private unlock(): void {
        try {
            if (this.context === null) {
                this.context = new AudioContext();
                this.master = this.context.createGain();
                this.master.gain.value = this.muted ? 0 : 1;
                this.master.connect(this.context.destination);

                this.bgmElement = new Audio();
                this.bgmElement.loop = true;
                this.bgmElement.addEventListener("error", () => this.warn(this.bgm?.path, "배경음악을 불러오지 못했어요."));
                this.bgmGain = this.context.createGain();
                this.context.createMediaElementSource(this.bgmElement).connect(this.bgmGain);
                this.bgmGain.connect(this.master);
                this.startBgm();
            } else if (this.bgm && !this.muted && this.bgmElement?.paused && !this.bgmElement.error) {
                this.resumeBgm();
            }
            if (this.context.state !== "running") {
                this.context.resume().catch((e) => this.warn("AudioContext", e));
            }
        } catch (e) {
            this.warn("AudioContext", e);
        }
    }

    // 효과음을 한 번 재생한다.
    public playOnce(path: string): void {
        if (!this.context) return;
        const generation = this.effectGeneration;

        let buffer = this.effectBuffers.get(path);
        if (!buffer) {
            buffer = this.load(path);
            this.effectBuffers.set(path, buffer);
        }
        buffer
            .then((loaded) => {
                if (generation !== this.effectGeneration) return;
                const source = this.start(loaded);
                this.playingEffects.add(source);
                source.onended = () => this.playingEffects.delete(source);
            })
            .catch((e) => {
                this.effectBuffers.delete(path);
                this.warn(path, e);
            });
    }

    // 대사 음성은 한 번에 하나만 재생한다.
    public playVoice(path: string): void {
        this.stopVoice();
        if (!this.context) return;
        const generation = this.voiceGeneration;

        this.load(path)
            .then((loaded) => {
                if (generation !== this.voiceGeneration) return;
                this.playingVoice = this.start(loaded);
            })
            .catch((e) => this.warn(path, e));
    }

    public stopVoice(): void {
        this.voiceGeneration++;
        this.playingVoice?.stop();
        this.playingVoice = null;
    }

    // 장면이 바뀔 때 이전 장면의 음성과 효과음을 정리한다. 배경음악은 BGMManager가 정한다.
    public stopSceneSounds(): void {
        this.stopVoice();
        this.effectGeneration++;
        this.playingEffects.forEach((source) => source.stop());
        this.playingEffects.clear();
    }

    public playBgm(path: string, volume: number): void {
        this.bgm = { path, volume };
        this.startBgm();
    }

    public stopBgm(): void {
        this.bgm = null;
        this.bgmElement?.pause();
    }

    public isMuted(): boolean {
        return this.muted;
    }

    public setMuted(muted: boolean): void {
        this.muted = muted;
        if (this.master) this.master.gain.value = muted ? 0 : 1;
        if (muted) {
            this.bgmElement?.pause();
        } else if (this.bgm && !this.bgmElement?.error) {
            this.resumeBgm();
        }
        try {
            window.localStorage.setItem(MUTE_STORAGE_KEY, String(muted));
        } catch (e) {
            // 저장하지 못해도 이번 플레이에는 그대로 적용된다.
        }
    }

    private startBgm(): void {
        if (!this.bgm || !this.bgmElement || !this.bgmGain) return;
        this.bgmGain.gain.value = this.bgm.volume;
        this.bgmElement.src = toUrl(this.bgm.path);
        if (!this.muted) this.resumeBgm();
    }

    private resumeBgm(): void {
        const path = this.bgm?.path;
        this.bgmElement?.play().catch((e) => {
            // AbortError: 곡을 불러오는 중에 다음 곡으로 바뀌거나 멈춘 정상적인 경우
            // NotSupportedError: 위의 "error" 이벤트에서 이미 기록한 경우
            if (e?.name !== "AbortError" && e?.name !== "NotSupportedError") this.warn(path, e);
        });
    }

    private async load(path: string): Promise<AudioBuffer> {
        const response = await fetch(toUrl(path));
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await this.context!.decodeAudioData(await response.arrayBuffer());
    }

    private start(buffer: AudioBuffer): AudioBufferSourceNode {
        const source = this.context!.createBufferSource();
        source.buffer = buffer;
        source.connect(this.master!);
        source.start();
        return source;
    }

    private warn(path: string | undefined, reason: unknown): void {
        console.warn(`[소리] 재생하지 못했어요: ${path}`, reason);
    }
}

export const soundManager = new SoundManager();
