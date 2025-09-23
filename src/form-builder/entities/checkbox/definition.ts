import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../../attributes/label/definition";
import { requiredAttribute } from "../../attributes/required/definition";

export const checkboxEntity = createEntity({
  name: "checkbox",
  attributes: [labelAttribute, requiredAttribute],
  validate(value, context) {
    const schema = z.boolean();
    
    if (context.entity.attributes.required) {
      return schema.refine((val) => val === true, {
        message: "この項目は必須です",
      }).parse(value);
    }
    
    return schema.optional().parse(value);
  },
  defaultValue(_context) {
    return false;
  },
});import React from "react";
export const CheckboxEntity = () => React.createElement("div", null, "Checkbox Field");
