import { Table, TableBody, TableHead, TableHeader, TableRow } from "./ui/table";


 function TransactionPage() {
  return (
    <div className="w-full min-h-screen px-5 py-6 md:px-8 bg-gray-50">
    
      {/* Header */}
      <div className="w-full flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
           Transactions
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Track and manage your transaction sources.
          </p>
        </div>
    
       
      </div>

      {/* Transactions Overview */}
  <div className="w-full mt-7">
    <div className="w-full min-h-[320px] bg-white border border-gray-200 rounded-2xl p-5 md:p-6 shadow-sm">

      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Transactions Overview
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Monitor your income over time and gain insights into your earnings.
        </p>
      </div>

      {/* Chart */}
      <div className="w-full h-[220px] mt-6 flex items-center justify-center border-t border-gray-100">
        <p className="text-sm text-gray-400">
          Transactions chart will appear here
        </p>
      </div>

    </div>
  </div>

  {/*Transaction Table*/}

  <div className="w-full h-[332px]  overflow-y-scroll no scrollbar bg-white border border-gray-200 p-5 mt-6 rounded-2xl shadow-sm">
     <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Icon</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Edit</TableHead>
          <TableHead>Delete</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
       {/*map transactionlist and show into into the  */}
      </TableBody>
     </Table>
  </div>
      </div>
  )
}
export default TransactionPage;