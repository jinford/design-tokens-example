import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const requiredAttribute = createAttribute({
  name: "required",
  validate(value) {
    return z.boolean().parse(value);
  },
  defaultValue() {
    return false;
  },
});import React from "react";
export const RequiredAttribute = () => React.createElement("div", null, "Required");
