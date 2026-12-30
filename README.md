## ssu-processing
숭실대 미디어경영학과 24학번 미디어앤테크 팀 프로젝트 - 2팀

2가지 실행 방법을 제공합니다.
* Processing - Java
  * 완성
* p5.js - TypeScript
  * 아직 미완성

## 웹 버전 실행하고 플레이하기

### 1. 실행

[Node.js](https://nodejs.org) 20 이상이 필요합니다. 터미널에 한 줄씩 입력하세요.

```bash
git clone https://github.com/bellca225/ssu-processing.git
cd ssu-processing
npm install -g pnpm@10
pnpm install
pnpm exec vite --port=4000
```

브라우저에서 http://localhost:4000 을 엽니다. 끝낼 때는 터미널에서 `Ctrl + C`를 누릅니다.

### 2. 플레이

1. 화면을 한 번 클릭하면 소리가 시작됩니다. 브라우저가 첫 클릭 전에는 소리를 막기 때문입니다.
2. `Start`를 누르면 101 장면부터 시작합니다. `Shortcuts`에서는 원하는 장면을 고를 수 있습니다.
3. 화면을 클릭하면 대사가 끝까지 나오고, 한 번 더 클릭하면 다음으로 넘어갑니다.
4. 화면 위 `이전` / `다음` 버튼으로 모든 장면을 번호 순서대로 볼 수 있습니다.
5. 화면 위 스피커 버튼으로 소리를 조절합니다. 선택은 브라우저에 저장됩니다.

클릭만으로 넘어가지 않는 장면은 아래처럼 플레이합니다.

| 장면 | 할 일 |
| --- | --- |
| 104 떡 만들기 | `←`와 `→`를 번갈아 눌러 떡을 10번 찧기 |
| 107 호랑이 등장 | 대사가 끝나면 호랑이 클릭 |
| 109 떡 먹이기 | 바구니의 팥떡(짙은 색)을 클릭하고, 가운데 아래로 옮겨진 떡을 눌러 표적으로 던지거나 끌고 가기 (5개). `↑`를 누르면 건너뛰기 |
| 201 문 두드리기 | 약 7초 기다리면 대사가 시작됨 |
| 204 떡 고르기 | 팥떡(205로 이동) 또는 쑥떡(218로 이동) 클릭 |
| 217 추가 엔딩 | `Want to go back?`을 클릭하면 204로 돌아가고, `Credits`를 클릭하면 제작진 화면으로 이동 |
| 303 나무 오르기 | 대사를 넘기고 카운트다운이 끝나면 20초 안에 `Space` 연타 |
| 308 도구 고르기 | 도끼 클릭 (참기름은 308 다시 시작) |
| 313 밧줄 고르기 | 튼튼한 왼쪽 밧줄(319로 이동) 또는 낡은 오른쪽 밧줄(314로 이동) 클릭 |
| 318 배드 엔딩 | `Retry?`를 클릭하면 313으로 돌아가기 |
| 제작진 화면 | 마우스를 누르고 있으면 빨리 넘어가고, 끝나면 처음 화면으로 이동 |

확인용 단축키: `=` 다음 장면, `-` 이전 장면, `Backspace` 처음 화면

### 3. 소리

- 효과음 23개, 나레이션 119개, 배경음악 14개를 사용합니다. 모두 2024년 저장소에 있던 파일이며 새로 추가한 음원은 없습니다.
- 음원을 불러오지 못해도 게임은 계속됩니다. 실패한 파일은 브라우저 콘솔에 `[소리]`로 표시됩니다.
- 104001, 109001, 204003, 303003 대사는 원작에도 음성이 없습니다. 327002는 대사와 음원이 모두 비어 있습니다.
- **음원의 출처와 사용 조건: 확실하지 않음.** 저장소에서 관련 기록을 찾지 못했습니다. 공개 배포 전에 확인이 필요합니다.

### 4. 폰트

- 한글: 조선100년체. 폰트 파일에 개인·기업 무료 사용과 배포가 가능하고, 배포된 그대로 써야 한다고 적혀 있습니다. 그래서 용량을 줄이지 않고 원본 파일을 씁니다.
- 영문: IM Fell English. SIL Open Font License 1.1 (`Main/res/Font/IMFeENrm28P-OFL.txt`)

## 작업 기록

| 구분 | 내용 |
| --- | --- |
| 2024년 팀 작업 | 「해님 달님」 기획, 그림, 음원, Processing 원작, p5.js + TypeScript 웹 버전 |
| 2026년 12월부터 개인 개선 | 웹 버전에 효과음, 나레이션, 배경음악, 소리 버튼 연결. 이전/다음 장면 버튼 추가. 배포용 빌드의 대사 누락, 109 떡 먹이기, 208 그림 누락, 217 제작진 버튼 문제 수정. 장면마다 달랐던 인물·소품 크기 통일, 보이지 않던 움직이는 그림과 뿌연 화면 수정, 장면을 오래 넘기면 멈추던 메모리 문제와 장면 전환 때 깜빡이던 문제 수정. 대사와 버튼 글자를 원작의 조선100년체(한글)와 IM Fell English(영문)로 변경 |
| AI 사용 | 개인 개선의 코드 분석, 설계, 코드 작성, 자동 플레이 검증, README 작성에 Claude(Anthropic)를 사용. 요구사항과 설계 승인은 저장소 주인이 담당 |

## Processing JAVA

### How To Install?

[프로세스 공홈](https://prorecssing.org)에서 processing 다운로드.

brew 같은거 없고 java랑 다르니 받아야함.

#### Sound 라이브러리 설치

- Processing 프로그램 실행
- 상단 탭바 - 스케치 - 내부라이브러리 - Manage Libraries
- sound 검색
- sound ( author : the processing foundation ) 클릭 후 install

![image](https://github.com/ddalpange/ssu-processing/assets/13113921/e3bae62b-fa14-4f9b-8270-c0dc457c404a)

#### (Optional) VSCode Environment Setup

- https://processing.org/ 여기서 processing-java를 다운받으세요.
- 그러면 cli에 processing-java가 없다고 떠요
- Processing Application을 킨 후 Instal `Processing Java`를 키세요
- 저장되어 있는 기본 경로에서 vscode ./를 하세요
- 폴더명과 스케치파일명을 맞춰놓으세요. 안맞추면 컴파일 안되는데 왜 안되는지 모르겠어요.
- Command(Window Ctrl) + Shift + B를 누르면 현재 열려있는 파일을 컴파일 할 수 있어요 (.vscode/tasks.json) 참고.
- 적절히 rebuild 숏컷을 추가로 등록해서 사용하세요.

## P5.js (typescript)

### How to Install?

#### Mac
```
brew install nvm
nvm install 20  # install node 20
npm install -g pnpm # install pnpm
pnpm i # install node_modules
pnpm dev # start dev server
```

#### Windows
https://nodejs.org/en/download/prebuilt-installer

https://pnpm.io/ko/installation

PowerShell
```
nvm install 20  # install node 20
npm i -g pnpm # install pnpm
pnpm i # install node_modules
pnpm dev # start dev server
```
(아직 준비중, Mac 환경 추천)
