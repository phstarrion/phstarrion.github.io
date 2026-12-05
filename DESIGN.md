# Kanon Studio — Moonlit Atelier

## December 5, 2026 — 英語フレーズ会話ショート (published)

The user asked to put the series on the site and chose to upload the videos to YouTube and embed them (no video files in this repository).

- **New page** `/videos/english/`: ことにゃん and リリにゃん, the series lead, and all 40 episodes as cards (number, title, English title, one-line summary). Each card opens a native `<details>` with that episode's ten phrases and meanings, so it works without JavaScript.
- **Data** lives in `src/lib/english-shorts.ts`. Same honesty rule as `projects.ts`: `youtubeId: null` renders no player and no link; `playlistUrl: null` renders 「視聴リンクは準備中です。」. To publish an episode, set its `youtubeId` to the 11-character ID of the uploaded Short.
- **Player**: an uploaded episode shows a 「ここで再生」 button and a 「YouTubeで見る」 link. The YouTube iframe (`youtube-nocookie.com`, 9:16) is created only after the visitor presses the button; nothing is requested from YouTube on page load.
- **Videos page**: a card under なぎの地図ノート links to the new page. Home, the header and the footer are unchanged.
- **Characters**: the two chibi illustrations are the user's own, background removed. リリにゃん is shown by name and appearance only; she is not added to `characters.ts` and no personality or biography is written.
- The phrases are common everyday expressions chosen for the series; the page does not name any textbook.
- **December 5 update**: episodes 1–10 are uploaded (playlist 英語フレーズ会話ショート on the かのん kanon channel) and their IDs are set; the hero button opens the playlist. 「つづけて再生」 (on by default, remembered in `localStorage`) advances to the next uploaded episode when one ends, using the YouTube IFrame Player API loaded after the first play; if the API cannot load, a plain embed plays without auto-advance. Episodes not yet uploaded show 「動画は準備中」.
- Published 2026-12-05. Checked on the live site in desktop Chrome: episode 1 loads in the player and, when it ends, the episode 2 player opens. Not verified: whether the next episode starts with sound without a tap on phones (browser autoplay rules), Safari and real devices.

## November 28, 2026 — Power-up pass (review candidate, not deployed)

The user asked to improve the homepage "at full power" without naming a scope. This pass keeps the Milky Pop direction and every existing work, link and text, and improves speed, phones, consistency and the character-led identity.

- **Fonts no longer block rendering**: the ~490 `@font-face` subset rules are moved at build time into `/_astro/fonts.*.css`, loaded with `media="print"` + `onload` and a `<noscript>` fallback (`deferredFonts` in `astro.config.mjs`). Font files are never inlined as data URIs. Shared render-blocking CSS went from about 250 KB to about 9 KB gzipped. `font-display: swap` behaviour is unchanged; the stylesheet link persists across in-site navigation.
- **Prefetch**: links are prefetched on hover / focus / touch.
- **Phone header**: one sticky 56px row with a yellow menu pill; the menu opens as a two-column overlay and closes on outside tap, destination tap or Escape. Without JavaScript the list stays open in the page flow as before.
- **Home**: new section 05 「キャラクターに会う」 (ことにゃん, 花音, 瀬戸なぎ, using only facts in `src/lib/characters.ts`); About is now 06 and the category tiles are a 3 × 2 grid. On phones the three newest songs and the cast are swipeable snap shelves. Square jackets crop from the upper part of portrait covers so faces stay in frame. On fine pointers the newest-song cards tilt toward the cursor with a soft sheen.
- **Reading progress**: a thin five-colour stripe at the top edge, CSS scroll-driven, only where supported and not under reduced motion.
- **Works**: two columns on phones (the list is about a third as long).
- **About**: rebuilt in the pop card language with links from each field to its section. Copy is unchanged.
- **Discovery**: `sitemap.xml`, `robots.txt` (the temporary `/d/` page is excluded) and `WebSite` structured data on Home.
- Not done: jackets and previews for songs still marked 音源は準備中 (Suno's file hosts are not reachable from the build environment); Games page restyle; TikTok link (URL not verified).
- Not verified: Safari and real devices, the reaction backend, link-preview crops.

## November 12, 2026 — Milky Pop redesign (review candidate, not deployed)

The user then asked to change the whole design to a cute, pop look with cute fonts and a hero that shows off animation technique, and chose **Milky Pastel** colours with **ことにゃん as the hero lead**. This supersedes the night palette, the image-only atelier hero and “no hero copy” for every route. The earlier decisions below are history.

- **Palette** (`body.theme-pop` in `global.css`, applied to every page): cream canvas #FFF8F4 with a faint lavender dot grid, plum ink #3F3559, primary purple #7450C8, accents pink #FF8FB8 / mint #7ADCC4 / yellow #FFD45E / sky #8EC9FF / lavender #B9A2FF. Text and control-edge contrast is covered by `tests/contrast-tokens.test.ts`.
- **Type**: Mochiy Pop One for headings, Zen Maru Gothic 400/500/700 for body, Fredoka for Latin display. Self-hosted through `@fontsource` (no Google Fonts request).
- **Shape language**: 2.5px plum outlines, 18–30px radii, solid offset “sticker” shadows in an accent colour, pill buttons that press down, tilted cards, scalloped footer edge, marker-highlight headings.
- **Hero**: cut-out sticker of 琴音 (background removed from the user's cherry-blossom illustration, white sticker edge added) inside a ringed halo with rotating text. Techniques: per-letter spring-in logo, waving tagline, morphing colour blobs, pointer parallax on the sticker and floating icons, canvas star/heart bursts on tap, a pokeable mascot with a speech bubble, an equaliser and beat-bob while a preview plays, a tilted marquee band, and a scroll-driven exit where supported. The primary button plays the newest preview in the dock.
- The speech-bubble sounds (「にゃ♪」「きらっ☆」 …) are playful interface text, not character canon.
- All motion is progressive enhancement and is disabled under reduced motion; animations pause when the hero is off screen.
- The atelier watercolour of 花音 remains on the Characters page and as the journal/social artwork.

## November 12, 2026 — Experience renewal (review candidate, not deployed)

The user asked for a rich, smart, site-wide improvement and chose: keep the world (image-only atelier hero, navy × lavender, approved mascot, existing works and links) and renew the experience. New content requested: songs after September 19, かのんの港町, なぎの地図ノート. Publish only after the user reviews the preview.

- **Listening dock**: one persistent player at the bottom of every page. It opens only after the visitor presses play, shows jacket, title, seek bar, previous/next and a Suno link, and keeps playing while the visitor moves between pages (Astro `ClientRouter` + `transition:persist`). 「つづけて再生」 is on by default and continues to the next 30-second preview after one ends; the visitor can turn it off and the choice is remembered. Nothing plays on page load. This supersedes “No cross-page playback persistence”. Without JavaScript each page keeps its native `<audio controls>`; with the dock active those duplicate native bars are hidden and the dock provides seeking.
- **All routes use the night theme** so page transitions never flash between palettes. The light tokens remain in `tokens.css`.
- **Home**: category tiles (01–05), three newest playable songs as equal-height cards with a play button on the jacket, a horizontally scrolling 「つづけて聴く」 shelf for the remaining playable songs, the three curated illustrations plus an 「ほかのイラスト」 filmstrip, both games, a new 「動画を見る」 section, About. No hero copy was added.
- **Music**: jacket grid (3 / 2 columns; 2 on phones) in place of one full-width row per song. Square jackets stay prominent; the page is roughly a third as long. On phones the headline, tags, share row and “back to index” link are hidden to keep cards short; they remain on the song's detail page and on wider screens.
- **Games**: かのんの港町 is introduced as 制作中 using the game's own pixel assets. No play link until `kanonPort.playUrl` in `src/lib/projects.ts` is set to a verified public URL.
- **Videos** (`/videos/`): なぎの地図ノート with its five series and three real episode titles each. No watch link until `nagi.youtubeUrl` is set; the page says 視聴リンクは準備中 instead of implying a destination. The map backdrop is credited to 国土地理院.
- **New songs**: 青になるまで and Red Light, Still Waiting are listed as 音源は準備中 with their Suno links. No jacket or preview was added because neither file could be retrieved in this session; add them with the existing preview workflow.
- **Likes**: `LikeButton` renders only for IDs in `src/data/engagement-works.json`, so a work can be published before it is registered with the reaction backend.
- **Performance**: `npm run images` writes WebP derivatives to `public/images/opt/`; the build adds them as `srcset` while every `src` keeps the original file. Hero: 2.7 MB PNG → about 155 KB (desktop) / 85 KB (phone).
- **Motion**: `data-reveal` scroll reveals (site-wide helper), short cross-fade page transitions, artwork morph between a work card and its detail page, a gently bobbing ship. All are disabled under reduced motion and none gates content.
- **Characters** (`/characters/`): the user named the mascot **琴音（ことね）**, nickname **ことにゃん** (2026-11-12). This supersedes “name not decided”. Full name decided the same day: **瀬尾・リラ・琴音（せお ことね / Kotone Lyra Seo）**; the family name keeps the 瀬 shared by 鳴瀬花音・黒瀬ひな・瀬戸なぎ, and リラ is Lyra. Roots (a European half-background is being considered) and personality are still undecided: leave `origin` in `src/lib/characters.ts` null until the user decides, and do not invent biography. The page uses the user-supplied cherry-blossom illustration, cropped to the upper body, and introduces 花音 and 瀬戸なぎ with facts the user has stated.
- Not verified: Safari and real devices, lock-screen media controls, the reaction backend with the new markup, link-preview crops.

## October 17, 2026 — Shared link identity

Use `public/images/social/kanon-studio-v1.jpg` as the default link-preview image. It combines the existing atelier scene, the approved mascot and the studio/creator names at 1200×630. Home and Music use this default; pages with an explicit artwork image retain it. The page hero is independent. Provide image descriptions for Open Graph and X metadata; declare dimensions and JPEG type for the default card. The file name is versioned so a future asset replacement need not reuse the same image URL. Platform cropping and cache refresh are controlled by the sharing platform and are not verified by local HTML tests. Do not post to SNS as part of an asset update.

## October 17, 2026 — Character-led branding

The working brand strategy, touchpoint audit, fixed/flexible asset rules and measurement plan are in `docs/brand-strategy.md`. Positioning and audience statements there are hypotheses, not audience research findings. Use the same mascot master for the Home introduction, About and shared footer. The original hero remains scene artwork, independent of the identity portrait. Do not substitute latest-work selection with an unverified “signature work”, or add slogans, audio stings or tracking automatically.

The user selected the silver-lavender-haired, purple-eyed cat-eared character with pink round glasses, a gold star and black ribbon as the studio mascot, and approved the visual identity concept. Keep the current Home hero artwork. Communicate the brand through art, music and consistent presentation; do not add explanatory hero copy or slogans.

Kanon Studio names the creative space; @phstarrion identifies the creator. Use the supplied original illustration, not a regenerated likeness, for the shared footer identity and About portrait. The master is `src/assets/brand/mascot-reference.jpeg`; Astro generates lightweight WebP variants. Preserve the character's face, colours, cat ears, glasses and star. Her name and fictional biography are not decided; do not invent them.

The footer uses midnight navy #10101D, soft white #F5F1FA, lavender #C9B9E8, and a small gold star #E5BE70. Keep Zen Maru Gothic for friendly display text and Noto Sans JP for controls. The mascot links to About, and the creator handle links to the existing X profile. Keep the full footer navigation, clear keyboard focus and 44px link targets. On narrow screens stack the identity, navigation and copyright naturally. Existing page themes and Home artwork remain independent of the shared footer identity.

## October 10, 2026 — X connection

Connect the existing @phstarrion X account with the portfolio. Keep the image-led hero and native mobile navigation. Add a named X link to the global menu, clarify the existing service-hub X label, and place share/follow actions after work details and the listening archive. Each listening track shares its work URL or its own archive anchor. Share links open an X composer with the title, canonical HTTPS page URL and author handle; nothing is posted automatically. The listening archive uses the existing atelier artwork for its social preview. Do not add social feed embeds, tracking scripts or automatic posting.

## October 10, 2026 — Two-song listening pilot

The user chose on-site 30-second previews plus full playback on Suno after Cloudflare login proved inconvenient. Feature ビットコインがいっぱい⭐︎ and ほどけ with contrasting sound descriptions and three tags. The clips are excerpts from 0:45–1:15 with fades; do not call them choruses without listening verification. Both home and work details use the preview, with a clear full-track Suno link. Preserve the image-led hero and existing featured work.

Publish only the two 160 kbps stereo preview MP3s. Never publish full recordings to the repository or static build. Native controls use preload none and no autoplay, and work without JavaScript. JavaScript pauses other players and reports errors with a Suno fallback. Hide download buttons where supported and suppress audio context menus; this deters casual saving but does not prevent preview extraction. No cross-page playback persistence. The deferred private-audio approach is saved on feat/protected-audio; no Cloudflare setup is needed for this release.

## 今後の更新方針 — 2026年10月10日

ユーザーは、今後のホームページ更新でも、スクロール演出やインタラクションの技法を積極的かつ適正に取り入れることを希望している。各更新で、作品の魅力・世界観・情報の伝わり方・操作性を改善する演出を自発的に検討する。今回採用した5種類に限定せず、目的に合う他の技法も候補にする。

- 技法は具体名と目的を結びつけて選ぶ。作品を見せるにはフェードイン・スタッガー、奥行きにはパララックス、長い説明にはスクロールテリング、位置の把握にはスティッキー・スクロールスパイなどを検討する。
- テキスト中心・画像中心など、ページの内容に応じて強さと頻度を調整する。Kanon Studioの画像中心の構成、月明かりの世界観、既存の作品とリンクを尊重する。
- スクロールスナップ・ピン留め・横スクロールなども、内容と操作に適していれば採用候補にする。今回見送った技法を今後の恒久的な禁止事項にはしない。
- スマホでの操作性、表示速度、読みやすさ、キーボード操作、視差効果を減らす設定に対応する。JavaScriptや演出が無効でも作品とリンクを利用できるようにする。
- 更新後は「採用した技法」「使った場所」「採用理由」を短く説明する。検証できた範囲と未確認の範囲を正確に伝える。

## October 10, 2026 — Named motion refinement

The user requested a homepage update inspired by the animation vocabulary in https://x.com/showheyohtaki/status/2108065874511077598. Preserve the existing image-only hero, night palette, content and mobile portrait framing. Add a subtle desktop parallax (art travels up to 18px while moonlight travels in the opposite direction), one-time fade/slide reveals and 90ms staggered work cards. The Home header stays visible with a translucent navy background. Keep natural scrolling; do not force scroll snapping or pin artwork over content.

Motion is progressive enhancement. With JavaScript disabled or reduced motion enabled, all content is immediately visible. Keyboard focus reveals a pending block immediately. Mobile retains its original hero crop, uses a shorter 12px reveal and disables parallax. Scroll work is coalesced into animation frames and stops when the hero is offscreen. Other routes retain their existing appearance.

## October 2, 2026 — Local visual refinement

This revision builds on main after the September 26 redesign and the gentle moonlight/motes update. It is a local review candidate, not a deployed change.

Keep the full-width, image-only hero, hidden H1, existing mobile portrait source and centered 4:5 framing. A short gradient at the bottom joins the illustration to the navy canvas without covering the face. Existing moonlight and six slow light motes remain, with reduced-motion support.

Home uses open editorial layouts in place of enclosing feature/game cards: a larger featured cover beside compact copy, fine section rules, 64–112px desktop section spacing, and 56px mobile spacing. Retain the staggered illustration gallery and compact mobile music arrangement. A small arched creator portrait and understated service links close the page. Lavender is softened to #C4B7E6; muted text is #A8AEC4; fine rules use white at 13% opacity on the navy canvas. Existing Japanese display/body fonts remain; hierarchy comes from size, tracking and spacing.

Scope is homepage styling and night-theme header/footer details. Preserve every work, link and description; no new embeds, hero text, mood selector or features. Other routes retain their existing theme. Validate with the README quality gates and desktop/mobile browser review.

## September 26, 2026 — Homepage revision (merged)

The user's latest direction supersedes the Home composition below: use an image-only, full-width hero and remove Find your mood. The homepage now uses a dark navy palette with lavender accents. Other routes retain their existing theme.

Home order: full-width hero with a dedicated mobile image; Music with the featured 流星待ち and three additional songs selected by publication date; three curated illustrations; the existing BITCOIN BEAT LIVE game; a compact creator introduction and verified social links. Keep the page's H1 available to screen readers without visible hero copy. Place the one existing production journal link alongside its related featured song. The Journal archive remains reachable from navigation.

Mobile illustrations preserve faces with portrait crops. All content is sourced from existing collections. Preview checked at 1440px and 390px, including image loading, overflow and mobile navigation. This remains a draft pending publication approval.

Approved 2026-09-06. A small, sophisticated, welcoming atelier for music, visuals and notes.

## Color and type
Milk canvas #FAF8F5; ivory surface #FFFEFC; lavender #ECE7F3; blue surface #E9EFF5. Plum ink #363144, muted text #6E647A, primary #705A89, hover #5F4C78 and secondary blue #496A86. Muted and primary colors are slightly deeper than the initial concept to preserve readable contrast on tinted surfaces. The legacy coral token aliases the primary color for existing components; no coral is used.

Zen Maru Gothic 500 for subtly rounded headings; Noto Sans JP 400/500/600 for neutral, readable copy and controls. Hero type is 32–46px desktop and 28–34px mobile; ordinary descriptions are 14–16px. Compact 4–8px corners and fine rules replace large enclosing cards. Only small decorative moon, star and music motifs; no continuous animation or background audio. Platform marks inherit currentColor and accompany visible service names.

## Composition
Header: moon seal and compact two-line brand; Works / Journal / About navigation, native mobile disclosure with visible keyboard focus.
Home: split illustrated hero with original watercolor Kanon art and a useful Works CTA, featured 流星待ち with verified Suno destination, three real music mood links, three curated visual works, published Journal entries and a short creator introduction with verified services. Art receives more width than the copy, with a fine lavender edge and one gently curved corner. Home sections are spaced 52px desktop / 36px mobile. Hero stacks on narrow screens. At 640px and below, a dedicated 1122×1402 portrait illustration replaces the 1536×1024 landscape image, displayed in a compact 3:2 crop centered at 54% vertically.
Archive: compact type-led introduction, category and music style pills, clean gallery images. Details retain complete artwork, metadata, notes and their original external destinations. Journal uses fine rules and quiet reading surfaces. About retains the approved portrait and actual creator information.

## Content and behavior
All existing works, journal entries, slugs, service destinations, data selectors and category/style query behavior remain unchanged. No invented songs, video releases, statistics or biography. The hero's original illustrative asset is independent of work covers. Featured music URL is read directly from the content collection.

## Accessibility and verification
Semantic heading order, alt text, intrinsic image dimensions, keyboard focus, minimum 44px controls, native menu and reduced-motion support. No layout shifts on hover. Validate with Astro check, existing correctness and accessibility tests, and desktop/mobile browser review. No public deployment is part of this redesign.


## Approved refinement — September 6, 2026
The user approved a subtler rounded heading voice with neutral readable Gothic body and menu text. Zen Maru Gothic 500 (700 available for intentional emphasis) replaces the serif display face; Noto Sans JP 400/500/600 remains the body and navigation font. Headlines use the medium weight, not a heavy or hand-drawn treatment. Hero type is 32–46px desktop and 28–34px mobile; ordinary descriptions are 14–16px.

This refinement supersedes the earlier large arched frame and uniform card composition. Desktop hero gives more width to the art and uses a compact landscape crop. The dedicated mobile portrait is displayed in a 3:2 crop at 54% vertical positioning to retain Kanon's face without stretching the page. The gallery follows natural reading order with a large first work and two smaller, gently staggered works on desktop; mobile uses one wide image followed by two smaller portraits. Mood links, Journal and creator introduction use fine rules and generous text flow instead of repeating enclosing cards. Corners are reduced to 4–8px except small circular motifs and portraits. Small color accents retain the moonlit identity; interactions and all content remain unchanged.


## Listening archive

`/music/` automatically lists audio-enabled works plus `src/data/additional-previews.ts`. Sort by verified creation date, falling back to clearly labeled work publication date; entirely undated songs go last. Never use file upload timestamps as creation dates. Only 30-second derivatives belong in public/audio; original full MP3s stay private. The current additional stem-adjusted song has neither a verified creation date nor a verified Suno URL. The abstract record cover is decorative and is not presented as original artwork.

## 作品のいいねと流入計測

LikeButton と src/lib/engagement.ts が匿名リアクションを保存する。作品IDを共有し、カード・詳細・Musicで同じ作品を重複加算しない。ブラウザのIDをサーバー側でHMAC変換し、複合主キーで連打を防ぐ。数は公開APIに含めない。

管理画面: https://kanon-engagement.kanon-kurose.chatgpt.site/admin/ （所有者のChatGPT認証のみ）。新しい作品を追加するときは保存側 app/lib/catalog.ts の許可作品IDも更新する。

X固定投稿の返信用: https://phstarrion.github.io/?utm_source=x&utm_campaign=pinned_reply
ほかのSNSはutm_sourceをinstagram/threads/youtube/tiktok/noteに変更。流入元が取得できない訪問は直接・不明。集計は導入後からで、履歴の復元はしない。


All music work pages use the night palette and shared MusicPreview block. Available derivatives play for 30 seconds; missing derivatives show 音源は準備中 with no broken audio element. Named alternate editions may match an existing work through detailUrl and must disclose the edition. The music catalog includes pending works, preserving their existing detail URLs and notes.

ホームから Music へは全曲一覧と曲ごとのアンカーで接続し、戻り先はトップの音楽見出し。アンカー先は tabindex=-1 で自然な Tab 順序を維持しつつ移動時のフォーカスを受けられる構成にする。繰り返し表示する曲紹介・Sunoリンクは曲名を読み上げ用の名前に含める。音声は自動再生せず、ネイティブ操作・フォーカス表示・本文スキップ・動きを減らす設定を維持する。

全ページ点検では内部リンク・アンカー・画像属性・単一のh1・重複ID・全ページのDOMアクセシビリティを確認する。フッターにもMusicを置き、作品の絞り込みは件数だけをライブ通知する（一覧全体を読み上げ直さない）。該当0件はAllへの案内を表示。暗色テーマでは旧coral別名も明示的に明るいlavenderへ設定する。公開日は制作日と区別して明記する。

2026-10-10: 音楽の「この場所で聴く」「FEATURED」の二重の区分を廃止し、おすすめ3曲を同じカード・共通MusicPreviewで表示する。制作ノートは聴く機能と区別して「歌詞の物語を読む」導線にする。Journal一覧・記事もnightに統一し、読む目的を日本語で明記する。従来のFEATURED別レイアウトよりこの指示を優先する。

トップの各大セクションは「音楽を聴く」「イラストを見る」「ゲームで遊ぶ」の日本語見出し、短い説明、共通の背景付き見出し帯で識別する。セクション間に区切り線を置き、冒頭のカテゴリーリンクはフォーカス可能なh2へつなぐ。作品名は大セクションの下の見出しレベルに揃える。

トップから重複した「ほかの曲も見る」枠と音源準備中のおすすめを除去する。トップは試聴可能な新しい3曲を全曲カタログから選び、全曲一覧へ誘導する。Music一覧・Works音楽カード・関連作品は音源のある曲を優先し、準備中の曲は後ろに置く。各グループ内の日付順を維持し、歌詞の物語リンクは該当曲の紹介ページに残す。

ジャケットは音楽カード・試聴一覧・曲紹介で1:1の正方形に揃える。スマホのトップ・試聴一覧では80pxサムネイルを廃止し、曲名と再生欄の上に横幅いっぱい（最大480px）で表示する。試聴一覧のPC画像は320px。object-fit:coverで中央を基準に見せ、イラスト作品の比率は維持する。

再生は56px高の主ボタン、Sunoのフル再生は44px以上の枠線付き副ボタン、紹介リンクは文字リンクに分ける。操作はnative button/anchorを使い、再生・一時停止・読み込み状態と曲名をラベルで伝える。動的な操作ラベルのためaria-pressedは併用しない。標準の音声コントロールはシーク・音量・JSなしの代替操作のため保持する。フォーカス表示とreduced-motion設定を維持する。W3C APG Button Pattern、WCAG 2.2 Focus Visible/Target Sizeを参照。

### W3C review baseline (2026-10-10)
WCAG 2.2 A/AAを改善の基準にする。共通メニューはnative detailsの実際のopen状態と表示を一致させ、JSなしでも全リンクを使える状態にする。本文・目次の移動先はフォーカス可能にする。装飾アニメーションは5秒以内で終えるか停止手段を設ける。操作枠線は装飾用borderと分け、選択状態は色だけで表さない。新規音声には実際の試聴区間に対応する歌詞・音の説明を用意する。今回の検査範囲、修正、未検証項目は `docs/accessibility-review.md` に記録。DOM検査だけで完全準拠と表現しない。

### Reliable likes (2026-10-10)
いいねは押した直後に反応し、送信前に作品ID・同一の訪問者ID・再送予定をブラウザのoutboxに記録する。通信失敗でハートを戻さない。8秒でタイムアウトし、一時障害は間隔を空けて最大3回送信。再接続・次回の訪問でも残りを再送する。400などの恒久拒否は自動で繰り返さず手動再送を案内。保存確認までは「届きました」と表示しない。ブラウザ保存が使えない場合はページ内でのみ保持する。keepaliveで通常のページ移動時も送信を継続する。
新しい作品にいいねを付ける際は、保存先の `app/lib/catalog.ts` にIDを登録して検証・公開し、その後 `src/data/engagement-works.json` に確認済みIDを反映する。全ページのボタンIDと確認済み一覧が一致しない更新はテストで止める。トップと試聴ページで同じ曲・版のIDを統一する。再送は同一訪問者・作品で行い、保存先の重複防止を維持する。
