'use client';

import { merge } from 'es-toolkit/compat';
import type React from 'react';
import {
  type PropsWithChildren,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import scrollIntoView, {
  type Options as ScrollIntoViewOptions,
} from 'scroll-into-view-if-needed';
import { useCreate } from '../hooks';
import { isObject, omit } from '../utils';
import {
  FormProviderContext,
  FormContext as RawFormContext,
  type FormContextType as RawFormContextType,
} from './context';

import type { FormInstance, FormProps, ValidateOptions } from './interface';
import type { FieldError, KeyType } from './interface-inner';
import { useForm } from './useForm';
import { ID_SUFFIX } from './utils';

function getFormElementId<FieldKey extends KeyType = string>(
  prefix: string | undefined,
  field: FieldKey,
): string {
  const id = (field as string).replace(/[\[\.]/g, '_').replace(/\]/g, '');
  return prefix ? `${prefix}-${id}` : `${id}`;
}

const defaultProps = {
  validateTrigger: 'onChange',
};

export const Form = <
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
>(
  // ✅ 修改 1：将 ref 合并到单一的 props 类型中
  props: PropsWithChildren<FormProps<FormData, FieldValue, FieldKey>> & {
    ref?: React.Ref<FormInstance<FormData, FieldValue, FieldKey>>;
  },
) => {
  // ✅ 修改 2：直接从 props 中解构出 ref 和 baseProps
  const { ref, ...baseProps } = props;

  const formProviderCtx = useContext(FormProviderContext);
  const wrapperRef = useRef<HTMLFormElement>(null);
  const [formInstance] = useForm<FormData, FieldValue, FieldKey>(
    baseProps.form,
  );

  const mergedProps = {
    ...defaultProps,
    ...baseProps,
  };

  const {
    id,
    className,
    validateTrigger,
    validateMessages,
    disabled,
    ...rest
  } = mergedProps;

  const innerMethods = formInstance.getInnerMethods(true);

  useCreate(() => {
    innerMethods.innerSetInitialValues(mergedProps.initialValues);
  });

  useEffect(() => {
    const unregister = formProviderCtx.register?.(mergedProps.id, formInstance);
    return unregister;
  }, [mergedProps.id, formInstance, formProviderCtx.register]);

  // ✅ 这里保持不变：useImperativeHandle 依然完美兼容通过 prop 传进来的 ref
  useImperativeHandle(ref, () => {
    return formInstance;
  });

  // 滚动到目标表单字段位置
  formInstance.scrollToField = (
    field: FieldKey,
    options?: ScrollIntoViewOptions,
  ) => {
    const node = wrapperRef.current;
    const currentId = mergedProps.id;
    if (!node) {
      return;
    }
    let fieldNode = node.querySelector(
      `#${getFormElementId(currentId, field as string)}`,
    );
    if (!fieldNode) {
      // 如果设置了nostyle， fieldNode不存在，尝试直接查询表单控件
      fieldNode = node.querySelector(
        `#${getFormElementId(currentId, field as string)}${ID_SUFFIX}`,
      );
    }
    fieldNode &&
      scrollIntoView(fieldNode, {
        behavior: 'smooth',
        block: 'nearest',
        scrollMode: 'if-needed',
        ...options,
      } as any);
  };

  innerMethods.innerSetCallbacks({
    onValuesChange: (value, values) => {
      mergedProps.onValuesChange?.(value, values);
      formProviderCtx.onFormValuesChange?.(mergedProps.id, value);
    },
    onChange: mergedProps.onChange,
    onValidateFail: (
      errors: { [key in FieldKey]: FieldError<FieldValue> },
      options?: ValidateOptions,
    ) => {
      if (options?.noScrollToFirstError) {
        return;
      }
      if (mergedProps.scrollToFirstError) {
        const scrollOptions = isObject(mergedProps.scrollToFirstError)
          ? mergedProps.scrollToFirstError
          : {};
        formInstance.scrollToField(
          (Object.keys(errors) as FieldKey[])[0],
          scrollOptions,
        );
      }
    },
    onSubmitFailed: mergedProps.onSubmitFailed,
    onSubmit: (values) => {
      const returnValue = mergedProps.onSubmit?.(values);
      formProviderCtx.onFormSubmit?.(mergedProps.id, values);
      return returnValue;
    },
  });

  const contextProps = {
    store: formInstance,
    disabled,
    validateTrigger,
    validateMessages: merge({}, validateMessages),
    getFormElementId: (field: FieldKey) => getFormElementId(id, field),
  };

  const FormContext = RawFormContext as unknown as RawFormContextType<
    FormData,
    FieldValue,
    FieldKey
  >;

  return (
    <FormContext.Provider value={contextProps}>
      <form
        ref={wrapperRef}
        {...omit(rest, [
          'form',
          'size',
          'initialValues',
          'onValuesChange',
          'onChange',
          'wrapperProps',
          'scrollToFirstError',
          'onSubmit',
          'onSubmitFailed',
        ])}
        className={className}
        style={mergedProps.style}
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          formInstance.submit();
        }}
        id={id}
      >
        {mergedProps.children}
      </form>
    </FormContext.Provider>
  );
};
