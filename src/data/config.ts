// サイト全体の設定値。ログインが必要でClaudeが取得できない値はここに集約し、
// カイムさんがIDを1個入れるだけで有効になるようにしてある。

// GA4のトラッキングID（例: "G-XXXXXXXXXX"）。
// Google Analyticsで新しいプロパティ（データストリーム: ウェブ、URL は
// https://sushi-blog-five.vercel.app）を作成すると発行される。
// 取得したらここに文字列として貼り付けるだけで、全ページで計測が始まる。
export const GA_MEASUREMENT_ID: string | null = 'G-8Q6G703G6E';

// Amazonアソシエイトのトラッキングタグ。
// 180日間売上が無いと失効する仕組みなので、Amazonアソシエイトの管理画面
// （associates.amazon.co.jp）でステータスを確認してから使うこと。
export const AMAZON_ASSOCIATE_TAG: string | null = 'sushinavi-22';

// Google AdSenseのパブリッシャーID。
// 審査待ちの間もタグ自体は出しておいて問題ない（審査に必要な場合もある）。
// AdSenseの管理画面（adsense.google.com）で
// このサイト（sushi-blog-five.vercel.app、または取得後はyuhosushi.jp）を
// 「サイト」に追加して審査状況を確認すること。
export const ADSENSE_CLIENT_ID: string | null = 'ca-pub-6253147532269621';

// お問い合わせフォームの送信先（Formspree）。
// 1. https://formspree.io で無料アカウント作成（メールアドレス1つでOK、公開されない）
// 2. 「New Form」でフォームを作成すると、確認メールが届く→リンクをクリックして認証
// 3. ダッシュボードに表示される「Form ID」（例: xanyzabc のような文字列。
//    エンドポイントは https://formspree.io/f/xanyzabc という形）をここに設定
export const CONTACT_FORM_ID: string | null = 'xjykykpg';

// 開業お知らせ登録フォーム（/signup/）の送信先。
// メール配信サービス「Brevo」（無料枠：登録者数は無制限、配信は300件/日まで）のホスト型フォームを使う。
// Formspreeは無料枠が月50件までで3,000人の目標には不足するため、こちらは別サービスにしてある。
//
// 設定手順:
// 1. https://www.brevo.com で無料アカウント作成
// 2. 左メニュー「Contacts」→「Lists」で新しいリストを作成（例: 鮨遊穂 開業お知らせ）
// 3. 左メニュー「Contacts」→「Forms」→「Create a form」
//    - フィールドに Email（必須）、名前（NOMPRENOM等の既存属性でOK）を追加
//    - 必要なら「Settings」→「Contact attributes」で COUNTRY（国・地域）、SOURCE（どこで知ったか）を
//      新規属性として作成してからフォームに追加する
//    - 作成画面の右側「Share」タブに表示される公開URL（https://xxxxx.sibforms.com/serve/... の形）をコピー
//    - フォームの設定で「Redirection after subscription」を https://sushi-blog-five.vercel.app/signup/thanks/ に
//      設定すると、送信後に自力で作ったお礼ページに飛ばせる（設定しない場合はBrevo標準のお礼画面になる）
// 4. コピーしたURLをここに文字列として貼り付ける
export const BREVO_SIGNUP_URL: string | null = null;

// LINE公式アカウントの「友だち追加」リンク（例: https://lin.ee/xxxxxxx）。
// LINE公式アカウントマネージャー（https://manager.line.biz）の「友だち追加URL・QRコード」から取得できる。
// メール登録とは別チャネルなので、友だち数はLINE公式アカウントマネージャー側で確認する。
export const LINE_OFFICIAL_URL: string | null = null;
