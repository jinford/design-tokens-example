import { useState, useCallback, useEffect } from "react";
import { ChevronRight, Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";
import * as tokens from '@/design-tokens/semantic-tokens';
import { BasicInfoStep } from "./steps/SimplifiedBasicInfoStep";
import { FieldSettingsStep } from "./steps/SimplifiedFieldSettingsStep";
import { DataMappingStep } from "./steps/DataMappingStep";
import { ThanksStep } from "./steps/SimplifiedThanksStep";
import { DesignStep } from "./steps/SimplifiedDesignStep";
import { ConfirmationStep } from "./steps/SimplifiedConfirmationStep";
import { FormPreviewWithInterpreter } from "./preview/FormPreviewWithInterpreter";
import type { FormTemplate } from "./FormCreationStartPage";
import { useBuilderStore } from "@coltorapps/builder-react";
import type { BuilderStore } from "@coltorapps/builder";
import { formBuilder } from "@/form-builder";
import { BuilderStoreContext } from "@/contexts/BuilderStoreContext";

type StepId = "basic" | "fields" | "mapping" | "thanks" | "design" | "confirm" | "complete";

interface SimplifiedFormBuilderProps {
  onBackToLanding?: () => void;
  templateType?: FormTemplate;
  templateCategory?: string;
}

export interface DataMappingConfig {
  objectType: "contact" | "company" | "none";
  fieldName: string;
}

export interface FormData {
  basic: {
    name: string;
    description: string;
    category: string;
  };
  mapping: Record<string, DataMappingConfig>;
  thanks: {
    message: string;
  };
  design: {
    themeColor: string;
    buttonStyle: "rounded" | "square" | "pill";
    theme: "light" | "dark";
  };
}

// テンプレートごとの初期値を定義
const getTemplateDefaults = (templateType?: FormTemplate) => {
  switch (templateType) {
    case "download":
      return {
        name: "資料ダウンロードフォーム",
        description: "資料のダウンロードをご希望の方は、以下の項目をご入力ください。",
        thanksPageTitle: "ダウンロード完了",
        thanksMessage: "資料ダウンロードのお申し込みありがとうございました。2営業日以内に担当者よりご連絡いたします。",
        category: "資料DL",
      };
    case "contact":
      return {
        name: "お問い合わせフォーム",
        description: "お気軽にお問い合わせください。必要事項をご記入の上、送信ボタンを押してください。",
        thanksPageTitle: "送信完了",
        thanksMessage: "お問い合わせありがとうございました。内容を確認後、担当者よりご連絡いたします。",
        category: "お問い合わせ",
      };
    case "event":
      return {
        name: "セミナー申込フォーム",
        description: "セミナーへの参加をご希望の方は、以下の項目をご入力ください。",
        thanksPageTitle: "申込完了",
        thanksMessage: "セミナー申込を受け付けました。当日お会いできることを楽しみにしています。",
        category: "セミナー申込",
      };
    case "registration":
      return {
        name: "アカウント登録フォーム",
        description: "サービスのご利用をご希望の方は、以下の項目をご入力ください。",
        thanksMessage: "アカウント登録ありがとうございました。確認メールをお送りしましたのでご確認ください。",
        category: "アカウント登録",
      };
    case "diagnostic":
      return {
        name: "導入診断フォーム",
        description: "現在の状況を診断し、最適なプランをご提案いたします。以下の項目をご入力ください。",
        thanksMessage: "診断フォームのご回答ありがとうございました。結果とおすすめプランをメールでお送りいたします。",
        category: "導入診断",
      };
    case "other":
      return {
        name: "アンケートフォーム",
        description: "アンケートにご協力ください。貴重なご意見をお聞かせください。",
        thanksMessage: "アンケートへのご協力ありがとうございました。",
        category: "その他",
      };
    default:
      return {
        name: "",
        description: "",
        thanksMessage: "ありがとうございました。内容を確認後、ご連絡いたします。",
        category: "その他",
      };
  }
};

// テンプレート別の初期エンティティをbuilderStoreに追加
const initializeTemplateEntities = (builderStore: BuilderStore<typeof formBuilder>, templateType?: FormTemplate) => {
  switch (templateType) {
    case "download":
      builderStore.addEntity({ type: "text", attributes: { label: "お名前", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "email", attributes: { label: "メールアドレス", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "text", attributes: { label: "会社名", required: false, placeholder: "" } });
      builderStore.addEntity({ type: "text", attributes: { label: "電話番号", required: false, placeholder: "" } });
      builderStore.addEntity({ type: "select", attributes: { label: "業種", required: false, options: ["IT", "製造業", "小売業", "サービス業", "その他"] } });
      break;
    case "contact":
      builderStore.addEntity({ type: "text", attributes: { label: "お名前", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "email", attributes: { label: "メールアドレス", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "text", attributes: { label: "電話番号", required: false, placeholder: "" } });
      builderStore.addEntity({ type: "text", attributes: { label: "件名", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "textarea", attributes: { label: "お問い合わせ内容", required: true, placeholder: "" } });
      break;
    case "event":
      builderStore.addEntity({ type: "text", attributes: { label: "お名前", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "email", attributes: { label: "メールアドレス", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "text", attributes: { label: "会社名", required: false, placeholder: "" } });
      builderStore.addEntity({ type: "select", attributes: { label: "参加人数", required: true, options: ["1名", "2名", "3名", "4名", "5名以上"] } });
      builderStore.addEntity({ type: "textarea", attributes: { label: "ご質問・ご要望", required: false, placeholder: "" } });
      break;
    case "registration":
      builderStore.addEntity({ type: "text", attributes: { label: "お名前", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "email", attributes: { label: "メールアドレス", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "text", attributes: { label: "会社名", required: false, placeholder: "" } });
      builderStore.addEntity({ type: "text", attributes: { label: "電話番号", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "select", attributes: { label: "利用予定", required: true, options: ["個人利用", "チーム利用", "企業利用"] } });
      break;
    case "diagnostic":
      builderStore.addEntity({ type: "text", attributes: { label: "お名前", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "email", attributes: { label: "メールアドレス", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "text", attributes: { label: "会社名", required: false, placeholder: "" } });
      builderStore.addEntity({ type: "select", attributes: { label: "従業員数", required: true, options: ["1-10名", "11-50名", "51-100名", "101-500名", "500名以上"] } });
      builderStore.addEntity({ type: "checkbox", attributes: { label: "現在の課題", required: true, options: ["効率化", "コスト削減", "品質向上", "データ活用", "その他"] } });
      builderStore.addEntity({ type: "textarea", attributes: { label: "具体的な要望", required: false, placeholder: "" } });
      break;
    case "other":
      builderStore.addEntity({ type: "text", attributes: { label: "お名前", required: false, placeholder: "" } });
      builderStore.addEntity({ type: "email", attributes: { label: "メールアドレス", required: true, placeholder: "" } });
      builderStore.addEntity({ type: "radio", attributes: { label: "満足度", required: true, options: ["とても満足", "満足", "普通", "不満", "とても不満"] } });
      builderStore.addEntity({ type: "checkbox", attributes: { label: "改善してほしい点", required: false, options: ["使いやすさ", "機能", "デザイン", "速度", "サポート"] } });
      builderStore.addEntity({ type: "textarea", attributes: { label: "ご意見・ご感想", required: false, placeholder: "" } });
      break;
    default:
      break;
  }
};

export function SimplifiedFormBuilder({
  onBackToLanding,
  templateType,
  templateCategory = "お問い合わせ",
}: SimplifiedFormBuilderProps) {
  const [currentStep, setCurrentStep] = useState<StepId>("basic");
  const [previewMode, setPreviewMode] = useState<'form' | 'success'>('form');
  
  // グローバルなBuilder Storeを初期化
  const builderStore = useBuilderStore(formBuilder, {
    initialData: {
      schema: { root: [], entities: {} },
    },
  });
  
  // builderStoreの変更を監視してfieldsを取得
  const [currentFields, setCurrentFields] = useState<Array<{id: string; label: string; type: string}>>([]);
  
  useEffect(() => {
    const updateFields = () => {
      const storeData = builderStore.getData();
      const fields = storeData.schema.root.map(fieldId => {
        const entity = storeData.schema.entities[fieldId];
        return {
          id: fieldId,
          label: entity.attributes.label,
          type: entity.type
        };
      });
      setCurrentFields(fields);
    };
    
    // 初期設定
    updateFields();
    
    // store変更の監視
    const unsubscribe = builderStore.subscribe(() => {
      updateFields();
    });
    
    return unsubscribe;
  }, [builderStore]);
  
  // テンプレートに基づいた初期値を設定
  const templateDefaults = getTemplateDefaults(templateType);
  
  const [formData, setFormData] = useState<FormData>({
    basic: {
      name: templateDefaults.name,
      description: templateDefaults.description,
      category: templateDefaults.category || templateCategory,
    },
    mapping: {},
    thanks: {
      message: templateDefaults.thanksMessage,
    },
    design: {
      themeColor: "#3B82F6",
      buttonStyle: "rounded",
      theme: "light",
    },
  });

  // 初回マウント時のみbuilderStoreを初期化
  useEffect(() => {
    // 既存のエンティティをクリア
    const currentData = builderStore.getData();
    currentData.schema.root.forEach(id => {
      builderStore.deleteEntity(id);
    });
    
    // テンプレートに基づいてエンティティを追加
    initializeTemplateEntities(builderStore, templateType);
  }, [builderStore, templateType]);

  // ステップに応じてプレビューモードを自動切り替え
  useEffect(() => {
    if (currentStep === "thanks") {
      setPreviewMode('success');
    } else {
      setPreviewMode('form');
    }
  }, [currentStep]);

  const handleBasicInfoChange = useCallback((data: FormData["basic"]) => {
    setFormData((prev) => ({ ...prev, basic: data }));
  }, []);

  const handleDesignChange = useCallback((design: FormData["design"]) => {
    setFormData((prev) => ({ ...prev, design }));
  }, []);

  const handleMappingChange = useCallback((mapping: FormData["mapping"]) => {
    setFormData((prev) => ({ ...prev, mapping }));
  }, []);
  
  const handleThanksChange = useCallback((thanks: FormData["thanks"]) => {
    setFormData((prev) => ({ ...prev, thanks }));
  }, []);

  const goToNextStep = useCallback(() => {
    switch (currentStep) {
      case "basic":
        setCurrentStep("fields");
        break;
      case "fields":
        setCurrentStep("mapping");
        break;
      case "mapping":
        setCurrentStep("thanks");
        break;
      case "thanks":
        setCurrentStep("design");
        break;
      case "design":
        setCurrentStep("confirm");
        break;
      case "confirm":
        setCurrentStep("complete");
        break;
    }
  }, [currentStep]);

  const goToPreviousStep = useCallback(() => {
    switch (currentStep) {
      case "fields":
        setCurrentStep("basic");
        break;
      case "mapping":
        setCurrentStep("fields");
        break;
      case "thanks":
        setCurrentStep("mapping");
        break;
      case "design":
        setCurrentStep("thanks");
        break;
      case "confirm":
        setCurrentStep("design");
        break;
    }
  }, [currentStep]);

  const handleComplete = useCallback(() => {
    setCurrentStep("complete");
  }, []);

  if (currentStep === "complete") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <div className="max-w-md w-full p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h1 className={cn("text-2xl font-bold mb-2", tokens.content.text.primary)}>
              フォームができました
            </h1>
            <p className={cn("mb-6", tokens.content.text.secondary)}>
              フォームが正常に作成されました。
            </p>
            <div className={cn("bg-white p-4 rounded-lg border mb-6", tokens.structure.border.subtle)}>
              <p className={cn("text-sm mb-2", tokens.content.text.secondary)}>埋め込みコード：</p>
              <div className={cn("bg-gray-50 p-3 rounded border font-mono text-xs", tokens.structure.border.subtle)}>
                {`<iframe src="${window.location.origin}/form/${Math.random().toString(36).substr(2, 9)}" width="100%" height="600"></iframe>`}
              </div>
              <Button intent="outline" size="small" className="mt-2">
                コピー
              </Button>
            </div>
            <div className="flex gap-4">
              <Button intent="outline" className="flex-1" onClick={onBackToLanding}>
                新しいフォームを作る
              </Button>
              <Button intent="primary" className="flex-1">フォーム一覧</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <BuilderStoreContext.Provider value={builderStore}>
      <div className="space-y-6">
        {/* ページヘッダー */}
        <div className="flex items-center gap-4">
          <Button
            intent="outline"
            size="small"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-font-default leading-tight">
              フォーム作成
            </h1>
            <p className={cn("text-sm mt-1", tokens.content.text.secondary)}>
              {formData.basic.name || "新規フォーム"}を設定中
            </p>
          </div>
        </div>

        {/* ステップナビゲーション */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentStep("basic")}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className={cn(
                  "w-2 h-2 rounded-full transition-colors",
                  currentStep === "basic" ? "bg-primary" : "bg-gray-400"
                )} />
                <span className={cn(
                  "text-sm",
                  currentStep === "basic" ? "text-gray-900 font-medium" : "text-gray-500"
                )}>
                  フォーム情報
                </span>
              </button>
              <ChevronRight className={cn("w-4 h-4", tokens.content.icon.muted)} />
              <button
                onClick={() => setCurrentStep("fields")}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className={cn(
                  "w-2 h-2 rounded-full transition-colors",
                  currentStep === "fields" ? "bg-primary" : "bg-gray-400"
                )} />
                <span className={cn(
                  "text-sm",
                  currentStep === "fields" ? "text-gray-900 font-medium" : "text-gray-500"
                )}>
                  入力項目
                </span>
              </button>
              <ChevronRight className={cn("w-4 h-4", tokens.content.icon.muted)} />
              <button
                onClick={() => setCurrentStep("mapping")}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className={cn(
                  "w-2 h-2 rounded-full transition-colors",
                  currentStep === "mapping" ? "bg-primary" : "bg-gray-400"
                )} />
                <span className={cn(
                  "text-sm",
                  currentStep === "mapping" ? "text-gray-900 font-medium" : "text-gray-500"
                )}>
                  データ連携
                </span>
              </button>
              <ChevronRight className={cn("w-4 h-4", tokens.content.icon.muted)} />
              <button
                onClick={() => setCurrentStep("thanks")}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className={cn(
                  "w-2 h-2 rounded-full transition-colors",
                  currentStep === "thanks" ? "bg-primary" : "bg-gray-400"
                )} />
                <span className={cn(
                  "text-sm",
                  currentStep === "thanks" ? "text-gray-900 font-medium" : "text-gray-500"
                )}>
                  サンクスページ設定
                </span>
              </button>
              <ChevronRight className={cn("w-4 h-4", tokens.content.icon.muted)} />
              <button
                onClick={() => setCurrentStep("design")}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className={cn(
                  "w-2 h-2 rounded-full transition-colors",
                  currentStep === "design" ? "bg-primary" : "bg-gray-400"
                )} />
                <span className={cn(
                  "text-sm",
                  currentStep === "design" ? "text-gray-900 font-medium" : "text-gray-500"
                )}>
                  デザイン
                </span>
              </button>
              <ChevronRight className={cn("w-4 h-4", tokens.content.icon.muted)} />
              <button
                onClick={() => setCurrentStep("confirm")}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className={cn(
                  "w-2 h-2 rounded-full transition-colors",
                  currentStep === "confirm" ? "bg-primary" : "bg-gray-400"
                )} />
                <span className={cn(
                  "text-sm",
                  currentStep === "confirm" ? "text-gray-900 font-medium" : "text-gray-500"
                )}>
                  確認
                </span>
              </button>
            </div>
          </div>

        {/* メインコンテンツ */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-x divide-gray-200">
            {/* 編集エリア */}
            <div className="p-6">
              {currentStep === "basic" && (
                <BasicInfoStep
                  data={formData.basic}
                  onChange={handleBasicInfoChange}
                  onNext={goToNextStep}
                />
              )}
              {currentStep === "fields" && (
                <FieldSettingsStep
                  onNext={goToNextStep}
                  onPrevious={goToPreviousStep}
                />
              )}
              {currentStep === "mapping" && (
                <DataMappingStep
                  mapping={formData.mapping}
                  onChange={handleMappingChange}
                  onNext={goToNextStep}
                  onPrevious={goToPreviousStep}
                  fields={currentFields}
                />
              )}
              {currentStep === "thanks" && (
                <ThanksStep
                  data={formData.thanks}
                  onChange={handleThanksChange}
                  onNext={goToNextStep}
                  onPrevious={goToPreviousStep}
                />
              )}
              {currentStep === "design" && (
                <DesignStep
                  data={formData.design}
                  onChange={handleDesignChange}
                  onNext={goToNextStep}
                  onPrevious={goToPreviousStep}
                />
              )}
              {currentStep === "confirm" && (
                <ConfirmationStep
                  formData={formData}
                  onNext={handleComplete}
                  onPrevious={goToPreviousStep}
                />
              )}
            </div>

            {/* プレビューエリア */}
            <div className="p-6 bg-gray-50">
              <div className="space-y-4">
                <div>
                  <h2 className="text-lg font-semibold">プレビュー</h2>
                  <p className="text-sm text-gray-500 mt-1">実際の表示イメージ</p>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <FormPreviewWithInterpreter
                    formData={formData}
                    previewMode={previewMode}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BuilderStoreContext.Provider>
  );
}