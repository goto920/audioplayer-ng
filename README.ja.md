# Audio Player NG (Next Generation) (`audioplayer-ng`)

[English](README.md) | [日本語](README.ja.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue)](https://goto920.github.io/audioplayer-ng/)

Web Audio API と WebAssembly（Signalsmith Stretch）を活用した、ボーカル・楽器練習用の高音質ピッチ（キー）＆ テンポ（速度）可変オーディオプレイヤーです。

特にドラム・ギター・ボーカル等のフレーズ反復練習を快適に行うため、「A-B間ループ時の2秒インターバル」「最大32倍ズーム対応のピーク波形シークバー」「セント単位のピッチ微調整」「完全オフライン動作（PWA）」などを備えています。

![Audio Player NG Screenshot](./screenshot.png)

---

## 🔗 Live Demo

- **Web App**: [https://goto920.github.io/audioplayer-ng/](https://goto920.github.io/audioplayer-ng/)
- **レガシー版 (iOS 12 等の旧端末向け)**: [https://goto920.github.io/variable-speed-pitch-audio-player/](https://goto920.github.io/variable-speed-pitch-audio-player/)

---

## ✨ 主な機能

- **超高音質タイムストレッチ / ピッチシフト**
  - 商用 DAW にも採用される C++ / WebAssembly DSP エンジン「**Signalsmith Stretch**」を搭載。
  - スロー再生（`50%`）から倍速再生（`200%`）、キー変更（`±12` 半音）まで、アタック音（トランジェント）や音の輪郭を濁さず滑らかに再生します。
- **演奏者目線の A-B ループ機能（2秒インターバル付き）**
  - 苦手なフレーズを 0.1 秒単位の表示で確認しながら A 点〜B 間で繰り返し練習。
  - ループ終端（B点）到達時、**自動的に2秒待機してから A 点に戻る「2秒インターバル機能」**（残り秒数カウントダウン表示付き）を搭載しており、フレーズ後にスティックや楽器を構え直す時間が作れます。
- **最大32倍ズーム ＆ 自動追従ピーク波形シークバー**
  - 音源読み込み時に最大振幅（ピーク）を事前計算し、低負荷で波形を描画。
  - ドラムのスネアやキックのアタック山がひと目でわかり、ピンポイントで頭出しが可能です。
  - `1x`〜`32x` 拡大再生時は、再生ヘッドが画面外に消えないよう中央へ自動スクロール。A-B ループ有効時はドラッグシークの範囲が A〜B 間に吸着（クランプ）されます。
- **ピッチ微調整（半音 ＆ セント単位）**
  - 半音単位（`±12`）に加え、1セント（1/100半音）単位（`±50¢`）でのチューニングが可能。
  - 440Hz 音源を標準オーケストラ / ピアノの 442Hz に合わせる「**A = 442Hz (+8¢)**」および「**A = 440Hz (±0¢)**」プリセットボタン付き。
- **音量調整 ＆ 音割れ防止プリセット**
  - `-40 dB`（Mute）〜 `+6 dB` のゲイン調整に対応。ワンタップで切り替えられる「Mute」「-6 dB（標準・推奨）」「0 dB（原音）」ボタンを備えています。
- **WAV ＆ MP3 のデュアルエクスポート**
  - 変換後の音声をブラウザ単体（オフライン）の `OfflineAudioContext` でレンダリングしてファイル書き出し可能。
  - **WAV**: 非圧縮 16-bit PCM での高速書き出し。
  - **MP3**: スマホ保存や共有に便利な軽量 192 kbps 形式（`@breezystack/lamejs` による LAME エンコード）。
  - A-B ループ有効時は指定区間のみの書き出しに対応し、ファイル名へピッチ・テンポ・A-B 区間を自動付与します。
- **PWA（Progressive Web App）による完全オフライン動作**
  - Service Worker（Workbox）により HTML / JS / CSS / 画像 / `.wasm` を端末内に永続キャッシュし、地下スタジオや機内モードでも100%オフラインで動作。
  - 1時間ごとおよびタブ復帰時（`visibilitychange`）に新バージョンを自動チェックし、更新通知バナーから即座にアップデート可能です。
- **レスポンシブ ＆ 日英多言語対応 ＆ レガシー端末案内**
  - ブラウザ言語による自動判定（日本語 / 英語）、ワンタップ切り替え、クイック操作ガイドモーダルを搭載。
  - `AudioContext` / `AudioWorkletNode` / `WebAssembly` 非対応の古い端末（iOS 12 等）では警告を表示し、レガシー版プレイヤーへ案内します。

---

## 📱 動作環境

- **PC**: Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge（各最新版）
- **タブレット / スマートフォン**:
  - iPadOS / iOS 14.5 以降 (Safari / Chrome)
  - Android 10 以降 (Chrome)
  - ※ iOS 12 等の旧世代端末は [レガシー版](https://goto920.github.io/variable-speed-pitch-audio-player/) をご利用ください。

---

## 🛠 技術スタック

- **Core**: React 18, TypeScript
- **Build Tool**: Vite
- **Audio Engine**: Web Audio API, WebAssembly (Wasm)
- **Time-Stretch / Pitch-Shift**: [Signalsmith Stretch](https://signalsmith-audio.co.uk/code/stretch/)
- **MP3 Encoder**: [@breezystack/lamejs](https://github.com/breezystack/lamejs)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **PWA**: `vite-plugin-pwa` (Workbox)

---

## 📂 ディレクトリ構成

    .
    ├── vite.config.ts                  # Vite・Tailwind CSS v4・PWA (Workbox) 設定
    └── src/
        ├── main.tsx                    # React アプリケーションのエントリポイント
        ├── App.tsx                     # ルート UI・再生/ループ状態管理・PWA 更新制御
        ├── vite-env.d.ts               # Vite / PWA 型参照と __BUILD_VERSION__ 宣言
        ├── types.ts                    # 共通型定義 (Lang, PlayerState)
        ├── messages.ts                 # 日英メッセージ辞書・時間フォーマット・互換性判定
        ├── components/
        │   └── Waveform.tsx            # 最大32倍ズーム対応 Canvas ピーク波形シークバー
        ├── engine/
        │   └── AudioEngine.ts          # Web Audio + Signalsmith Stretch エンジン ＆ 書き出し処理
        └── lib/
            ├── wav.ts                  # AudioBuffer → 16-bit PCM WAV Blob エンコーダ
            └── mp3.ts                  # AudioBuffer → MP3 Blob エンコーダ (LAME)

---

## 🧩 ファイルの役割と主要メソッド

### 設定・エントリポイント

- **`vite.config.ts`**
  - React、`@tailwindcss/vite`、`vite-plugin-pwa`（`registerType: 'prompt'`）を設定し、`js` / `css` / `html` / `ico` / `png` / `svg` / `wasm` をオフラインキャッシュ対象に含めます。
  - 日本時間（JST）のビルド時刻を生成し、`__BUILD_VERSION__` として埋め込みます。
- **`src/main.tsx` / `src/vite-env.d.ts`**
  - `StrictMode` で `<App />` を `#root` にマウントし、Vite / PWA クライアント型および `__BUILD_VERSION__` を定義します。
- **`src/App.tsx`**
  - `AudioEngine`、`Waveform`、PWA 更新フック（`useRegisterSW`: 1時間間隔 ＆ `visibilitychange` 時に更新確認）、非対応ブラウザ警告、クイックガイドモーダルを統合します。
  - 主なハンドラ：
    - `handleFileChange(e)`: 選択された音声/動画ファイルを `engine.loadFile()` で読み込み、A-B 点と再生時間を初期化します。
    - `handleEndReached()`: 曲終端または B 点到達時の制御。A-B ループ有効時は一時停止し、2秒間のカウントダウン後に A 点から再生を再開します。
    - `togglePlay()` / `handleSeek(time)` / `handleRewindToStart()`: 再生/一時停止、シーク、A 点（または先頭）への頭出しを行います。
    - `updatePitch(semi, cnt)` / `handleTempoChange(newTempo)` / `handleVolumeChange(newVol)` / `toggleMute()`: ピッチ（半音・セント）、テンポ、dB 音量をリアルタイム変更します。
    - `handleExport()`: `AudioEngine` 経由で MP3（192 kbps）または WAV を生成し（ループ有効時は A-B 間のみ）、ダウンロードを実行します。

### オーディオエンジン ＆ エンコーダ (`src/engine/`, `src/lib/`)

- **`src/engine/AudioEngine.ts`**
  - `AudioContext`、`GainNode`、`SignalsmithStretch`（Wasm AudioWorklet）を管理するコアクラス。
  - 主なメソッド：
    - `loadFile(file)`: ファイルをデコードしてチャンネルバッファを保持し、`calculatePeaks()` で波形データを生成します（Safari のユーザー操作権限切れを防ぐため、この時点では Wasm ノードを構築しません）。
    - `setupStretchNode()`: 再生開始時に遅延初期化で `SignalsmithStretch` を生成し、`0.05s` 間隔の再生位置コールバック登録・バッファ投入・オーディオグラフ接続を行います。
    - `calculatePeaks(channelData)`: 1秒あたり 40 ポイント（最低 600 バー）でピーク振幅を抽出し、`Math.pow(max, 0.7)` で視認性を高めた配列を生成します。
    - `play(offsetSec)` / `pause()` / `stop()` / `seek(targetSec)`: スケジューリングによるストレッチ再生・一時停止・シークを制御します。
    - `setTempo(tempo)` / `setPitch(semitones, cents)` / `setVolume(db)`: 再生速度、合成ピッチ（`semitones + cents / 100`）、リニアゲイン（`10^(db/20)`）を反映します。
    - `exportWav(startSec, endSec)` / `exportMp3(startSec, endSec, kbps)`: `OfflineAudioContext` と `SignalsmithStretch` で指定区間を高速レンダリングし、`Blob` を返します。
    - `disposeCurrentSound()`: 再生停止・Wasm バッファ解放・ノード切断を行います。
- **`src/lib/wav.ts`**
  - `audioBufferToWavBlob(buffer)`: チャンネルデータをインターリーブし、44バイトの RIFF/WAVE ヘッダと 16-bit 符号付き PCM データを構築して `audio/wav` の `Blob` を返します。
- **`src/lib/mp3.ts`**
  - `audioBufferToMp3Blob(buffer, kbps)`: `Float32Array` を `Int16Array` に変換し、`@breezystack/lamejs` の `Mp3Encoder` を用いて `1152` サンプル単位でエンコードし、`audio/mp3` の `Blob` を返します。

### UI コンポーネント・ユーティリティ (`src/components/`, `src/messages.ts`, `src/types.ts`)

- **`src/components/Waveform.tsx`**
  - 高解像度 `<canvas>` 上にピーク波形と A-B ループ区間を描画し、`1x`〜`32x`（2倍刻み）のズームに対応します。
  - ズーム中は赤い再生ヘッドが常に中央付近に来るよう横スクロールを自動追従させます。
  - マウスおよびタッチ操作でのドラッグシーク（`handleSeekFromEvent()`）に対応し、A-B ループ有効時は `[loopA, loopB]` の範囲にクランプします。
- **`src/messages.ts`**
  - 日英翻訳データ `messages`（UI 文言・クイック操作ガイド）、`getDefaultLang()`、`formatTime(secs)`（`mm:ss.d` 形式）、`checkCompatibility()`（`AudioContext` / `AudioWorkletNode` / `WebAssembly.instantiate` 対応チェック）を提供します。
- **`src/types.ts`**
  - `Lang` および `PlayerState` 型を定義します。

---

## 💻 開発者向け情報

    # リポジトリのクローン
    git clone https://github.com/goto920/audioplayer-ng.git
    cd audioplayer-ng

    # 依存関係のインストール
    npm install

    # 開発サーバーの起動 (HMR)
    npm run dev

    # 本番ビルド (dist/ に出力)
    npm run build

    # 本番プレビュー (PWA / Service Worker のローカル確認)
    npm run preview

    # 自動ビルド & gh-pages ブランチへのデプロイ
    npm run deploy

---

## 📄 ライセンス

このプロジェクトは MIT License のもとで公開されています。

---

## 👏 Credits & Acknowledgments

- **Author**: Kunio Goto ([@goto920](https://github.com/goto920))
- **Audio DSP Engine**: [Signalsmith Stretch](https://signalsmith-audio.co.uk/code/stretch/) by Geraint Luff
- **MP3 Encoding**: LAME / [@breezystack/lamejs](https://github.com/breezystack/lamejs)
- **Development Assistance**: Developed with the assistance of Google Gemini (AI Studio)
