import { Input } from "@/components/common/Input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";
import * as tokens from '@/design-tokens/semantic-tokens';
import type { FormData } from "../SimplifiedFormBuilder";

interface BasicInfoStepProps {
  data: FormData["basic"];
  onChange: (data: FormData["basic"]) => void;
  onNext: () => void;
}

const categories = [
  "資料DL",
  "お問い合わせ",
  "セミナー申込",
  "アカウント登録",
  "導入診断",
  "その他",
];

export function BasicInfoStep({ data, onChange, onNext }: BasicInfoStepProps) {
  const handleChange = (field: keyof FormData["basic"], value: string) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const canProceed = data.name.trim() !== "";

  return (
    <div className="space-y-6">
      <div>
        <h2 className={cn("text-2xl font-bold mb-2", tokens.content.text.primary)}>
          フォーム情報
        </h2>
        <p className={tokens.content.text.secondary}>
          フォームの基本的な情報を設定してください。
        </p>
      </div>

      <div className="space-y-4">
        {/* フォームタイトル */}
        <div className="space-y-2">
          <label htmlFor="name" className={cn("block text-sm font-medium", tokens.content.text.primary)}>
            フォームタイトル <span className="text-red-500">*</span>
          </label>
          <Input
            id="name"
            value={data.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="例：お問い合わせフォーム"
            className="w-full"
          />
          <p className={cn("text-xs", tokens.content.text.secondary)}>
            フォームの上部に表示され、管理画面でも使用されます
          </p>
        </div>

        {/* 説明文 */}
        <div className="space-y-2">
          <label htmlFor="description" className={cn("block text-sm font-medium", tokens.content.text.primary)}>
            説明文
            <span className={cn("text-sm ml-2", tokens.content.text.secondary)}>（任意）</span>
          </label>
          <textarea
            id="description"
            value={data.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="例：お問い合わせはこちらのフォームからお願いします"
            className={cn(
              "w-full min-h-[80px] px-3 py-2 rounded-lg border resize-none",
              tokens.structure.border.input,
              tokens.interactive.form.input,
              "focus:outline-none focus:ring-2 focus:ring-primary"
            )}
          />
          <p className={cn("text-xs", tokens.content.text.secondary)}>
            フォーム名の下に表示される説明文です
          </p>
        </div>

        {/* カテゴリー */}
        <div className="space-y-2">
          <label htmlFor="category" className={cn("block text-sm font-medium", tokens.content.text.primary)}>
            カテゴリー
          </label>
          <select
            id="category"
            value={data.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className={cn(
              "w-full px-3 py-2 rounded-lg border",
              tokens.structure.border.input,
              tokens.interactive.form.input,
              "focus:outline-none focus:ring-2 focus:ring-primary"
            )}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <p className={cn("text-xs", tokens.content.text.secondary)}>
            フォームの分類を設定します
          </p>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <Button onClick={onNext} disabled={!canProceed} intent="primary">
          次へ →
        </Button>
      </div>
    </div>
  );
}