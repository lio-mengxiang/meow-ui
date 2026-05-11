'use client';


import { InputTag } from '../input-tag';
import type { SelectMultiTagProps } from '../select/interface';

export const SelectMultiTag = ({ renderTag }: SelectMultiTagProps) => {
  return <InputTag.Tag renderTag={renderTag} />;
};
