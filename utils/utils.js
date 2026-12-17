import { posts } from "../posts"

const postsData = posts()

const published = postsData.filter((post) => post.frontmatter.published === true)
export const initialPosts = published.slice(0, 10)
export const recents = published.slice(1, 6)
export const latest = published[0]
export const numberOfPosts = published.length

export const tags = Array.from(new Set(postsData.flatMap(post => post.frontmatter.tags || []))).sort()

export const pinned = postsData.filter((post) => post.frontmatter.pinned === true)[0]

export const paginate = (page, perPage) => {
    const start = (page - 1) * perPage
    const end = start + perPage
    return postsData.filter((post) => post.frontmatter.published === true).slice(start, end)
}

export const displayMorePosts = (initialList) => {
    console.log(numberOfPosts)
   const postList = [...initialList]
   const newPosts = published.slice(initialList.length, initialList.length + 10)
   postList.push(...newPosts)
  return postList
}

export const displayDate = (publishDate, date) => {

    if (!date && !publishDate) return null
    if (!date) return `Published on ${new Date(publishDate).toLocaleDateString()}`
    if (Math.floor((new Date(publishDate) - new Date(date)) / (1000 * 60 * 60 * 24)) > 3) {
        return `${new Date(date).toLocaleDateString()} | Published on ${new Date(publishDate).toLocaleDateString()}`
    }
    return new Date(date).toLocaleDateString()
}