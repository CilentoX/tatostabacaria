import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES: Record<string, string> = {
  '/': 'Tatos Tabacaria — Acessórios Premium para Tabacaria',
  '/termos': 'Termos de Uso — Tatos Tabacaria',
  '/privacidade': 'Política de Privacidade — Tatos Tabacaria',
  '/admin/login': 'Painel Admin — Tatos Tabacaria',
  '/admin': 'Painel Admin — Tatos Tabacaria',
};

export function usePageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const title =
      TITLES[pathname] ||
      (pathname.startsWith('/admin')
        ? 'Painel Admin — Tatos Tabacaria'
        : 'Tatos Tabacaria — Acessórios Premium para Tabacaria');
    document.title = title;
  }, [pathname]);
}
