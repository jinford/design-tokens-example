/**
 * キャンペーン一覧画面
 */

import React from 'react';
import { PageLayout } from '@/components/layouts/PageLayout';
import { CampaignManagement } from './CampaignManagement';

export const CampaignList: React.FC = () => {
  return (
    <PageLayout
      title="キャンペーン"
      subtitle="施策の進行状況とスケジュールを把握し、改善施策をすばやく決めましょう。"
    >
      <CampaignManagement />
    </PageLayout>
  );
};