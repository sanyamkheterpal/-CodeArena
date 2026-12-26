
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/api";

function Profile() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProfile() {
            try {
                const data = await getProfile();
                setProfile(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

    if (loading) {
        return <h2>Loading profile...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className="profile-page">
            <h1>My Profile</h1>

            <div className="profile-card">
                <h2>{profile.username}</h2>

                <p>
                    <strong>Email:</strong> {profile.email}
                </p>

                <p>{profile.message}</p>

                <button onClick={() => navigate("/")}>
                    Back to Home
                </button>
            </div>
        </div>
    );
}

export default Profile;
