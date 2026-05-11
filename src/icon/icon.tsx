import { forwardRef, type PropsWithChildren } from 'react';
import type { IconProps } from './interface';
import { getSize } from './utils';

const defaultProps = {
  size: '1em',
};

export const Icon = forwardRef<SVGSVGElement, PropsWithChildren<IconProps>>(
  (baseProps, ref) => {
    const mergeProps = { ...defaultProps, ...baseProps };
    const {
      className,
      size,
      style,
      children,
      useStrokeCurrentColor,
      useFillCurrentColor,
      ...rest
    } = mergeProps;

    const [width, height] = getSize(size);

    return (
      // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
      <svg
        ref={ref}
        className={className}
        width={width}
        height={height}
        style={style}
        focusable="false"
        stroke={useStrokeCurrentColor ? 'currentColor' : 'none'}
        fill={useFillCurrentColor ? 'currentColor' : 'none'}
        {...rest}
      >
        {children}
      </svg>
    );
  },
);
