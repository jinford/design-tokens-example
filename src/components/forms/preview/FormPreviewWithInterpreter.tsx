import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { cn } from "@/lib/utils";
import * as tokens from '@/design-tokens/semantic-tokens';
import { useFormBuilderStore } from "@/contexts/BuilderStoreContext";
import { entityToFieldData } from "@/form-builder";
import type { FormData } from "../SimplifiedFormBuilder";
import { Check } from "lucide-react";

interface FormPreviewWithInterpreterProps {
  formData: FormData;
  previewMode: 'form' | 'success';
}

export function FormPreviewWithInterpreter({
  formData,
  previewMode,
}: FormPreviewWithInterpreterProps) {
  const builderStore = useFormBuilderStore();
  const builderData = builderStore.getData();
  
  const fields = builderData.schema.root.map(entityId => {
    const entity = builderData.schema.entities[entityId];
    return entityToFieldData(entityId, entity);
  });

  if (previewMode === 'success') {
    return (
      <Card>
        <div className="p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className={cn("text-xl font-bold mb-2", tokens.content.text.primary)}>
              送信完了
            </h2>
            <p className={cn("text-sm", tokens.content.text.secondary)}>
              {formData.thanks.message}
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="p-6">
        <h2 className={cn("text-xl font-bold mb-2", tokens.content.text.primary)}>
          {formData.basic.name || "フォームプレビュー"}
        </h2>
        {formData.basic.description && (
          <p className={cn("text-sm mb-6", tokens.content.text.secondary)}>
            {formData.basic.description}
          </p>
        )}

        <div className="space-y-4">
          {fields.map((field) => (
            <div key={field.id}>
              <label className={cn("block text-sm font-medium mb-1", tokens.content.text.primary)}>
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              
              {field.type === 'textarea' ? (
                <textarea
                  placeholder={field.placeholder}
                  rows={3}
                  className={cn(
                    "w-full px-3 py-2 rounded-lg border resize-none",
                    tokens.structure.border.input,
                    tokens.interactive.form.input
                  )}
                />
              ) : field.type === 'select' ? (
                <select
                  className={cn(
                    "w-full px-3 py-2 rounded-lg border",
                    tokens.structure.border.input,
                    tokens.interactive.form.input
                  )}
                >
                  <option value="">選択してください</option>
                  {field.options?.map((option, i) => (
                    <option key={i} value={option}>{option}</option>
                  ))}
                </select>
              ) : field.type === 'radio' ? (
                <div className="space-y-2">
                  {field.options?.map((option, i) => (
                    <label key={i} className="flex items-center gap-2">
                      <input type="radio" name={field.id} />
                      <span className="text-sm">{option}</span>
                    </label>
                  ))}
                </div>
              ) : field.type === 'checkbox' ? (
                <div className="space-y-2">
                  {field.options?.map((option, i) => (
                    <label key={i} className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span className="text-sm">{option}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <Input
                  type={field.type === 'email' ? 'email' : 'text'}
                  placeholder={field.placeholder}
                  className="w-full"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Button 
            intent="primary" 
            className="w-full"
            style={{
              backgroundColor: formData.design.themeColor,
              borderRadius: formData.design.buttonStyle === 'square' ? '4px' :
                           formData.design.buttonStyle === 'pill' ? '9999px' : '8px'
            }}
          >
            送信
          </Button>
        </div>
      </div>
    </Card>
  );
}