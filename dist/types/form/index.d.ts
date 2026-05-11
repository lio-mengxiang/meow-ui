import { FormContext } from './context';
import { default as FormControl } from './control';
import { Form as FormComp } from './form';
import { FormItem } from './form-item';
import { FormList } from './form-list';
import { FormProviderComponent } from './form-provider';
import { default as useFormContext } from './hooks/useContext';
import { useFormErrors } from './hooks/useFormErrors';
import { useFormState } from './hooks/useState';
import { useWatch } from './hooks/useWatch';
import { FormInstance, FormItemProps, FormProps, FormProviderProps } from './interface';
import { useForm } from './useForm';
export type { FormInstance, FormItemProps, FormProps, FormProviderProps };
type RefForm = typeof FormComp;
export interface FormComponent extends RefForm {
    Item: typeof FormItem;
    List: typeof FormList;
    Control: typeof FormControl;
    Provider: typeof FormProviderComponent;
    useForm: typeof useForm;
    useFormContext: typeof useFormContext;
    useWatch: typeof useWatch;
    useFormState: typeof useFormState;
    FormContext: typeof FormContext;
    useFormErrors: typeof useFormErrors;
}
export declare const Form: FormComponent;
