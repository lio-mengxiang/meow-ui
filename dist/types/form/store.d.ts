import { default as Control } from './control';
import { FieldState, FormProps, ValidateOptions } from './interface';
import { FieldError, FormValidateFn, KeyType } from './interface-inner';
export type DeepPartial<T> = T extends object ? {
    [P in keyof T]?: DeepPartial<T[P]>;
} : T;
/**
 * setFieldValue: setFieldsValue, setFieldValue, setFields
 * innerSetValue: such as Input change
 * reset： 重置
 */
export type NotifyType = 'setFieldValue' | 'reset' | 'innerSetValue';
export type innerCallbackType = 'onValuesChange' | 'onSubmit' | 'onChange' | 'onSubmitFailed';
export type StoreChangeInfo<T> = {
    prev: any;
    field?: T | T[];
    isFormList?: boolean;
    ignore?: boolean;
    changeValues?: {
        [key in KeyType]: unknown;
    };
    data?: {
        errors?: FieldError;
        warnings?: React.ReactNode;
        touched?: boolean;
    };
};
declare class Store<FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType> {
    private submitStatus;
    private registerFields;
    private registerWatchers;
    private registerStateWatchers;
    private registerFormWatchers;
    private touchedFields;
    private store;
    private initialValues;
    private callbacks;
    private notifyWatchers;
    private notifyFormWatcher;
    private notifyStateWatchers;
    private triggerValuesChange;
    private triggerTouchChange;
    innerCollectFormState: () => void;
    innerSetCallbacks: (values: Pick<FormProps<FormData, FieldValue, FieldKey>, innerCallbackType> & {
        onValidateFail?: (errors: { [key in FieldKey]: FieldError<FieldValue>; }, options?: ValidateOptions) => void;
    }) => void;
    registerFormWatcher: (item: any) => () => void;
    registerStateWatcher: (item: any) => () => void;
    registerWatcher: (item: any) => () => void;
    registerField: (item: Control<FormData, FieldValue, FieldKey>) => () => void;
    private getRegisteredFields;
    getRegisteredField: (field?: FieldKey) => Control<FormData, FieldValue, FieldKey>;
    private notify;
    innerSetInitialValues: (values: Partial<FormData>) => void;
    innerSetInitialValue: (field: FieldKey, value: FieldValue) => void;
    private _getIterativelyKeysByField;
    private _inTouchFields;
    private _popTouchField;
    private _pushTouchField;
    /**
     *
     * 内部使用，更新value，会同时触发onChange 和 onValuesChange
     * @options.isFormList  强制更新field对应的组件包括其子组件,form
     */
    innerSetFieldValue: (field: FieldKey, value: FieldValue, options?: {
        isFormList?: boolean;
        ignore?: boolean;
    }) => void;
    innerGetStore: () => Partial<FormData>;
    innerGetStoreStatus: () => {
        submitStatus: "error" | "init" | "success" | "submitting";
    };
    innerGetFieldValue: (field: FieldKey) => any;
    getTouchedFields: () => FieldKey[];
    setFieldValue: (field: FieldKey, value: FieldValue) => void;
    setFieldsValue: (values: DeepPartial<FormData>) => void;
    setFields: (obj: { [field in FieldKey]?: {
        value?: FieldValue;
        error?: FieldError<FieldValue>;
        touched?: boolean;
        warning?: React.ReactNode;
    }; }) => void;
    getFieldValue: (field: FieldKey) => FieldValue;
    getFieldError: (field: FieldKey) => FieldError<FieldValue> | null;
    getFieldsError: (fields?: FieldKey[]) => { [key in FieldKey]?: FieldError<FieldValue>; };
    getFields: () => Partial<FormData>;
    getFieldsValue: (fields?: FieldKey[]) => Partial<FormData>;
    resetFields: (fieldKeys?: FieldKey | FieldKey[]) => void;
    /**
     * 对外暴露的校验接口，需兼容历史调用方式。
     *
     * 支持以下任意组合：
     * 1. 仅字段：validate(['name', 'age'])
     * 2. 仅配置：validate({ validateOnly: true })
     * 3. 仅回调：validate((errors, values) => {...})
     * 4. 字段 + 回调：validate(['name'], (errors, values) => {...})
     *
     * 内部通过“猜参数”完成解析：
     * - 字段：找字段 (controlItems)：判断第一个参数是不是数组。如果是，就去所有注册的表单控件 (allItems) 里过滤出匹配的控件；如果不是，就默认校验整个表单的所有控件。
     * - 配置：找配置 (options)：判断第一个或第二个参数是不是对象（isObject）。谁是对象，就把谁当作校验配置（比如 validateOnly）。
     * - 回调：找回调 (callback)：在一堆参数里挨个找，谁是函数（isFunction），就把谁当成结束后的回调函数。如果都没传，就给一个默认的空函数 () => {}。
     */
    validate: FormValidateFn<FormData, FieldValue, FieldKey>;
    private toggleSubmitStatus;
    submit: () => void;
    getFieldsState: (fields?: FieldKey[]) => { [key in FieldKey]?: FieldState<FieldValue>; };
    clearFields: (fieldKeys?: FieldKey | FieldKey[]) => void;
}
export default Store;
