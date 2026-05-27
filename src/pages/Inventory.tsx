import React, { useState } from 'react';
import { Package, Ticket, Tag, Gift, Check, Copy, Clock } from 'lucide-react';
import { inventory } from '../data/mockData';

const tabs = [
  { id: 'all', label: 'All Items', icon: Package },
  { id: 'coupon', label: 'Coupons', icon: Tag },
  { id: 'ticket', label: 'Tickets', icon: Ticket },
  { id: 'reward', label: 'Rewards', icon: Gift },
];

const typeConfig: Record<string, { color: string; bg: string; icon: React.FC<{ size?: number }> }> = {
  coupon: { color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30', icon: Tag },
  ticket: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30', icon: Ticket },
  reward: { color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30', icon: Gift },
};

const Inventory: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filtered = activeTab === 'all' ? inventory : inventory.filter(i => i.type === activeTab);
  const active = filtered.filter(i => !i.used);
  const used = filtered.filter(i => i.used);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const isExpired = (date: string) => new Date(date) < new Date();

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-black text-gray-900 dark:text-white">My Inventory</h1>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl border-2 font-bold text-sm whitespace-nowrap transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-[#7B6EF6] dark:bg-[#4F8EF7] text-white border-black dark:border-gray-600'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-black dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active items */}
      {active.length > 0 ? (
        <div>
          <h2 className="font-bold text-gray-700 dark:text-gray-300 text-sm mb-3">Active ({active.length})</h2>
          <div className="space-y-3">
            {active.map(item => {
              const config = typeConfig[item.type];
              const IconComp = config.icon;
              const expired = isExpired(item.expires);

              return (
                <div key={item.id} className={`card p-4 flex items-start gap-4 ${expired ? 'opacity-60' : ''}`}>
                  <div className={`w-12 h-12 rounded-2xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                    <IconComp size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white">{item.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.description}</p>
                      </div>
                      {expired ? (
                        <span className="badge bg-red-100 dark:bg-red-900/30 text-red-500 text-xs flex-shrink-0">Expired</span>
                      ) : (
                        <span className={`badge ${config.bg} ${config.color} text-xs flex-shrink-0 capitalize`}>{item.type}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
                        <span className="font-mono text-sm font-bold text-gray-900 dark:text-white tracking-widest">{item.code}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(item.code)}
                        disabled={expired}
                        className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                      >
                        {copiedCode === item.code ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                      </button>
                    </div>
                    <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                      <Clock size={10} />
                      <span>Expires: {new Date(item.expires).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="card p-12 text-center">
          <Package size={48} className="text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="font-black text-xl text-gray-500 dark:text-gray-400">Nothing here yet</h3>
          <p className="text-gray-400 dark:text-gray-500 mt-2 text-sm">Complete missions and redeem rewards to fill your inventory.</p>
        </div>
      )}

      {/* Used items */}
      {used.length > 0 && (
        <div>
          <h2 className="font-bold text-gray-500 dark:text-gray-500 text-sm mb-3">Used ({used.length})</h2>
          <div className="space-y-2">
            {used.map(item => {
              const config = typeConfig[item.type];
              const IconComp = config.icon;
              return (
                <div key={item.id} className="card p-3 flex items-center gap-3 opacity-50">
                  <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center`}>
                    <IconComp size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm text-gray-700 dark:text-gray-300 line-through">{item.title}</p>
                    <p className="text-xs text-gray-400 font-mono">{item.code}</p>
                  </div>
                  <span className="badge bg-gray-100 dark:bg-gray-700 text-gray-500 text-xs">Used</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
