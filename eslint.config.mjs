import powerbiVisualsConfigs from "eslint-plugin-powerbi-visuals";

export default [
    powerbiVisualsConfigs.configs.recommended,
    {
        ignores: ["node_modules/**", "dist/**", ".vscode/**", ".tmp/**"],
    },
    {
        rules: {
            "powerbi-visuals/insecure-random": "off",
            "powerbi-visuals/no-inner-outer-html": "off"
        }
    }
];