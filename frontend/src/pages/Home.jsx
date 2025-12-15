const Home = () => {
    return (
            <div className="container mx-auto p-8">
            <h1 className="text-4xl font-bold mb-8 text-center">Selamat Datang di Roblox Nexus</h1>
            <p className="text-xl mb-8 text-center">
                Komunitas terbesar untuk pemain, developer, dan kreator Roblox.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gray-800 p-6 rounded">
                <h2 className="text-2xl font-bold mb-4">Forum Diskusi</h2>
                <p>Diskusikan tips, trik, dan pengalaman Roblox dengan komunitas.</p>
                </div>
                <div className="bg-gray-800 p-6 rounded">
                <h2 className="text-2xl font-bold mb-4">Developer Hub</h2>
                <p>Bagikan project, script, dan kolaborasi untuk developer Roblox.</p>
                </div>
                <div className="bg-gray-800 p-6 rounded">
                <h2 className="text-2xl font-bold mb-4">Event Komunitas</h2>
                <p>Bergabunglah dalam event menarik dan kompetisi Roblox.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
