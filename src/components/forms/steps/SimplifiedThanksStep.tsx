import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";
import * as tokens from '@/design-tokens/semantic-tokens';
import type { FormData } from "../SimplifiedFormBuilder";

interface ThanksStepProps {
  data: FormData["thanks"];
  onChange: (data: FormData["thanks"]) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function ThanksStep({
  data,
  onChange,
  onNext,
  onPrevious,
}: ThanksStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className={cn("text-2xl font-bold mb-2", tokens.content.text.primary)}>
          サンクスページ設定
        </h2>
        <p className={tokens.content.text.secondary}>
          フォーム送信後に表示するメッセージを設定します。
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className={cn("block text-sm font-medium", tokens.content.text.primary)}>
            サンクスメッセージ
          </label>
          <textarea
            value={data.message}
            onChange={(e) => onChange({ ...data, message: e.target.value })}
            placeholder="ご送信ありがとうございました。担当者より折り返しご連絡いたします。"
            rows={5}
            className={cn(
              "w-full px-3 py-2 rounded-lg border resize-none",
              tokens.structure.border.input,
              tokens.interactive.form.input,
              "focus:outline-none focus:ring-2 focus:ring-primary"
            )}
          />
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button intent="outline" onClick={onPrevious}>
          ← 戻る
        </Button>
        <Button intent="primary" onClick={onNext}>
          次へ →
        </Button>
      </div>
    </div>
  );
}