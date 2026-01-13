# 診間叫號系統工作坊

## 課程簡介

這個工作坊會做一個診間叫號系統，有兩個畫面：

1. 候診區顯示面板：給病患看的大螢幕
2. 護理站控制台：護理人員操作叫號

我們用 MSW 模擬後端 API，不需要真的寫後端。

## 跟著做

每個段落都有對應的 Git tag，用 `git checkout <tag>` 切換進度。

## 1. 專案初始化

```bash
npm create vite@latest . -- --template vue-ts
npm install
npm install pinia msw
```

```
git checkout v0.1-init
```

## 2. Tailwind CSS 設定

安裝 Tailwind CSS 4：

```bash
npm install tailwindcss @tailwindcss/vite
```

修改 `vite.config.ts` 加入 plugin，然後在 `src/style.css` 加入：

```css
@import "tailwindcss";
```

```
git checkout v0.2-tailwind
```
