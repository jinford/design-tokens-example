/**
 * フォームビルダーコンポーネント
 */

import React, { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import {
  Plus,
  Trash2,
  GripVertical,
  Settings,
  Type,
  Mail,
  AlignLeft,
  List,
  Circle,
  CheckSquare,
} from 'lucide-react';
import { 
  formBuilder, 
  type FormBuilderSchema, 
  type FormBuilderEntity,
  schemaToFieldDataArray,
  type FormFieldData
} from '@/form-builder';
import { useBuilderStore } from '@coltorapps/builder-react';
import type { BuilderStore } from '@coltorapps/builder';

interface FormBuilderProps {
  initialSchema?: FormBuilderSchema | null;
  onChange?: (schema: FormBuilderSchema) => void;
  formType?: string;
}

// フィールドタイプの定義
const FIELD_TYPES = [
  { type: 'text', label: 'テキスト', icon: Type },
  { type: 'email', label: 'メール', icon: Mail },
  { type: 'textarea', label: 'テキストエリア', icon: AlignLeft },
  { type: 'select', label: 'セレクトボックス', icon: List },
  { type: 'radio', label: 'ラジオボタン', icon: Circle },
  { type: 'checkbox', label: 'チェックボックス', icon: CheckSquare },
] as const;

export const FormBuilder: React.FC<FormBuilderProps> = ({
  initialSchema,
  onChange,
  formType
}) => {
  // 初期スキーマの設定
  const initialSchemaData = useMemo(() => {
    if (initialSchema) return initialSchema;
    
    // 新規作成時は空のスキーマから開始
    const schema: FormBuilderSchema = { root: [], entities: {} };
    return schema;
  }, [initialSchema]);
  
  // useBuilderStore フックを使用
  const store = useBuilderStore(formBuilder, {
    initialData: {
      schema: initialSchemaData,
    },
  });
  
  const [schema, setSchema] = useState<FormBuilderSchema>(store.getSchema());
  const [selectedField, setSelectedField] = useState<string | null>(null);
  
  // フォームタイプに応じた初期フィールドを追加（初回のみ）
  useEffect(() => {
    if (!initialSchema && formType === 'contact' && schema.root.length === 0) {
      store.addEntity({ 
        type: 'text', 
        attributes: { label: 'お名前', required: true, placeholder: '例：山田太郎' } 
      });
      store.addEntity({ 
        type: 'email', 
        attributes: { label: 'メールアドレス', required: true, placeholder: 'example@example.com' } 
      });
      store.addEntity({ 
        type: 'textarea', 
        attributes: { label: 'お問い合わせ内容', required: true, placeholder: 'お問い合わせ内容をご記入ください' } 
      });
    }
  }, []);

  // スキーマの変更を監視
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      const newSchema = store.getSchema();
      setSchema(newSchema);
      onChange?.(newSchema);
    });

    return () => {
      unsubscribe();
    };
  }, [store, onChange]);

  // フィールドを追加
  const handleAddField = (type: string) => {
    const entityId = store.addEntity({
      type: type as any,
      attributes: {
        label: `新しい${FIELD_TYPES.find(f => f.type === type)?.label || 'フィールド'}`,
        required: false,
        ...(type === 'text' || type === 'email' || type === 'textarea' 
          ? { placeholder: '' } 
          : {}),
        ...(type === 'select' || type === 'radio' 
          ? { options: ['オプション1', 'オプション2'] } 
          : {}),
      },
    });

    setSelectedField(entityId);
  };

  // フィールドを削除
  const handleDeleteField = (entityId: string) => {
    store.removeEntity(entityId);
    if (selectedField === entityId) {
      setSelectedField(null);
    }
  };

  // フィールドの属性を更新
  const handleUpdateField = (entityId: string, attribute: string, value: any) => {
    store.setEntityAttribute(entityId, attribute, value);
  };

  const fields = schemaToFieldDataArray(schema);

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* 左側：フィールドツールボックス */}
      <div className="col-span-3">
        <Card>
          <div className={cn("px-4 py-3", tokens.structure.border.section)}>
            <h3 className={cn("font-medium", tokens.content.text.primary)}>
              フィールドタイプ
            </h3>
          </div>
          <div className="p-4 space-y-2">
            {FIELD_TYPES.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                onClick={() => handleAddField(type)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors",
                  "hover:bg-gray-50",
                  tokens.interactive.clickable.subtle
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{label}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* 中央：フォームプレビュー */}
      <div className="col-span-6">
        <Card>
          <div className={cn("px-6 py-4", tokens.structure.border.section)}>
            <h3 className={cn("font-medium", tokens.content.text.primary)}>
              フォームプレビュー
            </h3>
          </div>
          <div className="p-6">
            {fields.length === 0 ? (
              <div className={cn(
                "py-12 text-center rounded-lg border-2 border-dashed",
                tokens.structure.border.muted
              )}>
                <p className={tokens.content.text.secondary}>
                  左側のパネルからフィールドを追加してください
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {fields.map((field) => (
                  <div
                    key={field.id}
                    onClick={() => setSelectedField(field.id)}
                    className={cn(
                      "p-4 rounded-lg border cursor-pointer transition-all",
                      selectedField === field.id 
                        ? cn(tokens.structure.border.primary, "ring-2 ring-primary ring-opacity-20")
                        : tokens.structure.border.subtle,
                      "hover:border-gray-400"
                    )}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <GripVertical className="w-4 h-4 text-gray-400 cursor-move" />
                        <label className={cn("font-medium", tokens.content.text.primary)}>
                          {field.label}
                          {field.required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteField(field.id);
                        }}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Trash2 className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                    {/* フィールドプレビュー */}
                    <FieldPreview field={field} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* 右側：フィールド設定 */}
      <div className="col-span-3">
        {selectedField && (
          <Card>
            <div className={cn("px-4 py-3", tokens.structure.border.section)}>
              <h3 className={cn("font-medium", tokens.content.text.primary)}>
                フィールド設定
              </h3>
            </div>
            <div className="p-4 space-y-4">
              {(() => {
                const field = fields.find(f => f.id === selectedField);
                if (!field) return null;

                return (
                  <>
                    <div>
                      <label className={cn("block text-sm font-medium mb-2", tokens.content.text.primary)}>
                        ラベル
                      </label>
                      <Input
                        value={field.label}
                        onChange={(e) => handleUpdateField(selectedField, 'label', e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) => handleUpdateField(selectedField, 'required', e.target.checked)}
                          className="rounded"
                        />
                        <span className={cn("text-sm", tokens.content.text.primary)}>必須項目</span>
                      </label>
                    </div>

                    {'placeholder' in field && (
                      <div>
                        <label className={cn("block text-sm font-medium mb-2", tokens.content.text.primary)}>
                          プレースホルダー
                        </label>
                        <Input
                          value={field.placeholder || ''}
                          onChange={(e) => handleUpdateField(selectedField, 'placeholder', e.target.value)}
                        />
                      </div>
                    )}

                    {'options' in field && (
                      <div>
                        <label className={cn("block text-sm font-medium mb-2", tokens.content.text.primary)}>
                          選択肢
                        </label>
                        <div className="space-y-2">
                          {field.options.map((option, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <Input
                                value={option}
                                onChange={(e) => {
                                  const newOptions = [...field.options];
                                  newOptions[index] = e.target.value;
                                  handleUpdateField(selectedField, 'options', newOptions);
                                }}
                              />
                              <button
                                onClick={() => {
                                  const newOptions = field.options.filter((_, i) => i !== index);
                                  handleUpdateField(selectedField, 'options', newOptions);
                                }}
                                className="p-1 hover:bg-gray-100 rounded"
                              >
                                <Trash2 className="w-4 h-4 text-gray-400" />
                              </button>
                            </div>
                          ))}
                          <Button
                            intent="outline"
                            size="small"
                            onClick={() => {
                              const newOptions = [...field.options, `オプション${field.options.length + 1}`];
                              handleUpdateField(selectedField, 'options', newOptions);
                            }}
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            選択肢を追加
                          </Button>
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

// フィールドプレビューコンポーネント
const FieldPreview: React.FC<{ field: FormFieldData }> = ({ field }) => {
  switch (field.type) {
    case 'text':
    case 'email':
      return (
        <Input
          type={field.type}
          placeholder={field.placeholder}
          disabled
        />
      );
      
    case 'textarea':
      return (
        <textarea
          placeholder={field.placeholder}
          rows={3}
          disabled
          className={cn(
            "w-full px-3 py-2 rounded-lg border resize-none",
            tokens.structure.border.input,
            "bg-gray-50"
          )}
        />
      );
      
    case 'select':
      return (
        <select
          disabled
          className={cn(
            "w-full px-3 py-2 rounded-lg border",
            tokens.structure.border.input,
            "bg-gray-50"
          )}
        >
          <option>選択してください</option>
          {field.options.map((option, i) => (
            <option key={i}>{option}</option>
          ))}
        </select>
      );
      
    case 'radio':
      return (
        <div className="space-y-2">
          {field.options.map((option, i) => (
            <label key={i} className="flex items-center gap-2">
              <input type="radio" disabled />
              <span className={tokens.content.text.primary}>{option}</span>
            </label>
          ))}
        </div>
      );
      
    case 'checkbox':
      return (
        <label className="flex items-center gap-2">
          <input type="checkbox" disabled />
          <span className={tokens.content.text.primary}>同意する</span>
        </label>
      );
      
    default:
      return null;
  }
};