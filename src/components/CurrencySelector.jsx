import React from 'react';
import { useStore } from '../context/StoreContext';
import { Globe } from 'lucide-react';

const CurrencySelector = () => {
    const { currency, setCurrency, currencies } = useStore();

    return (
        <div className="glass-morphism" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 0.8rem',
            borderRadius: '10px'
        }}>
            <Globe size={16} color="var(--text-muted)" />
            <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    outline: 'none',
                    cursor: 'pointer'
                }}
            >
                {Object.keys(currencies).map(code => (
                    <option key={code} value={code} style={{ background: 'var(--bg-dark)', color: 'white' }}>
                        {code} ({currencies[code].symbol})
                    </option>
                ))}
            </select>
        </div>
    );
};

export default CurrencySelector;
