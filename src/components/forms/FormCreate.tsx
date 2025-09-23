/**
 * フォーム作成画面
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormCreationStartPage, type FormTemplate } from './FormCreationStartPage';
import { SimplifiedFormBuilder } from './SimplifiedFormBuilder';

export const FormCreate: React.FC = () => {
  const navigate = useNavigate();
  const [templateType, setTemplateType] = useState<FormTemplate | null>(null);

  const handleTemplateSelect = (template: FormTemplate) => {
    setTemplateType(template);
  };

  const handleBackToLanding = () => {
    setTemplateType(null);
  };

  if (!templateType) {
    return <FormCreationStartPage onTemplateSelect={handleTemplateSelect} />;
  }

  return (
    <SimplifiedFormBuilder
      templateType={templateType}
      onBackToLanding={handleBackToLanding}
    />
  );
};