import { posts } from "../posts"

const postsData = posts()

const published = postsData.filter((post) => post.frontmatter.published === true)
export const initialPosts = published.slice(0, 10)
export const recents = published.slice(1, 6)
export const latest = published[0]
export const numberOfPosts = published.length

export const allTags = postsData.flatMap(post => post.frontmatter.tags || [])

export const tags = Array.from(new Set(allTags.filter((tag, index, self) => self.indexOf(tag) !== index))).sort()

export const pinned = postsData.filter((post) => post.frontmatter.pinned === true)[0]

export const displayMorePosts = (initialList) => {
    console.log(numberOfPosts)
   const postList = [...initialList]
   const newPosts = published.slice(initialList.length, initialList.length + 10)
   postList.push(...newPosts)
  return postList
}

export const displayTaggedPosts = (tag) => {
    return published.filter(post => post.frontmatter.tags && post.frontmatter.tags.includes(tag))
}

export const displayDate = (publishDate, date) => {

    if (!date && !publishDate) return null
    if (!date) return `Published on ${new Date(publishDate).toLocaleDateString()}`
    if (Math.floor((new Date(publishDate) - new Date(date)) / (1000 * 60 * 60 * 24)) > 3) {
        return `${new Date(date).toLocaleDateString()} | Published on ${new Date(publishDate).toLocaleDateString()}`
    }
    return new Date(date).toLocaleDateString()
}