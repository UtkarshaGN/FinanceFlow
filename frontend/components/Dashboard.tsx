import Card from "./Card"

 function Dashboard() {
  return (

    <div className="w-full min-h-screen px-5 py-6 md:px-8 bg-gray-50">
    
      {/* Header */}
      <div className="w-full flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
         Welcome back
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            It is the best time to manage your finances
          </p>
        </div>
    
       
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      </div>


{/*money flow charts*/}
<div className="flex flex-col lg:flex-row gap-5 mt-6">

  {/* Monthly Money Flow */}
  <div className="w-full lg:flex-[2] border border-gray-200 shadow-sm rounded-xl p-6">
    <h2 className="text-lg font-semibold">
      Monthly Money Flow
    </h2>
  </div>

  {/* Category Breakdown */}
  <div className="w-full lg:flex-1 border border-gray-200 shadow-sm rounded-xl p-6">
    <h2 className="text-lg font-semibold">
      Category Breakdown
    </h2>
  </div>

</div>
   

   {/*Recent transcation*/}
<div className="flex flex-col lg:flex-row gap-5 mt-6">

  {/* Recent transcation */}
  <div className="w-full lg:flex-[2] border border-gray-200 shadow-sm rounded-xl p-6">
    <h2 className="text-lg font-semibold">
     Transaction table
    </h2>
  </div>

  {/* Financial Summary */}
  <div className="w-full lg:flex-1 border border-gray-200 shadow-sm rounded-xl p-6">
    <h2 className="text-lg font-semibold">
      Financial Summary
    </h2>
  </div>

</div>
      </div>
    
  )
}


export default Dashboard