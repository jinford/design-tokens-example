import { createContext, useContext } from "react";
import type { BuilderStore } from "@coltorapps/builder";
import { formBuilder } from "@/form-builder";

// BuilderStoreのコンテキストを作成
export const BuilderStoreContext = createContext<BuilderStore<typeof formBuilder> | null>(null);

// BuilderStoreを取得するカスタムフック
export const useFormBuilderStore = () => {
  const store = useContext(BuilderStoreContext);
  if (!store) {
    throw new Error("useFormBuilderStore must be used within BuilderStoreContext.Provider");
  }
  return store;
};