import { useEffect, useState } from "react";

export const useThemeToggle = () => {
    const [isDark, setIsDark] = useState<boolean>(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem('isdark');
        if (stored !== null) {
            setIsDark(JSON.parse(stored));
        }
    }, []);

    useEffect(() => {
        if (mounted) {
            localStorage.setItem('isdark', JSON.stringify(isDark));
        }
    }, [isDark, mounted]);

    return { isDark, setIsDark, mounted }
}