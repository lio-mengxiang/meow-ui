import { ValidateMessagesTemplateType } from 'b-validate';
import { CSSProperties, FormHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { Options as ScrollIntoViewOptions } from 'scroll-into-view-if-needed';
import { FieldError, FormItemChildrenFn, InnerMethodsReturnType, KeyType } from './interface-inner';
import { default as Store } from './store';
/**
 * @title Form Props
 */
export interface FormProps<FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType> extends Omit<FormHTMLAttributes<any>, 'className' | 'onChange' | 'onSubmit'> {
    /**
     * @zh 表单的样式属性
     * @en Style properties of form
     */
    style?: CSSProperties;
    /**
     * @zh 表单的类名
     * @en Class name of form
     */
    className?: string;
    /**
     * @zh 是否禁用表单
     * @en Whether to disable the form
     */
    disabled?: boolean;
    /**
     * @zh form
     * @en form
     */
    form?: FormInstance<FormData, FieldValue, FieldKey>;
    /**
     * @zh 设置后，会作为表单控件 `id`的前缀。
     * @en prefix of `id` attr
     */
    id?: string;
    /**
     * @zh 设置表单初始值
     * @en Default value of form data
     */
    initialValues?: Partial<FormData>;
    /**
     * @zh
     * 触发验证的时机。
     * @en
     * When to trigger verification.
     * @default onChange
     */
    validateTrigger?: string | string[];
    /**
     * @zh 任意表单项值改变时候触发。第一个参数是被改变表单项的值，第二个参数是所有的表单项值
     * @en Callback when any form item value changes.The first is the changed value, and the second is the value of all items
     */
    onValuesChange?: (value: Partial<FormData>, values: Partial<FormData>) => void;
    /**
     * @zh 表单项值改变时候触发。和 onValuesChange 不同的是只会在用户操作表单项时触发
     * @en Callback when the form item value changes. Unlike `onValuesChange`, it will only be called when the user manipulates the form item
     */
    onChange?: (value: Partial<FormData>, values: Partial<FormData>) => void;
    /**
     * @zh 验证失败后滚动到第一个错误字段。
     * @en Whether scroll to first error item after validation fails.
     */
    scrollToFirstError?: boolean | ScrollIntoViewOptions;
    /**
     * @zh 校验提示信息模板
     * @en validation prompt template
     */
    validateMessages?: Partial<{
        [key in keyof ValidateMessagesTemplateType]: ValidateMessagesTemplateType[key] extends string ? ValidateMessagesTemplateType[key] | ((data: any, { label }: {
            label: any;
        }) => any) : Partial<Record<keyof ValidateMessagesTemplateType[key], string | ((data: any, { label }: {
            label: any;
        }) => any)>>;
    }>;
    /**
     * @zh 数据验证成功后回调事件
     * @en Callback when submit data
     */
    onSubmit?: (values: FormData) => void | Promise<any>;
    /**
     * @zh 数据验证失败后回调事件
     * @en Callback when validate fail
     */
    onSubmitFailed?: (errors: {
        [key: string]: FieldError;
    }) => void | Promise<any>;
}
/**
 * @title Form.Item
 */
export interface FormItemProps<FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType> extends Omit<HTMLAttributes<any>, 'className' | 'children'> {
    /**
     * @zh 设置控件初始值.(初始值，请不要使用受控组件的defaultValue了)
     * @en Default value
     */
    initialValue?: FieldValue;
    /**
     * @zh 受控组件的唯一标示
     * @en Unique identification of controlled components
     */
    field?: FieldKey;
    /**
     * @zh 校验失败时的错误提示信息。
     * @en Error message when validation fails.
     */
    label?: string;
    /**
     * @zh 是否禁用，优先级高于 `Form` 的 `disabled` 属性
     * @en Whether the FormItem is disabled. Priority is higher than the `disabled` prop of `Form`
     */
    disabled?: boolean;
    /**
     * @zh 受控模式下的验证规则，[RulesProps](#rules)
     * @en Validation rules in controlled component, [RulesProps](#rules)
     */
    rules?: RulesProps<FieldValue>[];
    /**
     * @zh 接管子节点，搜集子节点值的时机。
     * @en When to take over and collecting the child nodes.
     * @default onChange
     */
    trigger?: string;
    /**
     * @zh 子节点被接管的值的属性名，默认是 `value`,比如 `<Checkbox>` 为 `checked`。
     * @en The attribute name of the child node being taken over, default is `value`, ex, `<Checkbox>` is `checked`.
     * @default value
     */
    triggerPropName?: string;
    /**
     * @zh 指定在子节点触发`onChange`事件时如何处理值。（如果自定义了`trigger`属性，那么这里的参数就是对应的事件回调函数的参数类型）
     * @en Specify how to handle the value when the child node triggers the `onChange` event. (If the `trigger` attribute is customized, then the parameter here is the parameter type of the corresponding event callback function)
     */
    getValueFromEvent?: (...args: any[]) => FieldValue;
    /**
     * @zh
     * 触发验证的时机。取值和跟包裹的控件有关系，控件支持的触发事件，都可以作为值。
     * 例如`Input`支持的 `onFocus`、 `onBlur`、 `onChange` 都可以作为 `validateTrigger` 的值。传递为 `[]` 时，
     * 仅会在调用表单 `validate` 方法时执行校验规则。
     * @en
     * When to trigger verification. The value is related to the wrapped item, and all events supported.
     * For example, `onFocus`, `onBlur`, and `onChange` supported by `Input` can be used as the value of `validateTrigger`.
     * When passed as `[]`, the validation rules will only be executed when the form `validate` method is called
     * @default onChange
     */
    validateTrigger?: string | string[];
    /**
     * @zh
     * 不渲染任何外部标签/样式，只进行字段绑定。**注意**: 设置该属性为true时，该字段若未通过校验，
     * 错误信息将不会显示出来。可以传入对象，并设置 showErrorTip 为true，错误信息将会展示在上层 formItem 节点下。
     * @en
     * No external tags/styles are rendered, only binding field. **Notice**: When set to true, if the field verification failed,
     * the error message will not be displayed. You can pass in an object and set showErrorTip to true(Support at `2.5.0`),
     * The error message will be displayed under the upper formItem node
     */
    noStyle?: boolean | {
        showErrorTip: boolean;
    };
    /**
     * @zh
     * 是否必选，会在 `label` 标签前显示加重红色符号，如果这里不设置，会从 rules 中寻找是否是 required
     * @en
     * Whether the FormItem is Required, Will display an red symbol in front of the `label` label.
     * If it is not set here, it will look for `required` from the rules
     */
    required?: boolean;
    /**
     * @zh 隐藏表单项. 表单字段值仍然会被获取
     * @en hide the form item
     */
    hidden?: boolean;
    /**
     * @zh 额外的提示内容。
     * @en Additional hint content.
     */
    extra?: ReactNode;
    /**
     * @zh 校验状态
     * @en Validate status
     */
    validateStatus?: 'success' | 'warning' | 'error' | 'validating';
    /**
     * @zh 将控件的 `value` 进行一定的转换再保存到form中。
     * @en Convert the `value` to the FormItem
     */
    normalize?: (value: FieldValue | undefined, prevValue: FieldValue | undefined, allValues: Partial<FormData>) => any;
    /**
     * @zh 将Form内保存的当前控件对应的值进行一定的转换，再传递给控件。
     * @en Convert the `value` of the FormItem to children;
     */
    formatter?: (value: FieldValue | undefined) => any;
    /**
     * @zh 设置依赖字段。当依赖的字段值改变时，触发自身的校验。如果是想动态渲染某个表单控件/表单区域，使用 shouldUpdate
     * @en the dependency fields. When the value of the dependent field changes, trigger its own validation.If you want to dynamically render a form control/form area, use shouldUpdate
     */
    dependencies?: string[];
    /**
     * @zh 是否在其他控件值改变时候重新渲染当前区域。设置为true时候，表单的任意改变都会重新渲染该区域。
     * @en Whether to re-render when other FormItem value change. When set to true, any changes to the Form will re-render.
     */
    shouldUpdate?: boolean | ((prevValues: Partial<FormData>, currentValues: Partial<FormData>, info: {
        isFormList?: boolean;
        field?: FieldKey | FieldKey[];
        isInner?: boolean;
    }) => boolean);
    /**
     * @zh 内部使用属性，用户无需使用
     * @en Internal use property, no need to reflect in the document
     */
    isFormList?: boolean;
    /**
     * @zh `ReactNode` 类型与函数类型的 children
     * @en `ReactNode` type and Fuction type children
     */
    children?: React.ReactNode | FormItemChildrenFn<FormData, FieldValue, FieldKey>;
}
/**
 * @title Form.List
 */
export interface FormListProps<SubFieldValue = any, SubFieldKey extends KeyType = string, FieldKey extends KeyType = string> {
    /**
     * @zh 字段名
     * @en Field name
     */
    field: FieldKey;
    /**
     * @zh 初始值
     * @en Default value
     */
    initialValue?: SubFieldValue[];
    /**
     * @zh FormItemProps['noStyle'].  `rules` 存在时默认为 `false`(需要渲染校验信息)，否则默认为 `true`
     * @en FormItemProps['noStyle'].Defaults to `false` when `rules` exists (requires rendering validation information), otherwise defaults to `true`
     */
    noStyle?: FormItemProps['noStyle'];
    /**
     * @zh 受控模式下的验证规则，[RulesProps](#rules)
     * @en Validation rules in controlled component, [RulesProps](#rules)
     */
    rules?: RulesProps<SubFieldValue[]>[];
    /**
     * @zh 函数类型的 children
     * @en Function type children
     */
    children?: (fields: {
        key: number;
        field: SubFieldKey;
    }[], operation: {
        add: (defaultValue?: SubFieldValue, index?: number) => void;
        remove: (index: number) => void;
        move: (fromIndex: number, toIndex: number) => void;
    }) => React.ReactNode;
}
/**
 * @title Form.Provider
 */
export interface FormProviderProps {
    /**
     * @zh 包裹的任意 `Form` 组件的值改变时，该方法会被调用
     * @en This method is called when the value of any wrapped `Form` component changes
     */
    onFormValuesChange?: (id: string | undefined, changedValues: any, { forms, }: {
        forms: {
            [key: string]: FormInstance;
        };
    }) => void;
    /**
     * @zh 包裹的任意 `Form` 组件触发提交时，该方法会被调用
     * @en This method will be called when any wrapped `Form` component triggers a submit
     */
    onFormSubmit?: (id: string | undefined, values: any, { forms, }: {
        forms: {
            [key: string]: FormInstance;
        };
    }) => void;
}
/**
 * @title Form Rules Props
 */
export interface RulesProps<FieldValue = any> {
    /**
     * @zh 触发验证的时机。
     * @en When to trigger verification.
     */
    validateTrigger?: string | string[];
    /**
     * @zh 校验失败时的展示级别。
     * @en The display level when validation fails.
     */
    validateLevel?: 'error' | 'warning';
    /**
     * @zh 是否必填。
     * @en Whether it is required.
     */
    required?: boolean;
    /**
     * @zh 数据类型校验。
     * @en Data type validation.
     */
    type?: string;
    /**
     * @zh 校验精确长度。
     * @en Validate exact length.
     */
    length?: number;
    /**
     * @zh 校验最大长度。
     * @en Validate maximum length.
     */
    maxLength?: number;
    /**
     * @zh 校验最小长度。
     * @en Validate minimum length.
     */
    minLength?: number;
    /**
     * @zh 校验是否包含指定的数组元素。
     * @en Validate whether it includes specific array elements.
     */
    includes?: boolean;
    /**
     * @zh 深度对比是否完全相等。
     * @en Deep comparison for exact equality.
     */
    deepEqual?: any;
    /**
     * @zh 校验是否为空。
     * @en Validate whether it is empty.
     */
    empty?: boolean;
    /**
     * @zh 校验最小值。
     * @en Validate minimum value.
     */
    min?: number;
    /**
     * @zh 校验最大值。
     * @en Validate maximum value.
     */
    max?: number;
    /**
     * @zh 校验是否精确等于指定数值。
     * @en Validate whether it is exactly equal to the specified value.
     */
    equal?: number;
    /**
     * @zh 校验是否为正数。
     * @en Validate whether it is a positive number.
     */
    positive?: boolean;
    /**
     * @zh 校验是否为负数。
     * @en Validate whether it is a negative number.
     */
    negative?: boolean;
    /**
     * @zh 校验是否包含指定的键名。
     * @en Validate whether it contains specified keys.
     */
    hasKeys?: string[];
    /**
     * @zh 校验是否匹配正则表达式。
     * @en Validate whether it matches the regular expression.
     */
    match?: RegExp;
    /**
     * @zh 校验是否全为大写。
     * @en Validate whether it is all uppercase.
     */
    uppercase?: boolean;
    /**
     * @zh 校验是否全为小写。
     * @en Validate whether it is all lowercase.
     */
    lowercase?: boolean;
    /**
     * @zh 强制要求必须为 true。
     * @en Must be true.
     */
    true?: boolean;
    /**
     * @zh 强制要求必须为 false。
     * @en Must be false.
     */
    false?: boolean;
    /**
     * @zh 自定义校验函数。
     * @en Custom validation function.
     */
    validator?: (value: FieldValue | undefined, callback: (error?: ReactNode) => void) => void;
    /**
     * @zh 校验失败时的错误提示信息。
     * @en Error message when validation fails.
     */
    message?: ReactNode;
}
/**
 * @title Form Instance
 */
export type FormInstance<FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType> = Pick<Store<FormData, FieldValue, FieldKey>, 'getFieldsValue' | 'getFieldValue' | 'getFieldError' | 'getFieldsError' | 'getTouchedFields' | 'getFields' | 'setFieldValue' | 'setFieldsValue' | 'setFields' | 'resetFields' | 'clearFields' | 'submit' | 'validate' | 'getFieldsState'> & {
    /**
     * @zh 滚动到指定字段。
     * @en Scroll to the specified field.
     */
    scrollToField: (field: FieldKey, options?: ScrollIntoViewOptions) => void;
    /**
     * @zh 仅在内部使用
     * @en Internal use only.
     */
    getInnerMethods: (inner?: boolean) => InnerMethodsReturnType<FormData, FieldValue, FieldKey>;
};
/**
 * @title Validate Options
 */
export interface ValidateOptions {
    validateOnly?: boolean;
    noScrollToFirstError?: boolean;
}
/**
 * @title useFieldState return type
 */
export type FieldState<FieldValue = any> = {
    /**
     * @zh 校验错误信息
     * @en Validation errors
     */
    errors: FieldError<FieldValue>[];
    /**
     * @zh 校验警告信息
     * @en Validation warnings
     */
    warnings: ReactNode[];
    /**
     * @zh 校验状态: "success" | "warning" | "error" | "validating"
     * @en Validation status: "success" | "warning" | "error" | "validating"
     */
    validateStatus: FormItemProps['validateStatus'] | undefined;
    /**
     * @zh 是否正在校验中
     * @en Whether it is validating
     */
    isSubmitting: boolean;
    /**
     * @zh 是否已经输入过
     * @en Whether it has been inputted
     */
    isTouched: boolean;
};
