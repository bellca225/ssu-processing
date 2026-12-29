import { defineConfig } from "vite";
import dsv from "@rollup/plugin-dsv";
export default defineConfig({
  // 이미지 쓰기 위해서 고정
  publicDir: "./Main",
  plugins: [dsv()],
  // 대사와 배경음악을 장면 클래스 이름(Scene_102 등)으로 찾으므로, 빌드할 때 이름을 줄이지 않는다.
  esbuild: { keepNames: true },
});
