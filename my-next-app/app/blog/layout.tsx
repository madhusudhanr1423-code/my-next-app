export default function BlogLayout({children}:{children:React.ReactNode}){
    return (
        <div style={{ display: "flex"}}>
            <aside style={{width:"150px",background:"#eee"}}>
                <h3>Blog Sidebar</h3>
                <p>Categories</p>
                <p>Tags</p>
            </aside>

            <main style={{padding:"20px"}}>
                {children}
            </main>
        </div>
    )
}