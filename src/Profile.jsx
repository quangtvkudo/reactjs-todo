import { getImageUrl } from "./utils"

export default function Profile({ user }) {

    return (
        <div>
            <h2>{user.name}</h2>
            <img 
                className="avatar"
                alt={user.name}
                src={getImageUrl(user.imageId)}
                width={80}
                height={80}
                style={{borderRadius: 40}}    
            />
            <ul>
                <li>
                    <b>Profession: </b> {user.profession}
                </li>
                <li>
                    <b>Awards: </b> {user.award}
                </li>
                <li>
                    <b>Discovered: </b> {user.discovered}
                </li>
            </ul>
        </div>
    )
}