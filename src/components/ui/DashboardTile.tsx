import { CustomIcon } from '../ui/CustomIcon';
import './DashboardTile.css';

interface DashboardTileProps {
    label: string;
    sub: string;
    cls: string;
    icon: string;
    onClick?: () => void;
}

export const DashboardTile = ({ label, sub, cls, icon, onClick }: DashboardTileProps) => {
    return (
        <button
            className={`tile ${cls}`}
            type="button"
            aria-label={label}
            onClick={onClick}
        >
            <div className="tile-content">
                <div className="tile-icon" aria-hidden="true">
                    <CustomIcon name={icon} />
                </div>
                <div className="tile-text">
                    <div className="label">{label}</div>
                    <div className="sub">{sub}</div>
                </div>
            </div>
        </button>
    );
};
