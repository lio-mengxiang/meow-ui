'use client';

import { isEqual } from 'es-toolkit/predicate';
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { warn } from '../../utils';
import { FormContext } from '../context';
import type { FieldState, FormInstance } from '../interface';
import type { KeyType } from '../interface-inner';

// 获取指定 field 的内部状态，参数必填！！
export const useFormState = <
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
>(
  field: FieldKey,
  form?: FormInstance,
): FieldState<FieldValue> | undefined => {
  const formCtx = useContext(FormContext);

  const formInstance = form || formCtx.store;

  //  if field change, get the real value from fieldRef.current
  const fieldRef = useRef(field);
  fieldRef.current = field;

  const getFieldStateFromStore = useCallback(() => {
    const field = fieldRef.current;
    const formState = formInstance.getFieldsState([field]);

    return formState?.[field];
  }, [formInstance]);

  const [formState, setFormState] = useState(getFieldStateFromStore);

  const formStateRef = useRef(formState);

  useEffect(() => {
    if (!formInstance) {
      warn(true, 'formInstance is not available');
      return;
    }
    const { registerStateWatcher } = formInstance.getInnerMethods(true);

    const updateState = () => {
      const newValue = getFieldStateFromStore();

      if (!isEqual(formStateRef.current, newValue)) {
        setFormState(newValue);
        formStateRef.current = newValue;
      }
    };

    updateState();

    const cancelWatch = registerStateWatcher?.(updateState);

    return () => {
      cancelWatch?.();
    };
  }, [formInstance, getFieldStateFromStore]);

  return formState;
};
