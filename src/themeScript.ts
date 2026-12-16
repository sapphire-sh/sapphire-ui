export const THEME_STORAGE_KEY = 'theme';

export const THEME_SCRIPT = `try{const theme=localStorage.getItem('${THEME_STORAGE_KEY}');if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme}catch{}`;
