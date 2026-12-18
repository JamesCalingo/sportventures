import PostList from "../components/PostList"
import Layout from "../components/Layout"
import { useEffect, useState } from "react"
import Link from "next/link"
import { tags, displayTaggedPosts } from "../utils/utils"

const PostsByTag = () => {

    const [postList, setPostList] = useState([])
    const [tag, setTag] = useState('')

    useEffect(() => {
        console.log(postList.length)
    }, [postList]
    )

    useEffect(() => {
        setPostList(displayTaggedPosts(tag))
    }, [tag])

    return (
        <Layout pageTitle="Posts by Tag - Sportventures">

            <div className="section-header">
                <span>Filter by Tag</span>
            </div>
            <div className="controls">
                <Link href="/allposts"><button>See All Posts</button></Link>
            </div>
            <div className="controls">
                <div id="tag-filter">
                    <p><em>NOTE: Only tags that are used more than once will be shown here.</em></p>
                    {/* <label htmlFor="tag-select">Tag: </label> */}
                    <select id="tag-select" defaultValue={""} onChange={(e) => {
                        const selectedTag = e.target.value
                        setTag(selectedTag)
                    }}>
                        <option value="" disabled>Select Tag</option>
                        {tags.map((tag) => (
                            <option key={tag} value={tag}>{tag}</option>
                        ))}
                    </select>
                </div>
            </div>

            {tag && <div className="section-header">
                <span>Posts Tagged "{tag}"</span>
            </div>
            }

            <PostList posts={postList} />

            {!!postList.length &&
                <div style={{ width: '100%' }}>
                    <hr />
                    <h2 style={{ textAlign: 'center' }}>End of list</h2>
                </div>
            }
        </Layout>
    )
}

export default PostsByTag
