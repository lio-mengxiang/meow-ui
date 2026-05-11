'use client';

import React, {
  cloneElement,
  type ReactElement,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { isArray, isFunction, isObject, isUndefined } from '../utils';
import {
  FormContext,
  FormFieldContext,
  type FormFieldContextValue,
  FormListContext,
  FormItemContext as RawFormItemContext,
  type FormItemContextType as RawFormItemContextType,
} from './context';
import Control from './control';
import type { FormItemProps } from './interface';
import type {
  FieldError,
  FormContextProps,
  FormItemChildrenFn,
  KeyType,
} from './interface-inner';
import { formatValidateMsg } from './utils';

export const VALIDATE_STATUS = {
  error: 'error',
  success: 'success',
  warning: 'warning',
  validating: 'validating',
} as const;

export const FormItem = <
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
>(
  props: FormItemProps<FormData, FieldValue, FieldKey> & {
    ref?: React.Ref<any>;
  } = {
    trigger: 'onChange',
    triggerPropName: 'value',
  } as any,
) => {
  const formContext = useContext(FormContext);
  const topFormContext = useContext(RawFormItemContext);
  const formListContext = useContext(FormListContext);
  const [errors, setErrors] = useState<{
    [key: string]: FieldError<FieldValue>;
  }>(null);
  const [warnings, setWarnings] = useState<{
    [key: string]: ReactNode[];
  }>(null);
  const [fieldValidateStatus, setFieldValidateStatus] = useState<{
    [key: string]: FormItemProps['validateStatus'];
  }>(null);

  const isDestroyed = useRef(false);

  // update error status
  const updateInnerFormItem = (
    field: string,
    params: {
      errors?: FieldError<FieldValue>;
      warnings?: ReactNode[];
      validateStatus?: FormItemProps['validateStatus'];
    } = {},
  ) => {
    if (isDestroyed.current) return;

    setErrors((prev) => {
      const next = { ...(prev || {}) };
      if (params.errors) {
        next[field] = params.errors;
      } else {
        delete next[field];
      }
      return next;
    });

    setWarnings((prev) => {
      const next = { ...(prev || {}) };
      if (params.warnings?.length) {
        next[field] = params.warnings;
      } else {
        delete next[field];
      }
      return next;
    });

    setFieldValidateStatus((prev) => {
      const next = { ...(prev || {}) };
      if (params.validateStatus) {
        next[field] = params.validateStatus;
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const updateFormItem =
    isObject(props.noStyle) &&
    props.noStyle.showErrorTip &&
    topFormContext.updateFormItem
      ? topFormContext.updateFormItem
      : updateInnerFormItem;

  useEffect(() => {
    isDestroyed.current = false;

    return () => {
      isDestroyed.current = true;
      setErrors(null);
      setWarnings(null);
      setFieldValidateStatus(null);
    };
  }, []);

  const { errorInfo, warningInfo, itemStatus } = useMemo(() => {
    const errorInfo = errors ? Object.values(errors) : [];
    const warningInfo = warnings
      ? Object.values(warnings).reduce<ReactNode[]>(
          (total, next) => total.concat(next),
          [],
        )
      : [];

    let itemStatus: FormItemProps['validateStatus'];

    if (props.validateStatus) {
      itemStatus = props.validateStatus;
    } else {
      const fieldStatuses = fieldValidateStatus
        ? Object.values(fieldValidateStatus)
        : [];

      if (fieldStatuses.includes('error')) {
        itemStatus = VALIDATE_STATUS.error;
      } else if (fieldStatuses.includes('validating')) {
        itemStatus = VALIDATE_STATUS.validating;
      } else if (fieldStatuses.includes('warning')) {
        itemStatus = VALIDATE_STATUS.warning;
      } else if (fieldStatuses.includes('success')) {
        itemStatus = VALIDATE_STATUS.success;
      } else if (errorInfo.length) {
        itemStatus = VALIDATE_STATUS.error;
      } else if (warningInfo.length) {
        itemStatus = VALIDATE_STATUS.warning;
      }
    }

    return { errorInfo, warningInfo, itemStatus };
  }, [errors, warnings, props.validateStatus, fieldValidateStatus]);

  // FormFieldContext 值
  const fieldContextValue: FormFieldContextValue<FieldValue> = {
    field: props.field as string,
    errors: errorInfo,
    warnings: warningInfo,
    validateStatus: itemStatus,
    // help: props.help,
    // hasFeedback: props.hasFeedback,
  };

  const contextProps = {
    ...(formContext as React.Context<
      FormContextProps<FormData, FieldValue, FieldKey>
    >),
    validateMessages:
      formContext.validateMessages &&
      formatValidateMsg(formContext.validateMessages, {
        label: props.label,
      }),
    updateFormItem,
    disabled: 'disabled' in props ? props.disabled : formContext.disabled,
  };

  const cloneElementWithDisabled = () => {
    const { field, children } = props;
    const disabled =
      'disabled' in props ? props.disabled : formContext.disabled;

    if (isFunction(children)) {
      const key = field
        ? formListContext?.getItemKey?.(field as string) || field
        : undefined;
      return (
        <Control
          disabled={disabled}
          {...(props as any)}
          key={key}
          {...(key ? { key, _key: key } : {})}
        >
          {(...rest) =>
            children(
              ...(rest as Parameters<
                FormItemChildrenFn<FormData, FieldValue, FieldKey>
              >),
            )
          }
        </Control>
      );
    }

    if (isArray(children)) {
      const childrenDom = React.Children.map(children, (child, i) => {
        const key = (isObject(child) && (child as ReactElement).key) || i;
        const existChildDisabled =
          isObject(child) &&
          'disabled' in (child as ReactElement<Record<string, any>>).props;
        const childProps =
          !isUndefined(disabled) && !existChildDisabled
            ? { key, disabled }
            : { key };
        return isObject(child)
          ? cloneElement(child as ReactElement, childProps)
          : child;
      });
      return (
        <Control {...(props as any)} field={undefined}>
          {childrenDom}
        </Control>
      );
    }
    if (React.Children.count(children) === 1) {
      if (field) {
        const key = formListContext?.getItemKey?.(field) || field;
        return (
          <Control disabled={disabled} {...(props as any)} key={key} _key={key}>
            {children}
          </Control>
        );
      }
      if (isObject(children)) {
        const existChildDisabled =
          'disabled' in (children as ReactElement<Record<string, any>>).props;
        const childProps =
          !existChildDisabled && !isUndefined(disabled) ? { disabled } : null;

        return (
          <Control {...(props as any)} field={undefined}>
            {!childProps
              ? children
              : cloneElement(children as ReactElement, childProps)}
          </Control>
        );
      }
    }

    return children;
  };

  const FormItemContext =
    RawFormItemContext as unknown as RawFormItemContextType<
      FormData,
      FieldValue,
      FieldKey
    >;

  const newFormContext = {
    ...formContext,
  };

  return (
    <FormContext.Provider value={newFormContext}>
      <FormItemContext.Provider value={contextProps}>
        <FormFieldContext.Provider value={fieldContextValue}>
          {cloneElementWithDisabled()}
        </FormFieldContext.Provider>
      </FormItemContext.Provider>
    </FormContext.Provider>
  );
};
