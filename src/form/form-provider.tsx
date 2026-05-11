'use client';
import { type PropsWithChildren, useCallback, useRef } from 'react';
import { FormProviderContext } from './context';
import type { FormInstance, FormProviderProps } from './interface';

export const FormProviderComponent = (
  props: PropsWithChildren<FormProviderProps>,
) => {
  const formsRef = useRef<{ [key: string]: FormInstance }>({});
  const register = useCallback((name: string, form: FormInstance) => {
    if (name) {
      formsRef.current[name] = form;
    }
    return () => {
      delete formsRef.current[name];
    };
  }, []);

  const onFormSubmit = useCallback(
    (name, changedValues) => {
      props.onFormSubmit?.(name, changedValues, {
        forms: formsRef.current,
      });
    },
    [props.onFormSubmit],
  );

  const onFormValuesChange = useCallback(
    (name, values) => {
      props.onFormValuesChange?.(name, values, {
        forms: formsRef.current,
      });
    },
    [props.onFormValuesChange],
  );

  return (
    <FormProviderContext.Provider
      value={{
        onFormValuesChange,
        onFormSubmit,
        register,
      }}
    >
      {props.children}
    </FormProviderContext.Provider>
  );
};
