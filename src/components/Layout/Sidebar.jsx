function Sidebar() {
    const popularPosts = [
        { id: 1, title: "Getting Started with React" },
        { id: 2, title: "JavaScript Best Practices" },
        { id: 3, title: "Building Your First API" }
    ];

    const tags = ["React", "JavaScript", "CSS", "Web Dev", "Tutorials"];

    return (
        <aside className="sidebar">
            <section className="sidebar-section">
                <h3>About</h3>
                <p>CommunityHub is a place for developers to share posts, ideas, and connect with each other.</p>
            </section>

            <section className="sidebar-section">
                <h3>Popular Posts</h3>
                <ul>
                    {popularPosts.map(post => (
                        <li key={post.id}>{post.title}</li>
                    ))}
                </ul>
            </section>

            <section className="sidebar-section">
                <h3>Tags</h3>
                <div className="tags">
                    {tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                    ))}
                </div>
            </section>
        </aside>
    );
}

export default Sidebar;