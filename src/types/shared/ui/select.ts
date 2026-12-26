import type { FunctionComponent, SVGProps } from 'react';

export interface SelectOption<T = string> {
  label: string;
  value: T;
  Icon?: FunctionComponent<SVGProps<SVGSVGElement>>;
}
