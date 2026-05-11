'use client';

import { useCallback, useContext, useEffect, useRef } from 'react';
import { useForceUpdate } from '../../hooks';
import { warn } from '../../utils';
import { SUBMIT_STATUS } from '../constants';
import { FormContext } from '../context';
import type { FormInstance } from '../interface';

/**
 * useFormContext 只会返回一些 Form 全局的状态，避免返回某个表单项的状态
 */
const useFormContext = (): {
  form: FormInstance;
  disabled: boolean;
  isSubmitting: boolean;
} => {
  const formCtx = useContext(FormContext);
  const formInstance = formCtx.store;
  const isSubmittingRef = useRef(false);

  const forceUpdate = useForceUpdate();

  const setSubmitting = useCallback(() => {
    const { submitStatus } =
      formInstance?.getInnerMethods(true)?.innerGetStoreStatus?.() || {};
    const newIsSubmitting = submitStatus === SUBMIT_STATUS.SUBMITTING;

    if (newIsSubmitting !== isSubmittingRef.current) {
      isSubmittingRef.current = newIsSubmitting;
      forceUpdate();
    }
  }, [formInstance, forceUpdate]);

  useEffect(() => {
    if (!formInstance) {
      warn(true, 'formInstance is not available');
      return;
    }

    const innerMethods = formInstance?.getInnerMethods(true);
    const registerFormWatcher = innerMethods?.registerFormWatcher;

    const update = () => setSubmitting();
    update();

    const cancelWatch = registerFormWatcher?.(update);

    return () => {
      cancelWatch?.();
    };
  }, [formInstance, setSubmitting]);

  return {
    form: formInstance,
    disabled: formCtx.disabled,
    isSubmitting: isSubmittingRef.current,
  };
};

export default useFormContext;
