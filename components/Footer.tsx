
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center space-x-6">
          <a href="#" className="text-gray-300 hover:text-white">
            <span className="sr-only">Facebook</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
            </svg>
          </a>
          <a href="#" className="text-gray-300 hover:text-white">
            <span className="sr-only">Instagram</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.252-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919C8.415 2.175 8.796 2.163 12 2.163zm0 1.441c-3.116 0-3.483.011-4.694.067-2.618.12-3.634 1.13-3.753 3.753C3.611 8.517 3.6 8.884 3.6 12s.011 3.483.067 4.694c.12 2.623 1.135 3.633 3.753 3.753 1.211.056 1.578.067 4.694.067s3.483-.011 4.694-.067c2.618-.12 3.634-1.13 3.753-3.753.056-1.211.067-1.578.067-4.694s-.011-3.483-.067-4.694c-.12-2.623-1.135-3.633-3.753-3.753C15.483 3.611 15.116 3.6 12 3.6zm0 3.091c-2.924 0-5.291 2.367-5.291 5.291s2.367 5.291 5.291 5.291 5.291-2.367 5.291-5.291-2.367-5.291-5.291-5.291zm0 8.813c-1.956 0-3.522-1.566-3.522-3.522s1.566-3.522 3.522-3.522 3.522 1.566 3.522 3.522-1.566 3.522-3.522 3.522zm4.938-7.734c-.546 0-.989-.443-.989-.989s.443-.989.989-.989.989.443.989.989-.443.989-.989.989z" clipRule="evenodd" />
            </svg>
          </a>
          <a href="#" className="text-gray-300 hover:text-white">
            <span className="sr-only">LinkedIn</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
        <div className="mt-8 text-center text-base text-gray-300">
          &copy; {new Date().getFullYear()} HumlansAI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
