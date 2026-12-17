import PostList from "../components/PostList"
import Layout from "../components/Layout"
import { useState } from "react"
import { numberOfPosts, initialPosts, displayMorePosts } from "../utils/utils"
import Link from "next/link"

const AllPosts = () => {

    const [postList, setPostList] = useState(initialPosts)

    function updatePostList() {
        const updated = displayMorePosts(postList)
        setPostList(updated)
    }

    return (
        <Layout pageTitle="All Posts - Sportventures">

            <div className="section-header">
                <span>All Posts</span>
            </div>
            <div className="controls">
                <Link href="/postsbytag"><button>Search by Tag</button></Link>
            </div>

            <PostList posts={postList} />

            <div className="controls">
                {postList.length !== numberOfPosts ?
                    <button onClick={() => updatePostList()}>Load More Posts</button> :
                    <div style={{ width: '100%' }}>
                        <hr />
                        <h2 style={{ textAlign: 'center' }}>End of list</h2>
                    </div>
                }
            </div>
        </Layout>
    )
}

export default AllPosts
