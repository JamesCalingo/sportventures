import Head from "next/head"
import Link from "next/link"

function Layout({ children, pageTitle }) {

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{pageTitle}</title>
      </Head>
      <div>

        {pageTitle !== "Sportventures" && <header>
          <Link href={"/"}>Sportventures</Link>
        </header>
        }
        <main>
          {children}
        </main>
        <footer>
          <hr />
          <div className="links">
            {pageTitle !== "About this site - Sportventures" && <Link href={"/about"}>About this site</Link>}
            {pageTitle !== "Sportventures" && <Link href={"/"}>Back to home</Link>}
            {pageTitle !== "Sportventures" || pageTitle !== "All Posts - Sportventures" || pageTitle !== "Posts by Tag - Sportventures" && <Link href="/allposts">All Posts</Link>}
            {<a href="mailto:contact@sportventures.blog">Contact</a>}
          </div>

          <p>All content © JCalingo Digital Ventures</p>
        </footer>
      </div>
    </>
  )
}

export default Layout
