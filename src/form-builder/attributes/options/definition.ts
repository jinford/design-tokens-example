import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const optionsAttribute = createAttribute({
  name: "options",
  validate(value) {
    return z.array(z.string()).min(1, "少なくとも1つのオプションが必要です").parse(value);
  },
  defaultValue() {
    return ["オプション1", "オプション2"];
  },
});import React from "react";
export const OptionsAttribute = () => React.createElement("div", null, "Options");
