// 運営者情報。SITE_DESIGN.md ⑤「運営者表記の方針」参照。
//
// 2026-09-10: 個人名は一切出さない方針に確定 → 2026-09-16: 方針転換。
// ニックネーム「kaimu」で顔出し・本格的に出演する方針に変更。
// 本名・店名は引き続き出さない。屋号「鮨遊穂編集室」はニックネームと併記する形で残す。
// 2026-12-09: ブランドを「鮨道 SUSHIDO」から「鮨遊穂 YUHO SUSHI」に改名（将来の実店舗名と揃える方針）。
//
// 残りのTODO:
// - qualifications: 資格（調理師免許・ふぐ調理師 等）があれば
// - failureStory: 「大きな失敗はない」とのことなので空欄のまま。思い出したら追加可
// 2026-09-21: avatarImage・xUrl を設定済み（@wyp42、public/images/kaimu-avatar.jpg）。

export const author = {
  name: 'kaimu',
  penName: true,
  showsFace: true, // 2026-09-16: 顔出しで出演する方針
  workshopName: '鮨遊穂編集室',
  jobTitle: '寿司職人',
  experienceYears: 5 as number | null,
  style: '江戸前、カウンター8席' as string | null,
  region: '都内' as string | null,
  overseasExperience: null as string | null, // 海外経験なし
  qualifications: [] as string[], // TODO
  failureStory: null as string | null, // 「大きな失敗はない」とのこと
  bioShort:
    '現役の寿司職人「kaimu（かいむ）」。板場での実務を、技術・道具・キャリア・海外・経営の言葉で記録しています。',
  // note.com上で実際に記事を公開しているアカウント（プロフィール名は旧サイト名「寿司職人ナビ」のまま。
  // TODO: 鮨遊穂 YUHO SUSHIブランドに合わせて更新すると導線が綺麗になる）
  noteUrl: 'https://note.com/modern_roses2643' as string | null,
  xUrl: 'https://x.com/wyp42' as string | null,
  avatarImage: '/images/kaimu-avatar.jpg' as string | null,
} as const;
