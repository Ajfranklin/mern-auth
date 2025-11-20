import { useEffect, useState } from "react"
import { fetchUser } from "./services/userService"
import { useNavigate } from "react-router-dom"
import { logout } from "./services/authService"

const Dashboard: React.FC = () => {
    const [user, setUser] = useState<Awaited<ReturnType<typeof fetchUser> | null>>(null)
    const navigate = useNavigate()

    useEffect(() => {
        let fetchData = async () => {
            try {
                let data = await fetchUser()
                setUser(data)
            } catch (err) {
                console.log(err)
            }
        }
        fetchData()
    }, [])

    const handleLogout = async () => {
        try {
            let res = await logout()
            if (res.success) {
                navigate("/login")
            }
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800">Hi {user?.name ? `${user.name}` : "User"}, Welcome</h2>
                <button
                    onClick={handleLogout}
                    className="mt-8 px-6 py-3 cursor-pointer bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Dashboard