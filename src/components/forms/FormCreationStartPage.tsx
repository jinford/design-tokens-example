/**
 * フォーム作成開始ページ（0ステップ目）
 * テンプレート選択やクイック作成からフォーム作成を開始する
 */

import React from 'react';
import { cn } from "@/lib/utils";
import * as tokens from '@/design-tokens/semantic-tokens';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  CheckSquare,
  Download,
  FileText,
  Mail,
  Users,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

export type FormTemplate =
  | "download"
  | "contact"
  | "event"
  | "registration"
  | "diagnostic"
  | "other";

interface FormCreationStartPageProps {
  onTemplateSelect: (templateType: FormTemplate) => void;
}

export function FormCreationStartPage({
  onTemplateSelect,
}: FormCreationStartPageProps) {
  const navigate = useNavigate();
  const templates = [
    {
      id: "download" as FormTemplate,
      name: "資料DLフォーム",
      description: "カタログや資料のダウンロード用",
      fields: "氏名、メール、会社名、業種",
      icon: Download,
    },
    {
      id: "contact" as FormTemplate,
      name: "お問い合わせフォーム",
      description: "一般的なお問い合わせ用",
      fields: "氏名、メール、件名、内容",
      icon: Mail,
    },
    {
      id: "event" as FormTemplate,
      name: "セミナー申込フォーム",
      description: "セミナーや会議の申込み用",
      fields: "氏名、メール、参加人数、要望",
      icon: Calendar,
    },
    {
      id: "registration" as FormTemplate,
      name: "アカウント登録フォーム",
      description: "サービス登録や会員申込み用",
      fields: "氏名、メール、会社名、電話番号",
      icon: Users,
    },
    {
      id: "diagnostic" as FormTemplate,
      name: "導入診断フォーム",
      description: "診断や適性チェック用",
      fields: "氏名、メール、現状、課題、規模",
      icon: CheckSquare,
    },
    {
      id: "other" as FormTemplate,
      name: "アンケートフォーム",
      description: "満足度調査や意見収集用",
      fields: "氏名、メール、評価、選択肢、自由記述",
      icon: FileText,
    },
  ];

  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            intent="outline"
            size="small"
            onClick={() => navigate('/forms')}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-font-default leading-tight">
              新規フォーム作成
            </h1>
            <p className={cn("text-sm mt-1", tokens.content.text.secondary)}>
              テンプレートを選択してフォーム作成を開始します
            </p>
          </div>
        </div>
      </div>

      {/* テンプレート選択グリッド */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => {
          const Icon = template.icon;
          return (
            <button
              key={template.id}
              onClick={() => onTemplateSelect(template.id)}
              className={cn(
                "group relative p-6 bg-white rounded-lg border transition-all duration-200",
                tokens.structure.border.subtle,
                "hover:shadow-md hover:border-primary",
                "text-left"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "p-3 rounded-lg",
                  tokens.structure.container.subtle
                )}>
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={cn(
                    "font-semibold mb-1",
                    tokens.content.text.primary
                  )}>
                    {template.name}
                  </h3>
                  <p className={cn(
                    "text-sm mb-3",
                    tokens.content.text.secondary
                  )}>
                    {template.description}
                  </p>
                  <div className={cn(
                    "text-xs",
                    tokens.content.text.muted
                  )}>
                    <span className="font-medium">含まれる項目：</span>
                    <br />
                    {template.fields}
                  </div>
                </div>
                <ArrowRight className={cn(
                  "w-5 h-5 transition-transform group-hover:translate-x-1",
                  tokens.content.icon.muted
                )} />
              </div>
            </button>
          );
        })}
      </div>

      {/* 補足情報 */}
      <div className={cn(
        "p-4 rounded-lg border",
        tokens.structure.border.subtle,
        tokens.structure.container.subtle
      )}>
        <p className={cn("text-sm", tokens.content.text.secondary)}>
          💡 テンプレートを選択した後も、フィールドの追加・編集・削除が自由に行えます。
          まずは目的に近いテンプレートを選んで、カスタマイズしていきましょう。
        </p>
      </div>
    </div>
  );
}