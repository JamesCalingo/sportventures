import { displayDate } from "../utils/utils.js"

function ArchiveListItem(props) {
    const { slug, display, publishDate, date, subtitle } = props
    
    return <li className="list-post">
        <div className="list-post-text">
        <a href={`/${slug}`} target="_blank" rel="noopener noreferrer">
            <h2>{display}</h2>
            <p>{subtitle}</p>
        </a>
        <em>{displayDate(publishDate, date)}</em>
        </div>
    </li>
}

export default ArchiveListItem