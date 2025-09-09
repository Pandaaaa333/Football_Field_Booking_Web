import Logo from "../component/Logo";
import SideImage from "../component/SideImage";
import RegisterForm from "../component/RegisterForm";

export default function RegisterScreen() {
  return (
    <div className="flex min-h-screen">
      {/* Cột trái */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 px-10  bg-white relative">
        <Logo />
        <RegisterForm />
      </div>

      {/* Cột phải */}
      <SideImage />
    </div>
  );
}
