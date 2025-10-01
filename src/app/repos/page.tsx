import { Repository } from '@/types/repo'
import Link from 'next/link'
import React from 'react'
import { FaCodeBranch, FaEye, FaStar } from 'react-icons/fa'

const username = 'Interludeal'

export default async function ReposPage() {
  // 1. SSG : static site generation
  const response = await fetch(
    `https://api.github.com/users/${username}/repos`,
    {
      headers: {
        Authorization: `token ${process.env.GITHUB_ACCESS_TOKEN}`,
      },
    }
  )

  // //2. SSR : server side rendering
  // const response = await fetch(
  //   `https://api.github.com/users/${username}/repos`,
  //   { cache: 'no-store' }
  // )

  // //3. ISR : Incremental Static Generation
  // const response = await fetch(
  //   `https://api.github.com/users/${username}/repos`,
  //   { next: { revalidate: 60 } } // 60초마다 캐시 재생성 (최신 데이터 반영, 성능 최적화 가능
  // )

  await new Promise((resolve) => setTimeout(resolve, 2000))
  const repos = await response.json()

  // repos가 배열이 아닐 경우(에러 등) 처리
  if (!Array.isArray(repos)) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-4">
          Github repositories of {username}
        </h2>
        <p className="text-red-500">Repository 정보를 불러올 수 없습니다.</p>
        <pre className="text-xs text-gray-500">
          {JSON.stringify(repos, null, 2)}
        </pre>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        Github repositories of {username}
      </h2>
      <ul>
        {repos.map((repo: Repository) => (
          <li
            key={repo.id}
            className="bg-gray-800 text-white border border-gray-600 mb-4 p-4 rounded-md"
          >
            <Link
              href={`/repos/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3 className="text-xl font-bold">{repo.name}</h3>
              <p>{repo.description}</p>
              <div className="flex justify-between items-center mt-2">
                <span className="flex items-center gap-1">
                  <FaStar /> {repo.stargazers_count}
                </span>
                <span className="flex items-center gap-1">
                  <FaCodeBranch /> {repo.forks_count}
                </span>
                <span className="flex items-center gap-1">
                  <FaEye /> {repo.watchers_count}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
