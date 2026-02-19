// Standalone Logic (LocalStorage)

// Helper: Seed Data if empty
// Helper: Seed Data if empty
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
}

// Security Helper
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

if (!localStorage.getItem('vault_data')) {
    localStorage.setItem('vault_data', JSON.stringify([]));
}

// Auth Functions
async function login(email, password) {
    try {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const passwordHash = await hashPassword(password);

        const user = users.find(u => u.email === email && u.password === passwordHash);

        if (!user) throw new Error('INVALID_CREDENTIALS');

        // Store minimal user info, usually we wouldn't store the hash in the session, 
        // but for this client-side demo we just store the user object.
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
    } catch (err) {
        alert('LOGIN_FAILED: ' + err.message);
    }
}

async function register(username, email, password) {
    try {
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        if (users.find(u => u.email === email)) {
            throw new Error('EMAIL_ALREADY_REGISTERED');
        }

        const passwordHash = await hashPassword(password);

        const newUser = {
            id: 'u_' + Date.now(),
            username,
            email,
            password: passwordHash
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(newUser));

        window.location.href = 'dashboard.html';
    } catch (err) {
        alert('REGISTRATION_FAILED: ' + err.message);
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

function checkAuth() {
    const user = localStorage.getItem('currentUser');
    if (!user) window.location.href = 'login.html';
    return JSON.parse(user);
}

// Zon Library Functions
// CHANGED Key to 'zon_library_v3' to force update for user
function fetchZonItems() {
    try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser) return;

        // Seed Data if empty (only once for demo)
        const storedData = localStorage.getItem('zon_library_v3');
        let allItems = JSON.parse(storedData || '[]');

        if (allItems.length === 0) {
            allItems = [
                // Regional (Kannada / Telugu) - Yash, Puneeth, Darshan, etc.
                { _id: 'z_29', userId: currentUser.id, title: 'K.G.F: CHAPTER 2', genre: 'SOUTH INDIAN', year: '2022', rating: 'A', duration: '2h 48m', description: 'In the blood-soaked Kolar Gold Fields, Rocky\'s name strikes fear into his foes. His allies look up to him, but the government sees him as a threat.', image: 'https://image.tmdb.org/t/p/original/61pvBphxop8FPPfZrUdVPbaYOGy.jpg' },
                { _id: 'z_30', userId: currentUser.id, title: 'K.G.F: CHAPTER 1', genre: 'SOUTH INDIAN', year: '2018', rating: 'A', duration: '2h 36m', description: 'A period action film set in the 1970s, K.G.F follows the journey of a gangster who goes into the shadows to free the oppressed.', image: 'https://image.tmdb.org/t/p/original/1QO0Z9X5e80ewY85q906207bS6Q.jpg' },
                { _id: 'z_31', userId: currentUser.id, title: 'KANTARA', genre: 'SOUTH INDIAN', year: '2022', rating: 'UA', duration: '2h 28m', description: 'When greed paves the way for betrayal, scheming, and murder, a young tribal reluctantly dons the traditions of his ancestors to seek justice.', image: 'https://image.tmdb.org/t/p/original/p8qa135n62EaA0j1D5o7q4tG5c.jpg' },
                { _id: 'z_32', userId: currentUser.id, title: 'RAAJAKUMARA', genre: 'SOUTH INDIAN', year: '2017', rating: 'U', duration: '2h 28m', description: 'A dutiful son, a prince of his people, faces a crisis of conscience that will test his values and his heart.', image: 'https://upload.wikimedia.org/wikipedia/en/8/8b/Raajakumara_Poster.jpg' },
                { _id: 'z_33', userId: currentUser.id, title: 'JACKIE', genre: 'SOUTH INDIAN', year: '2010', rating: 'U/A', duration: '2h 15m', description: 'Jackie, an easy-going guy who lives his life on his own terms, gets entangled in a case that forces him to grow up.', image: 'https://upload.wikimedia.org/wikipedia/en/2/23/Jackie_poster.jpg' },
                { _id: 'z_34', userId: currentUser.id, title: 'ROBERRT', genre: 'SOUTH INDIAN', year: '2021', rating: 'U/A', duration: '2h 46m', description: 'A peace-loving cook with a mysterious past is forced to unleash his dark side to protect his family.', image: 'https://upload.wikimedia.org/wikipedia/en/c/c5/Roberrt_film_poster.jpg' },
                { _id: 'z_35', userId: currentUser.id, title: 'KAATERA', genre: 'SOUTH INDIAN', year: '2023', rating: 'U/A', duration: '2h 55m', description: 'Set in the 70s, Kaatera revolves around an agrarian issue and how a blacksmith becomes the savior of farmers.', image: 'https://upload.wikimedia.org/wikipedia/en/d/d7/Kaatera_poster.jpg' },
                { _id: 'z_39', userId: currentUser.id, title: '777 CHARLIE', genre: 'SOUTH INDIAN', year: '2022', rating: 'U/A', duration: '2h 44m', description: 'The heartwarming tale of a loner dharma and his sidekick, a dog named Charlie.', image: 'https://upload.wikimedia.org/wikipedia/en/2/22/777_Charlie_poster.jpg' },
                { _id: 'z_40', userId: currentUser.id, title: 'VIKRANT RONA', genre: 'SOUTH INDIAN', year: '2022', rating: 'U/A', duration: '2h 27m', description: 'Almost half a century ago, a remote village in the middle of a tropical rainforest starts witnessing a series of unexplainable events.', image: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Vikrant_Rona_poster.jpg' },
                { _id: 'z_41', userId: currentUser.id, title: 'UGRAMM', genre: 'SOUTH INDIAN', year: '2014', rating: 'A', duration: '2h 21m', description: 'A man with a violent past tries to lead a normal life, but circumstances force him to revisit his dark history.', image: 'https://upload.wikimedia.org/wikipedia/en/d/d7/Ugramm_Poster.jpg' },
                { _id: 'z_42', userId: currentUser.id, title: 'MUFTI', genre: 'SOUTH INDIAN', year: '2017', rating: 'U/A', duration: '2h 35m', description: 'An undercover cop goes into the badlands to track down a crime boss, only to realize the lines between good and evil are blurred.', image: 'https://upload.wikimedia.org/wikipedia/en/4/4a/Mufti_poster.jpg' },

                { _id: 'z_36', userId: currentUser.id, title: 'RRR', genre: 'SOUTH INDIAN', year: '2022', rating: 'U/A', duration: '3h 2m', description: 'A fearless revolutionary and an officer in the British force decide to join hands to fight against the British empire.', image: 'https://image.tmdb.org/t/p/original/nEufeZlyAOLqO2brrs0yeF1lgXO.jpg' },
                { _id: 'z_37', userId: currentUser.id, title: 'BAAHUBALI 2', genre: 'SOUTH INDIAN', year: '2017', rating: 'U/A', duration: '2h 47m', description: 'Shiva, the son of Bahubali, learns about his heritage and begins to look for answers. His story is juxtaposed with past events that unfolded in the Mahishmati Kingdom.', image: 'https://image.tmdb.org/t/p/original/9BAjt8nSSms62uOVNVxdbcZRBiL.jpg' },
                { _id: 'z_38', userId: currentUser.id, title: 'SALAAR: PART 1', genre: 'SOUTH INDIAN', year: '2023', rating: 'A', duration: '2h 55m', description: 'A gang leader makes a promise to a dying friend and takes on other criminal gangs.', image: 'https://image.tmdb.org/t/p/original/mCCdb0rGj2tV8hJ9Xq9GfD1aTz.jpg' },

                // Horror
                { _id: 'z_24', userId: currentUser.id, title: 'THE CONJURING', genre: 'HORROR', year: '2013', rating: 'R', duration: '1h 52m', description: 'Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.', image: 'https://image.tmdb.org/t/p/original/wVYREutTvI2tmxr6ujrHT704wGF.jpg' },
                { _id: 'z_25', userId: currentUser.id, title: 'THE CONJURING 2', genre: 'HORROR', year: '2016', rating: 'R', duration: '2h 14m', description: 'Ed and Lorraine Warren travel to North London to help a single mother raising four children alone in a house plagued by a supernatural spirit.', image: 'https://image.tmdb.org/t/p/original/zEqyD0XRt6BC0lcwMNl5NgROhLZ.jpg' },
                { _id: 'z_26', userId: currentUser.id, title: 'THE DEVIL MADE ME DO IT', genre: 'HORROR', year: '2021', rating: 'R', duration: '1h 52m', description: 'The Warrens investigate a murder that may be linked to a demonic possession.', image: 'https://image.tmdb.org/t/p/original/xbSuFiJbbBWCkyCCNQQoroAS41c.jpg' },
                { _id: 'z_27', userId: currentUser.id, title: 'KALASIPALYA', genre: 'SOUTH INDIAN', year: '2004', rating: 'A', duration: '2h 30m', description: 'A young man tries to stay out of trouble, but eventually takes on the local dons to protect his loved ones.', image: 'https://upload.wikimedia.org/wikipedia/en/3/30/Kalasipalya.jpg' },
                { _id: 'z_28', userId: currentUser.id, title: 'PARAMATHMA', genre: 'SOUTH INDIAN', year: '2011', rating: 'U', duration: '2h 25m', description: 'A unique love story about a man who believes in the heart over the head.', image: 'https://upload.wikimedia.org/wikipedia/en/8/82/Paramathma_poster.jpg' },

                // Sci-Fi / Drama (Selected)
                { _id: 'z_1', userId: currentUser.id, title: 'INTERSTELLAR', genre: 'SCI-FI', year: '2014', rating: 'PG-13', duration: '2h 49m', description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', image: 'https://image.tmdb.org/t/p/original/gEU2QniL6E8AHtMY4kRFWDbJFiW.jpg' },
                { _id: 'z_2', userId: currentUser.id, title: 'DUNE: PART TWO', genre: 'SCI-FI', year: '2024', rating: 'PG-13', duration: '2h 46m', description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.', image: 'https://image.tmdb.org/t/p/original/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg' },
                { _id: 'z_6', userId: currentUser.id, title: 'THE BATMAN', genre: 'ACTION', year: '2022', rating: 'PG-13', duration: '2h 56m', description: 'When the Riddler, a sadistic serial killer, begins murdering key political figures in Gotham, Batman is forced to investigate.', image: 'https://image.tmdb.org/t/p/original/74xTEgt7R36Fpooo50r9T25onhq.jpg' },
                { _id: 'z_11', userId: currentUser.id, title: 'OPPENHEIMER', genre: 'DRAMA', year: '2023', rating: 'R', duration: '3h 0m', description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.', image: 'https://image.tmdb.org/t/p/original/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg' },
                { _id: 'z_23', userId: currentUser.id, title: 'CARS', genre: 'ANIMATION', year: '2006', rating: 'G', duration: '1h 57m', description: 'Lightning McQueen, a hotshot rookie race car driven to succeed, discovers that life is about the journey, not the finish line.', image: 'https://image.tmdb.org/t/p/original/jjxZKkGZlwCX2Kkb5d0Yb63sIb4.jpg' }
            ];
            localStorage.setItem('zon_library_v3', JSON.stringify(allItems));
        }

        renderZon(allItems);
    } catch (err) {
        console.error(err);
    }
}

// OMDb Integration
// OMDb Integration (Standalone Web Version)
const OMDB_API_KEY = 'c8517779'; // Exposed for client-side demo

async function searchOMDb(query) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}`);
        const data = await response.json();
        if (data.Error) throw new Error(data.Error);
        return data.Search || [];
    } catch (err) {
        console.error('Search failed:', err);
        alert('Search failed: ' + err.message);
        return [];
    }
}

async function getOMDbDetails(imdbID) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${imdbID}&plot=full`);
        const data = await response.json();
        return data;
    } catch (err) {
        console.error('Details failed:', err);
        return null;
    }
}

async function addMovieFromOMDb(imdbID, status) {
    try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser) return;

        const details = await getOMDbDetails(imdbID);
        if (!details) throw new Error('Could not fetch movie details');

        const allItems = JSON.parse(localStorage.getItem('zon_library_v3') || '[]');

        // Transform OMDb data to Zon format
        const newItem = {
            _id: 'z_' + Date.now(),
            userId: currentUser.id,
            title: details.Title.toUpperCase(),
            genre: details.Genre ? details.Genre.split(',')[0].trim().toUpperCase() : 'UNKNOWN',
            year: details.Year,
            rating: details.Rated === 'N/A' ? 'UNRATED' : details.Rated,
            duration: details.Runtime,
            description: details.Plot,
            image: details.Poster !== 'N/A' ? details.Poster : '',
            status: status.toUpperCase(),
            createdAt: new Date().toISOString()
        };

        allItems.unshift(newItem);
        localStorage.setItem('zon_library_v3', JSON.stringify(allItems));

        fetchZonItems();
        return true;
    } catch (err) {
        console.error(err);
        alert('Failed to add movie: ' + err.message);
        return false;
    }
}

// Keeping original addMovie for manual fallback if needed, but we will focus on OMDb
function addMovie(title, genre, year, rating, status) {
    try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser) return;

        const allItems = JSON.parse(localStorage.getItem('zon_library_v3') || '[]');

        const newItem = {
            _id: 'z_' + Date.now(),
            userId: currentUser.id,
            title: title.toUpperCase(),
            genre: genre.toUpperCase(),
            year,
            rating,
            status: status.toUpperCase(),
            createdAt: new Date().toISOString()
        };

        allItems.unshift(newItem); // Add to top
        localStorage.setItem('zon_library_v3', JSON.stringify(allItems));

        fetchZonItems();
    } catch (err) {
        console.error(err);
    }
}

function deleteItem(id) {
    if (!confirm('Delete this title from your library?')) return;
    try {
        let allItems = JSON.parse(localStorage.getItem('zon_library_v3') || '[]');
        allItems = allItems.filter(item => item._id !== id);

        localStorage.setItem('zon_library_v3', JSON.stringify(allItems));
        fetchZonItems();
    } catch (err) {
        console.error(err);
    }
}

// Render Logic with Apple TV Shelves
function renderZon(items) {
    const container = document.getElementById('zon-grid'); // Reusing existing ID as container
    if (!container) return;

    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: #666; font-size: 20px;">Library Empty</div>';
        return;
    }

    // Group items by Genre
    const genres = {};
    const categories = ['In Your Library']; // Simplified category for this view, or we map genres. 

    // Better approach:
    items.forEach(item => {
        const g = item.genre.toUpperCase(); // Ensure key is uppercase
        if (!genres[g]) genres[g] = [];
        genres[g].push(item);

        // Add all to "Trending" for demo
        if (!genres['TRENDING']) genres['TRENDING'] = [];
        genres['TRENDING'].push(item);
    });

    // Render Shelves
    const displayCategories = ['TRENDING', 'SOUTH INDIAN', 'HORROR', 'SCI-FI', 'ACTION', 'DRAMA', 'ANIMATION', 'FANTASY'];

    displayCategories.forEach(category => {
        if (!genres[category] || genres[category].length === 0) return;

        // Filter out items without valid images (basic check)
        const validItems = genres[category].filter(item => item.image && item.image.startsWith('http'));
        if (validItems.length === 0) return;

        const shelfTitle = document.createElement('h2');
        shelfTitle.className = 'shelf-title';
        shelfTitle.textContent = category === 'TRENDING' ? 'Trending Now' : category;
        container.appendChild(shelfTitle);

        const shelf = document.createElement('div');
        shelf.className = 'shelf';

        validItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'movie-card';

            // Remove onerror placeholder logic, instead hide card if image fails
            let imageContent = `<img src="${item.image}" onerror="this.closest('.movie-card').style.display='none'" alt="${item.title}">`;

            // Default fallback for missing fields
            const duration = item.duration || 'N/A';
            const description = item.description || '';

            card.innerHTML = `
                <div class="movie-poster">
                    ${imageContent}
                    <div class="poster-overlay">
                        <div class="play-icon">▶</div>
                        <div class="movie-desc">${description}</div>
                        <button onclick="event.stopPropagation(); deleteItem('${item._id}')" class="delete-btn">&times;</button>
                    </div>
                </div>
                <!-- Removed Title/Meta for cleaner Portrait look, can be re-added if desired -->
                 <div class="movie-info">
                    <div class="movie-title">${item.title}</div>
                    <div class="movie-meta">
                        <span>${item.year}</span>
                        <span class="meta-rating">${item.rating}</span>
                        <span>${duration}</span>
                    </div>
                </div>
            `;

            shelf.appendChild(card);
        });

        container.appendChild(shelf);
    });
}
