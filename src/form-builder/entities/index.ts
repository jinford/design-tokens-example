import { TextEntity } from './text/definition';
import { EmailEntity } from './email/definition';
import { TextareaEntity } from './textarea/definition';
import { SelectEntity } from './select/definition';
import { RadioEntity } from './radio/definition';
import { CheckboxEntity } from './checkbox/definition';

const entitiesComponents = {
  text: TextEntity,
  email: EmailEntity,
  textarea: TextareaEntity,
  select: SelectEntity,
  radio: RadioEntity,
  checkbox: CheckboxEntity,
};

export default entitiesComponents;