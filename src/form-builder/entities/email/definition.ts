import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../../attributes/label/definition";
import { requiredAttribute } from "../../attributes/required/definition";
import { placeholderAttribute } from "../../attributes/placeholder/definition";

export const emailEntity = createEntity({
  name: "email",
  attributes: [labelAttribute, requiredAttribute, placeholderAttribute],
  validate(value, context) {
    const schema = z.string().email("有効なメールアドレスを入力してください");
    
    if (context.entity.attributes.required) {
      return schema.min(1, "この項目は必須です").parse(value);
    }
    
    return schema.optional().parse(value);
  },
  defaultValue(_context) {
    return undefined;
  },
});import React from "react";
export const EmailEntity = () => React.createElement("div", null, "Email Field");
