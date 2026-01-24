import * as React from 'react';
import * as runtime from 'react/jsx-runtime';

interface MDXProps {
  code: string;
  components?: Record<string, React.ComponentType<any>>;
}

const getMDXComponent = (code: string) => {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
};

export function MDXContent({ code, components }: MDXProps) {
  const Component = React.useMemo(() => getMDXComponent(code), [code]);
  return <Component components={components} />;
}
