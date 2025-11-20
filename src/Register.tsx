import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { registerUser } from "./services/authService"

const registerSchema = z.object({
    name: z.string().nonempty({error: "Name cannot be empty"}),
    email: z.email({ message: "Invalid email address" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }),
})

type registerFormData = z.infer<typeof registerSchema>

const Register: React.FC = () => {
  const [formData, setFormData] = useState<registerFormData>({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof registerFormData, string>>>();
  const [response, setResponse] = useState<Awaited<ReturnType<typeof registerUser>> | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {    
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validate = registerSchema.safeParse(formData)
    if(!validate.success){
        const fieldErrors:Partial<Record<keyof registerFormData, string>> = {}         
        validate.error.issues.forEach((err) => {
            const field = err.path[0] as keyof registerFormData
            fieldErrors[field] = err.message            
        })
        setErrors(fieldErrors)
        return;
    }
    setErrors({})
    try {
      const res = await registerUser(formData)
      setResponse(res)
    } catch (err) {
      setResponse({success: false, message: "Something went wrong!"})      
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-semibold text-center mb-4">
          Create Account
        </h2>        
        
        {          
          response && (
            <h5 className={`text-${response.success ? 'green-600' : 'red-500'} mb-4 text-center`}>{response.message}</h5>
          )
        }

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              className={`w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none ${errors?.name ? 'border-red-500' : 'border-gray-300'}`}
              value={formData.name}
              onChange={handleChange}              
            />
            { errors?.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="text"
              name="email"
              className={`w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none ${errors?.email ? 'border-red-500' : 'border-gray-300'}`}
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
          >
            Register
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register