'use strict';

const albumCollection = [
    {
        id: 2125,
        title: 'Use Your Illusion',
        artist: "Guns N' Roses",
        tracks: ['November Rain', "Don't Cry"]
    },
    {
        id: 1678,
        title: 'A Night at the Opera',
        artist: 'Queen',
        tracks: []
    },
    {
        id: 2975,
        title: '1999',
        artist: 'Prince',
        tracks: ['1999', 'Little Red Corvette']
    },
    {
        id: 1458,
        title: 'Appetite for Destruction', 
        artist: "Guns N' Roses"
    },
    {
        id: 3590,
        title: "School's Out",
    },
    {
        id: 3257,
        title: 'Space Oddity',
    },
    {
        id: 1257,
        title: 'Transformer',
        artist: 'Lou Reed',
        tracks: ['Vicious', 'Perfect Day', 'Walking on the Wild Side']
    },
    {
        id: 4001,
        title: 'Hybrid Theory',
        artist: 'Linkin Park',
        tracks: ['In the End', 'Crawling']
    },
    {
        id: 4002,
        title: 'Thriller',
        artist: 'Michael Jackson',
        tracks: ['Thriller', 'Beat It']
    }
];

/**
 * Returns an array of titles of all the albums in albumCollection
 * @returns {array} - an array of titles of all the albums in albumCollection
 */
function getAllTitles() {
    return albumCollection.map(album => album.title);
}

/**
 * Returns albums of the artist in albumCollection
 * @param {string} artist - name of an artist
 * @returns an array of albums of the specified artist in albumCollection
 */
function getAlbumsByArtist(artist) {
    return albumCollection.filter(album => album.artist === artist);
}

/**
 * Returns the ablum with the specified track
 * @param {string} track - name of a track
 * @returns an album object with the specified track
 */
function getAlbumWithTrack(track) {
    return albumCollection.find(album => 
        album.tracks && album.tracks.includes(track)
    );
}

/**
 * Updates the album with the specified id. 
 * @param {*} id - id of an album
 * @param {*} prop - name of a property
 * @param {*} value - new value for the property
 */
function updateAlbum(id, prop, value) {
    const album = albumCollection.find(album => album.id === id);
    if (!album) return;

    if (value === '') {
        delete album[prop];
    } else if (prop === 'tracks') {
        if (!album.hasOwnProperty('tracks')) {
            album.tracks = [];
        }
        album.tracks.push(value);
    } else {
        album[prop] = value;
    }
}

console.log(getAllTitles());
console.log(getAlbumsByArtist('Queen'));
console.log(getAlbumsByArtist("Guns N' Roses"));
console.log(getAlbumsByArtist("ABBA"));
console.log(getAlbumWithTrack('Little Red Corvette'));
console.log(getAlbumWithTrack('November Rain'));
console.log(getAlbumWithTrack('Perfect Day'));
updateAlbum(3590, 'artist', 'Alice Cooper');
updateAlbum(3590, 'tracks', "School's Out");
updateAlbum(2125, 'artist', '');
updateAlbum(1678, 'tracks', 'Bohemian Rhapsody');
updateAlbum(2975, 'tracks', 'Free');
updateAlbum(1257, 'tracks', '');
updateAlbum(3257, 'artist', 'David Bowie');
console.log(albumCollection);
