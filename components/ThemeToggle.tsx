import { useTheme } from "../context/ThemeContext";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/src/zustand/authStore";

const ThemeToggle: React.FC = () => {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const logout = () => {
    useAuthStore.getState().logout();
    router.replace("/auth");
  };
  return (
    <div className="theme_mode web">
      <div onClick={logout} className="circular_icon_button mode mr-2">
        <i className="bi bi-box-arrow-left common-icon "></i>
      </div>
      <span>Logout</span>
      <div onClick={toggleTheme} className="circular_icon_button mode ml-auto">
        {theme === "light" ? (
          <i className="bi bi-moon common-icon"></i>
        ) : (
          <i className="bi bi-brightness-high common-icon"></i>
        )}
      </div>
    </div>
  );
};

export default ThemeToggle;
