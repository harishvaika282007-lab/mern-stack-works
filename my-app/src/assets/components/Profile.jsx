import { useContext } from 'react';
import UserContext from './UserContext';
function Profile() {
    const { username, age } = useContext(UserContext);
    return (
        <>
            <h2>Profile: {username}</h2>
            <p>Age: {age ?? "18"}</p>
        </>
    );
}
export default Profile;