import { Instagram, Mail } from 'lucide-react';

const INSTAGRAM_URL = 'https://ig.me/m/tato.tabacaria_';

export function Footer() {
 return (
 <footer className="border-t border-border/30 bg-card/50">
 <div className="max-w-7xl mx-auto px-6 py-16">
 <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
 {/* Brand */}
 <div>
 <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">TATOS</span>
 <span className="block text-[9px] uppercase tracking-[0.4em] text-muted-foreground mt-[-2px] mb-4">Tabacaria</span>
 <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
 Curadoria exclusiva de acessórios premium para quem valoriza qualidade e autenticidade.
 </p>
 </div>

 {/* Links */}
 <div>
 <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-foreground mb-4">Navegação</h4>
 <div className="flex flex-col gap-3">
 <a href="#inicio" className="text-sm text-muted-foreground hover:text-primary transition-colors">Início</a>
 <a href="#catalogo" className="text-sm text-muted-foreground hover:text-primary transition-colors">Catálogo</a>
 <a href="/termos" className="text-sm text-muted-foreground hover:text-primary transition-colors">Termos de Uso</a>
 <a href="/privacidade" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacidade</a>
 </div>
 </div>

 {/* Social */}
 <div>
 <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-foreground mb-4">Contato</h4>
 <div className="flex flex-col gap-3">
 <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-instagram transition-colors">
 <Instagram className="h-4 w-4" /> @tato.tabacaria_
 </a>
 <span className="flex items-center gap-2 text-sm text-muted-foreground">
 <Mail className="h-4 w-4" /> Atendimento via Instagram
 </span>
 </div>
 </div>
 </div>

 <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
 <p className="text-xs text-muted-foreground/50">© {new Date().getFullYear()} Tatos Tabacaria. Todos os direitos reservados.</p>
 <p className="text-[10px] text-muted-foreground/30 uppercase tracking-wider">Premium Tobacco Accessories</p>
 </div>
 </div>
 </footer>
 );
}
