import Logo from "../component/Logo";
import LoginForm from "../component/LoginForm";
import SideImage from "../component/SideImage";

export default function LoginScreen() {
  return (
    <div className="min-h-screen flex">
      {/* Left side */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-8 md:px-16 bg-white relative">
        <Logo />
        <LoginForm />
      </div>

      {/* Right side */}
      <SideImage />
    </div>
  );
}
