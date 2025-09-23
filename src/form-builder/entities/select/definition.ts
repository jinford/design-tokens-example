import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../../attributes/label/definition";
import { requiredAttribute } from "../../attributes/required/definition";
import { optionsAttribute } from "../../attributes/options/definition";

export const selectEntity = createEntity({
  name: "select",
  attributes: [labelAttribute, requiredAttribute, optionsAttribute],
  validate(value, context) {
    const schema = z.string();
    
    if (context.entity.attributes.required) {
      return schema.min(1, "この項目は必須です").parse(value);
    }
    
    return schema.optional().parse(value);
  },
  defaultValue(_context) {
    return undefined;
  },
});import React from "react";
export const SelectEntity = () => React.createElement("div", null, "Select Field");
