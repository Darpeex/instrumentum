import taiga from '@taiga-ui/eslint-plugin-experience-next';

export default [
    {
        ignores: ['dist/**', '.angular/**', 'coverage/**'],
    },
    ...taiga.configs.recommended,
];
