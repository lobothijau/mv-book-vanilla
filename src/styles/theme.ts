import { css } from 'lit';

export const theme = css`
  :host {
    /* Primary */
    --mv-primary: #007AB4;
    --mv-primary-light: #E7F7FF;
    --mv-primary-disabled: #99CAE1;
    --mv-primary-placeholder: #66AFD2;
    --mv-primary-secondary: #3395C3;

    /* Text */
    --mv-foreground: #262B2D;
    --mv-muted-foreground: #525B5E;
    --mv-placeholder: #8F989B;

    /* Surface & Background */
    --mv-background: #F8FAFB;
    --mv-surface: #FFFFFF;
    --mv-muted: #F0F4F5;
    --mv-accent: #E7F7FF;

    /* Feedback */
    --mv-destructive: #EF4444;
    --mv-success: #16A34A;
    --mv-success-light: #DCFCE7;
    --mv-warning: #F59E0B;
    --mv-warning-light: #FEF3C7;

    /* Borders */
    --mv-border: #CBD5D8;
    --mv-border-light: #E8EDEF;

    /* Gradient */
    --mv-gradient-start: #007AB4;
    --mv-gradient-end: #00A3D9;

    /* Radii */
    --mv-radius-sm: 8px;
    --mv-radius-md: 12px;
    --mv-radius-lg: 14px;
    --mv-radius-xl: 16px;

    /* Shadows */
    --mv-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
    --mv-shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    --mv-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

    /* Font */
    --mv-font: 'Nunito', system-ui, sans-serif;

    /* Spacing */
    --mv-space-xs: 4px;
    --mv-space-sm: 8px;
    --mv-space-md: 12px;
    --mv-space-lg: 16px;
    --mv-space-xl: 20px;
    --mv-space-2xl: 24px;

    font-family: var(--mv-font);
    color: var(--mv-foreground);
  }
`;
