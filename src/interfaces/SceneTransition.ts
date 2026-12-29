// 다음 장면의 그림이 모두 준비될 때까지 지금 화면을 유지하고, 준비되면 겹쳐서 부드럽게 넘긴다.
const FADE_SECONDS = 0.25;
// 그림이 끝내 오지 않아도 게임이 멈추지 않도록 이 시간이 지나면 넘어간다.
const MAX_WAIT_SECONDS = 4;

export class SceneTransition {
    private snapshot: HTMLCanvasElement = document.createElement("canvas");
    private state: "idle" | "starting" | "waiting" | "fading" = "idle";
    private elapsed: number = 0;

    // 장면이 바뀌는 순간에 부른다. 그 화면이 다 그려진 뒤인 다음 draw에서 화면을 담는다.
    public start(): void {
        this.state = "starting";
    }

    // 새 장면이 아직 화면에 보이지 않는 동안 true
    public isHolding(): boolean {
        return this.state === "starting" || this.state === "waiting";
    }

    // 화면을 지우기 전에 부른다.
    public beforeDraw(): void {
        if (this.state !== "starting") return;
        const { canvas } = this.context();
        this.snapshot.width = canvas.width;
        this.snapshot.height = canvas.height;
        this.snapshot.getContext("2d")!.drawImage(canvas, 0, 0);
        this.state = "waiting";
        this.elapsed = 0;
    }

    public draw(isReady: boolean, drawScene: () => void): void {
        if (this.state === "waiting") {
            this.elapsed += deltaTime;
            if (!isReady && this.elapsed < MAX_WAIT_SECONDS) {
                this.drawSnapshot(1);
                return;
            }
            this.state = "fading";
            this.elapsed = 0;
        }

        // 그리는 도중에 다음 장면으로 바뀔 수 있으므로, 겹쳐 그릴지는 미리 정해 둔다.
        const isFading = this.state === "fading";
        drawScene();
        if (!isFading) return;

        const progress = this.elapsed / FADE_SECONDS;
        // 화면이 잠깐 늦어져도 한 번에 넘어가지 않게 한다.
        this.elapsed += Math.min(deltaTime, 0.05);
        if (progress < 1) {
            this.drawSnapshot(1 - progress);
        } else if (this.state === "fading") {
            this.state = "idle";
        }
    }

    private context(): CanvasRenderingContext2D {
        // 설치된 p5 타입 정의에는 drawingContext가 빠져 있다.
        return (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext;
    }

    private drawSnapshot(alpha: number): void {
        const context = this.context();
        context.save();
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.globalAlpha = alpha;
        context.drawImage(this.snapshot, 0, 0);
        context.restore();
    }
}
