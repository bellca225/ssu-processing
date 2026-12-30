// 한글은 원작과 같은 조선100년체, 영문과 숫자는 IM Fell English를 쓴다.
// 한 이름으로 묶어 두면 브라우저가 글자마다 알맞은 폰트를 고른다.
const FONT_NAME = "StoryFont";
const FONT_FAMILY = `${FONT_NAME},serif`;
// 조선100년체에도 영문이 들어 있어, 두 폰트의 범위가 겹치지 않게 나눈다.
const FONT_FILES: { path: string; unicodeRange: string }[] = [
    { path: "res/Font/ChosunCentennial_otf.otf", unicodeRange: "U+00A0-2017, U+201E-FFFF" },
    { path: "res/Font/IMFeENrm28P.ttf", unicodeRange: "U+0020-007E, U+2018-201D" },
];

export class FontManager {
    private defaultColor: string = "#000000";

    public setup() {
        // 따로 지정하지 않은 글자(대사 등)에도 같은 폰트가 쓰인다.
        p.textFont(FONT_FAMILY);
        FONT_FILES.forEach((file) => this.load(file.path, file.unicodeRange));
    }

    // 폰트가 늦거나 실패해도 기본 폰트로 보여주며 게임은 계속된다.
    private async load(path: string, unicodeRange: string): Promise<void> {
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const font = new FontFace(FONT_NAME, await response.arrayBuffer(), { unicodeRange });
            // 설치된 타입스크립트의 타입 정의에는 add가 빠져 있다.
            (document.fonts as unknown as Set<FontFace>).add(await font.load());
        } catch (e) {
            console.warn(`[폰트] 불러오지 못했어요: ${path}`, e);
        }
    }

    public drawText2(text: string, x: number, y: number, size: number) {
        p.push();
        p.fill(this.defaultColor);
        p.textFont(FONT_FAMILY, size);
        p.text(text, x, y);
        p.pop();
    }

    public drawText3(text: string, x: number, y: number, size: number, color: string) {
        p.push();
        p.fill(color);
        p.textFont(FONT_FAMILY, size);
        p.text(text, x, y);
        p.pop();
    }

    public drawText(
        text: string,
        x: number,
        y: number,
        width: number,
        height: number,
        size: number
    ) {
        p.push();
        p.fill(this.defaultColor);
        p.textFont(FONT_FAMILY, size);
        p.text(text, x, y, width, height);
        p.pop();
    }
}

export const fontManager = new FontManager();
