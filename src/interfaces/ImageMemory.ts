import p5 from "p5";
import { imagePaths } from "../constants/imagePaths";

// 한 장면이 불러온 그림. 장면마다 그림을 새로 풀어 쓰므로, 지난 장면의 그림은 바로 치운다.
// 치우지 않으면 장면을 여러 번 오갈 때 메모리가 가득 차 화면이 멈춘다.
export class SceneImages {
    private images: Set<p5.Image> = new Set();
    private pending: number = 0;
    private released: boolean = false;

    // 요청한 그림이 모두 도착했는지
    public isReady(): boolean {
        return this.pending === 0;
    }

    public start(): void {
        this.pending++;
    }

    public finish(): void {
        this.pending--;
    }

    public add(image: p5.Image): void {
        this.images.add(image);
        if (this.released) releaseImage(image);
    }

    public release(): void {
        this.released = true;
        // 지난 장면이 이번 화면을 마저 그릴 수 있으므로 잠시 뒤에 치운다.
        window.setTimeout(() => this.images.forEach(releaseImage), 500);
    }
}

const releaseImage = (image: p5.Image) => {
    const canvas = (image as unknown as { canvas: HTMLCanvasElement }).canvas;
    canvas.width = 0;
    canvas.height = 0;
};

let sceneImages = new SceneImages();

// 새 장면이 만들어질 때 부른다. 이후에 불러오는 그림은 새 장면의 것이 된다.
export const startSceneImages = (): SceneImages => {
    sceneImages = new SceneImages();
    return sceneImages;
};

// 압축된 원본 파일(전부 합쳐 약 8MB)은 메모리에 두고, 같은 그림을 다시 내려받지 않는다.
const files: Map<string, Promise<string>> = new Map();

const getFile = (path: string): Promise<string> => {
    let file = files.get(path);
    if (!file) {
        file = fetch(path)
            .then((response) => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.blob();
            })
            .then((blob) => URL.createObjectURL(blob));
        file.catch(() => files.delete(path));
        files.set(path, file);
    }
    return file;
};

export const trackSceneImages = (): void => {
    const loadImage = p.loadImage.bind(p);
    p.loadImage = (path, onSuccess, onFail) => {
        const owner = sceneImages;
        const image = p.createImage(1, 1);
        owner.start();

        const fail = (event: Event) => {
            onFail?.(event);
            owner.finish();
        };
        getFile(path as string)
            .then((url) =>
                loadImage(
                    url,
                    (loaded: p5.Image) => {
                        owner.add(loaded);
                        onSuccess?.(loaded);
                        owner.finish();
                    },
                    fail
                )
            )
            .catch(fail);
        return image;
    };
};

// 게임이 시작된 뒤 나머지 그림을 미리 내려받아, 장면을 넘길 때 기다리지 않게 한다.
export const prefetchImages = async (): Promise<void> => {
    const paths = Object.values(imagePaths).filter((path) => !path.includes("/test/"));
    const next = async (): Promise<void> => {
        for (let path = paths.shift(); path; path = paths.shift()) {
            await getFile(path).catch(() => {});
        }
    };
    await Promise.all([next(), next(), next(), next()]);
};
