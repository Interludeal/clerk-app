// import React from 'react'

// export default function HomePage() {
//   return (
//     <div>
//       <h1 className="text-2xl font-bold">Welcome Home!</h1>
//       <p>Hello, clerk을 이용한 인증</p>
//     </div>
//   )
// }

import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl mb-4 font-bold">Welcome Home</h1>
      <div className="mb-4 bg-gray-100 p-4 m-4 rounded-lg text-black">
        <Link
          href="https://clerk.com/"
          className="text-xl text-blue-700 font-bold"
          target="_blank"
          rel="noopener noreferrer"
        >
          clerk.com
        </Link>
        <p className="mb-2">
          This is a demo of Clerk authentication. Clerk is more than a sign-in
          box. Integrate complete user management UIs and APIs, purpose-built
          for React, Next.js, and the Modern Web.
        </p>
      </div>
      <div className="mb-4 bg-gray-100 p-4 m-4 rounded-lg text-black">
        <Link
          href="https://api.github.com/"
          className="text-xl text-blue-700 font-bold"
          target="_blank"
          rel="noopener noreferrer"
        >
          api.github.com
        </Link>
        <p className="mb-2">Explore github repositories using Fetch API</p>
      </div>
      <div className="mb-4 bg-gray-100 p-4 m-4 rounded-lg text-black">
        <Link href="/courses" className="text-xl text-blue-700 font-bold">
          Courses
        </Link>
        <p className="mb-2">
          Provide Backend API service that provides extensive courses
          information in web development
        </p>
      </div>
    </div>
  )
}
