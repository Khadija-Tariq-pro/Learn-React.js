import React from 'react'
import {Bookmark} from 'lucide-react'

function Cards({job}) {
  return (
    <div>
      {/* Card */}
    <div className="card1 w-64 h-72 bg-white p-5 rounded-3xl shadow-lg flex flex-col justify-between">

      {/* Top section */}
      <div className="top flex justify-between items-center mt-1">

        <img src={job.logo} alt={job.company}
          className="size-10 object-contain rounded-full"
        />

        <button className="flex items-center gap-1 bg-gray-100 text-gray-600 rounded-md px-2 py-1 text-[10px] font-medium hover:bg-gray-200 transition-colors">
          Save <Bookmark size={12} />
        </button>

      </div>

      {/* Center section */}
      <div className="center mb-2 ">

        <h3 className="text-md font-semibold">
          {job.company} <span className="text-[10px] text-gray-400 font-normal">{job.posted}</span>
        </h3>

        <h2 className="text-xl font-bold">
          {job.role}
        </h2>

        <div className="flex gap-2 mt-2">

          <h4 className="bg-gray-100 text-gray-600 rounded-md px-2 py-1 text-[10px]">
            {job.type}
          </h4>

          <h4 className="bg-gray-100 text-gray-600 rounded-md px-2 py-1 text-[10px]">
            {job.level}
          </h4>

        </div>

      </div>

      {/* Bottom section */}
      <div className="bottom flex justify-between items-end border-t border-gray-200 pt-3">

        <div>
          <h2 className="text-sm font-bold">{job.pay}</h2>
          <span className="text-[9px] text-gray-400">
            {job.location}
          </span>
        </div>

        <button className="bg-black text-white text-[10px] font-medium px-3 py-1.5 rounded-lg hover:bg-gray-800 transition-colors mb-2">
          Apply Now
        </button>

      </div>

    </div>
    </div>
  )
}

export default Cards
