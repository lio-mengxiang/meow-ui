import { useEffect, useState } from 'react';
import type { FormInstance } from '../interface';
import type { FieldError, KeyType } from '../interface-inner';

export const useFormErrors = <
  FormData = any,
  FieldValue = any,
  FieldKey extends KeyType = string,
>(
  form: FormInstance<FormData, FieldValue, FieldKey>,
) => {
  // 初始化时获取一次当前的 errors
  const [errors, setErrors] = useState<
    Record<FieldKey, FieldError<FieldValue>>
  >(() => {
    return form?.getFieldsError() as Record<FieldKey, FieldError<FieldValue>>;
  });

  useEffect(() => {
    if (!form) return;

    // 因为校验状态的改变会触发 innerCollectFormState -> notifyStateWatchers
    // 所以我们向 Store 注册一个 StateWatcher

    // 注意：如果你的暴露给外层的 form 实例包裹了一层，这里可能需要调用 form.getInnerMethods(true).registerStateWatcher
    const registerFn = form.getInnerMethods?.(true)?.registerStateWatcher;

    if (typeof registerFn === 'function') {
      const cancelWatch = registerFn(() => {
        // 当状态变化时，重新获取全局 errors 并触发当前组件的重新渲染
        const currentErrors = form.getFieldsError() as Record<
          FieldKey,
          FieldError<FieldValue>
        >;
        setErrors(currentErrors);
      });

      return () => {
        cancelWatch?.();
      };
    }
  }, [form]);

  return errors;
};
