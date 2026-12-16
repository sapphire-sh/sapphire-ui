import { writeFileSync } from 'node:fs';
import { themeCss } from '../src/themeCss.ts';
import { colorTokens } from '../src/tokens.ts';

writeFileSync(new URL('../src/theme.css', import.meta.url), themeCss(colorTokens));
