import { useState, useEffect } from "react";
import {
  Plus,
  Settings2,
  Trash2,
  Type,
  Mail,
  AlignLeft,
  ListOrdered,
  CircleDot,
  CheckSquare,
  Calendar,
  Upload,
  GripVertical,
  MoreVertical,
} from "lucide-react";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { cn } from "@/lib/utils";
import * as tokens from '@/design-tokens/semantic-tokens';
import { useFormBuilderStore } from "@/contexts/BuilderStoreContext";
import { entityToFieldData, type FormFieldData } from "@/form-builder";
import { BuilderEntityAttributes, BuilderEntities, BuilderEntity } from "@coltorapps/builder-react";
import { DndContainer, DndItem } from "@/form-builder/builder/dnd";
import { entitiesComponents, entitiesAttributesComponents } from "@/form-builder";

type FieldType = 'text' | 'email' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date' | 'file';

interface FieldSettingsStepProps {
  onNext: () => void;
  onPrevious: () => void;
}

const fieldTypes = [
  { type: "text", label: "テキスト", icon: Type },
  { type: "email", label: "メール", icon: Mail },
  { type: "textarea", label: "長文テキスト", icon: AlignLeft },
  { type: "select", label: "選択肢（ドロップダウン）", icon: ListOrdered },
  { type: "radio", label: "選択肢（ラジオ）", icon: CircleDot },
  { type: "checkbox", label: "選択肢（チェック）", icon: CheckSquare },
] as const;

const commonFields = [
  { label: "お名前", type: "text" },
  { label: "メール", type: "email" },
  { label: "電話番号", type: "text" },
  { label: "住所", type: "text" },
  { label: "会社名", type: "text" },
  { label: "件名", type: "text" },
] as const;

export function FieldSettingsStep({
  onNext,
  onPrevious,
}: FieldSettingsStepProps) {
  const [isAddPopoverOpen, setIsAddPopoverOpen] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);
  
  const builderStore = useFormBuilderStore();
  const [builderData, setBuilderData] = useState(() => builderStore.getData());
  
  useEffect(() => {
    const unsubscribe = builderStore.subscribe((data) => {
      setBuilderData(data);
    });
    return unsubscribe;
  }, [builderStore]);
  
  const fields: FormFieldData[] = builderData.schema.root.map(entityId => {
    const entity = builderData.schema.entities[entityId];
    return entityToFieldData(entityId, entity);
  });

  const handleAddField = (type: FieldType, label: string) => {
    builderStore.addEntity({
      type: type as any,
      attributes: {
        label,
        required: type === "text" || type === "email",
        ...(type === "select" || type === "radio" || type === "checkbox" ? {
          options: ["選択肢1", "選択肢2", "選択肢3"]
        } : {}),
        ...(type === "text" || type === "email" || type === "textarea" ? {
          placeholder: ""
        } : {}),
      },
    });
    
    setIsAddPopoverOpen(false);
    setTimeout(() => {
      const newData = builderStore.getData();
      const lastEntityId = newData.schema.root[newData.schema.root.length - 1];
      setEditingField(lastEntityId);
    }, 0);
  };

  const handleDeleteField = (id: string) => {
    builderStore.deleteEntity(id);
  };

  const canProceed = fields.length > 0;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 space-y-6">
        <div>
          <h2 className={cn("text-2xl font-semibold mb-2", tokens.content.text.primary)}>
            入力項目の設定
          </h2>
          <p className={cn("text-sm", tokens.content.text.secondary)}>
            フォームに必要な入力項目を追加し、順番を整理してください
          </p>
        </div>

        <div className="space-y-3">
          {fields.length > 0 && (
            <DndContainer
              builderStore={builderStore}
              dragOverlay={({ draggingId }) =>
                draggingId ? (
                  <BuilderEntity
                    entityId={draggingId}
                    builderStore={builderStore}
                    components={entitiesComponents}
                  >
                    {(props) => {
                      const field = entityToFieldData(props.entity.id, props.entity);
                      const fieldTypeInfo = fieldTypes.find(ft => ft.type === field.type);
                      const FieldIcon = fieldTypeInfo?.icon || Type;
                      
                      return (
                        <Card className="opacity-75">
                          <div className="flex items-center p-4">
                            <GripVertical className="w-4 h-4 text-gray-400 mr-3" />
                            <FieldIcon className="w-4 h-4 text-gray-600 mr-3" />
                            <div className="flex-1">
                              <span className="text-sm font-medium">{field.label}</span>
                            </div>
                          </div>
                        </Card>
                      );
                    }}
                  </BuilderEntity>
                ) : null
              }
            >
              {({ draggingId }) => (
                <div className="space-y-2">
                  <BuilderEntities
                    builderStore={builderStore}
                    components={entitiesComponents}
                  >
                    {(props) => {
                      const field = entityToFieldData(props.entity.id, props.entity);
                      const fieldTypeInfo = fieldTypes.find(ft => ft.type === field.type);
                      const FieldIcon = fieldTypeInfo?.icon || Type;
                      const isDragging = draggingId === props.entity.id;
                      
                      return (
                        <DndItem id={props.entity.id}>
                          <Card className={cn(
                            "transition-all duration-200",
                            isDragging ? "opacity-40" : "hover:shadow-md"
                          )}>
                            <div className="flex items-center p-4">
                              <GripVertical className="w-4 h-4 text-gray-400 mr-3 cursor-move" />
                              
                              <div className="p-2 bg-gray-50 rounded mr-3">
                                <FieldIcon className="w-4 h-4 text-gray-600" />
                              </div>

                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className={cn("text-sm font-medium", tokens.content.text.primary)}>
                                    {field.label}
                                  </span>
                                  {field.required && (
                                    <Badge intent="primary" size="small">
                                      必須
                                    </Badge>
                                  )}
                                </div>
                                <div className={cn("text-xs", tokens.content.text.secondary)}>
                                  {fieldTypeInfo?.label}
                                  {(field.type === 'select' || field.type === 'radio' || field.type === 'checkbox') && (
                                    <span className="ml-2">
                                      {field.options?.length || 0}個の選択肢
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <Button
                                  intent="outline"
                                  size="small"
                                  onClick={() => setEditingField(field.id)}
                                >
                                  <Settings2 className="w-4 h-4" />
                                </Button>
                                <Button
                                  intent="outline"
                                  size="small"
                                  onClick={() => handleDeleteField(field.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </Card>
                        </DndItem>
                      );
                    }}
                  </BuilderEntities>
                </div>
              )}
            </DndContainer>
          )}

          {fields.length === 0 && (
            <div className={cn(
              "flex flex-col items-center justify-center py-12 border-2 border-dashed rounded-lg",
              tokens.structure.border.subtle
            )}>
              <Type className="w-12 h-12 text-gray-400 mb-4" />
              <p className={cn("text-sm mb-4", tokens.content.text.secondary)}>
                まだフィールドが追加されていません
              </p>
              <Button intent="outline" size="small" onClick={() => setIsAddPopoverOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                最初のフィールドを追加
              </Button>
            </div>
          )}

          {fields.length > 0 && (
            <Button
              intent="outline"
              className="w-full"
              onClick={() => setIsAddPopoverOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              フィールドを追加
            </Button>
          )}
        </div>

        {/* 簡易的な追加ダイアログ */}
        {isAddPopoverOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-[500px] max-h-[600px] overflow-y-auto">
              <div className="p-6">
                <h3 className={cn("text-lg font-medium mb-4", tokens.content.text.primary)}>
                  フィールドタイプを選択
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <p className={cn("text-sm font-medium mb-2", tokens.content.text.secondary)}>
                      よく使う項目
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {commonFields.map((field) => (
                        <Button
                          key={field.label}
                          intent="outline"
                          size="small"
                          onClick={() => {
                            handleAddField(field.type as FieldType, field.label);
                            setIsAddPopoverOpen(false);
                          }}
                        >
                          {field.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className={cn("text-sm font-medium mb-2", tokens.content.text.secondary)}>
                      フィールドタイプ
                    </p>
                    <div className="space-y-1">
                      {fieldTypes.map((fieldType) => (
                        <Button
                          key={fieldType.type}
                          intent="outline"
                          size="small"
                          className="w-full justify-start"
                          onClick={() => {
                            handleAddField(fieldType.type as FieldType, fieldType.label);
                            setIsAddPopoverOpen(false);
                          }}
                        >
                          <fieldType.icon className="w-4 h-4 mr-2" />
                          {fieldType.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <Button intent="outline" onClick={() => setIsAddPopoverOpen(false)}>
                    キャンセル
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* 編集ダイアログ */}
        {editingField && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-[500px] max-h-[600px] overflow-y-auto">
              <div className="p-6">
                <h3 className={cn("text-lg font-medium mb-4", tokens.content.text.primary)}>
                  フィールドの編集
                </h3>
                <div className="space-y-4">
                  <BuilderEntityAttributes
                    entityId={editingField}
                    builderStore={builderStore}
                    components={entitiesAttributesComponents}
                  />
                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      intent="outline"
                      size="small"
                      onClick={() => setEditingField(null)}
                    >
                      閉じる
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      <div className="flex justify-between pt-6">
        <Button intent="outline" onClick={onPrevious}>
          ← 戻る
        </Button>
        <Button intent="primary" onClick={onNext} disabled={!canProceed}>
          次へ →
        </Button>
      </div>
    </div>
  );
}