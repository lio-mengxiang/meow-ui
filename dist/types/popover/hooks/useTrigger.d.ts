import { default as React } from 'react';
export declare function useTrigger({ disabled, readOnly, trigger, visible, setVisibleChange }: {
    disabled: any;
    readOnly: any;
    trigger: any;
    visible: any;
    setVisibleChange: any;
}): {
    getTriggerNode: (children: React.ReactNode) => React.ReactNode;
    getPopupProps: () => any;
    triggerRef: React.RefObject<HTMLElement>;
};
