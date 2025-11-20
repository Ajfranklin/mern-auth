import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { resendVerification, verifyEmail } from "./services/authService"
import verified from "./assets/verified.jpg"
import error from "./assets/error.png"

const VerifyEmail: React.FC = () => {
    const [ params ] = useSearchParams()
    const verificationToken = params.get('token')
    const [response, setResponse] = useState<Awaited<ReturnType<typeof verifyEmail>> | null>(null)
    const [retryResponse, setRetryResponse] = useState<Awaited<ReturnType<typeof resendVerification>> | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    
    useEffect(() => {
        const verify = async () => {
            try {
                let res = await verifyEmail({'verificationToken': verificationToken ?? ''})
                setResponse(res)
            } catch (err) {
                setResponse({success: false, message: "Something went wrong!"})
            } finally{
                setLoading(false)
            }
        }

        if(verificationToken){
            setLoading(true); 
            verify();           
        } else{
            setResponse({success: false, message: 'Verification token not found!'})
        }
    }, [])

    const handleResendVerification = async () => {
        try {
            let res = await resendVerification({'verificationToken': verificationToken ?? ''})
            setRetryResponse(res)
        } catch (err) {
            setRetryResponse({success: false, message: "Something went wrong!"})
        }
    }

    return (
        <>
            { loading ? (
                <div className="flex items-center justify-center min-h-screen">
                    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : (
                <div className="flex items-center justify-center min-h-screen">
                    <div>
                        <img className="m-auto" width={150} height={150} src={response?.success ? verified : error} alt={response?.success ? 'Verified Image' : 'Error Image'} />
                        <h5 className="text-center">{response?.message}</h5>
                        {
                            !response?.success && 
                            <div className="text-center">
                                <button onClick={handleResendVerification} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
                                    Resend verification email
                                </button>
                                {
                                    retryResponse && <p className={`${retryResponse.success ? 'text-green-600' : 'text-red-500'}  mt-2`}>{retryResponse.message}</p>
                                }
                            </div>                             
                        }
                    </div>
                </div>
            )}            
        </>
    )
}

export default VerifyEmail