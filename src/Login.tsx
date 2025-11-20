import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { login } from "./services/authService";
import { z } from "zod";

const loginSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
  password: z.string().nonempty("Password is empty!"),
});

type loginFormData = z.infer<typeof loginSchema>

const Login: React.FC = () => {  
  const [formData, setFormData] = useState<loginFormData>({ email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof loginFormData, string>>>()
  const [response, setResponse] = useState<Awaited<ReturnType<typeof login> | null>>(null)
  const [loading, setLoading] = useState<boolean> (false)

  const [searchParams] = useSearchParams();  

  useEffect(() => {    
    if(searchParams.get("invalid")){
      setResponse({success: false, message: "Inavlid token! Please login again"})
    }
  }, [])

  const navigation = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validate = loginSchema.safeParse(formData)
    if(!validate.success){
        const fieldErrors: Partial<Record<keyof loginFormData, string>> = {}                
        validate.error.issues.forEach((err) => {
            const field = err.path[0] as keyof loginFormData
            fieldErrors[field] = err.message                         
        })
        setErrors(fieldErrors)        
        return
    } 
    setErrors({})    
    try{
      setLoading(true)
      let res = await login(formData)      
      setResponse(res)      
      if(res.success){
        navigation("/dashboard")
      }
    }catch (err){
      setResponse({success: false, message: "Something went wrong!"})  
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Welcome Back
        </h2>

        {          
          response && (
            <h5 className={`text-${response.success ? 'green-600' : 'red-500'} mb-4 text-center`}>{response.message}</h5>
          )
        }

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="text"
              name="email"
              className={`w-full border  rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none ${errors?.email ? 'border-red-500' : 'border-gray-300'}`}
              value={formData.email}
              onChange={handleChange}              
            />
            { errors?.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              className={`w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none ${errors?.password ? 'border-red-500' : 'border-gray-300'}`}
              value={formData.password}
              onChange={handleChange}            
            />
            { errors?.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded-md py-2 hover:bg-blue-700 transition"
            disabled={loading}
          >
            Login
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
