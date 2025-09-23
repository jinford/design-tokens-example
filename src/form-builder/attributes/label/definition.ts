import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const labelAttribute = createAttribute({
  name: "label",
  validate(value) {
    return z.string().min(1, "ラベルは必須です").parse(value);
  },
  defaultValue() {
    return "項目名";
  },
});import React from "react";
export const LabelAttribute = () => React.createElement("div", null, "Label");
