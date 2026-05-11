'use client';

import { get, isEqual } from 'es-toolkit/compat'; // ✅ 使用 isEqual 替代 JSON.stringify
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { isString, warn } from '../../utils';
import { FormContext } from '../context';
import type { FormInstance } from '../interface';
import type { KeyType } from '../interface-inner';

export const useWatch = <
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
  Field extends FieldKey | FieldKey[] = FieldKey | FieldKey[],
>(
  field: Field,
  form?: FormInstance<FormData, FieldValue, FieldKey>,
): Field extends Array<any>
  ? Partial<FormData>
  : FormData[Extract<Field, keyof FormData>] => {
  const formCtx = useContext(FormContext);
  // ✅ 1. 使用 useCallback 包裹，并添加空依赖 []
  const getNormalizeFields = useCallback(
    (f: Field) => (Array.isArray(f) ? f : [f]) as FieldKey[],
    [],
  );

  const formInstance =
    form ||
    (formCtx.store as FormInstance<FormData, FieldValue, FieldKey> | undefined);

  const [value, setValue] = useState(() => {
    const fieldValues = formInstance?.getFieldsValue(getNormalizeFields(field));
    if (isString(field)) {
      return get(fieldValues, field);
    }
    return fieldValues;
  });

  // 如果 field 发生变化，保证后续闭包里始终拿到最新的 field
  const fieldRef = useRef(field);
  fieldRef.current = field;

  // ✅ 优化 2：直接保存真实的值引用，而不是序列化后的字符串
  const valueRef = useRef(value);

  useEffect(() => {
    if (!formInstance) {
      warn(true, 'formInstance is not available');
      return;
    }

    // ✅ 优化 3：使用安全解构，去掉不必要的 ?.
    const { registerWatcher } = formInstance.getInnerMethods(true);

    const updateValue = () => {
      const currentField = fieldRef.current;
      const formValues = formInstance.getFieldsValue(
        getNormalizeFields(currentField),
      );

      let newValue = formValues;
      if (isString(currentField)) {
        newValue = get(formValues, currentField) as any;
      }

      // ✅ 优化 4：使用高性能深对比，免疫循环引用、特殊对象和键序变化带来的 Bug
      if (!isEqual(valueRef.current, newValue)) {
        setValue(newValue);
        valueRef.current = newValue;
      }
    };

    updateValue();

    const cancelWatch = registerWatcher?.(updateValue);

    return () => {
      cancelWatch?.();
    };
  }, [formInstance, getNormalizeFields]);

  return value as any;
};
