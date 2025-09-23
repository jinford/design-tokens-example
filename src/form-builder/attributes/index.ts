import { LabelAttribute } from './label/definition';
import { RequiredAttribute } from './required/definition';
import { PlaceholderAttribute } from './placeholder/definition';
import { OptionsAttribute } from './options/definition';

const entitiesAttributesComponents = {
  label: LabelAttribute,
  required: RequiredAttribute,
  placeholder: PlaceholderAttribute,
  options: OptionsAttribute,
};

export default entitiesAttributesComponents;