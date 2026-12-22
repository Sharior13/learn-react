const Welcome = ({username, onLogout})=>{

    return (
        <section id="container">
            <div id="card" className="welcome-card">
                <p className="welcome-text">Welcome <span>{username}</span>!</p>
                <button className="btn-secondary" onClick={onLogout}>Logout</button>
            </div>
        </section>
    );
};

export default Welcome;