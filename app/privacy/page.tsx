import { LegalPage } from "../components/LegalPage";

export const metadata = {
  title: "プライバシーポリシー | Juice",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="プライバシーポリシー"
      title="個人情報の取り扱いについて"
      sections={[
        ["取得する情報", "お問い合わせ時に、お名前、メールアドレス、メッセージ内容など必要な情報を取得する場合があります。"],
        ["利用目的", "取得した情報は、お問い合わせへの回答、商品やサービスの改善、必要な連絡のために利用します。"],
        ["管理", "個人情報は適切に管理し、法令に基づく場合を除き、ご本人の同意なく第三者へ提供しません。"],
      ]}
    />
  );
}
