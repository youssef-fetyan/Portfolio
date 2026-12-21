import { STORAGE_KEYS } from '@/config/site';

const BOOTSTRAP_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('${STORAGE_KEYS.theme}');if(t!=='light'&&t!=='dark'){t='dark';}d.setAttribute('data-theme',t);d.style.colorScheme=t;var m=/^\\/(?:en|ar)\\/client(?:\\/|$)/.test(location.pathname)?'client':'recruiter';d.setAttribute('data-mode',m);}catch(e){}})();`;

export function ThemeScript() {
  return (
    <script
      id="theme-mode-bootstrap"
      dangerouslySetInnerHTML={{ __html: BOOTSTRAP_SCRIPT }}
    />
  );
}
