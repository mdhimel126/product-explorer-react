function Navbar({search,setSearch}){
    return (
        <nav className="navbar">
            <div className="logo">
                Product Explorer
            </div>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#products">Products</a>

            </div>

            <div className="navbar-search">
                <input type="text" placeholder="Search Products" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>

        </nav>
    );
}

export default Navbar;