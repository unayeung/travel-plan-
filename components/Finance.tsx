
import React, { useState } from 'react';
import { BudgetEntry, User } from '../types';

interface FinanceProps {
  users: User[];
}

const Finance: React.FC<FinanceProps> = ({ users }) => {
  const [entries, setEntries] = useState<BudgetEntry[]>([
    { id: 'b1', description: '機票費用', amount: 12000, currency: 'TWD', payerId: '1', splitWith: ['1', '2', '3'] },
    { id: 'b2', description: '一蘭拉麵', amount: 4500, currency: 'JPY', payerId: '2', splitWith: ['1', '2'] },
  ]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-lg">
          <p className="text-indigo-100 text-sm font-medium mb-1">旅程總支出</p>
          <h3 className="text-3xl font-bold">$16,500 <span className="text-sm font-normal">TWD</span></h3>
          <div className="mt-4 flex items-center gap-2 text-xs bg-indigo-500/30 p-2 rounded-lg">
            <i className="fa-solid fa-arrow-trend-up"></i>
            <span>支出低於預算 15%</span>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-slate-400 text-sm font-medium mb-1">我的結餘</p>
          <h3 className="text-2xl font-bold text-emerald-500">+$2,400 <span className="text-sm font-normal text-slate-400">TWD</span></h3>
          <p className="text-xs text-slate-500 mt-2">小明與阿花尚有代付金額</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-slate-400 text-sm font-medium mb-3">當前匯率參考</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">1 TWD → JPY</span>
              <span className="font-bold">4.62</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">1 USD → TWD</span>
              <span className="font-bold">32.10</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <h4 className="font-bold text-slate-800">消費紀錄</h4>
          <button className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-all">
            + 新增支出
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {entries.map(entry => (
            <div key={entry.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                  <i className="fa-solid fa-receipt"></i>
                </div>
                <div>
                  <h5 className="font-bold text-slate-800">{entry.description}</h5>
                  <p className="text-xs text-slate-500">由 {users.find(u => u.id === entry.payerId)?.name} 支付</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">{entry.amount} {entry.currency}</p>
                <div className="flex gap-1 mt-1 justify-end">
                  {entry.splitWith.map(uid => (
                    <img key={uid} title={users.find(u => u.id === uid)?.name} src={users.find(u => u.id === uid)?.avatar} className="w-4 h-4 rounded-full border border-white" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Finance;
