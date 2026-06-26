import { LegalPage } from "../components/LegalPage";

export const metadata = {
  title: "利用規約 | Juice",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="利用規約"
      title="Juice サービス利用規約"
      sections={[
        ["ご利用について", "本サイトは、Juice の商品情報およびお問い合わせ窓口を提供するためのものです。内容は予告なく変更される場合があります。"],
        ["禁止事項", "本サイトの運営を妨げる行為、虚偽情報の送信、第三者の権利を侵害する行為を禁止します。"],
        ["免責事項", "掲載内容の正確性には配慮していますが、利用により生じた損害について、当社は法令で認められる範囲で責任を負いません。"],
      ]}
    />
  );
}
