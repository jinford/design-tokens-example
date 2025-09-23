import { createBuilder } from "@coltorapps/builder";
import { textEntity } from "../entities/text/definition";
import { emailEntity } from "../entities/email/definition";
import { textareaEntity } from "../entities/textarea/definition";
import { selectEntity } from "../entities/select/definition";
import { radioEntity } from "../entities/radio/definition";
import { checkboxEntity } from "../entities/checkbox/definition";

// UUID生成関数
function generateUuid(): string {
  // crypto.randomUUID()が利用可能な場合
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  
  // crypto.getRandomValues()が利用可能な場合
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c: string) =>
      (parseInt(c) ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> parseInt(c) / 4).toString(16)
    );
  }
  
  // フォールバック: Math.random()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c: string) {
    const r = Math.random() * 16 | 0;
    const v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export const formBuilder = createBuilder({
  entities: [
    textEntity,
    emailEntity,
    textareaEntity,
    selectEntity,
    radioEntity,
    checkboxEntity,
  ],
  generateEntityId: generateUuid,
});