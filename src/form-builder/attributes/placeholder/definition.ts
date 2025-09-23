import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const placeholderAttribute = createAttribute({
  name: "placeholder",
  validate(value) {
    return z.string().optional().parse(value);
  },
  defaultValue() {
    return "";
  },
});import React from "react";
export const PlaceholderAttribute = () => React.createElement("div", null, "Placeholder");
