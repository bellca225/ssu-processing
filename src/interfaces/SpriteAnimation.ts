import p5 from 'p5';
import { Drawable } from './Drawable';
import { PVector } from './PVector';

export class SpriteAnimation extends Drawable {
    private imagePaths: string[];
    private images: p5.Image[];
    private cycleSeconds: number = 1;
    private timeElapsed: number = 0;
    private currentFrame: number = 0;
    private nTimes!: number;
    private nTimesPlayed: number = 0;
    public manualMode!: boolean;

    constructor(imagePaths: string[]) {
        super();
        this.imagePaths = imagePaths;
        this.images = [];
        this.scale = new PVector(1, 1);

        this.loadImages();
    }

    public async loadImages() {
        const promises = this.imagePaths.map((path) => {
            return new Promise<p5.Image>((resolve, reject) => {
                p.loadImage(path, (image) => {
                    resolve(image);
                }, (error) => {
                    reject(error);
                });
            });
        });

        try {
            this.images = await Promise.all(promises);
        } catch (error) {
            console.error('Failed to load images:', error);
        }
    }

    public playNTimes(cycleSeconds: number, n: number) {
        this.cycleSeconds = cycleSeconds;
        this.nTimes = n;
        this.timeElapsed = 0;
        this.currentFrame = 0;
        this.nTimesPlayed = 0;
    }

    public playInfinite(cycleSeconds: number) {
        this.cycleSeconds = cycleSeconds;
        this.nTimes = -1;
        this.timeElapsed = 0;
        this.currentFrame = 0;
        this.nTimesPlayed = 0;
    }

    public draw() {
        //console.log("sprite animation draw");
        // 이미지를 불러오는 중에는 그리지 않는다.
        if (this.images.length === 0) return;

        p.push();
        p.imageMode(p.CENTER);
        p.translate(this.x, this.y);
        p.rotate(p.radians(this.zAngle));

        let image: p5.Image | null = null;
        if (this.manualMode) {
            image = this.getManualMode();
        } else {
            image = this.updateAutomaticMode();
        }

        if (image === null || image === undefined) {
            console.log("image is null");
        } else {
            // setup()은 크기를 1로 되돌리므로, 정해 둔 크기를 지키도록 원본 크기만 바꾼다.
            this.initialW = image.width;
            this.initialH = image.height;
            this.setScale(this.scale.x, this.scale.y); // for update w, h

            if (this.scale.x < 0) {
                p.scale(-1, 1);
                p.image(image, 0, 0, this.w, this.h);
            } else {
                //console.log(image + " , " + this.x, " , " + this.y + ", " + this.w, " , " + this.h);
                p.image(image, 0, 0, this.w, this.h);
            }
        }

        p.pop();
    }

    private updateAutomaticMode() {
        let image: p5.Image | null = null;
        if (this.nTimes < 0 || this.nTimesPlayed < this.nTimes) {
            image = this.images[this.currentFrame];

            this.timeElapsed += deltaTime;
            //console.log('deltatime: ' + deltaTime)
            // 이미지가 늦게 도착해도 맞도록 그릴 때 한 장의 시간을 계산한다.
            if (this.timeElapsed > this.cycleSeconds / this.images.length) {
                this.timeElapsed = 0;
                this.nextFrame();
            }
        }
        else {
            // draw last frame
            image = this.images[this.images.length - 1];
        }

        return image;
    }

    private getManualMode() {
        return this.images[this.currentFrame];
    }

    public nextFrame() {
        this.currentFrame++;
        if (this.currentFrame >= this.images.length) {
            this.currentFrame = 0;
            this.nTimesPlayed++;
        }
    }
}