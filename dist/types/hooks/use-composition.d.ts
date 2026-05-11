import { ChangeEventHandler, CompositionEventHandler, KeyboardEventHandler } from 'react';
import { InputProps } from '../input/interface';
interface useCompositionProps {
    value: string;
    maxLength: number;
    onChange: InputProps['onChange'];
    onKeyDown: InputProps['onKeyDown'];
    onPressEnter: InputProps['onPressEnter'];
    normalizeHandler?: (type: InputProps['normalizeTrigger'][number]) => InputProps['normalize'];
}
/**
 * Handle input text like Chinese
 * chrome： compositionstart -> onChange -> compositionend
 * other browser: compositionstart -> compositionend -> onChange
 */
export declare function useComposition({ value, maxLength, onChange, onKeyDown, onPressEnter, normalizeHandler, }: useCompositionProps): {
    compositionValue: string;
    triggerValueChange: typeof onChange;
    handleCompositionStart: CompositionEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    handleCompositionEnd: CompositionEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    handleValueChange: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    handleKeyDown: KeyboardEventHandler<HTMLInputElement | HTMLTextAreaElement>;
};
export {};
