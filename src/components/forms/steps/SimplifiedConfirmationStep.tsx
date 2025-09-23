import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { cn } from "@/lib/utils";
import * as tokens from '@/design-tokens/semantic-tokens';
import type { FormData } from "../SimplifiedFormBuilder";

interface ConfirmationStepProps {
  formData: FormData;
  onNext: () => void;
  onPrevious: () => void;
}

export function ConfirmationStep({
  formData,
  onNext,
  onPrevious,
}: ConfirmationStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className={cn("text-2xl font-bold mb-2", tokens.content.text.primary)}>
          設定の確認
        </h2>
        <p className={tokens.content.text.secondary}>
          フォームの設定内容を確認してください。
        </p>
      </div>

      <div className="space-y-4">
        <Card>
          <div className="p-4">
            <h3 className={cn("text-lg font-medium mb-3", tokens.content.text.primary)}>
              基本情報
            </h3>
            <dl className="space-y-2">
              <div className="flex">
                <dt className={cn("w-32 text-sm", tokens.content.text.secondary)}>
                  フォーム名:
                </dt>
                <dd className={cn("text-sm", tokens.content.text.primary)}>
                  {formData.basic.name}
                </dd>
              </div>
              <div className="flex">
                <dt className={cn("w-32 text-sm", tokens.content.text.secondary)}>
                  カテゴリー:
                </dt>
                <dd className={cn("text-sm", tokens.content.text.primary)}>
                  {formData.basic.category}
                </dd>
              </div>
              {formData.basic.description && (
                <div className="flex">
                  <dt className={cn("w-32 text-sm", tokens.content.text.secondary)}>
                    説明:
                  </dt>
                  <dd className={cn("text-sm", tokens.content.text.primary)}>
                    {formData.basic.description}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <h3 className={cn("text-lg font-medium mb-3", tokens.content.text.primary)}>
              デザイン設定
            </h3>
            <dl className="space-y-2">
              <div className="flex items-center">
                <dt className={cn("w-32 text-sm", tokens.content.text.secondary)}>
                  テーマカラー:
                </dt>
                <dd>
                  <div 
                    className="w-8 h-8 rounded border"
                    style={{ backgroundColor: formData.design.themeColor }}
                  />
                </dd>
              </div>
              <div className="flex">
                <dt className={cn("w-32 text-sm", tokens.content.text.secondary)}>
                  ボタンスタイル:
                </dt>
                <dd className={cn("text-sm", tokens.content.text.primary)}>
                  {formData.design.buttonStyle === "rounded" ? "角丸" : 
                   formData.design.buttonStyle === "square" ? "四角" : "ピル型"}
                </dd>
              </div>
              <div className="flex">
                <dt className={cn("w-32 text-sm", tokens.content.text.secondary)}>
                  テーマ:
                </dt>
                <dd className={cn("text-sm", tokens.content.text.primary)}>
                  {formData.design.theme === "light" ? "ライト" : "ダーク"}
                </dd>
              </div>
            </dl>
          </div>
        </Card>
      </div>

      <div className="flex justify-between pt-6">
        <Button intent="outline" onClick={onPrevious}>
          ← 戻る
        </Button>
        <Button intent="primary" onClick={onNext}>
          フォームを作成
        </Button>
      </div>
    </div>
  );
}