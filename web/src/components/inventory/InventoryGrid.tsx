import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Inventory } from '../../typings';
import WeightBar from '../utils/WeightBar';
import InventorySlot from './InventorySlot';
import InventoryInfo from './InventoryInfo';
import { Money } from '../../store/money';
import { getTotalWeight } from '../../helpers';
import { useAppSelector } from '../../store';
import { useIntersection } from '../../hooks/useIntersection';

const PAGE_SIZE = 30;

const InventoryGrid: React.FC<{ inventory: Inventory }> = ({ inventory }) => {
  const weight = useMemo(
    () => (inventory.maxWeight !== undefined ? Math.floor(getTotalWeight(inventory.items) * 1000) / 1000 : 0),
    [inventory.maxWeight, inventory.items]
  );
  const itemMoneyTotals = useMemo(() => {
    const totals: Record<string, number> = {};
    if (inventory.type !== 'player') return totals;

    for (const item of inventory.items) {
      if (!item?.name) continue;
      const count = item.count ?? 0;
      const worth = typeof item.metadata?.worth === 'number' ? item.metadata.worth : null;
      totals[item.name] = (totals[item.name] || 0) + (worth !== null ? worth * count : count);
    }

    return totals;
  }, [inventory.type, inventory.items]);
  const [page, setPage] = useState(0);
  const containerRef = useRef(null);
  const { ref, entry } = useIntersection({ threshold: 0.5 });
  const isBusy = useAppSelector((state) => state.inventory.isBusy);

  useEffect(() => {
    if (entry && entry.isIntersecting) {
      setPage((prev) => ++prev);
    }
  }, [entry]);

  return (
    <>
      <div className="inventory-grid-wrapper" style={{ pointerEvents: isBusy ? 'none' : 'auto' }}>
        <div>
          <div className="inventory-grid-header-wrapper">
            <p>{inventory.label}</p>
            {inventory.maxWeight && (
              <p>
                {weight / 1000}/{inventory.maxWeight / 1000}kg
              </p>
            )}
          </div>
          <WeightBar percent={inventory.maxWeight ? (weight / inventory.maxWeight) * 100 : 0} />
        </div>
        <div className="inventory-grid-container" ref={containerRef}>
          {inventory.type === 'player' && Money.length > 0 && (
            <div className="inventory-grid-info-wrapper">
              {Money.map((moneytype) => {
                const amount =
                  inventory.money?.[moneytype] !== undefined
                    ? inventory.money[moneytype]
                    : (itemMoneyTotals[moneytype] ?? 0);

                return (
                  <InventoryInfo
                    key={`${inventory.type}-${inventory.id}-${moneytype}`}
                    moneytype={moneytype}
                    value={amount.toLocaleString()}
                  />
                );
              })}
            </div>
          )}
          <div className="inventory-grid">
            {inventory.items.slice(0, (page + 1) * PAGE_SIZE).map((item, index) => (
              <InventorySlot
                key={`${inventory.type}-${inventory.id}-${item.slot}`}
                item={item}
                ref={index === (page + 1) * PAGE_SIZE - 1 ? ref : null}
                inventoryType={inventory.type}
                inventoryGroups={inventory.groups}
                inventoryId={inventory.id}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default InventoryGrid;
