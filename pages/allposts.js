import PostList from "../components/PostList"
import Layout from "../components/Layout"
import { useEffect, useState } from "react"
import { numberOfPosts, initialPosts, tags, displayMorePosts } from "../utils/utils"

const AllPosts = () => {

    const [postList, setPostList] = useState(initialPosts)
    const [tag, setTag] = useState('')
    const [oldestFirst, setOldestFirst] = useState(false)

    useEffect(() => {
        console.log(postList)
    }, [postList]
    )

    // useEffect(() => {
    //     if (tag) {
    //         console.log(postList[0])
    //         const filtered = initialPosts.filter(post => post.frontmatter.tags && post.frontmatter.tags.includes(tag))
    //         setPostList(filtered)
    //     } else {
    //         setPostList(initialPosts)
    //     }
    // }, [tag])

    function updatePostList() {
        const updated = displayMorePosts(postList)
        setPostList(updated)
        }
    

    return (
        <Layout pageTitle="All Posts - Sportventures">

            <div className="section-header">
                <span>THE ARCHIVES</span>
            </div>
            <div className="controls">
                {/* <div id="tag-filter">
                    <label htmlFor="tag-select">Filter by: </label>
                    <select id="tag-select" defaultValue={""} onChange={(e) => {
                        const selectedTag = e.target.value
                        setTag(selectedTag)
                    }}>
                        <option value="" disabled>All Posts</option>
                        {tags.map((tag) => (
                            <option key={tag} value={tag}>{tag}</option>
                        ))}
                    </select>
                </div> */}

            </div>
            <PostList posts={postList} />

            <div className="controls">
                {/* <div id="tag-filter">
                    <label htmlFor="tag-select">Filter by: </label>
                    <select id="tag-select" defaultValue={""} onChange={(e) => {
                        const selectedTag = e.target.value
                        setTag(selectedTag)
                    }}>
                        <option value="" disabled>All Posts</option>
                        {tags.map((tag) => (
                            <option key={tag} value={tag}>{tag}</option>
                        ))}
                    </select>
                </div> */ }

      {          postList.length !== numberOfPosts && 
                <button onClick={() => updatePostList()}>Load More Posts</button> 
            }
            </div>
        </Layout>
    )
}

export default AllPosts
