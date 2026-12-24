import next from 'eslint-config-next/core-web-vitals';

const config = [
  { ignores: ['.next/**', 'out/**', 'next-env.d.ts'] },
  ...next,
  // New React Compiler rules: existing components still break them, without a visible bug.
  { rules: { 'react-hooks/set-state-in-effect': 'warn', 'react-hooks/refs': 'warn', 'react-hooks/static-components': 'warn', 'react-hooks/error-boundaries': 'warn' } },
];
export default config;
