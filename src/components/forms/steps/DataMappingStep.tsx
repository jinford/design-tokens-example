import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";
import * as tokens from '@/design-tokens/semantic-tokens';
import type { FormData, DataMappingConfig } from "../SimplifiedFormBuilder";

interface DataMappingStepProps {
  mapping: FormData["mapping"];
  onChange: (mapping: FormData["mapping"]) => void;
  onNext: () => void;
  onPrevious: () => void;
  fields: Array<{id: string; label: string; type: string}>;
}

export function DataMappingStep({
  mapping,
  onChange,
  onNext,
  onPrevious,
  fields,
}: DataMappingStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className={cn("text-2xl font-bold mb-2", tokens.content.text.primary)}>
          データ連携設定
        </h2>
        <p className={tokens.content.text.secondary}>
          フォームで収集したデータをCRMのフィールドにマッピングします。
        </p>
      </div>

      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.id} className="flex items-center gap-4">
            <div className="flex-1">
              <span className={cn("text-sm", tokens.content.text.primary)}>
                {field.label}
              </span>
            </div>
            <select
              className={cn(
                "w-48 px-3 py-2 rounded-lg border",
                tokens.structure.border.input,
                tokens.interactive.form.input,
                "focus:outline-none focus:ring-2 focus:ring-primary"
              )}
              value={mapping[field.id]?.fieldName || ""}
              onChange={(e) => {
                onChange({
                  ...mapping,
                  [field.id]: {
                    objectType: "contact",
                    fieldName: e.target.value
                  }
                });
              }}
            >
              <option value="">マッピングなし</option>
              <option value="firstName">名前（姓）</option>
              <option value="lastName">名前（名）</option>
              <option value="email">メールアドレス</option>
              <option value="phone">電話番号</option>
              <option value="company">会社名</option>
            </select>
          </div>
        ))}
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