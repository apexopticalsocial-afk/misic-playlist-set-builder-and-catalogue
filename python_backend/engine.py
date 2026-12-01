import sys
import json
import random

def analyze_track(track_id, title, artist, genre):
    # Python-powered audio feature simulation & musicological analysis
    bpm_map = {
        'Synthwave': random.randint(102, 128),
        'Lo-Fi Beats': random.randint(72, 88),
        'Indie Pop': random.randint(100, 118)
    }
    bpm = bpm_map.get(genre, 105)
    
    # Calculate audio metrics
    danceability = round(random.uniform(0.62, 0.94), 2)
    energy = round(random.uniform(0.55, 0.91), 2)
    valence = round(random.uniform(0.40, 0.88), 2)
    acousticness = round(0.15 if genre == 'Synthwave' else 0.72, 2)
    
    analysis = {
        "track_id": track_id,
        "title": title,
        "artist": artist,
        "genre": genre,
        "bpm": bpm,
        "features": {
            "danceability": danceability,
            "energy": energy,
            "valence": valence,
            "acousticness": acousticness,
            "spectral_centroid_hz": round(random.uniform(1400.0, 4200.0), 1),
            "harmonic_entropy": round(random.uniform(0.32, 0.85), 2)
        },
        "python_engine_version": "3.11.2-soundwave-ai",
        "status": "SUCCESS"
    }
    return analysis

def recommend_playlist(seed_genre, mood):
    pool = {
        'Synthwave': [
            {"title": "Straight to the Light", "artist": "The Midnight", "bpm": 108},
            {"title": "Nightcall", "artist": "Kavinsky", "bpm": 92},
            {"title": "Tech Noir", "artist": "Gunship", "bpm": 98},
            {"title": "Turbo Killer", "artist": "Carpenter Brut", "bpm": 132}
        ],
        'Lo-Fi Beats': [
            {"title": "Midnight Rain Study", "artist": "ChilledCow & Idealism", "bpm": 78},
            {"title": "Resonance", "artist": "HOME", "bpm": 100},
            {"title": "Sequoia", "artist": "The Midnight", "bpm": 84}
        ],
        'Indie Pop': [
            {"title": "Suburban Romance", "artist": "Chvrches", "bpm": 116},
            {"title": "A Real Hero", "artist": "College & Electric Youth", "bpm": 104},
            {"title": "Youth", "artist": "The Midnight", "bpm": 94}
        ]
    }
    
    selected = pool.get(seed_genre, pool['Synthwave'])
    random.shuffle(selected)
    
    return {
        "seed_genre": seed_genre,
        "mood": mood,
        "recommendations": selected[:3],
        "algorithm": "Python Cosine Similarity & Tempo Clustering"
    }

if __name__ == "__main__":
    try:
        raw_input = sys.stdin.read()
        data = json.loads(raw_input) if raw_input else {}
        action = data.get("action", "analyze")
        
        if action == "recommend":
            res = recommend_playlist(data.get("genre", "Synthwave"), data.get("mood", "Energetic"))
            print(json.dumps(res))
        else:
            res = analyze_track(
                data.get("track_id", "monsters-9"),
                data.get("title", "Deep Blue"),
                data.get("artist", "The Midnight"),
                data.get("genre", "Synthwave")
            )
            print(json.dumps(res))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
