import ArchiveListItem from "./ArchiveListItem"
import NewestListItem from "./NewestListItem"


function PostList(props) {
    const { posts, newest } = props

    if (!posts || !posts.length) return <h2 style={{ textAlign: 'center' }}>Nothing to see here...for now.</h2>

    const id = newest ? "newest-list" : "archive-list"

    return (
        <ul id={id}>

            {posts
                .map((post, index) => {
                    const { frontmatter, slug } = post
                    const { display, date, publishDate, title, subtitle, pinned, background } = frontmatter

                    return newest ?
                        <NewestListItem
                            key={index}
                            slug={slug}
                            display={display ? display : title}
                            date={date}
                            publishDate={publishDate}
                            subtitle={subtitle}
                            background={background}
                        />
                        :
                        <ArchiveListItem
                            key={index}
                            slug={slug}
                            display={display ? display : title}
                            date={date}
                            publishDate={publishDate}
                            pinned={pinned}
                            subtitle={subtitle}
                            background={background} />

                })}

        </ul>
    )
}

export default PostList