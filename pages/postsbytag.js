import PostList from "../components/PostList"
import Layout from "../components/Layout"
import { useEffect, useState } from "react"
import Link from "next/link"
import { tags, displayTaggedPosts } from "../utils/utils"

const PostsByTag = () => {

    const [postList, setPostList] = useState([])
    const [tag, setTag] = useState('')

    useEffect(() => {
        handleResetSelect()
    }, []);

    useEffect(() => {
        setPostList(displayTaggedPosts(tag))
    }, [tag])

    function handleResetSelect() {
        const selectElement = document.getElementById('tag-select');
        selectElement.selectedIndex = 0;
    }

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
                        setTag(e.target.value)
                    }}>
                        <option value="" disabled>Select Tag</option>
                        {tags.map((tag) => (
                            <option key={tag} value={tag}>{tag}</option>
                        ))}
                    </select>
                </div>
            </div>

            {tag && <h3 style={{ textAlign: 'center' }}>{postList.length} posts tagged "{tag}"</h3>}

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
