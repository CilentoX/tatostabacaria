import { useEffect, useState, useMemo } from 'react';
import { Send, Package, Search, X, Check, AlertTriangle, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { api, type Product, type Category } from '../lib/api';

const INSTAGRAM_URL = 'https://ig.me/m/tato.tabacaria_';

function ClipboardFallbackModal({ message, onClose }: { message: string; onClose: () => void }) {
 return (
 <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
 <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-2xl overflow-hidden">
 <div className="p-5 border-b border-border flex items-center justify-between">
 <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Copiar mensagem</h3>
 <button onClick={onClose} className="p-1 rounded-sm text-muted-foreground hover:text-foreground transition-colors"><X className="h-4 w-4" /></button>
 </div>
 <div className="p-5 space-y-4">
 <p className="text-xs text-muted-foreground">Seu navegador não permitiu cópia automática. Selecione e copie manualmente:</p>
 <textarea readOnly value={message} onClick={(e) => (e.target as HTMLTextAreaElement).select()} className="w-full h-32 bg-background border border-border rounded-lg p-3 text-xs text-foreground font-mono resize-none focus:outline-none focus:border-primary" />
 <div className="flex gap-3">
 <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-instagram hover:bg-instagram-hover text-white text-xs font-bold uppercase tracking-wider transition-colors"><Send className="h-3.5 w-3.5" /> Abrir Instagram</a>
 <button onClick={onClose} className="px-4 py-3 rounded-lg border border-border text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">Fechar</button>
 </div>
 </div>
 </div>
 </div>
 );
}

function getAssetUrl(src: string): string {
 if (src.startsWith('/uploads/')) return src;
 return src;
}

export function Catalog() {
 const [products, setProducts] = useState<Product[]>([]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState('');
 const [categories, setCategories] = useState<Category[]>([]);
 const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
 const [search, setSearch] = useState('');
 const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
 const [fallbackMessage, setFallbackMessage] = useState<string | null>(null);

 const loadProducts = () => {
 setLoading(true);
 setError('');
 Promise.all([api.getProducts(), api.getCategories()])
 .then(([prods, cats]) => { setProducts(prods); setCategories(cats); })
 .catch((err) => setError(err.message))
 .finally(() => setLoading(false));
 };

 useEffect(() => { loadProducts(); }, []);

 const filteredProducts = useMemo(() => {
 let result = products;
 if (selectedCategoryId !== null) result = result.filter((p) => (p as any).categoryId === selectedCategoryId);
 if (search.trim()) { const term = search.toLowerCase().trim(); result = result.filter((p) => p.name.toLowerCase().includes(term)); }
 return result;
 }, [products, selectedCategoryId, search]);

 const toggleSelect = (id: number) => { setSelectedIds((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; }); };

 const sendSelectionToInstagram = async () => {
 const selectedProducts = products.filter((p) => selectedIds.has(p.id));
 if (selectedProducts.length === 0) return;
 const list = selectedProducts.map((p) => `• ${p.name}`).join('\n');
 const message = `Olá! Tenho interesse nos seguintes produtos:\n\n${list}\n\nPoderia me passar mais informações?`;
 try { await navigator.clipboard.writeText(message); toast.success('Mensagem copiada! Cole no Instagram.', { duration: 3000 }); window.open(INSTAGRAM_URL, '_blank'); } catch { setFallbackMessage(message); }
 };

 const clearSelection = () => setSelectedIds(new Set());

 return (
 <section id="catalogo" className="py-24 px-6 relative">
 <div className="max-w-7xl mx-auto">
 <div className="mb-16 text-center">
 <p className="text-xs font-bold text-primary uppercase tracking-[0.4em] mb-4">Coleção Exclusiva</p>
 <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl font-bold text-foreground mb-4">Nossos Produtos</h2>
 <div className="w-20 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
 <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">Seleção curada dos melhores acessórios premium. Peça direto pelo nosso Instagram.</p>
 </div>

 {!loading && !error && products.length > 0 && (
 <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
 <div className="flex items-center gap-1 p-1 bg-secondary/50 rounded-lg border border-border/50 overflow-x-auto max-w-full">
 {categories.map((cat) => (
 <button key={cat.id} onClick={() => setSelectedCategoryId(selectedCategoryId === cat.id ? null : cat.id)} className={'flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ' + (selectedCategoryId === cat.id ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-secondary')}>
 <Package className="h-3.5 w-3.5" /> {cat.name}
 </button>
 ))}
 </div>
 <div className="relative w-full md:w-72">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
 <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar produto..." className="w-full bg-card border border-border/50 rounded-lg pl-10 pr-9 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all" />
 {search && (<button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"><X className="h-3.5 w-3.5" /></button>)}
 </div>
 </div>
 )}

 {!loading && !error && (selectedCategoryId !== null || search.trim()) && (
 <p className="text-xs text-muted-foreground mb-8 text-center md:text-left">{filteredProducts.length} {filteredProducts.length === 1 ? 'produto encontrado' : 'produtos encontrados'}</p>
 )}

 {loading && (
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
 {Array.from({ length: 8 }).map((_, i) => (
 <div key={i} className="rounded-xl overflow-hidden bg-card border border-border/30">
 <div className="aspect-[4/5] bg-secondary/50 animate-pulse" />
 <div className="p-5 space-y-3"><div className="h-5 bg-secondary/50 rounded animate-pulse w-2/3" /><div className="h-10 bg-secondary/50 rounded-lg animate-pulse" /></div>
 </div>
 ))}
 </div>
 )}

 {!loading && error && (
 <div className="text-center py-24">
 <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-500/10 mb-4"><AlertTriangle className="h-7 w-7 text-red-400" /></div>
 <p className="text-red-400 text-sm font-medium mb-4">{error}</p>
 <button onClick={loadProducts} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-secondary border border-border text-xs font-bold uppercase tracking-wider text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"><RefreshCw className="h-3.5 w-3.5" /> Tentar Novamente</button>
 </div>
 )}

 {!loading && !error && products.length === 0 && (
 <div className="flex flex-col items-center justify-center py-24 text-center">
 <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-5"><Package className="h-8 w-8 text-muted-foreground/40" /></div>
 <p className="text-base font-medium text-foreground mb-1">Catálogo vazio</p>
 <p className="text-sm text-muted-foreground">Nenhum produto disponível no momento.</p>
 </div>
 )}

 {!loading && !error && products.length > 0 && filteredProducts.length === 0 && (
 <div className="flex flex-col items-center justify-center py-20 text-center">
 <Search className="h-10 w-10 text-muted-foreground/20 mb-4" />
 <p className="text-sm font-medium text-foreground mb-1">Nenhum resultado</p>
 <p className="text-xs text-muted-foreground">Tente ajustar os filtros ou o termo de busca.</p>
 <button onClick={() => { setSelectedCategoryId(null); setSearch(''); }} className="mt-4 text-xs font-bold text-primary hover:text-primary/80 uppercase tracking-wider transition-colors">Limpar filtros</button>
 </div>
 )}

 {!loading && !error && filteredProducts.length > 0 && (
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
 {filteredProducts.map((product) => (
 <div key={product.id} className="group relative rounded-xl overflow-hidden bg-card border border-border/30 card-luxury">
 <div className="aspect-[4/5] overflow-hidden bg-secondary relative">
 {product.type === 'image' ? (
 <img src={getAssetUrl(product.src)} alt={product.name} loading="lazy" decoding="async" className="w-full h-full object-cover img-reveal" />
 ) : (
 <>
 <video src={getAssetUrl(product.src)} autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
 <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/50 backdrop-blur-sm"><Package className="h-3 w-3 text-white fill-white" /></div>
 </>
 )}
 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
 <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSelect(product.id); }} className={`absolute top-3 left-3 z-10 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${selectedIds.has(product.id) ? 'bg-primary border-primary text-primary-foreground' : 'border-white/70 bg-black/30 backdrop-blur-sm text-transparent hover:border-primary'}`} aria-label={selectedIds.has(product.id) ? 'Remover da seleção' : 'Adicionar à seleção'}><Check className="h-3.5 w-3.5" /></button>
 <div className="absolute inset-x-0 bottom-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
 <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-primary hover:bg-accent text-primary-foreground text-xs font-bold uppercase tracking-widest transition-colors duration-300 active:scale-[0.98]"><Send className="h-3.5 w-3.5" /> Pedir pelo Instagram</a>
 </div>
 </div>
 <div className="p-5">
 <div className="flex items-start justify-between gap-2 mb-1">
 <p className="font-bold text-sm text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-1">{product.name}</p>
 {product.price != null ? (
 <span className="shrink-0 text-xs font-bold text-primary whitespace-nowrap">R$ {Number(product.price).toFixed(2).replace('.', ',')}</span>
 ) : (
 <span className="shrink-0 text-[10px] font-bold text-primary/80 border border-primary/30 px-1.5 py-0.5 rounded uppercase tracking-wider whitespace-nowrap">Consulte</span>
 )}
 </div>
 {product.description && (<p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2 mb-1.5">{product.description}</p>)}
 <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">{product.type === 'video' ? 'Vídeo' : 'Imagem'}</p>
 </div>
 </div>
 ))}
 </div>
 )}
 </div>

 {selectedIds.size > 0 && (
 <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-fade-in-up">
 <div className="flex items-center gap-3 px-5 py-3 rounded-full glass-panel bg-card/95 border border-border shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
 <div className="flex items-center gap-2">
 <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">{selectedIds.size}</div>
 <span className="text-xs font-medium text-foreground whitespace-nowrap">{selectedIds.size === 1 ? 'produto selecionado' : 'produtos selecionados'}</span>
 </div>
 <div className="w-px h-5 bg-border" />
 <button onClick={sendSelectionToInstagram} className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-instagram hover:bg-instagram-hover text-white text-xs font-bold uppercase tracking-wider transition-colors"><Send className="h-3 w-3" /> Enviar no Instagram</button>
 <button onClick={clearSelection} className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors" aria-label="Limpar seleção"><X className="h-3.5 w-3.5" /></button>
 </div>
 </div>
 )}

 {fallbackMessage && (<ClipboardFallbackModal message={fallbackMessage} onClose={() => setFallbackMessage(null)} />)}
 </section>
 );
}
