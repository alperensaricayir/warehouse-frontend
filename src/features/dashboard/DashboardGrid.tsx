import { DashboardTile } from '../../components/ui/DashboardTile';
import '../../components/ui/DashboardTile.css';

// Define permissions type
export type UserPermissions = {
    [key: string]: boolean | undefined;
};

interface DashboardGridProps {
    permissions?: UserPermissions;
}

export const DashboardGrid = ({ permissions = {
    "Barkod": true,
    "Sayım": true,
    "Fiyat": true,
    "Alış": true,
    "Satış": true,
    "Raf Takipli Transfer": true,
    "Ambar Transferi": true,
    "Sayım Fişi Oluştur": true,
    "Sayım Fazlası Fişi": true,
    "Raf Tanımla": true,
    "Raf Takipli Sayım": true,
    "Parametre Ayarları": true,
    "Kullanıcı Tanımları": true,
    "Hızlı Satış": true
} }: DashboardGridProps) => {

    const navigate = (path: string) => {
        console.log(`Navigating to: ${path}`);
        // In a real app: history.push(path)
    };

    const tiles = [
        { label: "Barkod", sub: "Hızlı Barkod Okuma", cls: "g-orange", icon: "barcode" },
        { label: "Sayım", sub: "Depo Sayım İşlemleri", cls: "g-purple", icon: "edit" },
        { label: "Fiyat", sub: "Fiyat Gör & Güncelle", cls: "g-blue", icon: "money" },
        { label: "Alış", sub: "Satınalma İrsaliyesi", cls: "g-green", icon: "down" },
        { label: "Satış", sub: "Satış İrsaliyesi", cls: "g-red", icon: "up" },
        { label: "Raf Takipli Transfer", sub: "Raf Bazlı Stok Transferi", cls: "g-blue", icon: "turn" },
        { label: "Ambar Transferi", sub: "Depolar Arası Transfer", cls: "g-purple", icon: "turn" },
        { label: "Sayım Fişi Oluştur", sub: "Yeni Sayım Fişi", cls: "g-slate", icon: "plus" },
        { label: "Sayım Fazlası Fişi", sub: "Sayım Farklarını İşle", cls: "g-amber", icon: "plus" },
        { label: "Raf Tanımla", sub: "Raf Yeri Tanımlama", cls: "g-green", icon: "menu" },
        { label: "Raf Takipli Sayım", sub: "Raf Adresli Sayım", cls: "g-green", icon: "menu" },
        { label: "Parametre Ayarları", sub: "Sistem ve Cihaz Ayarları", cls: "g-slate", icon: "gear" },
        { label: "Kullanıcı Tanımları", sub: "Kullanıcı ve Yetkiler", cls: "g-amber", icon: "user" },
        { label: "Hızlı Satış", sub: "Perakende Satış Ekranı", cls: "g-red", icon: "cart" }
    ];

    const visibleTiles = tiles.filter(t => {
        return permissions[t.label] !== false;
    });

    return (
        <main className="container">
            <div className="page-head">
                <div>
                    <h1>Hızlı İşlemler</h1>
                    <p>Günlük operasyonları hızlandırmak için sık kullanılan modüller.</p>
                </div>
            </div>

            <section className="grid" id="tiles" aria-label="Hızlı işlem kartları">
                {visibleTiles.map((tile, index) => (
                    <DashboardTile
                        key={index}
                        label={tile.label}
                        sub={tile.sub}
                        cls={tile.cls}
                        icon={tile.icon}
                        onClick={() => navigate(tile.label)}
                    />
                ))}
            </section>
        </main>
    );
};
