
"use client"
import { SquarePen, Trash2 } from "lucide-react";
import IncomeModal from "./IncomeModal";
import { useState } from "react";

export default function Expense() {
  return (
    <div>
      <div className="w-full min-h-screen px-5 py-6 md:px-8 bg-gray-50">

  {/* Header */}
  <div className="w-full flex items-center justify-between gap-4">
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">
       Expense
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Track and manage your income sources.
      </p>
    </div>

    <IncomeModal />
  </div>

  {/* Expense Overview */}
  <div className="w-full mt-7">
    <div className="w-full min-h-[320px] bg-white border border-gray-200 rounded-2xl p-5 md:p-6 shadow-sm">

      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Expense Overview
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Monitor your expense over time and gain insights into your earnings.
        </p>
      </div>

      {/* Chart */}
      <div className="w-full h-[220px] mt-6 flex items-center justify-center border-t border-gray-100">
        <p className="text-sm text-gray-400">
          Expense chart will appear here
        </p>
      </div>

    </div>
  </div>

  {/* Expense List */}
  <div className="w-full mt-6">
    <div className="w-full bg-white border border-gray-200 rounded-2xl p-5 md:p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-800">
          Expense Transactions
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          View and manage all your income records.
        </p>
      </div>

      {/* Expense Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-6">

        {/* Expense Item 1 */}
        <div className="flex items-center justify-between gap-3 py-3 border-b border-gray-100">

          {/* Left Section */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-blue-50 text-xl">
              🏦
            </div>

            <div className="flex flex-col min-w-0 gap-1">
              <h3 className="font-medium text-sm text-slate-800">
                Bank Interest
              </h3>
              <span className="text-xs text-gray-500">
                Investment
              </span>
              <span className="text-xs text-gray-400">
                24/12/2025
              </span>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg">
              +$8,000
            </span>

            <div className="flex items-center justify-center gap-2">
            <SquarePen  
          className="w-5 h-5 cursor-pointer text-gray-400"/>
            <Trash2 className="w-5 h-5 cursor-pointer text-red-400" />
</div>
            
          </div>

        </div>
      </div>

    </div>
  </div>

</div>
    </div>
  )
}
