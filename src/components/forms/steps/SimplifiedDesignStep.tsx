import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";
import * as tokens from '@/design-tokens/semantic-tokens';
import type { FormData } from "../SimplifiedFormBuilder";

interface DesignStepProps {
  data: FormData["design"];
  onChange: (data: FormData["design"]) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function DesignStep({
  data,
  onChange,
  onNext,
  onPrevious,
}: DesignStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className={cn("text-2xl font-bold mb-2", tokens.content.text.primary)}>
          デザイン設定
        </h2>
        <p className={tokens.content.text.secondary}>
          フォームの見た目をカスタマイズします。
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className={cn("block text-sm font-medium", tokens.content.text.primary)}>
            テーマカラー
          </label>
          <input
            type="color"
            value={data.themeColor}
            onChange={(e) => onChange({ ...data, themeColor: e.target.value })}
            className="w-20 h-10 rounded border cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <label className={cn("block text-sm font-medium", tokens.content.text.primary)}>
            ボタンスタイル
          </label>
          <select
            value={data.buttonStyle}
            onChange={(e) => onChange({ ...data, buttonStyle: e.target.value as "rounded" | "square" | "pill" })}
            className={cn(
              "w-full px-3 py-2 rounded-lg border",
              tokens.structure.border.input,
              tokens.interactive.form.input,
              "focus:outline-none focus:ring-2 focus:ring-primary"
            )}
          >
            <option value="rounded">角丸</option>
            <option value="square">四角</option>
            <option value="pill">ピル型</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className={cn("block text-sm font-medium", tokens.content.text.primary)}>
            テーマ
          </label>
          <select
            value={data.theme}
            onChange={(e) => onChange({ ...data, theme: e.target.value as "light" | "dark" })}
            className={cn(
              "w-full px-3 py-2 rounded-lg border",
              tokens.structure.border.input,
              tokens.interactive.form.input,
              "focus:outline-none focus:ring-2 focus:ring-primary"
            )}
          >
            <option value="light">ライト</option>
            <option value="dark">ダーク</option>
          </select>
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