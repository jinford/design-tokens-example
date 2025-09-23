/**
 * キャンペーン新規作成画面
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { FormField, TextArea } from '@/components/common/Input';
import {
  Save,
  X,
  Mail,
  MessageSquare,
  Bell,
  Calendar,
  Users,
  DollarSign,
} from 'lucide-react';

export const CampaignCreate: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'email',
    targetAudience: '',
    budget: '',
    scheduledAt: '',
    subject: '',
    message: '',
  });


  const actions = (
    <>
      <Button intent="outline" size="medium" onClick={() => navigate('/campaigns')}>
        <X className="w-4 h-4 mr-2" />
        キャンセル
      </Button>
      <Button intent="primary" size="medium">
        <Save className="w-4 h-4 mr-2" />
        保存して配信
      </Button>
    </>
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <PageLayout
      title="新規キャンペーン作成"
      subtitle="キャンペーンの基本情報と配信設定を入力してください"
      actions={actions}
    >
      <div className="space-y-6">
        {/* 基本情報 */}
        <Card>
          <div className={cn("px-6 py-4", tokens.structure.border.section)}>
            <h3 className={tokens.content.heading.section}>基本情報</h3>
          </div>
          <div className="px-6 pb-6 space-y-4">
            <FormField
              label="キャンペーン名"
              placeholder="例：新製品リリース告知"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              fullWidth
              required
            />
            <div>
              <label className={cn('mb-1 block text-sm font-medium', tokens.content.text.primary)}>
                説明
              </label>
              <TextArea
                rows={3}
                placeholder="キャンペーンの目的や概要を入力してください"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                fullWidth
              />
            </div>
            <div>
              <label className={cn('mb-1 block text-sm font-medium', tokens.content.text.primary)}>
                キャンペーンタイプ <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { value: 'email', label: 'メール', icon: Mail },
                  { value: 'sms', label: 'SMS', icon: MessageSquare },
                  { value: 'push', label: 'プッシュ', icon: Bell },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => handleInputChange('type', type.value)}
                    className={cn(
                      "flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all",
                      formData.type === type.value
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border-subtle hover:border-border-muted"
                    )}
                  >
                    <type.icon className="w-5 h-5" />
                    <span className="font-medium">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* ターゲティング */}
        <Card>
          <div className={cn("px-6 py-4", tokens.structure.border.section)}>
            <h3 className={tokens.content.heading.section}>
              <Users className="inline-block w-5 h-5 mr-2" />
              ターゲティング
            </h3>
          </div>
          <div className="px-6 pb-6 space-y-4">
            <div>
              <label className={cn('mb-1 block text-sm font-medium', tokens.content.text.primary)}>
                ターゲットオーディエンス <span className="text-red-500">*</span>
              </label>
              <select
                className={cn(
                  "w-full px-3 py-2 rounded-lg border",
                  tokens.structure.border.input,
                  tokens.interactive.form.input
                )}
                value={formData.targetAudience}
                onChange={(e) => handleInputChange('targetAudience', e.target.value)}
              >
                <option value="">選択してください</option>
                <option value="all">全顧客</option>
                <option value="enterprise">エンタープライズ</option>
                <option value="midmarket">ミッドマーケット</option>
                <option value="smb">SMB</option>
                <option value="trial">トライアルユーザー</option>
                <option value="active">アクティブユーザー</option>
                <option value="dormant">休眠顧客</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={cn("p-4 rounded-lg", tokens.structure.container.highlight)}>
                <p className={tokens.content.text.secondary}>推定リーチ数</p>
                <p className={cn("text-2xl font-bold mt-1", tokens.content.text.primary)}>15,420</p>
              </div>
              <div className={cn("p-4 rounded-lg", tokens.structure.container.highlight)}>
                <p className={tokens.content.text.secondary}>予想開封率</p>
                <p className={cn("text-2xl font-bold mt-1", tokens.content.text.primary)}>28.4%</p>
              </div>
              <div className={cn("p-4 rounded-lg", tokens.structure.container.highlight)}>
                <p className={tokens.content.text.secondary}>予想CTR</p>
                <p className={cn("text-2xl font-bold mt-1", tokens.content.text.primary)}>8.2%</p>
              </div>
            </div>
          </div>
        </Card>

        {/* 配信設定 */}
        <Card>
          <div className={cn("px-6 py-4", tokens.structure.border.section)}>
            <h3 className={tokens.content.heading.section}>
              <Calendar className="inline-block w-5 h-5 mr-2" />
              配信設定
            </h3>
          </div>
          <div className="px-6 pb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                label="配信日時"
                type="datetime-local"
                value={formData.scheduledAt}
                onChange={(e) => handleInputChange('scheduledAt', e.target.value)}
                fullWidth
                required
              />
              <FormField
                label="予算"
                type="number"
                placeholder="500000"
                value={formData.budget}
                onChange={(e) => handleInputChange('budget', e.target.value)}
                fullWidth
                icon={<DollarSign className="w-4 h-4" />}
              />
            </div>
            <div className={cn("p-4 rounded-lg", tokens.feedback.info.surface)}>
              <p className={cn("text-sm", tokens.feedback.info.text)}>
                配信予定日時を設定すると、指定された時間に自動的にキャンペーンが開始されます。
                すぐに配信する場合は、保存後に「今すぐ配信」を選択してください。
              </p>
            </div>
          </div>
        </Card>

        {/* コンテンツ */}
        <Card>
          <div className={cn("px-6 py-4", tokens.structure.border.section)}>
            <h3 className={tokens.content.heading.section}>
              <Mail className="inline-block w-5 h-5 mr-2" />
              メールコンテンツ
            </h3>
          </div>
          <div className="px-6 pb-6 space-y-4">
            <FormField
              label="件名"
              placeholder="例：【重要】新製品のご案内"
              value={formData.subject}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              fullWidth
              required
            />
            <div>
              <label className={cn('mb-1 block text-sm font-medium', tokens.content.text.primary)}>
                本文 <span className="text-red-500">*</span>
              </label>
              <TextArea
                rows={10}
                placeholder="メール本文を入力してください。変数を使用する場合は {{customer_name}} の形式で記載してください。"
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                fullWidth
              />
            </div>
            <div className="flex items-center gap-4">
              <Button intent="outline" size="small">テンプレートから選択</Button>
              <Button intent="outline" size="small">プレビュー</Button>
              <Button intent="outline" size="small">テスト送信</Button>
            </div>
          </div>
        </Card>

        {/* AIアシスタント */}
        <Card variant="outline">
          <div className={cn("px-6 py-4", tokens.structure.border.section)}>
            <h3 className={tokens.content.heading.section}>AIアシスタント</h3>
          </div>
          <div className="px-6 pb-6">
            <div className="space-y-3">
              <div className={cn("p-4 rounded-lg", tokens.structure.container.highlight)}>
                <p className={cn("text-sm font-medium mb-2", tokens.content.text.primary)}>
                  推奨改善点
                </p>
                <ul className="space-y-2 text-sm">
                  <li className={tokens.content.text.secondary}>
                    • 件名に緊急性を追加すると開封率が15%向上する可能性があります
                  </li>
                  <li className={tokens.content.text.secondary}>
                    • 配信時間を火曜日の午前10時に変更すると、エンゲージメントが高まります
                  </li>
                  <li className={tokens.content.text.secondary}>
                    • CTAボタンの文言を「詳細を見る」から「今すぐ確認」に変更することをお勧めします
                  </li>
                </ul>
              </div>
              <Button intent="primary" size="small" className="w-full">
                AIの提案を適用
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};