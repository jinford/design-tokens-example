import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../../attributes/label/definition";
import { requiredAttribute } from "../../attributes/required/definition";
import { placeholderAttribute } from "../../attributes/placeholder/definition";

export const textEntity = createEntity({
  name: "text",
  attributes: [labelAttribute, requiredAttribute, placeholderAttribute],
  validate(value, context) {
    const schema = z.string().max(255);
    
    if (context.entity.attributes.required) {
      return schema.min(1, "この項目は必須です").parse(value);
    }
    
    return schema.optional().parse(value);
  },
  defaultValue(_context) {
    return undefined;
  },
});import React from "react";
export const TextEntity = () => React.createElement("div", null, "Text Field");
