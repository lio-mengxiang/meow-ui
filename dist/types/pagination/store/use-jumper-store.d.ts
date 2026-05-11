import { RefInputType } from '../../input';
export interface PageJumperProps {
    disabled?: boolean;
    rootPrefixCls?: string;
    allPages: number;
    current: number;
    onPageNumberChange?: (value: any) => void;
    showCurrent?: boolean;
}
export declare function useJumperStore(props: PageJumperProps, initInputText: number | undefined): {
    inputText: number;
    inputRef: import('react').RefObject<RefInputType>;
    handleChange: (val: any) => void;
    handleJump: () => void;
    showCurrent: boolean;
};
