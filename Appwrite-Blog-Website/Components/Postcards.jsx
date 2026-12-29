import React from 'react'
import service from '../Appwrite/appwriteConfig.js'
import {Link} from 'react-router-dom'
import { FiEye } from 'react-icons/fi';

function PostCard({ $id, title, featuredImage, views = 0 }) {

  return (
    <Link to={`/post/${$id}`} className="block group">

      <div className="
        w-full
        bg-[#090a0c]
        rounded-xl
        p-4
        border border-gray-800
        hover:border-teal-500/60
        transition-all duration-300
        hover:-translate-y-1
      ">

        {/* Featured Image */}
        <div className="w-full mb-4 overflow-hidden rounded-lg">
           {featuredImage ? (
            <img
                src={service.getFilePreview(featuredImage).toString()}
                alt={title}
                className="rounded-xl w-full h-48 object-cover"
            />
        ) : (
            <div className="w-full h-48 flex items-center justify-center bg-gray-900 text-gray-400">
                No image available
            </div>
        )}

        </div>

        {/* Post Title */}
        <h2 className="
          text-xl
          font-serif
          font-bold
          text-white
          group-hover:text-teal-400
          transition-colors duration-200
          line-clamp-2
        ">
          {title}
        </h2>

        {/* View Count */}
        <div className="
          flex items-center gap-2
          mt-4 pt-3
          border-t border-gray-800
          text-gray-400
          text-sm
        ">
          <FiEye className="text-teal-400" size={17} />

          <span>
            {views} {views === 1 ? 'view' : 'views'}
          </span>
        </div>

      </div>
    </Link>
  );
}
export default PostCard
