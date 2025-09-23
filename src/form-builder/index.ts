// Builder定義のエクスポート
export { formBuilder } from "./builder/definition";

// 型のエクスポート
import type { Schema, SchemaEntity } from "@coltorapps/builder";
import { formBuilder } from "./builder/definition";

export type FormBuilderType = typeof formBuilder;
export type FormBuilderSchema = Schema<FormBuilderType>;
export type FormBuilderEntity = SchemaEntity<FormBuilderType>;

// UIコンポーネント用のシンプルな型（Discriminated Union）
export type FormFieldData = 
  | TextFieldData
  | EmailFieldData
  | TextareaFieldData
  | SelectFieldData
  | RadioFieldData
  | CheckboxFieldData;

export interface TextFieldData {
  id: string;
  type: 'text';
  label: string;
  required: boolean;
  placeholder?: string;
}

export interface EmailFieldData {
  id: string;
  type: 'email';
  label: string;
  required: boolean;
  placeholder?: string;
}

export interface TextareaFieldData {
  id: string;
  type: 'textarea';
  label: string;
  required: boolean;
  placeholder?: string;
}

export interface SelectFieldData {
  id: string;
  type: 'select';
  label: string;
  required: boolean;
  options: string[];
}

export interface RadioFieldData {
  id: string;
  type: 'radio';
  label: string;
  required: boolean;
  options: string[];
}

export interface CheckboxFieldData {
  id: string;
  type: 'checkbox';
  label: string;
  required: boolean;
}

// 変換ユーティリティ関数
export function entityToFieldData(entityId: string, entity: FormBuilderEntity): FormFieldData {
  const baseData = {
    id: entityId,
    type: entity.type,
    label: entity.attributes.label,
    required: entity.attributes.required || false,
  };

  switch (entity.type) {
    case 'text':
      return {
        ...baseData,
        type: 'text',
        placeholder: 'placeholder' in entity.attributes ? entity.attributes.placeholder : undefined,
      } as TextFieldData;
      
    case 'email':
      return {
        ...baseData,
        type: 'email',
        placeholder: 'placeholder' in entity.attributes ? entity.attributes.placeholder : undefined,
      } as EmailFieldData;
      
    case 'textarea':
      return {
        ...baseData,
        type: 'textarea',
        placeholder: 'placeholder' in entity.attributes ? entity.attributes.placeholder : undefined,
      } as TextareaFieldData;
      
    case 'select':
      return {
        ...baseData,
        type: 'select',
        options: 'options' in entity.attributes && entity.attributes.options ? entity.attributes.options : [],
      } as SelectFieldData;
      
    case 'radio':
      return {
        ...baseData,
        type: 'radio',
        options: 'options' in entity.attributes && entity.attributes.options ? entity.attributes.options : [],
      } as RadioFieldData;
      
    case 'checkbox':
      return {
        ...baseData,
        type: 'checkbox',
      } as CheckboxFieldData;
      
    default:
      // Fallback to text
      return {
        ...baseData,
        type: 'text',
      } as TextFieldData;
  }
}

// スキーマ全体をFormFieldDataの配列に変換
export function schemaToFieldDataArray(schema: FormBuilderSchema): FormFieldData[] {
  return schema.root.map(entityId => {
    const entity = schema.entities[entityId];
    return entityToFieldData(entityId, entity);
  });
}

// Re-export components
export { default as entitiesComponents } from './entities';
export { default as entitiesAttributesComponents } from './attributes';