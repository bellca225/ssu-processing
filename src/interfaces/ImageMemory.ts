import p5 from "p5";

// 장면마다 그림을 새로 불러오므로, 지난 장면의 그림은 바로 치운다.
// 치우지 않으면 장면을 여러 번 오갈 때 메모리가 가득 차 화면이 멈춘다.
let sceneImages: Set<p5.Image> = new Set();

const release = (image: p5.Image) => {
    const canvas = (image as unknown as { canvas: HTMLCanvasElement }).canvas;
    canvas.width = 0;
    canvas.height = 0;
};

export const trackSceneImages = (): void => {
    const loadImage = p.loadImage.bind(p);
    p.loadImage = (path, onSuccess, onFail) => {
        const owner = sceneImages;
        return loadImage(
            path,
            (image: p5.Image) => {
                // 불러오는 사이에 장면이 바뀌었으면 쓰지 않는다.
                if (owner !== sceneImages) {
                    release(image);
                    return;
                }
                owner.add(image);
                onSuccess?.(image);
            },
            onFail
        );
    };
};

// 새 장면이 만들어질 때 부른다. 이후에 불러오는 그림은 새 장면의 것이 된다.
export const startSceneImages = (): Set<p5.Image> => {
    sceneImages = new Set();
    return sceneImages;
};

export const releaseSceneImages = (images: Set<p5.Image>): void => {
    // 지난 장면이 이번 화면을 마저 그릴 수 있으므로 잠시 뒤에 치운다.
    window.setTimeout(() => images.forEach(release), 500);
};
