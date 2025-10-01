import { GithubContent } from '@/types/github'
import Link from 'next/link'
import React from 'react'

interface RepoDirsProps {
  name: string
}

export default async function RepoDirs({ name }: RepoDirsProps) {
  const username = 'Interludeal'
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const response = await fetch(
    `https://api.github.com/repos/${username}/${name}/contents`,
    {
      headers: {
        Authorization: `token ${process.env.GITHUB_ACCESS_TOKEN}`,
      },
    }
  )
  const contents = await response.json()

  if (!Array.isArray(contents)) {
    return (
      <div className="mt-2 text-red-500">
        디렉토리 정보를 불러올 수 없습니다.
        <pre className="text-xs text-gray-500">
          {JSON.stringify(contents, null, 2)}
        </pre>
      </div>
    )
  }

  const dirs = contents.filter(
    (content: GithubContent) => content.type === 'dir'
  )

  return (
    <div className="mt-2">
      <h3 className="text-xl font-bold">Directories</h3>
      <ul>
        {dirs.map((dir) => (
          <li key={dir.path}>
            <Link
              href={`https://github.com/${username}/${name}/tree/master/${dir.path}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {dir.path}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
