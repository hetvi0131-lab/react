import { LockKeyholeIcon, Mail } from "lucide-react";

const LoginForm = () => {
  return (
    <>
      <section className="flex justify-center items-center mt-10">
        <form className="max-w-sm h-full shadow-2xl bg-teal-700/40 p-6 rounded-xl">
          <h1 className="text-center py-4 text-3xl font-semibold text-teal-500">Log In</h1>
          {/* Email */}
          <div className="bg-gray-300 rounded-md flex items-center w-full my-2 py-1 px-2">
            <Mail className="w-5 h-5 text-gray-500 mr-1" />
            <input className="outline-none " type="email" placeholder="Email" />
          </div>

          {/* Password */}
          <div className="bg-gray-300 rounded-md flex items-center w-full my-2 py-1 px-2">
            <LockKeyholeIcon className="w-5 h-5 text-gray-500 mr-1" />
            <input
              className="outline-none"
              type="password"
              placeholder="Password"
            />
          </div>

          <input className="w-full text-center bg-teal-500 text-teal-700 px-4 py-2 rounded-md font-semibold text-xl" type="submit" value="Login" />
        </form>
      </section>
    </>
  );
};

export default LoginForm;
