import { X_IMAGE_HOST, X_IMAGE_PATH } from "../x/site.ts";

// data-testid を使わない表示では，引用カード内にも article がある．
const embeddedQuote = '[data-slot="embedded-tweet-frame"]';
const quote = `div[role="link"], [data-testid="quoteTweet"], ${embeddedQuote}`;
const photo = '[data-testid="tweetPhoto"], a[data-engagement-action="media"]';
const video = '[data-testid="videoPlayer"], [role="group"][data-press-control] video';

/**
 * XのDOM変更時に最初に確認するセレクター一覧．X生成のCSSクラスや子要素の番号は使わない．
 * 要素名・data-testidの変更はここ，親子関係や判定手順の変更はposts.tsで対応する．
 * テスト用DOMはtests/browser/fixture.jsに独立して記述し，変更後の実DOMに合わせて更新する．
 */
export const X_DOM = {
  article: `article:not(${embeddedQuote} article)`,
  quote,
  embeddedQuote,
  quoteAuthor: '[data-testid="User-Name"]',
  postLink: 'a[href*="/status/"]',
  timestamp: "time",
  timestampLink: 'a[id$="-time"], a[aria-current="page"]',
  actionBar: '[role="group"]',
  // 閲覧数などの別groupをアクションバーと取り違えないための子要素．
  postActions:
    '[data-testid="reply"], [data-testid="like"], [data-testid="unlike"], [data-engagement-action="reply"], [data-engagement-action="like"]',
  excludedMedia: '[data-testid="card.wrapper"], [hidden], [aria-hidden="true"]',
  sensitiveWarning:
    '[data-testid="sensitiveMediaInterstitial"], [data-testid="sensitiveMediaWarning"]',
  media: `${photo}, ${video}`,
  video,
  videoContent: `video, ${video}`,
  tileMedia: `img, video, ${video}`,
  image: `img[src*="${X_IMAGE_HOST}${X_IMAGE_PATH}"]`,
  // セレクターを変更したら，検出に必要な属性変更も監視できているか確認すること．
  observedAttributes: [
    "src",
    "href",
    "data-testid",
    "data-engagement-action",
    "data-slot",
    "data-href",
    "data-press-control",
    "aria-current",
    "role",
    "id",
  ],
} as const;
