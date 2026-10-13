module.exports = [
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/apps/web/src/hooks/useAuth.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$stores$2f$auth$2e$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/stores/auth.store.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/api-client.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$hooks$2f$useToast$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/hooks/useToast.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function useAuth() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const toast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$hooks$2f$useToast$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    const { user, accessToken, isAuthenticated, isLoading, isLoggingOut, setAuth, clearAuth, setLoading, setIsLoggingOut } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$stores$2f$auth$2e$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuthStore"])();
    const [isLoggingIn, setIsLoggingIn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (credentials)=>{
        setIsLoggingIn(true);
        try {
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/auth/login", {
                method: "POST",
                body: credentials,
                requiresAuth: false
            });
            if (response.success && response.data) {
                const { user, accessToken } = response.data;
                setAuth(user, accessToken);
                toast.success("Welcome back!", `Signed in as ${user.name}`);
                router.push("/dashboard");
                return response.data;
            }
            return null;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to log in";
            toast.error("Login Failed", message);
            throw err;
        } finally{
            setIsLoggingIn(false);
        }
    }, [
        setAuth,
        toast,
        router
    ]);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        setIsLoggingOut(true);
        setLoading(true);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/auth/logout", {
                method: "POST",
                requiresAuth: true
            });
        } catch  {
        // Ignore logout request errors and proceed with clearing local auth
        } finally{
            clearAuth();
            toast.info("Logged Out", "You have been signed out.");
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            else {
                router.push("/login");
            }
        }
    }, [
        clearAuth,
        setLoading,
        setIsLoggingOut,
        toast,
        router
    ]);
    const hasPermission = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((permission)=>{
        if (!user) return false;
        if (user.role === "SUPER_ADMIN") return true;
        if (user.permissions && Array.isArray(user.permissions)) {
            return user.permissions.includes(permission);
        }
        return false;
    }, [
        user
    ]);
    const hasRole = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((role)=>{
        return user?.role === role;
    }, [
        user
    ]);
    return {
        user,
        accessToken,
        isAuthenticated,
        isLoading,
        isLoggingOut,
        isLoggingIn,
        login,
        logout,
        hasPermission,
        hasRole
    };
}
}),
"[project]/apps/web/src/components/ui/Tooltip.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Tooltip",
    ()=>Tooltip
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-dom.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function Tooltip({ content, children, position = "top", variant = "default", delay = 75, offset = 7, disabled = false, className, wrapperClassName, shortcut }) {
    // isRendered mounts/unmounts DOM portal; isOpen toggles CSS active state
    const [isRendered, setIsRendered] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [isOpen, setIsOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [coords, setCoords] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]({
        top: 0,
        left: 0,
        actualPosition: position,
        arrowLeft: 40
    });
    const [mounted, setMounted] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const triggerRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const tooltipRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const enterTimerRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const exitTimerRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        setMounted(true);
        return ()=>{
            if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
            if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
        };
    }, []);
    const calculateCoordinates = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"](()=>{
        if (!triggerRef.current) return null;
        const triggerRect = triggerRef.current.getBoundingClientRect();
        const tooltipRect = tooltipRef.current ? tooltipRef.current.getBoundingClientRect() : {
            width: 90,
            height: 26
        };
        let targetPos = position;
        // Viewport auto-flip logic if near screen edges
        if (position === "top" && triggerRect.top - tooltipRect.height - offset < 8) {
            targetPos = "bottom";
        } else if (position === "bottom" && triggerRect.bottom + tooltipRect.height + offset > window.innerHeight - 8) {
            targetPos = "top";
        } else if (position === "left" && triggerRect.left - tooltipRect.width - offset < 8) {
            targetPos = "right";
        } else if (position === "right" && triggerRect.right + tooltipRect.width + offset > window.innerWidth - 8) {
            targetPos = "left";
        }
        let top = 0;
        let left = 0;
        if (targetPos === "top") {
            top = triggerRect.top - tooltipRect.height - offset;
            left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
        } else if (targetPos === "bottom") {
            top = triggerRect.bottom + offset;
            left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
        } else if (targetPos === "left") {
            top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
            left = triggerRect.left - tooltipRect.width - offset;
        } else if (targetPos === "right") {
            top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
            left = triggerRect.right + offset;
        }
        // Horizontal clamping within viewport bounds
        const padding = 8;
        const clampedLeft = Math.max(padding, Math.min(window.innerWidth - padding - tooltipRect.width, left));
        // Compute exact notch/arrow horizontal offset relative to tooltip bubble
        const triggerCenterX = triggerRect.left + triggerRect.width / 2;
        const arrowLeft = Math.max(8, Math.min(tooltipRect.width - 8, triggerCenterX - clampedLeft));
        return {
            top: Math.round(top),
            left: Math.round(clampedLeft),
            actualPosition: targetPos,
            arrowLeft: Math.round(arrowLeft)
        };
    }, [
        position,
        offset
    ]);
    // Update coordinates accurately when rendered
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        if (isRendered) {
            const computed = calculateCoordinates();
            if (computed) {
                setCoords(computed);
            }
        }
    }, [
        isRendered,
        calculateCoordinates
    ]);
    // Dismiss immediately on page scroll or window resize
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        if (!isRendered) return;
        const handleDismiss = ()=>{
            if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
            if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
            setIsOpen(false);
            setIsRendered(false);
        };
        window.addEventListener("scroll", handleDismiss, true);
        window.addEventListener("resize", handleDismiss);
        return ()=>{
            window.removeEventListener("scroll", handleDismiss, true);
            window.removeEventListener("resize", handleDismiss);
        };
    }, [
        isRendered
    ]);
    const handleMouseEnter = ()=>{
        if (disabled || !content) return;
        if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
        if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
        const initialCoords = calculateCoordinates();
        if (initialCoords) {
            setCoords(initialCoords);
        }
        setIsRendered(true);
        enterTimerRef.current = setTimeout(()=>{
            // Recalculate with rendered element dimensions
            const exactCoords = calculateCoordinates();
            if (exactCoords) {
                setCoords(exactCoords);
            }
            setIsOpen(true);
        }, delay);
    };
    const handleMouseLeave = ()=>{
        if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
        if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
        // Smooth exit animation
        setIsOpen(false);
        // Unmount after exit animation duration completes
        exitTimerRef.current = setTimeout(()=>{
            setIsRendered(false);
        }, 150);
    };
    const variantStyles = {
        default: "bg-[#091122]/98 text-slate-100 border-[#1c3052] shadow-[0_8px_24px_rgba(0,0,0,0.7),0_0_12px_rgba(6,182,212,0.12)]",
        dark: "bg-slate-950/98 text-slate-100 border-slate-800 shadow-[0_8px_24px_rgba(0,0,0,0.8)]",
        info: "bg-sky-950/98 text-sky-200 border-sky-800/80 shadow-[0_8px_24px_rgba(14,165,233,0.3)]",
        success: "bg-emerald-950/98 text-emerald-200 border-emerald-800/80 shadow-[0_8px_24px_rgba(16,185,129,0.3)]",
        danger: "bg-rose-950/98 text-rose-200 border-rose-800/80 shadow-[0_8px_24px_rgba(244,63,94,0.3)]"
    };
    const notchColorMap = {
        default: "bg-[#091122] border-[#1c3052]",
        dark: "bg-slate-950 border-slate-800",
        info: "bg-sky-950 border-sky-800/80",
        success: "bg-emerald-950 border-emerald-800/80",
        danger: "bg-rose-950 border-rose-800/80"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                ref: triggerRef,
                onMouseEnter: handleMouseEnter,
                onMouseLeave: handleMouseLeave,
                onFocus: handleMouseEnter,
                onBlur: handleMouseLeave,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center justify-center relative", wrapperClassName),
                children: children
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/ui/Tooltip.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, this),
            mounted && isRendered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: tooltipRef,
                style: {
                    top: `${coords.top}px`,
                    left: `${coords.left}px`
                },
                role: "tooltip",
                "aria-hidden": !isOpen,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("fixed z-[9999] pointer-events-none select-none will-change-transform transform-gpu", "px-2.5 py-1 rounded-lg text-[11px] font-medium tracking-wide", "border backdrop-blur-md whitespace-nowrap", "transition-all duration-150 ease-out", isOpen ? "opacity-100 scale-100 translate-x-0 translate-y-0" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("opacity-0 scale-95", coords.actualPosition === "top" && "translate-y-1", coords.actualPosition === "bottom" && "-translate-y-1", coords.actualPosition === "left" && "translate-x-1", coords.actualPosition === "right" && "-translate-x-1"), variantStyles[variant], className),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: content
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/ui/Tooltip.tsx",
                                lineNumber: 260,
                                columnNumber: 15
                            }, this),
                            shortcut && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                className: "px-1 py-0.5 rounded bg-white/10 text-[9px] font-mono font-medium text-slate-300 border border-white/10",
                                children: shortcut
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/ui/Tooltip.tsx",
                                lineNumber: 262,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/ui/Tooltip.tsx",
                        lineNumber: 259,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: coords.actualPosition === "top" || coords.actualPosition === "bottom" ? {
                            left: `${coords.arrowLeft}px`
                        } : undefined,
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("absolute w-2 h-2 rotate-45 pointer-events-none", notchColorMap[variant], coords.actualPosition === "top" && "bottom-[-5px] -translate-x-1/2 border-b border-r", coords.actualPosition === "bottom" && "top-[-5px] -translate-x-1/2 border-t border-l", coords.actualPosition === "left" && "right-[-5px] top-1/2 -translate-y-1/2 border-t border-r", coords.actualPosition === "right" && "left-[-5px] top-1/2 -translate-y-1/2 border-b border-l")
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/ui/Tooltip.tsx",
                        lineNumber: 269,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/ui/Tooltip.tsx",
                lineNumber: 233,
                columnNumber: 11
            }, this), document.body)
        ]
    }, void 0, true);
}
}),
"[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DashboardSidebar",
    ()=>DashboardSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/layout-dashboard.js [app-ssr] (ecmascript) <export default as LayoutDashboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/users.js [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/user-plus.js [app-ssr] (ecmascript) <export default as UserPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/package.js [app-ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$receipt$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Receipt$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/receipt.js [app-ssr] (ecmascript) <export default as Receipt>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/building-2.js [app-ssr] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$check$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCheck2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/file-check-2.js [app-ssr] (ecmascript) <export default as FileCheck2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-ssr] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/target.js [app-ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$percent$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Percent$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/percent.js [app-ssr] (ecmascript) <export default as Percent>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/credit-card.js [app-ssr] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/file-spreadsheet.js [app-ssr] (ecmascript) <export default as FileSpreadsheet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/history.js [app-ssr] (ecmascript) <export default as History>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/bell.js [app-ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/settings.js [app-ssr] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$terminal$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Terminal$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/terminal.js [app-ssr] (ecmascript) <export default as Terminal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/database.js [app-ssr] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$contact$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Contact$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/contact.js [app-ssr] (ecmascript) <export default as Contact>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/hooks/useAuth.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/Tooltip.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const PRIMARY_NAV_ITEMS = [
    {
        title: "Dash board",
        href: "/dashboard",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"]
    },
    {
        title: "User Management",
        href: "/admin/users",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
    },
    {
        title: "Lead Management",
        href: "/dashboard/leads",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__["UserPlus"]
    },
    {
        title: "Package & Add-ons",
        href: "/admin/packages",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"]
    },
    {
        title: "Invoice Generator",
        href: "/dashboard/invoices/new",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$receipt$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Receipt$3e$__["Receipt"]
    },
    {
        title: "Client Management",
        href: "/dashboard/clients",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"]
    },
    {
        title: "Contract Management",
        href: "/dashboard/contracts",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$check$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCheck2$3e$__["FileCheck2"]
    },
    {
        title: "Staff Report / Analytics",
        href: "/dashboard/reports",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"]
    },
    {
        title: "Sales Target Management",
        href: "/dashboard/targets",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"]
    },
    {
        title: "Commission Management",
        href: "/dashboard/commissions",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$percent$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Percent$3e$__["Percent"]
    },
    {
        title: "Payment Status",
        href: "/dashboard/payments",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"]
    },
    {
        title: "Invoice Manager",
        href: "/dashboard/invoices",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__["FileSpreadsheet"]
    }
];
const SECONDARY_NAV_ITEMS = [
    {
        title: "Activity History",
        href: "/admin/activity",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"]
    },
    {
        title: "Notifications",
        href: "/dashboard/notifications",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"]
    },
    {
        title: "Settings",
        href: "/admin/settings",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"]
    },
    {
        title: "System Logs",
        href: "/admin/logs",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$terminal$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Terminal$3e$__["Terminal"]
    },
    {
        title: "Backup & Restore",
        href: "/admin/backup",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"]
    }
];
function DashboardSidebar({ isOpen, onClose }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const { user, logout, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuth"])();
    const lastRoleRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](user?.role);
    const lastNameRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](user?.name);
    const lastEmailRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](user?.email);
    if (user?.role) {
        lastRoleRef.current = user.role;
    }
    if (user?.name) {
        lastNameRef.current = user.name;
    }
    if (user?.email) {
        lastEmailRef.current = user.email;
    }
    const effectiveRole = user?.role || lastRoleRef.current;
    const effectiveName = user?.name || lastNameRef.current;
    const effectiveEmail = user?.email || lastEmailRef.current;
    const isSalesStaff = effectiveRole === "SALES_STAFF";
    const isCurrentActive = (href)=>{
        if (href === "/dashboard") {
            return pathname === "/dashboard" || pathname === "/";
        }
        return pathname === href || pathname.startsWith(`${href}/`);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden",
                onClick: onClose
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                lineNumber: 162,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("fixed top-0 bottom-0 left-0 z-40 w-64 bg-[#080e1a] border-r border-[#152238] flex flex-col transition-transform duration-300 lg:translate-x-0 select-none shadow-2xl", isOpen ? "translate-x-0" : "-translate-x-full"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-6 pb-4 px-5 flex flex-col items-center border-b border-[#142138] relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onClose,
                                className: "lg:hidden absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800",
                                "aria-label": "Close sidebar",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                    lineNumber: 183,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/dashboard",
                                className: "flex flex-col items-center group py-0.5",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: "/logo.svg",
                                    alt: "neXT Branding & Marketing",
                                    className: "h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                    lineNumber: 188,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                lineNumber: 187,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3.5 w-full max-w-[200px] py-1.5 px-3 rounded-full border border-cyan-500/50 bg-[#0c1f38]/60 text-center shadow-[0_0_12px_rgba(0,192,240,0.2)]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    suppressHydrationWarning: true,
                                    className: "text-xs font-bold uppercase tracking-widest text-[#22d3ee]",
                                    children: isSalesStaff ? "SALES STAFF" : "SUPER ADMIN"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                    lineNumber: 197,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                        lineNumber: 176,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-y-auto px-3.5 py-3 space-y-1.5 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent",
                        children: isSalesStaff ? /* Sales Staff Streamlined Menu */ [
                            {
                                title: "Dash board",
                                href: "/dashboard",
                                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"]
                            },
                            {
                                title: "Invoice Generator",
                                href: "/dashboard/invoices/new",
                                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$receipt$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Receipt$3e$__["Receipt"]
                            },
                            {
                                title: "Sales Report",
                                href: "/dashboard/reports",
                                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"]
                            },
                            {
                                title: "Commission Report",
                                href: "/dashboard/commissions",
                                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$contact$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Contact$3e$__["Contact"]
                            }
                        ].map((item)=>{
                            const Icon = item.icon;
                            const isActive = isCurrentActive(item.href);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                onClick: ()=>{
                                    if ("undefined" !== "undefined" && window.innerWidth < 1024) //TURBOPACK unreachable
                                    ;
                                },
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group", isActive ? "bg-[#0080ff] text-white font-semibold shadow-[0_0_16px_rgba(0,128,255,0.4)]" : "text-slate-400 hover:text-slate-100 hover:bg-[#0f1b30] border border-transparent"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-[18px] h-[18px] shrink-0 transition-colors", isActive ? "text-white" : "text-slate-400 group-hover:text-cyan-400")
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                        lineNumber: 232,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "truncate",
                                        children: item.title
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                        lineNumber: 240,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, item.href, true, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                lineNumber: 217,
                                columnNumber: 17
                            }, this);
                        }) : /* Super Admin / Admin Full Menu */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                PRIMARY_NAV_ITEMS.map((item)=>{
                                    const Icon = item.icon;
                                    const isActive = isCurrentActive(item.href);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: item.href,
                                        onClick: ()=>{
                                            if ("undefined" !== "undefined" && window.innerWidth < 1024) //TURBOPACK unreachable
                                            ;
                                        },
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium transition-all group", isActive ? "bg-[#00c0f0] text-white font-semibold shadow-[0_0_16px_rgba(0,192,240,0.45)]" : "text-slate-400 hover:text-slate-100 hover:bg-[#0f1b30] border border-transparent"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-[18px] h-[18px] shrink-0 transition-colors", isActive ? "text-white" : "text-slate-400 group-hover:text-cyan-400")
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                lineNumber: 267,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: item.title
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                lineNumber: 275,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, item.href, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                        lineNumber: 252,
                                        columnNumber: 19
                                    }, this);
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-3 pb-1 px-3.5",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] font-bold uppercase tracking-wider text-slate-500",
                                        children: "OTHER"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                        lineNumber: 282,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                    lineNumber: 281,
                                    columnNumber: 15
                                }, this),
                                SECONDARY_NAV_ITEMS.map((item)=>{
                                    const Icon = item.icon;
                                    const isActive = isCurrentActive(item.href);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: item.href,
                                        onClick: ()=>{
                                            if ("undefined" !== "undefined" && window.innerWidth < 1024) //TURBOPACK unreachable
                                            ;
                                        },
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium transition-all group", isActive ? "bg-[#00c0f0] text-white font-semibold shadow-[0_0_16px_rgba(0,192,240,0.45)]" : "text-slate-400 hover:text-slate-100 hover:bg-[#0f1b30] border border-transparent"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-[18px] h-[18px] shrink-0 transition-colors", isActive ? "text-white" : "text-slate-400 group-hover:text-cyan-400")
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                lineNumber: 307,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: item.title
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                lineNumber: 315,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, item.href, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                        lineNumber: 292,
                                        columnNumber: 19
                                    }, this);
                                })
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                        lineNumber: 204,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-3 border-t border-[#142138] bg-[#070c17]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-2.5 rounded-xl bg-[#0b1426] border border-[#162544] flex items-center justify-between gap-2 shadow-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2.5 min-w-0",
                                        children: [
                                            isSalesStaff ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-8 h-8 rounded-full overflow-hidden border border-slate-700 shrink-0 bg-slate-800",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
                                                    alt: "Sales Staff",
                                                    className: "w-full h-full object-cover"
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                    lineNumber: 329,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                lineNumber: 328,
                                                columnNumber: 17
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-8 h-8 rounded-full bg-[#0a1b33] border border-cyan-500/60 flex items-center justify-center text-cyan-300 font-extrabold text-xs shrink-0 shadow-[0_0_8px_rgba(0,192,240,0.3)]",
                                                children: "N"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                lineNumber: 336,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        suppressHydrationWarning: true,
                                                        className: "text-sm font-bold text-white truncate leading-tight",
                                                        children: isSalesStaff ? effectiveName || "Sales Staff" : effectiveName || "Super Admin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                        lineNumber: 341,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        suppressHydrationWarning: true,
                                                        className: "text-xs text-slate-400 truncate leading-tight",
                                                        children: isSalesStaff ? effectiveEmail || "staff@nextdigital.com" : effectiveEmail || "admin@nextdigital.com"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                        lineNumber: 344,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-1.5 mt-0.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                                lineNumber: 348,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-[11px] font-medium text-emerald-400",
                                                                children: "Online"
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                                lineNumber: 349,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                        lineNumber: 347,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                lineNumber: 340,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                        lineNumber: 326,
                                        columnNumber: 13
                                    }, this),
                                    !isSalesStaff && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                        content: "Sign Out",
                                        position: "top",
                                        variant: "danger",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>logout(),
                                            disabled: isLoading,
                                            className: "p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 transition-colors shrink-0 cursor-pointer",
                                            "aria-label": "Sign Out",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                                lineNumber: 364,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                            lineNumber: 358,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                        lineNumber: 357,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                lineNumber: 325,
                                columnNumber: 11
                            }, this),
                            isSalesStaff && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>logout(),
                                disabled: isLoading,
                                className: "mt-2.5 w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors text-sm font-medium cursor-pointer",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                        lineNumber: 377,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Logout"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                        lineNumber: 378,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                                lineNumber: 372,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                        lineNumber: 324,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx",
                lineNumber: 169,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/apps/web/src/components/ui/Button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, variant = "primary", size = "md", isLoading = false, disabled, children, ...props }, ref)=>{
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";
    const variants = {
        primary: "bg-brand-600 text-white hover:bg-brand-500 shadow-glow hover:shadow-glow-lg border border-brand-400/30",
        default: "bg-brand-600 text-white hover:bg-brand-500 shadow-glow hover:shadow-glow-lg border border-brand-400/30",
        secondary: "bg-surface-800 text-surface-100 hover:bg-surface-700 border border-surface-700/60 shadow-sm",
        outline: "border border-surface-700 bg-transparent text-surface-200 hover:bg-surface-800/80 hover:text-white",
        ghost: "text-surface-300 hover:bg-surface-800/60 hover:text-white",
        danger: "bg-rose-600 text-white hover:bg-rose-500 border border-rose-400/30 shadow-[0_0_20px_-4px_rgba(244,63,94,0.35)]"
    };
    const sizes = {
        sm: "h-8 px-3 text-xs gap-1.5",
        md: "h-10 px-4 text-sm gap-2",
        lg: "h-12 px-6 text-base gap-2.5",
        icon: "h-10 w-10 p-0"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ref: ref,
        disabled: disabled || isLoading,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(baseStyles, variants[variant], sizes[size], className),
        ...props,
        children: [
            isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                className: "w-4 h-4 animate-spin shrink-0"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/ui/Button.tsx",
                lineNumber: 45,
                columnNumber: 23
            }, ("TURBOPACK compile-time value", void 0)),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/ui/Button.tsx",
        lineNumber: 39,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
Button.displayName = "Button";
}),
"[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DeleteConfirmationModal",
    ()=>DeleteConfirmationModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/Button.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function DeleteConfirmationModal({ isOpen, onClose, onConfirm, title = "Confirm Deletion", description = "Are you sure you want to permanently delete this record? This action cannot be undone.", itemName, itemCount, confirmText = "Delete", cancelText = "Cancel", isLoading = false, requireKeyword = false, expectedKeyword = "DELETE", requireAcknowledgment = false, acknowledgmentLabel = "I understand that this action is irreversible and permanently removes the selected record(s)." }) {
    const [keywordInput, setKeywordInput] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("");
    const [isAcknowledged, setIsAcknowledged] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [isSubmitting, setIsSubmitting] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [validationError, setValidationError] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](null);
    // Reset state whenever modal opens or closes
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        if (isOpen) {
            setKeywordInput("");
            setIsAcknowledged(false);
            setValidationError(null);
            setIsSubmitting(false);
        }
    }, [
        isOpen
    ]);
    // Validation checks
    const isKeywordValid = !requireKeyword || keywordInput.trim() === expectedKeyword;
    const isAckValid = !requireAcknowledgment || isAcknowledged;
    const isCountValid = itemCount === undefined || itemCount > 0;
    const isFormValid = isKeywordValid && isAckValid && isCountValid;
    const handleConfirm = async ()=>{
        // Strict pre-execution validation
        if (itemCount !== undefined && itemCount <= 0) {
            setValidationError("No valid items selected to delete.");
            return;
        }
        if (requireKeyword && keywordInput.trim() !== expectedKeyword) {
            setValidationError(`Please type "${expectedKeyword}" exactly to proceed.`);
            return;
        }
        if (requireAcknowledgment && !isAcknowledged) {
            setValidationError("Please check the acknowledgment box to proceed.");
            return;
        }
        setValidationError(null);
        setIsSubmitting(true);
        try {
            await onConfirm();
            onClose();
        } catch  {
        // Keep modal open if confirm handler throws
        } finally{
            setIsSubmitting(false);
        }
    };
    const handleKeyDown = (e)=>{
        if (e.key === "Enter" && isFormValid && !isLoading && !isSubmitting) {
            e.preventDefault();
            void handleConfirm();
        } else if (e.key === "Escape" && !isLoading && !isSubmitting) {
            onClose();
        }
    };
    if (!isOpen) return null;
    const activeLoading = isLoading || isSubmitting;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in",
        onKeyDown: handleKeyDown,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "delete-modal-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#0b1426] border border-rose-500/30 rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl relative overflow-hidden animate-slide-up",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: onClose,
                    disabled: activeLoading,
                    className: "absolute right-4 top-4 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-[#121f38] transition-colors disabled:opacity-50 cursor-pointer",
                    "aria-label": "Close dialog",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                    lineNumber: 122,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shadow-lg shadow-rose-950/30",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                        className: "w-6 h-6"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                        lineNumber: 133,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                    lineNumber: 132,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            id: "delete-modal-title",
                            className: "text-base font-bold text-white flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                                    lineNumber: 139,
                                    columnNumber: 13
                                }, this),
                                itemCount !== undefined && itemCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30",
                                    children: [
                                        itemCount,
                                        " item",
                                        itemCount > 1 ? "s" : ""
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                                    lineNumber: 141,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 138,
                            columnNumber: 11
                        }, this),
                        itemName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-semibold text-slate-200 mt-1 line-clamp-1",
                            children: [
                                '"',
                                itemName,
                                '"'
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 148,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-xs text-slate-400 mt-1.5 leading-relaxed",
                            children: description
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                    lineNumber: 137,
                    columnNumber: 9
                }, this),
                requireKeyword && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-1.5 pt-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block text-[11px] font-semibold text-slate-300",
                            children: [
                                "To verify deletion, please type ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-rose-400 font-mono font-bold tracking-wider",
                                    children: expectedKeyword
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                                    lineNumber: 162,
                                    columnNumber: 47
                                }, this),
                                " below:"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 161,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            value: keywordInput,
                            onChange: (e)=>{
                                setKeywordInput(e.target.value);
                                if (validationError) setValidationError(null);
                            },
                            placeholder: `Type "${expectedKeyword}" to confirm`,
                            disabled: activeLoading,
                            autoFocus: true,
                            className: "w-full h-10 px-3 bg-[#080e1a] border border-[#1b2b48] focus:border-rose-500 focus:ring-1 focus:ring-rose-500/40 rounded-xl text-xs text-white placeholder:text-slate-600 transition-all outline-none font-mono tracking-wide"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 164,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                    lineNumber: 160,
                    columnNumber: 11
                }, this),
                requireAcknowledgment && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "flex items-start gap-2.5 pt-1 cursor-pointer select-none",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "checkbox",
                            checked: isAcknowledged,
                            onChange: (e)=>{
                                setIsAcknowledged(e.target.checked);
                                if (validationError) setValidationError(null);
                            },
                            disabled: activeLoading,
                            className: "w-4 h-4 rounded border-slate-700 text-rose-600 focus:ring-0 bg-[#080e1a] mt-0.5 cursor-pointer"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 182,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[11px] text-slate-300 leading-snug",
                            children: acknowledgmentLabel
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 192,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                    lineNumber: 181,
                    columnNumber: 11
                }, this),
                validationError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-center gap-2 text-rose-300 text-[11px]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                            className: "w-3.5 h-3.5 shrink-0 text-rose-400"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 201,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: validationError
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 202,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                    lineNumber: 200,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-end gap-2.5 pt-3 border-t border-[#142138]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            size: "sm",
                            onClick: onClose,
                            disabled: activeLoading,
                            className: "text-xs border-[#1b2b48] text-slate-300 hover:text-white",
                            children: cancelText
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 208,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "danger",
                            size: "sm",
                            onClick: handleConfirm,
                            isLoading: activeLoading,
                            disabled: !isFormValid || activeLoading,
                            className: "text-xs px-4 cursor-pointer flex items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                    className: "w-3.5 h-3.5"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                                    lineNumber: 226,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: activeLoading ? "Deleting..." : confirmText
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                            lineNumber: 218,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
                    lineNumber: 207,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
            lineNumber: 120,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx",
        lineNumber: 113,
        columnNumber: 5
    }, this);
}
}),
"[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NotificationBellDropdown",
    ()=>NotificationBellDropdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-dom.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/bell.js [app-ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/check-check.js [app-ssr] (ecmascript) <export default as CheckCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/inbox.js [app-ssr] (ecmascript) <export default as Inbox>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/user-check.js [app-ssr] (ecmascript) <export default as UserCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$check$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCheck2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/file-check-2.js [app-ssr] (ecmascript) <export default as FileCheck2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/credit-card.js [app-ssr] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/dollar-sign.js [app-ssr] (ecmascript) <export default as DollarSign>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/info.js [app-ssr] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$providers$2f$SocketProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/providers/SocketProvider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$notifications$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/notifications-api.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$DeleteConfirmationModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/DeleteConfirmationModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/Tooltip.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
function formatTimeAgo(dateString) {
    try {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffSec = Math.floor(diffMs / 1000);
        const diffMin = Math.floor(diffSec / 60);
        const diffHour = Math.floor(diffMin / 60);
        const diffDay = Math.floor(diffHour / 24);
        if (diffSec < 60) return "Just now";
        if (diffMin < 60) return `${diffMin}m ago`;
        if (diffHour < 24) return `${diffHour}h ago`;
        if (diffDay < 7) return `${diffDay}d ago`;
        return date.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric"
        });
    } catch  {
        return "";
    }
}
function getNotificationTypeConfig(type) {
    switch(type){
        case "NEW_LEAD_ASSIGNED":
            return {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__["UserCheck"],
                badgeText: "Lead",
                badgeBg: "bg-purple-500/20 border-purple-500/40 text-purple-300",
                iconColor: "text-purple-400"
            };
        case "PROPOSAL_SUBMITTED":
        case "PROPOSAL_APPROVED":
        case "PROPOSAL_REJECTED":
            return {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
                badgeText: "Proposal",
                badgeBg: "bg-cyan-500/20 border-cyan-500/40 text-cyan-300",
                iconColor: "text-cyan-400"
            };
        case "CONTRACT_SIGNED":
            return {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$check$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCheck2$3e$__["FileCheck2"],
                badgeText: "Contract",
                badgeBg: "bg-emerald-500/20 border-emerald-500/40 text-emerald-300",
                iconColor: "text-emerald-400"
            };
        case "INVOICE_GENERATED":
        case "INVOICE_OVERDUE":
            return {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"],
                badgeText: "Invoice",
                badgeBg: "bg-amber-500/20 border-amber-500/40 text-amber-300",
                iconColor: "text-amber-400"
            };
        case "PAYMENT_RECEIVED":
        case "COMMISSION_APPROVED":
            return {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__["DollarSign"],
                badgeText: "Payment",
                badgeBg: "bg-emerald-500/20 border-emerald-500/40 text-emerald-300",
                iconColor: "text-emerald-400"
            };
        case "TARGET_ACHIEVED":
            return {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"],
                badgeText: "Target",
                badgeBg: "bg-yellow-500/20 border-yellow-500/40 text-yellow-300",
                iconColor: "text-yellow-400"
            };
        default:
            return {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"],
                badgeText: "System",
                badgeBg: "bg-blue-500/20 border-blue-500/40 text-blue-300",
                iconColor: "text-blue-400"
            };
    }
}
function NotificationBellDropdown() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { unreadCount, setUnreadCount } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$providers$2f$SocketProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSocket"])();
    const [isOpen, setIsOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [tab, setTab] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("all");
    const [items, setItems] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]([]);
    const [totalCount, setTotalCount] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](0);
    const [isLoading, setIsLoading] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [itemToDelete, setItemToDelete] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](null);
    const [isMounted, setIsMounted] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const bellRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const panelRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        setIsMounted(true);
    }, []);
    // Reliable click-outside & Escape key handlers
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        if (!isOpen) return;
        const handleClickOutside = (event)=>{
            const target = event.target;
            if (bellRef.current?.contains(target) || panelRef.current?.contains(target)) {
                return;
            }
            setIsOpen(false);
        };
        const handleKeyDown = (event)=>{
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside, true);
        document.addEventListener("touchstart", handleClickOutside, true);
        document.addEventListener("keydown", handleKeyDown);
        return ()=>{
            document.removeEventListener("mousedown", handleClickOutside, true);
            document.removeEventListener("touchstart", handleClickOutside, true);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [
        isOpen
    ]);
    // Load preview items
    const loadNotifications = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"](async ()=>{
        setIsLoading(true);
        try {
            const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$notifications$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchNotifications"])({
                status: tab === "unread" ? "unread" : "all",
                limit: 8
            });
            setItems(res.items);
            setTotalCount(res.total);
            setUnreadCount(res.unreadCount);
        } catch  {
        // Ignore preview fetch failure
        } finally{
            setIsLoading(false);
        }
    }, [
        tab,
        setUnreadCount
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        if (isOpen) {
            void loadNotifications();
        }
    }, [
        isOpen,
        tab,
        loadNotifications
    ]);
    // Listen to live notification event
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const handleNew = ()=>{
            if (isOpen) {
                void loadNotifications();
            }
        };
        window.addEventListener("crm:notification-received", handleNew);
        return ()=>window.removeEventListener("crm:notification-received", handleNew);
    }, [
        isOpen,
        loadNotifications
    ]);
    const handleMarkAsRead = async (id, e)=>{
        e.stopPropagation();
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$notifications$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["markNotificationAsRead"])(id);
            setItems((prev)=>prev.map((item)=>item.id === id ? {
                        ...item,
                        isRead: true
                    } : item));
            setUnreadCount((c)=>Math.max(0, c - 1));
        } catch  {
        // ignore
        }
    };
    const handleMarkAllRead = async ()=>{
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$notifications$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["markAllNotificationsAsRead"])();
            setItems((prev)=>prev.map((item)=>({
                        ...item,
                        isRead: true
                    })));
            setUnreadCount(0);
        } catch  {
        // ignore
        }
    };
    const handleDeleteClick = (notif, e)=>{
        e.stopPropagation();
        setItemToDelete(notif);
    };
    const confirmDelete = async ()=>{
        if (!itemToDelete) return;
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$notifications$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteNotification"])(itemToDelete.id);
            setItems((prev)=>prev.filter((item)=>item.id !== itemToDelete.id));
            setTotalCount((t)=>Math.max(0, t - 1));
            if (!itemToDelete.isRead) {
                setUnreadCount((c)=>Math.max(0, c - 1));
            }
            setItemToDelete(null);
        } catch  {
        // ignore
        }
    };
    const handleItemClick = async (notif)=>{
        if (!notif.isRead) {
            try {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$notifications$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["markNotificationAsRead"])(notif.id);
                setItems((prev)=>prev.map((item)=>item.id === notif.id ? {
                            ...item,
                            isRead: true
                        } : item));
                setUnreadCount((c)=>Math.max(0, c - 1));
            } catch  {
            // ignore
            }
        }
        setIsOpen(false);
        if (notif.referenceType === "lead") {
            router.push("/dashboard/leads");
        } else if (notif.referenceType === "client") {
            router.push("/dashboard/clients");
        } else if (notif.referenceType === "proposal") {
            router.push("/dashboard/proposals");
        } else if (notif.referenceType === "invoice") {
            router.push("/dashboard/invoices");
        } else {
            router.push("/dashboard/notifications");
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                content: unreadCount > 0 ? `${unreadCount} unread alert${unreadCount > 1 ? "s" : ""}` : "Notifications",
                position: "bottom",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    ref: bellRef,
                    onClick: ()=>setIsOpen((prev)=>!prev),
                    className: `relative p-2 rounded-xl transition-all cursor-pointer focus:outline-none ${isOpen ? "text-cyan-300 bg-[#121f38] shadow-inner ring-1 ring-cyan-500/40" : "text-slate-300 hover:text-white hover:bg-[#121f38]"}`,
                    "aria-label": "View notifications",
                    "aria-expanded": isOpen,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                            lineNumber: 288,
                            columnNumber: 11
                        }, this),
                        unreadCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-[10px] font-extrabold text-white flex items-center justify-center shadow-lg shadow-rose-950/80 border-2 border-[#080e1a]",
                                    children: unreadCount > 99 ? "99+" : unreadCount
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                    lineNumber: 291,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute -top-1 -right-1 min-w-[20px] h-5 rounded-full bg-rose-500 animate-ping opacity-40 pointer-events-none"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                    lineNumber: 294,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                    lineNumber: 277,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                lineNumber: 273,
                columnNumber: 7
            }, this),
            isOpen && isMounted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity cursor-pointer animate-fade-in",
                        onClick: ()=>setIsOpen(false),
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                        lineNumber: 304,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: panelRef,
                        className: "fixed top-[68px] right-3 sm:right-6 md:right-8 w-[420px] max-w-[calc(100vw-24px)] max-h-[calc(100vh-84px)] rounded-2xl bg-[#091122] border border-[#1b2f52] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_30px_rgba(6,182,212,0.12)] z-50 overflow-hidden flex flex-col animate-slide-up select-text",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-4 py-3 bg-[#070e1c] border-b border-[#142340] flex items-center justify-between relative z-10 shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 flex-wrap",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-7 h-7 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                    lineNumber: 321,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 320,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-xs font-bold text-white tracking-wide",
                                                children: "Notifications"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 323,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#111f38] text-slate-300 border border-[#1a2e50]",
                                                children: [
                                                    totalCount,
                                                    " Total"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 326,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `px-2 py-0.5 rounded-full text-[10px] font-bold border ${unreadCount > 0 ? "bg-rose-500/20 text-rose-300 border-rose-500/35 shadow-sm" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"}`,
                                                children: unreadCount > 0 ? `${unreadCount} Unread` : "0 Unread"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 329,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                        lineNumber: 319,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1",
                                        children: [
                                            unreadCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                content: "Mark all as read",
                                                position: "bottom",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: handleMarkAllRead,
                                                    className: "flex items-center gap-1.5 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 hover:bg-cyan-950/50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-cyan-500/30",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCheck$3e$__["CheckCheck"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                            lineNumber: 347,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Mark all read"
                                                        }, void 0, false, {
                                                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                            lineNumber: 348,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                    lineNumber: 343,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 342,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                content: "Close (Esc)",
                                                position: "bottom",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setIsOpen(false),
                                                    className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#121f38] transition-colors cursor-pointer",
                                                    "aria-label": "Close notifications",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                        lineNumber: 358,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                    lineNumber: 353,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 352,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                        lineNumber: 340,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                lineNumber: 316,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-2 bg-[#080f1c] border-b border-[#142340] flex gap-2 shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setTab("all"),
                                        className: `flex-1 py-1.5 px-3 rounded-xl text-[11.5px] transition-all cursor-pointer flex items-center justify-center gap-2 ${tab === "all" ? "bg-[#13233f] text-cyan-300 font-bold border border-[#1f365d] shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-[#0c1628] border border-transparent"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "All Recent"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 376,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-1.5 py-0.2 rounded-full text-[10px] bg-[#0c1628] text-slate-300 font-bold border border-[#162744]",
                                                children: totalCount
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 377,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                        lineNumber: 368,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setTab("unread"),
                                        className: `flex-1 py-1.5 px-3 rounded-xl text-[11.5px] transition-all cursor-pointer flex items-center justify-center gap-2 ${tab === "unread" ? "bg-[#13233f] text-cyan-300 font-bold border border-[#1f365d] shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-[#0c1628] border border-transparent"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Unread Only"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 389,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `px-1.5 py-0.2 rounded-full text-[10px] font-bold ${unreadCount > 0 ? "bg-rose-500 text-white shadow-sm" : "bg-[#0c1628] text-slate-400 border border-[#162744]"}`,
                                                children: unreadCount
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 390,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                        lineNumber: 381,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                lineNumber: 365,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 bg-[#091122] overflow-y-auto divide-y divide-[#13223b] custom-scrollbar min-h-[160px] max-h-[420px]",
                                children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "py-14 text-center text-slate-400 text-xs",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-2.5"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                            lineNumber: 408,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Loading alerts..."
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                            lineNumber: 409,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                    lineNumber: 407,
                                    columnNumber: 17
                                }, this) : items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "py-12 px-4 text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-12 h-12 rounded-2xl bg-[#0f1d38] border border-[#1a2f58] flex items-center justify-center text-slate-400 mx-auto mb-3 shadow-inner",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__["Inbox"], {
                                                className: "w-6 h-6 text-cyan-400"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 414,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                            lineNumber: 413,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs font-bold text-slate-200",
                                            children: tab === "unread" ? "All Caught Up!" : "No notifications recorded"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                            lineNumber: 416,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11px] text-slate-400 mt-1 max-w-xs mx-auto",
                                            children: tab === "unread" ? "You have zero unread notifications pending." : "System dispatches, proposals, invoices and lead conversions will appear here."
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                            lineNumber: 419,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                    lineNumber: 412,
                                    columnNumber: 17
                                }, this) : items.map((notif)=>{
                                    const config = getNotificationTypeConfig(notif.type);
                                    const IconComponent = config.icon;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: ()=>handleItemClick(notif),
                                        className: `group relative p-3.5 flex items-start gap-3 transition-colors cursor-pointer border-l-[3px] ${notif.isRead ? "bg-[#070e1c] border-transparent hover:bg-[#0b1528]" : "bg-[#0c1930] border-cyan-400 hover:bg-[#102140]"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `w-9 h-9 rounded-xl shrink-0 flex items-center justify-center border shadow-sm ${config.badgeBg}`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                                                    className: `w-4 h-4 ${config.iconColor}`
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                    lineNumber: 444,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 441,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1 min-w-0 pr-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-1.5 mb-0.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: `text-xs font-bold truncate ${notif.isRead ? "text-slate-200" : "text-white"}`,
                                                                children: notif.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                                lineNumber: 450,
                                                                columnNumber: 27
                                                            }, this),
                                                            !notif.isRead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "w-2 h-2 rounded-full bg-cyan-400 shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.9)]",
                                                                title: "Unread alert"
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                                lineNumber: 458,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                        lineNumber: 449,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[11.5px] text-slate-300 leading-relaxed line-clamp-2",
                                                        children: notif.message
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                        lineNumber: 465,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2 mt-2 text-[10px] flex-wrap",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-slate-400 flex items-center gap-1 font-medium",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                        className: "w-2.5 h-2.5 text-slate-500"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                                        lineNumber: 471,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: formatTimeAgo(notif.createdAt)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                                        lineNumber: 472,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                                lineNumber: 470,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-semibold border ${config.badgeBg}`,
                                                                children: config.badgeText
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                                lineNumber: 475,
                                                                columnNumber: 27
                                                            }, this),
                                                            notif.referenceType && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#13223f] text-cyan-300 border border-[#1b2f54]",
                                                                children: notif.referenceType
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                                lineNumber: 482,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                        lineNumber: 469,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 448,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "shrink-0 flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity pt-0.5",
                                                children: [
                                                    !notif.isRead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                        content: "Mark as read",
                                                        position: "top",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: (e)=>handleMarkAsRead(notif.id, e),
                                                            className: "p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-[#142342] transition-colors cursor-pointer",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "w-3.5 h-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                                lineNumber: 497,
                                                                columnNumber: 31
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                            lineNumber: 493,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                        lineNumber: 492,
                                                        columnNumber: 27
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                        content: "Delete notification",
                                                        position: "top",
                                                        variant: "danger",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: (e)=>handleDeleteClick(notif, e),
                                                            className: "p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-950/50 transition-colors cursor-pointer",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                className: "w-3.5 h-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                                lineNumber: 506,
                                                                columnNumber: 29
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                            lineNumber: 502,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                        lineNumber: 501,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 490,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, notif.id, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                        lineNumber: 431,
                                        columnNumber: 21
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                lineNumber: 403,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-3 bg-[#070e1c] border-t border-[#142340] flex items-center justify-between text-xs shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1.5 text-[11px] text-slate-400",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                className: "w-3.5 h-3.5 text-cyan-400"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 521,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "6-Mo auto-retention active"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 522,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                        lineNumber: 520,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/dashboard/notifications",
                                        onClick: ()=>setIsOpen(false),
                                        className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-xs text-cyan-300 hover:text-white bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/30 transition-all cursor-pointer shadow-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "View all notifications"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 530,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                className: "w-3 h-3"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                                lineNumber: 531,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                        lineNumber: 525,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                                lineNumber: 517,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                        lineNumber: 311,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true), document.body),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$DeleteConfirmationModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DeleteConfirmationModal"], {
                isOpen: Boolean(itemToDelete),
                onClose: ()=>setItemToDelete(null),
                onConfirm: confirmDelete,
                title: "Delete Notification",
                itemName: itemToDelete?.title,
                description: "Are you sure you want to permanently delete this notification? This action cannot be undone.",
                confirmText: "Delete"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
                lineNumber: 540,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx",
        lineNumber: 271,
        columnNumber: 5
    }, this);
}
}),
"[project]/apps/web/src/components/dashboard/DashboardHeader.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DashboardHeader",
    ()=>DashboardHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/calendar.js [app-ssr] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/moon.js [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/sun.js [app-ssr] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/settings.js [app-ssr] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/hooks/useAuth.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$dashboard$2f$NotificationBellDropdown$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/dashboard/NotificationBellDropdown.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/Tooltip.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/providers/ThemeProvider.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
function DashboardHeader({ onToggleSidebar }) {
    const { user, logout, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuth"])();
    const { theme, toggleTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const [userDropdownOpen, setUserDropdownOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [dateRange] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("01 May 2026 - 31 May 2026");
    const lastRoleRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](user?.role);
    const lastNameRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](user?.name);
    const lastEmailRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](user?.email);
    if (user?.role) {
        lastRoleRef.current = user.role;
    }
    if (user?.name) {
        lastNameRef.current = user.name;
    }
    if (user?.email) {
        lastEmailRef.current = user.email;
    }
    const effectiveRole = user?.role || lastRoleRef.current;
    const effectiveName = user?.name || lastNameRef.current;
    const effectiveEmail = user?.email || lastEmailRef.current;
    const isSalesStaff = effectiveRole === "SALES_STAFF";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "h-16 border-b border-[#142138] bg-[#080e1a]/95 backdrop-blur-xl px-4 lg:px-6 flex items-center justify-between sticky top-0 z-30 select-none",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3 shrink-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                        content: "Toggle Navigation Sidebar",
                        position: "bottom",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onToggleSidebar,
                            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#121f38] transition-colors cursor-pointer",
                            "aria-label": "Toggle navigation",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                            lineNumber: 56,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-xs sm:text-sm font-semibold text-slate-100 tracking-normal hidden sm:block",
                        children: "Sales & Client Management Software"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 max-w-md mx-4 hidden md:block",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative flex items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                            className: "w-3.5 h-3.5 text-slate-400 absolute left-3.5 pointer-events-none"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            placeholder: isSalesStaff ? "Search clients, invoices, proposals..." : "Search clients, leads, invoices, packages...",
                            className: "w-full bg-[#0b1426] border border-[#162544] hover:border-[#22375e] focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30 text-xs text-slate-200 placeholder:text-slate-500 rounded-xl pl-9 pr-4 py-2 transition-all outline-none"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 sm:gap-3",
                children: [
                    !isSalesStaff && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0b1426] border border-[#162544] text-xs text-slate-300 hover:border-[#22375e] transition-colors cursor-pointer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] font-medium tracking-tight",
                                children: dateRange
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                lineNumber: 95,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                className: "w-3.5 h-3.5 text-slate-400"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                lineNumber: 98,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                        lineNumber: 94,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$dashboard$2f$NotificationBellDropdown$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NotificationBellDropdown"], {}, void 0, false, {
                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this),
                    !isSalesStaff && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Tooltip$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                        content: theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
                        position: "bottom",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            suppressHydrationWarning: true,
                            onClick: toggleTheme,
                            className: `p-2 rounded-xl transition-all cursor-pointer ${theme === "dark" ? "text-slate-400 hover:text-amber-300 hover:bg-[#121f38]" : "text-amber-500 hover:text-amber-600 hover:bg-slate-200/80"}`,
                            "aria-label": theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
                            children: theme === "dark" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                className: "w-4 h-4 transition-transform hover:scale-110"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                lineNumber: 122,
                                columnNumber: 17
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                className: "w-4 h-4 transition-transform hover:rotate-45 hover:scale-110 text-amber-500"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                lineNumber: 124,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                            lineNumber: 111,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                        lineNumber: 107,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setUserDropdownOpen(!userDropdownOpen),
                                className: "flex items-center gap-2 p-1.5 rounded-xl hover:bg-[#121f38] transition-colors text-left",
                                "aria-label": "User menu",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-7 h-7 rounded-full overflow-hidden border border-slate-700 shrink-0 bg-slate-800",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: isSalesStaff ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
                                            alt: "Profile",
                                            className: "w-full h-full object-cover"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                            lineNumber: 138,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "hidden sm:block text-left",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                suppressHydrationWarning: true,
                                                className: "text-xs font-semibold text-slate-200 leading-tight",
                                                children: isSalesStaff ? effectiveName || "Rahul Sharma" : effectiveName || "Super Admin"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                lineNumber: 149,
                                                columnNumber: 15
                                            }, this),
                                            isSalesStaff && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] text-slate-400 leading-tight",
                                                children: "Sales Executive"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                lineNumber: 153,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        className: "w-3.5 h-3.5 text-slate-400"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this),
                            userDropdownOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "fixed inset-0 z-40",
                                        onClick: ()=>setUserDropdownOpen(false)
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                        lineNumber: 164,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute right-0 mt-2 w-56 rounded-2xl bg-[#0b1426] border border-[#162544] shadow-2xl p-2 z-50 animate-slide-up",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "px-3 py-2 border-b border-[#142138] mb-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        suppressHydrationWarning: true,
                                                        className: "text-xs font-bold text-white truncate",
                                                        children: effectiveName || "Super Admin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                        lineNumber: 170,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        suppressHydrationWarning: true,
                                                        className: "text-[10px] text-slate-400 truncate",
                                                        children: effectiveEmail || "admin@nextdigital.com"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-block mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/40 text-cyan-300",
                                                        children: isSalesStaff ? "SALES STAFF" : "SUPER ADMIN"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                        lineNumber: 176,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                lineNumber: 169,
                                                columnNumber: 17
                                            }, this),
                                            !isSalesStaff && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/admin/settings",
                                                onClick: ()=>setUserDropdownOpen(false),
                                                className: "w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-[#121f38] hover:text-white transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {
                                                        className: "w-3.5 h-3.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                        lineNumber: 187,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Platform Settings"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                        lineNumber: 188,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                lineNumber: 182,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>{
                                                    setUserDropdownOpen(false);
                                                    logout();
                                                },
                                                disabled: isLoading,
                                                className: "w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors cursor-pointer",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                        className: "w-3.5 h-3.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                        lineNumber: 200,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Sign out"
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                        lineNumber: 201,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                                lineNumber: 192,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                                        lineNumber: 168,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/dashboard/DashboardHeader.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
}),
"[project]/apps/web/src/components/ui/Card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Card({ className, glass = true, glow = "none", children, ...props }) {
    const glowClasses = {
        none: "",
        brand: "hover:shadow-glow hover:border-brand-500/40",
        admin: "hover:shadow-glow-admin hover:border-purple-500/40",
        staff: "hover:shadow-glow-staff hover:border-emerald-500/40"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("rounded-2xl border transition-all duration-300", glass ? "bg-surface-900/60 backdrop-blur-xl border-surface-800/80 shadow-glass" : "bg-surface-900 border-surface-800 shadow-lg", glowClasses[glow], className),
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/ui/Card.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
function CardHeader({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("p-6 pb-3 border-b border-surface-800/50", className),
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/ui/Card.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
function CardTitle({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-lg font-semibold text-surface-100 tracking-tight", className),
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/ui/Card.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
function CardDescription({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-xs text-surface-400 mt-1", className),
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/ui/Card.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
function CardContent({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("p-6", className),
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/ui/Card.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
function CardFooter({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("p-6 pt-3 border-t border-surface-800/50 flex items-center justify-between", className),
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/ui/Card.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
}),
"[project]/apps/web/src/components/ui/ErrorBoundary.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ErrorBoundary",
    ()=>ErrorBoundary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertOctagon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/octagon-alert.js [app-ssr] (ecmascript) <export default as AlertOctagon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.475.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-ssr] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/Button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/Card.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
class ErrorBoundary extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Component"] {
    state = {
        hasError: false,
        error: null
    };
    static getDerivedStateFromError(error) {
        return {
            hasError: true,
            error
        };
    }
    componentDidCatch(error, errorInfo) {
        /* eslint-disable */ console.error(...oo_tx(`301747679_29_4_29_69_11`, "ErrorBoundary caught an error:", error, errorInfo));
    }
    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-[400px] flex items-center justify-center p-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                    className: "max-w-md w-full border-rose-500/30 bg-surface-900/90 shadow-glass",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                        className: "pt-6 text-center space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-12 h-12 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-rose-400 flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(244,63,94,0.3)]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertOctagon$3e$__["AlertOctagon"], {
                                    className: "w-6 h-6"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                                    lineNumber: 43,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                                lineNumber: 42,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-base font-semibold text-surface-100",
                                        children: "Something went wrong"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                                        lineNumber: 46,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-surface-400",
                                        children: this.state.error?.message || "An unexpected error occurred while rendering this component."
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                                        lineNumber: 47,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                                lineNumber: 45,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "secondary",
                                size: "sm",
                                className: "w-full gap-2",
                                onClick: ()=>this.setState({
                                        hasError: false,
                                        error: null
                                    }),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$475$2e$0_react$40$19$2e$3$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                                        lineNumber: 57,
                                        columnNumber: 17
                                    }, this),
                                    "Try Again"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                                lineNumber: 51,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                        lineNumber: 41,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                    lineNumber: 40,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/ui/ErrorBoundary.tsx",
                lineNumber: 39,
                columnNumber: 9
            }, this);
        }
        return this.props.children;
    }
}
function oo_cm() {
    try {
        return (0, eval)("globalThis._console_ninja") || (0, eval)("/* https://github.com/wallabyjs/console-ninja#how-does-it-work */'use strict';var _0x13c709=_0x482f;(function(_0x889ddb,_0x2b783c){var _0x29e761=_0x482f,_0x5e9f48=_0x889ddb();while(!![]){try{var _0x20891a=-parseInt(_0x29e761(0x1a1))/0x1+parseInt(_0x29e761(0x181))/0x2*(-parseInt(_0x29e761(0x12b))/0x3)+-parseInt(_0x29e761(0x1d5))/0x4*(-parseInt(_0x29e761(0x193))/0x5)+-parseInt(_0x29e761(0x1c4))/0x6+parseInt(_0x29e761(0x108))/0x7+parseInt(_0x29e761(0x151))/0x8+parseInt(_0x29e761(0x145))/0x9*(-parseInt(_0x29e761(0x16c))/0xa);if(_0x20891a===_0x2b783c)break;else _0x5e9f48['push'](_0x5e9f48['shift']());}catch(_0x4c2964){_0x5e9f48['push'](_0x5e9f48['shift']());}}}(_0x5eac,0x228e6));function z(_0xb433bc,_0x264628,_0x287c5f,_0x269fdc,_0x7ab7da,_0x4a8b22){var _0x439938=_0x482f,_0x3ad9a6,_0x43888d,_0x1209ea,_0xe46c26;this[_0x439938(0x175)]=_0xb433bc,this[_0x439938(0x1d4)]=_0x264628,this[_0x439938(0x1af)]=_0x287c5f,this[_0x439938(0x1c3)]=_0x269fdc,this[_0x439938(0x109)]=_0x7ab7da,this[_0x439938(0x13b)]=_0x4a8b22,this['_allowedToSend']=!0x0,this[_0x439938(0x119)]=!0x0,this[_0x439938(0x129)]=!0x1,this[_0x439938(0x136)]=!0x1,this['_inNextEdge']=((_0x43888d=(_0x3ad9a6=_0xb433bc[_0x439938(0x1a0)])==null?void 0x0:_0x3ad9a6[_0x439938(0x182)])==null?void 0x0:_0x43888d[_0x439938(0xd9)])===_0x439938(0x12e),this[_0x439938(0x14c)]=!((_0xe46c26=(_0x1209ea=this['global'][_0x439938(0x1a0)])==null?void 0x0:_0x1209ea[_0x439938(0x125)])!=null&&_0xe46c26[_0x439938(0x190)])&&!this[_0x439938(0xd7)],this['_WebSocketClass']=null,this[_0x439938(0x13c)]=0x0,this[_0x439938(0x166)]=0x14,this[_0x439938(0x1d6)]=_0x439938(0x1c8),this[_0x439938(0x19a)]=(this[_0x439938(0x14c)]?_0x439938(0x138):_0x439938(0x165))+this['_webSocketErrorDocsLink'];}z[_0x13c709(0xec)][_0x13c709(0x16f)]=async function(){var _0x4bb651=_0x13c709,_0x5d030a,_0xe79488;if(this[_0x4bb651(0xd1)])return this[_0x4bb651(0xd1)];let _0x11a897;if(this['_inBrowser']||this[_0x4bb651(0xd7)])_0x11a897=this['global']['WebSocket'];else{if((_0x5d030a=this['global'][_0x4bb651(0x1a0)])!=null&&_0x5d030a[_0x4bb651(0x186)])_0x11a897=(_0xe79488=this[_0x4bb651(0x175)][_0x4bb651(0x1a0)])==null?void 0x0:_0xe79488[_0x4bb651(0x186)];else try{_0x11a897=(await new Function('path',_0x4bb651(0x12c),'nodeModules','return\\x20import(url.pathToFileURL(path.join(nodeModules,\\x20\\x27ws/index.js\\x27)).toString());')(await(0x0,eval)(_0x4bb651(0x194)),await(0x0,eval)(_0x4bb651(0x11e)),this[_0x4bb651(0x1c3)]))[_0x4bb651(0x1d0)];}catch{try{_0x11a897=require(require(_0x4bb651(0x1c2))['join'](this[_0x4bb651(0x1c3)],'ws'));}catch{throw new Error(_0x4bb651(0x15e));}}}return this[_0x4bb651(0xd1)]=_0x11a897,_0x11a897;},z[_0x13c709(0xec)][_0x13c709(0x141)]=function(){var _0x2d7f3d=_0x13c709;this[_0x2d7f3d(0x136)]||this['_connected']||this[_0x2d7f3d(0x13c)]>=this[_0x2d7f3d(0x166)]||(this[_0x2d7f3d(0x119)]=!0x1,this[_0x2d7f3d(0x136)]=!0x0,this[_0x2d7f3d(0x13c)]++,this['_ws']=new Promise((_0x1ef223,_0x3e284a)=>{var _0xfce03f=_0x2d7f3d;this['getWebSocketClass']()[_0xfce03f(0x15c)](_0x1e23a4=>{var _0x85af02=_0xfce03f;let _0x57e592=new _0x1e23a4(_0x85af02(0x162)+(!this[_0x85af02(0x14c)]&&this[_0x85af02(0x109)]?'gateway.docker.internal':this[_0x85af02(0x1d4)])+':'+this[_0x85af02(0x1af)]);_0x57e592[_0x85af02(0x18d)]=()=>{var _0x28e254=_0x85af02;this[_0x28e254(0x19d)]=!0x1,this[_0x28e254(0xfa)](_0x57e592),this[_0x28e254(0xe9)](),_0x3e284a(new Error(_0x28e254(0x102)));},_0x57e592[_0x85af02(0xd3)]=()=>{var _0x144f32=_0x85af02;this[_0x144f32(0x14c)]||_0x57e592['_socket']&&_0x57e592[_0x144f32(0x1b8)][_0x144f32(0x189)]&&_0x57e592[_0x144f32(0x1b8)]['unref'](),_0x1ef223(_0x57e592);},_0x57e592[_0x85af02(0xf1)]=()=>{var _0x4f4382=_0x85af02;this[_0x4f4382(0x119)]=!0x0,this['_disposeWebsocket'](_0x57e592),this[_0x4f4382(0xe9)]();},_0x57e592['onmessage']=_0x119499=>{var _0x33632d=_0x85af02;try{if(!(_0x119499!=null&&_0x119499['data'])||!this[_0x33632d(0x13b)])return;let _0x487235=JSON['parse'](_0x119499[_0x33632d(0x14f)]);this[_0x33632d(0x13b)](_0x487235[_0x33632d(0x11d)],_0x487235[_0x33632d(0x106)],this['global'],this[_0x33632d(0x14c)]);}catch{}};})[_0xfce03f(0x15c)](_0x23b222=>(this[_0xfce03f(0x129)]=!0x0,this['_connecting']=!0x1,this[_0xfce03f(0x119)]=!0x1,this[_0xfce03f(0x19d)]=!0x0,this['_connectAttemptCount']=0x0,_0x23b222))[_0xfce03f(0x139)](_0x2ea296=>(this[_0xfce03f(0x129)]=!0x1,this[_0xfce03f(0x136)]=!0x1,console[_0xfce03f(0x12f)](_0xfce03f(0x115)+this[_0xfce03f(0x1d6)]),_0x3e284a(new Error('failed\\x20to\\x20connect\\x20to\\x20host:\\x20'+(_0x2ea296&&_0x2ea296[_0xfce03f(0x196)])))));}));},z[_0x13c709(0xec)]['_disposeWebsocket']=function(_0x8470f3){var _0x24bf18=_0x13c709;this[_0x24bf18(0x129)]=!0x1,this['_connecting']=!0x1;try{_0x8470f3[_0x24bf18(0xf1)]=null,_0x8470f3[_0x24bf18(0x18d)]=null,_0x8470f3['onopen']=null;}catch{}try{_0x8470f3[_0x24bf18(0x130)]<0x2&&_0x8470f3[_0x24bf18(0x1bf)]();}catch{}},z[_0x13c709(0xec)][_0x13c709(0xe9)]=function(){var _0x2f6bf7=_0x13c709;clearTimeout(this[_0x2f6bf7(0x192)]),!(this[_0x2f6bf7(0x13c)]>=this[_0x2f6bf7(0x166)])&&(this['_reconnectTimeout']=setTimeout(()=>{var _0xd0844d=_0x2f6bf7,_0x4481e9;this[_0xd0844d(0x129)]||this[_0xd0844d(0x136)]||(this[_0xd0844d(0x141)](),(_0x4481e9=this[_0xd0844d(0x113)])==null||_0x4481e9['catch'](()=>this[_0xd0844d(0xe9)]()));},0x1f4),this[_0x2f6bf7(0x192)]['unref']&&this[_0x2f6bf7(0x192)][_0x2f6bf7(0x189)]());},z[_0x13c709(0xec)]['send']=async function(_0x3217f7){var _0x5c4318=_0x13c709;try{if(!this['_allowedToSend'])return;this[_0x5c4318(0x119)]&&this[_0x5c4318(0x141)](),(await this[_0x5c4318(0x113)])[_0x5c4318(0x133)](JSON[_0x5c4318(0x191)](_0x3217f7));}catch(_0x10ec8c){this[_0x5c4318(0x1d2)]?console['warn'](this['_sendErrorMessage']+':\\x20'+(_0x10ec8c&&_0x10ec8c['message'])):(this[_0x5c4318(0x1d2)]=!0x0,console['warn'](this['_sendErrorMessage']+':\\x20'+(_0x10ec8c&&_0x10ec8c[_0x5c4318(0x196)]),_0x3217f7)),this[_0x5c4318(0x19d)]=!0x1,this[_0x5c4318(0xe9)]();}};function _0x5eac(){var _0x85dc52=['port','timeStamp','_p_length','emulator','fromCharCode',',\\x20see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','positiveInfinity','_treeNodePropertiesBeforeFullValue','push','_socket','getOwnPropertyDescriptor','_isArray','Set','_objectToString','_p_','noFunctions','close','Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20','call','path','nodeModules','210930brsvgc','reduceOnAccumulatedProcessingTimeMs','strLength','unknown','https://tinyurl.com/37x8b79t','modules','value','_cleanNode','_setNodePermissions','HTMLAllCollection','1.0.0','_getOwnPropertySymbols','default','disabledLog','_extendedWarning','10.0.2.2','host','30284RgRdPc','_webSocketErrorDocsLink','_isPrimitiveType','some','pop','_WebSocketClass','','onopen','reducePolicy','toString','stackTraceLimit','_inNextEdge','reload','NEXT_RUNTIME','_setNodeExpressionPath','isArray','_propertyName','isExpressionToEvaluate','perf_hooks','NEGATIVE_INFINITY','ninjaSuppressConsole','see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','set','disabledTrace','stack','_dateToString','\\x20browser','elapsed','null','_attemptToReconnectShortly','_isMap','hostname','prototype','cappedElements','_isNegativeZero','depth','current','onclose','angular','_addProperty','capped','defaultLimits','_ninjaIgnoreNextError','rootExpression','undefined','trace','_disposeWebsocket','_isPrimitiveWrapperType','1','expId','1791873884535','63970','ExpoDevice','string','logger\\x20websocket\\x20error','remix','autoExpandMaxDepth','test','args','map','1061921HqdgPy','dockerizedApp','_sortProps','_blacklistedProperty','sort','match','expressionsToEvaluate','cappedProps','_property','object','_getOwnPropertyNames','_ws','%c\\x20Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host,\\x20see\\x20','react-native','slice','getOwnPropertySymbols','_allowedToConnectOnSend','_capIfString','getter','forEach','method','import(\\x27url\\x27)','Buffer','perLogpoint','_isSet','_type','performance','String','versions','_keyStrRegExp','next.js',\"c:\\\\Users\\\\HP\\\\.antigravity-ide\\\\extensions\\\\wallabyjs.console-ninja-1.0.543-universal\\\\node_modules\",'_connected','name','12123Yaldrj','url','function','edge','warn','readyState','console','valueOf','send','_console_ninja_session','toUpperCase','_connecting','resolveGetters','Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20refreshing\\x20the\\x20page\\x20may\\x20help;\\x20also\\x20see\\x20','catch','autoExpand','eventReceivedCallback','_connectAttemptCount','root_exp','symbol','_processTreeNodeResult','_undefined','_connectToHostNow','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host','_getOwnPropertyDescriptor','now','13185VXGGUl','negativeZero','replace','autoExpandPropertyCount','indexOf','setter','props','_inBrowser',{\"resolveGetters\":false,\"defaultLimits\":{\"props\":100,\"elements\":100,\"strLength\":51200,\"totalStrLength\":51200,\"autoExpandLimit\":5000,\"autoExpandMaxDepth\":10},\"reducedLimits\":{\"props\":5,\"elements\":5,\"strLength\":256,\"totalStrLength\":768,\"autoExpandLimit\":30,\"autoExpandMaxDepth\":2},\"reducePolicy\":{\"perLogpoint\":{\"reduceOnCount\":50,\"reduceOnAccumulatedProcessingTimeMs\":100,\"resetWhenQuietMs\":500,\"resetOnProcessingTimeAverageMs\":100},\"global\":{\"reduceOnCount\":1000,\"reduceOnAccumulatedProcessingTimeMs\":300,\"resetWhenQuietMs\":50,\"resetOnProcessingTimeAverageMs\":100}}},'serialize','data','Map','1908248mgMtMq','_numberRegExp','expo','get','reduceLimits','substr','iterator','_Symbol','_console_ninja','_treeNodePropertiesAfterFullValue','Boolean','then','resetWhenQuietMs','failed\\x20to\\x20find\\x20and\\x20load\\x20WebSocket','hits','toLowerCase','endsWith','ws://','boolean','reducedLimits','Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20restarting\\x20the\\x20process\\x20may\\x20help;\\x20also\\x20see\\x20','_maxConnectAttemptCount','time','_addLoadNode','origin','127.0.0.1','_addFunctionsNode','1150kxJZnD','type','bound\\x20Promise','getWebSocketClass','index','[object\\x20Array]','count','level','autoExpandLimit','global','error','parent','_setNodeId','Number','_consoleNinjaAllowedToStart','','elements','resetOnProcessingTimeAverageMs','_regExpToString','bigint','log','52ebAUJI','env','getOwnPropertyNames','length','\\x20server','_WebSocket','_addObjectProperty','_p_name','unref','_setNodeLabel','Symbol','constructor','onerror','_setNodeExpandableState','totalStrLength','node','stringify','_reconnectTimeout','175CQnGtI','import(\\x27path\\x27)','_hasSetOnItsPath','message','Error','allStrLength','background:\\x20rgb(30,30,30);\\x20color:\\x20rgb(255,213,92)','_sendErrorMessage','sortProps','location','_allowedToSend','array','reduceOnCount','process','204981dzJdbH','concat','nan','_hasMapOnItsPath','autoExpandPreviousObjects','number','_quotedRegExp','_HTMLAllCollection','[object\\x20Map]','_setNodeQueryPath','hrtime','date','split','bind'];_0x5eac=function(){return _0x85dc52;};return _0x5eac();}function H(_0x3a961e,_0xd078b1,_0x5001fa,_0x53bf17,_0x88bcb3,_0x4f92ce,_0x22a86b,_0x4a7f1a=ne){var _0x1231a7=_0x13c709;let _0x459821=_0x5001fa[_0x1231a7(0x1ad)](',')['map'](_0x21044f=>{var _0x16cf1b=_0x1231a7,_0x54875f,_0xa7b963,_0x3e9195,_0x15e8ee,_0x10a097,_0x439ee7,_0x4c4ef2,_0x4624e9;try{if(!_0x3a961e['_console_ninja_session']){let _0x34dcff=((_0xa7b963=(_0x54875f=_0x3a961e[_0x16cf1b(0x1a0)])==null?void 0x0:_0x54875f[_0x16cf1b(0x125)])==null?void 0x0:_0xa7b963[_0x16cf1b(0x190)])||((_0x15e8ee=(_0x3e9195=_0x3a961e['process'])==null?void 0x0:_0x3e9195['env'])==null?void 0x0:_0x15e8ee[_0x16cf1b(0xd9)])==='edge';(_0x88bcb3===_0x16cf1b(0x127)||_0x88bcb3===_0x16cf1b(0x103)||_0x88bcb3==='astro'||_0x88bcb3===_0x16cf1b(0xf2))&&(_0x88bcb3+=_0x34dcff?_0x16cf1b(0x185):_0x16cf1b(0xe6));let _0x109328='';_0x88bcb3===_0x16cf1b(0x116)&&(_0x109328=(((_0x4c4ef2=(_0x439ee7=(_0x10a097=_0x3a961e[_0x16cf1b(0x153)])==null?void 0x0:_0x10a097[_0x16cf1b(0x1c9)])==null?void 0x0:_0x439ee7[_0x16cf1b(0x100)])==null?void 0x0:_0x4c4ef2['osName'])||_0x16cf1b(0x1b2))['toLowerCase'](),_0x109328&&(_0x88bcb3+='\\x20'+_0x109328,(_0x109328==='android'||_0x109328==='emulator'&&((_0x4624e9=_0x3a961e['location'])==null?void 0x0:_0x4624e9[_0x16cf1b(0xeb)])===_0x16cf1b(0x1d3))&&(_0xd078b1='10.0.2.2'))),_0x3a961e[_0x16cf1b(0x134)]={'id':+new Date(),'tool':_0x88bcb3},_0x22a86b&&_0x88bcb3&&!_0x34dcff&&(_0x109328?console[_0x16cf1b(0x180)](_0x16cf1b(0x1c0)+_0x109328+_0x16cf1b(0x1b4)):console[_0x16cf1b(0x180)](_0x16cf1b(0x114)+(_0x88bcb3['charAt'](0x0)[_0x16cf1b(0x135)]()+_0x88bcb3[_0x16cf1b(0x156)](0x1))+',',_0x16cf1b(0x199),_0x16cf1b(0xe1)));}let _0x42f32c=new z(_0x3a961e,_0xd078b1,_0x21044f,_0x53bf17,_0x4f92ce,_0x4a7f1a);return _0x42f32c[_0x16cf1b(0x133)][_0x16cf1b(0x1ae)](_0x42f32c);}catch(_0x47bf1d){return console[_0x16cf1b(0x12f)](_0x16cf1b(0x142),_0x47bf1d&&_0x47bf1d[_0x16cf1b(0x196)]),()=>{};}});return _0x4da00a=>_0x459821[_0x1231a7(0x11c)](_0x1dd12d=>_0x1dd12d(_0x4da00a));}function _0x482f(_0x245cd1,_0x1857ad){var _0x5eac6f=_0x5eac();return _0x482f=function(_0x482f5b,_0x5dc891){_0x482f5b=_0x482f5b-0xd1;var _0x301275=_0x5eac6f[_0x482f5b];return _0x301275;},_0x482f(_0x245cd1,_0x1857ad);}function ne(_0x596470,_0x6d2e89,_0x5e972c,_0x1d4c9a){var _0x4c2fdb=_0x13c709;_0x1d4c9a&&_0x596470==='reload'&&_0x5e972c[_0x4c2fdb(0x19c)][_0x4c2fdb(0xd8)]();}function b(_0x449572){var _0x323526=_0x13c709,_0x2d47ea,_0x9250b7;let _0x515953=function(_0x52d4ac,_0x4e3247){return _0x4e3247-_0x52d4ac;},_0x37844c;if(_0x449572[_0x323526(0x123)])_0x37844c=function(){var _0x4a2781=_0x323526;return _0x449572[_0x4a2781(0x123)][_0x4a2781(0x144)]();};else{if(_0x449572[_0x323526(0x1a0)]&&_0x449572['process'][_0x323526(0x1ab)]&&((_0x9250b7=(_0x2d47ea=_0x449572[_0x323526(0x1a0)])==null?void 0x0:_0x2d47ea[_0x323526(0x182)])==null?void 0x0:_0x9250b7[_0x323526(0xd9)])!==_0x323526(0x12e))_0x37844c=function(){var _0x595b24=_0x323526;return _0x449572['process'][_0x595b24(0x1ab)]();},_0x515953=function(_0x12de23,_0x38eb40){return 0x3e8*(_0x38eb40[0x0]-_0x12de23[0x0])+(_0x38eb40[0x1]-_0x12de23[0x1])/0xf4240;};else try{let {performance:_0x249599}=require(_0x323526(0xde));_0x37844c=function(){var _0x25bd73=_0x323526;return _0x249599[_0x25bd73(0x144)]();};}catch{_0x37844c=function(){return+new Date();};}}return{'elapsed':_0x515953,'timeStamp':_0x37844c,'now':()=>Date[_0x323526(0x144)]()};}function X(_0x2cb587,_0x7323b0,_0x2aee2b){var _0x4818a3=_0x13c709,_0x2edd26,_0x3c6ebb,_0x60565b,_0x4d69c1,_0xe37c38,_0x19c025,_0x52912f;if(_0x2cb587[_0x4818a3(0x17a)]!==void 0x0)return _0x2cb587[_0x4818a3(0x17a)];let _0x5053c9=((_0x3c6ebb=(_0x2edd26=_0x2cb587[_0x4818a3(0x1a0)])==null?void 0x0:_0x2edd26[_0x4818a3(0x125)])==null?void 0x0:_0x3c6ebb[_0x4818a3(0x190)])||((_0x4d69c1=(_0x60565b=_0x2cb587[_0x4818a3(0x1a0)])==null?void 0x0:_0x60565b[_0x4818a3(0x182)])==null?void 0x0:_0x4d69c1[_0x4818a3(0xd9)])===_0x4818a3(0x12e),_0x1190c9=!!(_0x2aee2b===_0x4818a3(0x116)&&((_0xe37c38=_0x2cb587['expo'])==null?void 0x0:_0xe37c38[_0x4818a3(0x1c9)]));function _0x5a44e6(_0x2958e3){var _0xab6b1=_0x4818a3;if(_0x2958e3['startsWith']('/')&&_0x2958e3[_0xab6b1(0x161)]('/')){let _0x505a38=new RegExp(_0x2958e3[_0xab6b1(0x117)](0x1,-0x1));return _0x34ae10=>_0x505a38[_0xab6b1(0x105)](_0x34ae10);}else{if(_0x2958e3['includes']('*')||_0x2958e3['includes']('?')){let _0x16ce6c=new RegExp('^'+_0x2958e3[_0xab6b1(0x147)](/\\./g,String[_0xab6b1(0x1b3)](0x5c)+'.')[_0xab6b1(0x147)](/\\*/g,'.*')[_0xab6b1(0x147)](/\\?/g,'.')+String[_0xab6b1(0x1b3)](0x24));return _0x50bc0e=>_0x16ce6c[_0xab6b1(0x105)](_0x50bc0e);}else return _0x5965c8=>_0x5965c8===_0x2958e3;}}let _0x5f193c=_0x7323b0[_0x4818a3(0x107)](_0x5a44e6);return _0x2cb587[_0x4818a3(0x17a)]=_0x5053c9||!_0x7323b0,!_0x2cb587[_0x4818a3(0x17a)]&&((_0x19c025=_0x2cb587['location'])==null?void 0x0:_0x19c025['hostname'])&&(_0x2cb587['_consoleNinjaAllowedToStart']=_0x5f193c[_0x4818a3(0x1d8)](_0xb0e6fa=>_0xb0e6fa(_0x2cb587[_0x4818a3(0x19c)][_0x4818a3(0xeb)]))),_0x1190c9&&!_0x2cb587[_0x4818a3(0x17a)]&&!((_0x52912f=_0x2cb587[_0x4818a3(0x19c)])!=null&&_0x52912f[_0x4818a3(0xeb)])&&(_0x2cb587['_consoleNinjaAllowedToStart']=!0x0),_0x2cb587['_consoleNinjaAllowedToStart'];}function J(_0x98598,_0x5dde7d,_0x389014,_0x2c984f,_0x226758,_0x884316){var _0x46c030=_0x13c709;_0x98598=_0x98598,_0x5dde7d=_0x5dde7d,_0x389014=_0x389014,_0x2c984f=_0x2c984f,_0x226758=_0x226758,_0x226758=_0x226758||{},_0x226758[_0x46c030(0xf5)]=_0x226758[_0x46c030(0xf5)]||{},_0x226758[_0x46c030(0x164)]=_0x226758[_0x46c030(0x164)]||{},_0x226758[_0x46c030(0xd4)]=_0x226758[_0x46c030(0xd4)]||{},_0x226758['reducePolicy']['perLogpoint']=_0x226758[_0x46c030(0xd4)]['perLogpoint']||{},_0x226758[_0x46c030(0xd4)]['global']=_0x226758['reducePolicy']['global']||{};let _0x52aa97={'perLogpoint':{'reduceOnCount':_0x226758[_0x46c030(0xd4)]['perLogpoint'][_0x46c030(0x19f)]||0x32,'reduceOnAccumulatedProcessingTimeMs':_0x226758['reducePolicy']['perLogpoint'][_0x46c030(0x1c5)]||0x64,'resetWhenQuietMs':_0x226758[_0x46c030(0xd4)][_0x46c030(0x120)]['resetWhenQuietMs']||0x1f4,'resetOnProcessingTimeAverageMs':_0x226758[_0x46c030(0xd4)][_0x46c030(0x120)]['resetOnProcessingTimeAverageMs']||0x64},'global':{'reduceOnCount':_0x226758[_0x46c030(0xd4)][_0x46c030(0x175)][_0x46c030(0x19f)]||0x3e8,'reduceOnAccumulatedProcessingTimeMs':_0x226758['reducePolicy'][_0x46c030(0x175)][_0x46c030(0x1c5)]||0x12c,'resetWhenQuietMs':_0x226758[_0x46c030(0xd4)][_0x46c030(0x175)]['resetWhenQuietMs']||0x32,'resetOnProcessingTimeAverageMs':_0x226758['reducePolicy']['global'][_0x46c030(0x17d)]||0x64}},_0x1269d4=b(_0x98598),_0x48e275=_0x1269d4[_0x46c030(0xe7)],_0x217603=_0x1269d4['timeStamp'];function _0x27f166(){var _0x527a60=_0x46c030;this[_0x527a60(0x126)]=/^(?!(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$)[_$a-zA-Z\\xA0-\\uFFFF][_$a-zA-Z0-9\\xA0-\\uFFFF]*$/,this[_0x527a60(0x152)]=/^(0|[1-9][0-9]*)$/,this[_0x527a60(0x1a7)]=/'([^\\\\']|\\\\')*'/,this[_0x527a60(0x140)]=_0x98598[_0x527a60(0xf8)],this[_0x527a60(0x1a8)]=_0x98598[_0x527a60(0x1cd)],this[_0x527a60(0x143)]=Object[_0x527a60(0x1b9)],this['_getOwnPropertyNames']=Object[_0x527a60(0x183)],this[_0x527a60(0x158)]=_0x98598[_0x527a60(0x18b)],this[_0x527a60(0x17e)]=RegExp[_0x527a60(0xec)][_0x527a60(0xd5)],this[_0x527a60(0xe5)]=Date[_0x527a60(0xec)][_0x527a60(0xd5)];}_0x27f166['prototype'][_0x46c030(0x14e)]=function(_0x2ecba7,_0x264b74,_0x25b919,_0x5a838a){var _0x17d5dd=_0x46c030,_0x12a3ad=this,_0xe6eae4=_0x25b919[_0x17d5dd(0x13a)];function _0x6e95f(_0x5e7759,_0xec67d4,_0x50346e){var _0x4d161c=_0x17d5dd;_0xec67d4['type']=_0x4d161c(0x1c7),_0xec67d4[_0x4d161c(0x176)]=_0x5e7759[_0x4d161c(0x196)],_0x59f6df=_0x50346e['node'][_0x4d161c(0xf0)],_0x50346e[_0x4d161c(0x190)][_0x4d161c(0xf0)]=_0xec67d4,_0x12a3ad[_0x4d161c(0x1b6)](_0xec67d4,_0x50346e);}let _0x594ddc,_0x3584ca,_0xc4a606=_0x98598[_0x17d5dd(0xe0)];_0x98598[_0x17d5dd(0xe0)]=!0x0,_0x98598['console']&&(_0x594ddc=_0x98598[_0x17d5dd(0x131)][_0x17d5dd(0x176)],_0x3584ca=_0x98598[_0x17d5dd(0x131)][_0x17d5dd(0x12f)],_0x594ddc&&(_0x98598['console']['error']=function(){}),_0x3584ca&&(_0x98598[_0x17d5dd(0x131)][_0x17d5dd(0x12f)]=function(){}));try{try{_0x25b919[_0x17d5dd(0x173)]++,_0x25b919['autoExpand']&&_0x25b919[_0x17d5dd(0x1a5)][_0x17d5dd(0x1b7)](_0x264b74);var _0x213875,_0x5151c2,_0x5b9a4b,_0x5d16ca,_0x6d7db3=[],_0x53ee13=[],_0x396d8f,_0x4d406d=this[_0x17d5dd(0x122)](_0x264b74),_0x411344=_0x4d406d==='array',_0x5bfe1b=!0x1,_0x312215=_0x4d406d===_0x17d5dd(0x12d),_0x475052=this[_0x17d5dd(0x1d7)](_0x4d406d),_0x494045=this[_0x17d5dd(0xfb)](_0x4d406d),_0x1081bf=_0x475052||_0x494045,_0x3f3c3e={},_0x22ace3=0x0,_0x30b096=!0x1,_0x59f6df,_0x370389=/^(([1-9]{1}[0-9]*)|0)$/;if(_0x25b919[_0x17d5dd(0xef)]){if(_0x411344){if(_0x5151c2=_0x264b74[_0x17d5dd(0x184)],_0x5151c2>_0x25b919[_0x17d5dd(0x17c)]){for(_0x5b9a4b=0x0,_0x5d16ca=_0x25b919[_0x17d5dd(0x17c)],_0x213875=_0x5b9a4b;_0x213875<_0x5d16ca;_0x213875++)_0x53ee13[_0x17d5dd(0x1b7)](_0x12a3ad[_0x17d5dd(0xf3)](_0x6d7db3,_0x264b74,_0x4d406d,_0x213875,_0x25b919));_0x2ecba7[_0x17d5dd(0xed)]=!0x0;}else{for(_0x5b9a4b=0x0,_0x5d16ca=_0x5151c2,_0x213875=_0x5b9a4b;_0x213875<_0x5d16ca;_0x213875++)_0x53ee13[_0x17d5dd(0x1b7)](_0x12a3ad['_addProperty'](_0x6d7db3,_0x264b74,_0x4d406d,_0x213875,_0x25b919));}_0x25b919[_0x17d5dd(0x148)]+=_0x53ee13[_0x17d5dd(0x184)];}if(!(_0x4d406d===_0x17d5dd(0xe8)||_0x4d406d===_0x17d5dd(0xf8))&&!_0x475052&&_0x4d406d!==_0x17d5dd(0x124)&&_0x4d406d!==_0x17d5dd(0x11f)&&_0x4d406d!==_0x17d5dd(0x17f)){var _0xde9af5=_0x5a838a[_0x17d5dd(0x14b)]||_0x25b919['props'];if(this['_isSet'](_0x264b74)?(_0x213875=0x0,_0x264b74['forEach'](function(_0x5154b3){var _0x4f232e=_0x17d5dd;if(_0x22ace3++,_0x25b919[_0x4f232e(0x148)]++,_0x22ace3>_0xde9af5){_0x30b096=!0x0;return;}if(!_0x25b919[_0x4f232e(0xdd)]&&_0x25b919[_0x4f232e(0x13a)]&&_0x25b919[_0x4f232e(0x148)]>_0x25b919['autoExpandLimit']){_0x30b096=!0x0;return;}_0x53ee13[_0x4f232e(0x1b7)](_0x12a3ad['_addProperty'](_0x6d7db3,_0x264b74,_0x4f232e(0x1bb),_0x213875++,_0x25b919,function(_0x110f5b){return function(){return _0x110f5b;};}(_0x5154b3)));})):this[_0x17d5dd(0xea)](_0x264b74)&&_0x264b74[_0x17d5dd(0x11c)](function(_0x23e56a,_0x2296b){var _0x49f001=_0x17d5dd;if(_0x22ace3++,_0x25b919['autoExpandPropertyCount']++,_0x22ace3>_0xde9af5){_0x30b096=!0x0;return;}if(!_0x25b919[_0x49f001(0xdd)]&&_0x25b919[_0x49f001(0x13a)]&&_0x25b919[_0x49f001(0x148)]>_0x25b919['autoExpandLimit']){_0x30b096=!0x0;return;}var _0x3a32d2=_0x2296b[_0x49f001(0xd5)]();_0x3a32d2['length']>0x64&&(_0x3a32d2=_0x3a32d2[_0x49f001(0x117)](0x0,0x64)+'...'),_0x53ee13[_0x49f001(0x1b7)](_0x12a3ad[_0x49f001(0xf3)](_0x6d7db3,_0x264b74,'Map',_0x3a32d2,_0x25b919,function(_0x3e1afc){return function(){return _0x3e1afc;};}(_0x23e56a)));}),!_0x5bfe1b){try{for(_0x396d8f in _0x264b74)if(!(_0x411344&&_0x370389[_0x17d5dd(0x105)](_0x396d8f))&&!this[_0x17d5dd(0x10b)](_0x264b74,_0x396d8f,_0x25b919)){if(_0x22ace3++,_0x25b919['autoExpandPropertyCount']++,_0x22ace3>_0xde9af5){_0x30b096=!0x0;break;}if(!_0x25b919[_0x17d5dd(0xdd)]&&_0x25b919[_0x17d5dd(0x13a)]&&_0x25b919[_0x17d5dd(0x148)]>_0x25b919[_0x17d5dd(0x174)]){_0x30b096=!0x0;break;}_0x53ee13[_0x17d5dd(0x1b7)](_0x12a3ad[_0x17d5dd(0x187)](_0x6d7db3,_0x3f3c3e,_0x264b74,_0x4d406d,_0x396d8f,_0x25b919));}}catch{}if(_0x3f3c3e[_0x17d5dd(0x1b1)]=!0x0,_0x312215&&(_0x3f3c3e[_0x17d5dd(0x188)]=!0x0),!_0x30b096){var _0x236944=[]['concat'](this[_0x17d5dd(0x112)](_0x264b74))[_0x17d5dd(0x1a2)](this['_getOwnPropertySymbols'](_0x264b74));for(_0x213875=0x0,_0x5151c2=_0x236944[_0x17d5dd(0x184)];_0x213875<_0x5151c2;_0x213875++)if(_0x396d8f=_0x236944[_0x213875],!(_0x411344&&_0x370389[_0x17d5dd(0x105)](_0x396d8f['toString']()))&&!this['_blacklistedProperty'](_0x264b74,_0x396d8f,_0x25b919)&&!_0x3f3c3e[typeof _0x396d8f!=_0x17d5dd(0x13e)?_0x17d5dd(0x1bd)+_0x396d8f['toString']():_0x396d8f]){if(_0x22ace3++,_0x25b919[_0x17d5dd(0x148)]++,_0x22ace3>_0xde9af5){_0x30b096=!0x0;break;}if(!_0x25b919[_0x17d5dd(0xdd)]&&_0x25b919['autoExpand']&&_0x25b919[_0x17d5dd(0x148)]>_0x25b919[_0x17d5dd(0x174)]){_0x30b096=!0x0;break;}_0x53ee13['push'](_0x12a3ad[_0x17d5dd(0x187)](_0x6d7db3,_0x3f3c3e,_0x264b74,_0x4d406d,_0x396d8f,_0x25b919));}}}}}if(_0x2ecba7['type']=_0x4d406d,_0x1081bf?(_0x2ecba7['value']=_0x264b74[_0x17d5dd(0x132)](),this[_0x17d5dd(0x11a)](_0x4d406d,_0x2ecba7,_0x25b919,_0x5a838a)):_0x4d406d==='date'?_0x2ecba7[_0x17d5dd(0x1ca)]=this[_0x17d5dd(0xe5)][_0x17d5dd(0x1c1)](_0x264b74):_0x4d406d===_0x17d5dd(0x17f)?_0x2ecba7[_0x17d5dd(0x1ca)]=_0x264b74[_0x17d5dd(0xd5)]():_0x4d406d==='RegExp'?_0x2ecba7[_0x17d5dd(0x1ca)]=this[_0x17d5dd(0x17e)][_0x17d5dd(0x1c1)](_0x264b74):_0x4d406d===_0x17d5dd(0x13e)&&this[_0x17d5dd(0x158)]?_0x2ecba7['value']=this[_0x17d5dd(0x158)][_0x17d5dd(0xec)][_0x17d5dd(0xd5)][_0x17d5dd(0x1c1)](_0x264b74):!_0x25b919[_0x17d5dd(0xef)]&&!(_0x4d406d===_0x17d5dd(0xe8)||_0x4d406d===_0x17d5dd(0xf8))&&(delete _0x2ecba7[_0x17d5dd(0x1ca)],_0x2ecba7[_0x17d5dd(0xf4)]=!0x0),_0x30b096&&(_0x2ecba7[_0x17d5dd(0x10f)]=!0x0),_0x59f6df=_0x25b919[_0x17d5dd(0x190)][_0x17d5dd(0xf0)],_0x25b919[_0x17d5dd(0x190)][_0x17d5dd(0xf0)]=_0x2ecba7,this[_0x17d5dd(0x1b6)](_0x2ecba7,_0x25b919),_0x53ee13[_0x17d5dd(0x184)]){for(_0x213875=0x0,_0x5151c2=_0x53ee13[_0x17d5dd(0x184)];_0x213875<_0x5151c2;_0x213875++)_0x53ee13[_0x213875](_0x213875);}_0x6d7db3[_0x17d5dd(0x184)]&&(_0x2ecba7[_0x17d5dd(0x14b)]=_0x6d7db3);}catch(_0x8d5f04){_0x6e95f(_0x8d5f04,_0x2ecba7,_0x25b919);}this['_additionalMetadata'](_0x264b74,_0x2ecba7),this[_0x17d5dd(0x15a)](_0x2ecba7,_0x25b919),_0x25b919[_0x17d5dd(0x190)][_0x17d5dd(0xf0)]=_0x59f6df,_0x25b919[_0x17d5dd(0x173)]--,_0x25b919[_0x17d5dd(0x13a)]=_0xe6eae4,_0x25b919[_0x17d5dd(0x13a)]&&_0x25b919[_0x17d5dd(0x1a5)][_0x17d5dd(0x1d9)]();}finally{_0x594ddc&&(_0x98598[_0x17d5dd(0x131)][_0x17d5dd(0x176)]=_0x594ddc),_0x3584ca&&(_0x98598[_0x17d5dd(0x131)][_0x17d5dd(0x12f)]=_0x3584ca),_0x98598['ninjaSuppressConsole']=_0xc4a606;}return _0x2ecba7;},_0x27f166[_0x46c030(0xec)][_0x46c030(0x1cf)]=function(_0x2c558e){var _0x148c3e=_0x46c030;return Object[_0x148c3e(0x118)]?Object[_0x148c3e(0x118)](_0x2c558e):[];},_0x27f166[_0x46c030(0xec)][_0x46c030(0x121)]=function(_0x5c66a1){var _0x540e12=_0x46c030;return!!(_0x5c66a1&&_0x98598['Set']&&this[_0x540e12(0x1bc)](_0x5c66a1)==='[object\\x20Set]'&&_0x5c66a1[_0x540e12(0x11c)]);},_0x27f166['prototype']['_blacklistedProperty']=function(_0x409b27,_0x8094e5,_0x119d1b){var _0x599c10=_0x46c030;if(!_0x119d1b[_0x599c10(0x137)]){let _0x47a692=this['_getOwnPropertyDescriptor'](_0x409b27,_0x8094e5);if(_0x47a692&&_0x47a692[_0x599c10(0x154)])return!0x0;}return _0x119d1b[_0x599c10(0x1be)]?typeof _0x409b27[_0x8094e5]==_0x599c10(0x12d):!0x1;},_0x27f166[_0x46c030(0xec)][_0x46c030(0x122)]=function(_0x49dbc6){var _0xb232ad=_0x46c030,_0x48bac9='';return _0x48bac9=typeof _0x49dbc6,_0x48bac9===_0xb232ad(0x111)?this[_0xb232ad(0x1bc)](_0x49dbc6)===_0xb232ad(0x171)?_0x48bac9=_0xb232ad(0x19e):this[_0xb232ad(0x1bc)](_0x49dbc6)==='[object\\x20Date]'?_0x48bac9=_0xb232ad(0x1ac):this[_0xb232ad(0x1bc)](_0x49dbc6)==='[object\\x20BigInt]'?_0x48bac9='bigint':_0x49dbc6===null?_0x48bac9='null':_0x49dbc6[_0xb232ad(0x18c)]&&(_0x48bac9=_0x49dbc6[_0xb232ad(0x18c)]['name']||_0x48bac9):_0x48bac9===_0xb232ad(0xf8)&&this['_HTMLAllCollection']&&_0x49dbc6 instanceof this[_0xb232ad(0x1a8)]&&(_0x48bac9='HTMLAllCollection'),_0x48bac9;},_0x27f166[_0x46c030(0xec)]['_objectToString']=function(_0xdf7e0a){var _0x37d846=_0x46c030;return Object[_0x37d846(0xec)][_0x37d846(0xd5)][_0x37d846(0x1c1)](_0xdf7e0a);},_0x27f166['prototype'][_0x46c030(0x1d7)]=function(_0x3db124){var _0x57c02a=_0x46c030;return _0x3db124===_0x57c02a(0x163)||_0x3db124===_0x57c02a(0x101)||_0x3db124===_0x57c02a(0x1a6);},_0x27f166[_0x46c030(0xec)]['_isPrimitiveWrapperType']=function(_0x387647){var _0xe666dc=_0x46c030;return _0x387647===_0xe666dc(0x15b)||_0x387647===_0xe666dc(0x124)||_0x387647===_0xe666dc(0x179);},_0x27f166[_0x46c030(0xec)][_0x46c030(0xf3)]=function(_0x226d6c,_0x319c6f,_0x1e3daa,_0x3cb8b7,_0x3d1374,_0x1afdcc){var _0x50c922=this;return function(_0x36768a){var _0x1416a6=_0x482f,_0x471b5b=_0x3d1374[_0x1416a6(0x190)][_0x1416a6(0xf0)],_0x742136=_0x3d1374[_0x1416a6(0x190)][_0x1416a6(0x170)],_0x1a290c=_0x3d1374[_0x1416a6(0x190)][_0x1416a6(0x177)];_0x3d1374[_0x1416a6(0x190)][_0x1416a6(0x177)]=_0x471b5b,_0x3d1374[_0x1416a6(0x190)][_0x1416a6(0x170)]=typeof _0x3cb8b7==_0x1416a6(0x1a6)?_0x3cb8b7:_0x36768a,_0x226d6c[_0x1416a6(0x1b7)](_0x50c922[_0x1416a6(0x110)](_0x319c6f,_0x1e3daa,_0x3cb8b7,_0x3d1374,_0x1afdcc)),_0x3d1374[_0x1416a6(0x190)][_0x1416a6(0x177)]=_0x1a290c,_0x3d1374[_0x1416a6(0x190)][_0x1416a6(0x170)]=_0x742136;};},_0x27f166[_0x46c030(0xec)][_0x46c030(0x187)]=function(_0x118818,_0x46243a,_0x378e01,_0x157ae4,_0x4fb345,_0x10973c,_0x2e5a84){var _0x3d8357=_0x46c030,_0x1d6c4a=this;return _0x46243a[typeof _0x4fb345!=_0x3d8357(0x13e)?_0x3d8357(0x1bd)+_0x4fb345[_0x3d8357(0xd5)]():_0x4fb345]=!0x0,function(_0x4b5166){var _0xf96915=_0x3d8357,_0x216af2=_0x10973c[_0xf96915(0x190)]['current'],_0x5f5a11=_0x10973c['node'][_0xf96915(0x170)],_0x5bfbbe=_0x10973c[_0xf96915(0x190)][_0xf96915(0x177)];_0x10973c[_0xf96915(0x190)][_0xf96915(0x177)]=_0x216af2,_0x10973c['node'][_0xf96915(0x170)]=_0x4b5166,_0x118818[_0xf96915(0x1b7)](_0x1d6c4a[_0xf96915(0x110)](_0x378e01,_0x157ae4,_0x4fb345,_0x10973c,_0x2e5a84)),_0x10973c[_0xf96915(0x190)][_0xf96915(0x177)]=_0x5bfbbe,_0x10973c[_0xf96915(0x190)][_0xf96915(0x170)]=_0x5f5a11;};},_0x27f166['prototype'][_0x46c030(0x110)]=function(_0x55703c,_0x4fb4e0,_0x2ff1ad,_0x4f9a86,_0x3b9c51){var _0x346ba8=_0x46c030,_0x4d5331=this;_0x3b9c51||(_0x3b9c51=function(_0x346753,_0x4426cc){return _0x346753[_0x4426cc];});var _0x2b6f0c=_0x2ff1ad[_0x346ba8(0xd5)](),_0x28a10e=_0x4f9a86[_0x346ba8(0x10e)]||{},_0x3113f7=_0x4f9a86[_0x346ba8(0xef)],_0x1fadb7=_0x4f9a86[_0x346ba8(0xdd)];try{var _0x41c5df=this[_0x346ba8(0xea)](_0x55703c),_0x4d70b1=_0x2b6f0c;_0x41c5df&&_0x4d70b1[0x0]==='\\x27'&&(_0x4d70b1=_0x4d70b1['substr'](0x1,_0x4d70b1[_0x346ba8(0x184)]-0x2));var _0x572955=_0x4f9a86['expressionsToEvaluate']=_0x28a10e[_0x346ba8(0x1bd)+_0x4d70b1];_0x572955&&(_0x4f9a86[_0x346ba8(0xef)]=_0x4f9a86['depth']+0x1),_0x4f9a86[_0x346ba8(0xdd)]=!!_0x572955;var _0x1a01b3=typeof _0x2ff1ad==_0x346ba8(0x13e),_0x2bdc16={'name':_0x1a01b3||_0x41c5df?_0x2b6f0c:this[_0x346ba8(0xdc)](_0x2b6f0c)};if(_0x1a01b3&&(_0x2bdc16[_0x346ba8(0x13e)]=!0x0),!(_0x4fb4e0===_0x346ba8(0x19e)||_0x4fb4e0===_0x346ba8(0x197))){var _0x116684=this['_getOwnPropertyDescriptor'](_0x55703c,_0x2ff1ad);if(_0x116684&&(_0x116684[_0x346ba8(0xe2)]&&(_0x2bdc16[_0x346ba8(0x14a)]=!0x0),_0x116684[_0x346ba8(0x154)]&&!_0x572955&&!_0x4f9a86[_0x346ba8(0x137)]))return _0x2bdc16[_0x346ba8(0x11b)]=!0x0,this[_0x346ba8(0x13f)](_0x2bdc16,_0x4f9a86),_0x2bdc16;}var _0x4249b;try{_0x4249b=_0x3b9c51(_0x55703c,_0x2ff1ad);}catch(_0x58b047){return _0x2bdc16={'name':_0x2b6f0c,'type':_0x346ba8(0x1c7),'error':_0x58b047['message']},this['_processTreeNodeResult'](_0x2bdc16,_0x4f9a86),_0x2bdc16;}var _0x177c2f=this['_type'](_0x4249b),_0x12a734=this['_isPrimitiveType'](_0x177c2f);if(_0x2bdc16[_0x346ba8(0x16d)]=_0x177c2f,_0x12a734)this[_0x346ba8(0x13f)](_0x2bdc16,_0x4f9a86,_0x4249b,function(){var _0x1aab58=_0x346ba8;_0x2bdc16[_0x1aab58(0x1ca)]=_0x4249b[_0x1aab58(0x132)](),!_0x572955&&_0x4d5331[_0x1aab58(0x11a)](_0x177c2f,_0x2bdc16,_0x4f9a86,{});});else{var _0x133e9e=_0x4f9a86[_0x346ba8(0x13a)]&&_0x4f9a86[_0x346ba8(0x173)]<_0x4f9a86[_0x346ba8(0x104)]&&_0x4f9a86[_0x346ba8(0x1a5)][_0x346ba8(0x149)](_0x4249b)<0x0&&_0x177c2f!=='function'&&_0x4f9a86['autoExpandPropertyCount']<_0x4f9a86[_0x346ba8(0x174)];_0x133e9e||_0x4f9a86[_0x346ba8(0x173)]<_0x3113f7||_0x572955?this[_0x346ba8(0x14e)](_0x2bdc16,_0x4249b,_0x4f9a86,_0x572955||{}):this['_processTreeNodeResult'](_0x2bdc16,_0x4f9a86,_0x4249b,function(){var _0x5f0099=_0x346ba8;_0x177c2f===_0x5f0099(0xe8)||_0x177c2f===_0x5f0099(0xf8)||(delete _0x2bdc16[_0x5f0099(0x1ca)],_0x2bdc16[_0x5f0099(0xf4)]=!0x0);});}return _0x2bdc16;}finally{_0x4f9a86[_0x346ba8(0x10e)]=_0x28a10e,_0x4f9a86['depth']=_0x3113f7,_0x4f9a86[_0x346ba8(0xdd)]=_0x1fadb7;}},_0x27f166[_0x46c030(0xec)][_0x46c030(0x11a)]=function(_0x131e92,_0x52281b,_0x2538b0,_0x17f9be){var _0x49a636=_0x46c030,_0xf6386c=_0x17f9be[_0x49a636(0x1c6)]||_0x2538b0[_0x49a636(0x1c6)];if((_0x131e92==='string'||_0x131e92===_0x49a636(0x124))&&_0x52281b[_0x49a636(0x1ca)]){let _0x532995=_0x52281b[_0x49a636(0x1ca)][_0x49a636(0x184)];_0x2538b0[_0x49a636(0x198)]+=_0x532995,_0x2538b0['allStrLength']>_0x2538b0[_0x49a636(0x18f)]?(_0x52281b[_0x49a636(0xf4)]='',delete _0x52281b[_0x49a636(0x1ca)]):_0x532995>_0xf6386c&&(_0x52281b[_0x49a636(0xf4)]=_0x52281b[_0x49a636(0x1ca)]['substr'](0x0,_0xf6386c),delete _0x52281b[_0x49a636(0x1ca)]);}},_0x27f166['prototype'][_0x46c030(0xea)]=function(_0x1e2506){var _0x384e85=_0x46c030;return!!(_0x1e2506&&_0x98598[_0x384e85(0x150)]&&this[_0x384e85(0x1bc)](_0x1e2506)===_0x384e85(0x1a9)&&_0x1e2506[_0x384e85(0x11c)]);},_0x27f166[_0x46c030(0xec)][_0x46c030(0xdc)]=function(_0x21e8cb){var _0x1d6332=_0x46c030;if(_0x21e8cb[_0x1d6332(0x10d)](/^\\d+$/))return _0x21e8cb;var _0x1b719c;try{_0x1b719c=JSON[_0x1d6332(0x191)](''+_0x21e8cb);}catch{_0x1b719c='\\x22'+this[_0x1d6332(0x1bc)](_0x21e8cb)+'\\x22';}return _0x1b719c[_0x1d6332(0x10d)](/^\"([a-zA-Z_][a-zA-Z_0-9]*)\"$/)?_0x1b719c=_0x1b719c[_0x1d6332(0x156)](0x1,_0x1b719c['length']-0x2):_0x1b719c=_0x1b719c[_0x1d6332(0x147)](/'/g,'\\x5c\\x27')['replace'](/\\\\\"/g,'\\x22')[_0x1d6332(0x147)](/(^\"|\"$)/g,'\\x27'),_0x1b719c;},_0x27f166[_0x46c030(0xec)][_0x46c030(0x13f)]=function(_0x3fd9ce,_0x1c8174,_0x390c75,_0x1a6f9b){var _0x207d36=_0x46c030;this[_0x207d36(0x1b6)](_0x3fd9ce,_0x1c8174),_0x1a6f9b&&_0x1a6f9b(),this['_additionalMetadata'](_0x390c75,_0x3fd9ce),this[_0x207d36(0x15a)](_0x3fd9ce,_0x1c8174);},_0x27f166[_0x46c030(0xec)][_0x46c030(0x1b6)]=function(_0x4eb64c,_0xbd62f8){var _0x572dfb=_0x46c030;this[_0x572dfb(0x178)](_0x4eb64c,_0xbd62f8),this[_0x572dfb(0x1aa)](_0x4eb64c,_0xbd62f8),this[_0x572dfb(0xda)](_0x4eb64c,_0xbd62f8),this[_0x572dfb(0x1cc)](_0x4eb64c,_0xbd62f8);},_0x27f166[_0x46c030(0xec)][_0x46c030(0x178)]=function(_0x14df51,_0x31fe0e){},_0x27f166['prototype'][_0x46c030(0x1aa)]=function(_0x203e3b,_0x40615f){},_0x27f166[_0x46c030(0xec)][_0x46c030(0x18a)]=function(_0x304d74,_0x1cfe2a){},_0x27f166[_0x46c030(0xec)]['_isUndefined']=function(_0x1a54ab){var _0x370e8c=_0x46c030;return _0x1a54ab===this[_0x370e8c(0x140)];},_0x27f166[_0x46c030(0xec)][_0x46c030(0x15a)]=function(_0x5811fe,_0x5b7eac){var _0x242559=_0x46c030;this[_0x242559(0x18a)](_0x5811fe,_0x5b7eac),this[_0x242559(0x18e)](_0x5811fe),_0x5b7eac[_0x242559(0x19b)]&&this[_0x242559(0x10a)](_0x5811fe),this[_0x242559(0x16b)](_0x5811fe,_0x5b7eac),this['_addLoadNode'](_0x5811fe,_0x5b7eac),this[_0x242559(0x1cb)](_0x5811fe);},_0x27f166[_0x46c030(0xec)]['_additionalMetadata']=function(_0x1d7d8b,_0x415173){var _0x1fab0b=_0x46c030;try{_0x1d7d8b&&typeof _0x1d7d8b['length']==_0x1fab0b(0x1a6)&&(_0x415173['length']=_0x1d7d8b[_0x1fab0b(0x184)]);}catch{}if(_0x415173[_0x1fab0b(0x16d)]===_0x1fab0b(0x1a6)||_0x415173['type']==='Number'){if(isNaN(_0x415173[_0x1fab0b(0x1ca)]))_0x415173[_0x1fab0b(0x1a3)]=!0x0,delete _0x415173[_0x1fab0b(0x1ca)];else switch(_0x415173[_0x1fab0b(0x1ca)]){case Number['POSITIVE_INFINITY']:_0x415173[_0x1fab0b(0x1b5)]=!0x0,delete _0x415173[_0x1fab0b(0x1ca)];break;case Number[_0x1fab0b(0xdf)]:_0x415173['negativeInfinity']=!0x0,delete _0x415173[_0x1fab0b(0x1ca)];break;case 0x0:this[_0x1fab0b(0xee)](_0x415173[_0x1fab0b(0x1ca)])&&(_0x415173[_0x1fab0b(0x146)]=!0x0);break;}}else _0x415173['type']===_0x1fab0b(0x12d)&&typeof _0x1d7d8b[_0x1fab0b(0x12a)]==_0x1fab0b(0x101)&&_0x1d7d8b[_0x1fab0b(0x12a)]&&_0x415173[_0x1fab0b(0x12a)]&&_0x1d7d8b[_0x1fab0b(0x12a)]!==_0x415173[_0x1fab0b(0x12a)]&&(_0x415173['funcName']=_0x1d7d8b[_0x1fab0b(0x12a)]);},_0x27f166[_0x46c030(0xec)][_0x46c030(0xee)]=function(_0x5cc138){var _0x263249=_0x46c030;return 0x1/_0x5cc138===Number[_0x263249(0xdf)];},_0x27f166['prototype']['_sortProps']=function(_0x557845){var _0x8c3adf=_0x46c030;!_0x557845[_0x8c3adf(0x14b)]||!_0x557845['props']['length']||_0x557845[_0x8c3adf(0x16d)]===_0x8c3adf(0x19e)||_0x557845[_0x8c3adf(0x16d)]==='Map'||_0x557845[_0x8c3adf(0x16d)]==='Set'||_0x557845[_0x8c3adf(0x14b)][_0x8c3adf(0x10c)](function(_0x2373a4,_0x7784e){var _0x40a768=_0x8c3adf,_0x1d4deb=_0x2373a4[_0x40a768(0x12a)][_0x40a768(0x160)](),_0xe59b4f=_0x7784e['name']['toLowerCase']();return _0x1d4deb<_0xe59b4f?-0x1:_0x1d4deb>_0xe59b4f?0x1:0x0;});},_0x27f166['prototype'][_0x46c030(0x16b)]=function(_0x358079,_0x1db5f5){var _0x33a57b=_0x46c030;if(!(_0x1db5f5[_0x33a57b(0x1be)]||!_0x358079[_0x33a57b(0x14b)]||!_0x358079[_0x33a57b(0x14b)][_0x33a57b(0x184)])){for(var _0xade3a3=[],_0x5c90a3=[],_0x1bc1a9=0x0,_0x2897b8=_0x358079[_0x33a57b(0x14b)][_0x33a57b(0x184)];_0x1bc1a9<_0x2897b8;_0x1bc1a9++){var _0xeef903=_0x358079[_0x33a57b(0x14b)][_0x1bc1a9];_0xeef903['type']===_0x33a57b(0x12d)?_0xade3a3['push'](_0xeef903):_0x5c90a3[_0x33a57b(0x1b7)](_0xeef903);}if(!(!_0x5c90a3['length']||_0xade3a3[_0x33a57b(0x184)]<=0x1)){_0x358079[_0x33a57b(0x14b)]=_0x5c90a3;var _0x4b0d24={'functionsNode':!0x0,'props':_0xade3a3};this['_setNodeId'](_0x4b0d24,_0x1db5f5),this[_0x33a57b(0x18a)](_0x4b0d24,_0x1db5f5),this['_setNodeExpandableState'](_0x4b0d24),this['_setNodePermissions'](_0x4b0d24,_0x1db5f5),_0x4b0d24['id']+='\\x20f',_0x358079['props']['unshift'](_0x4b0d24);}}},_0x27f166[_0x46c030(0xec)][_0x46c030(0x168)]=function(_0x4d1f10,_0x38050a){},_0x27f166[_0x46c030(0xec)][_0x46c030(0x18e)]=function(_0x53eae9){},_0x27f166[_0x46c030(0xec)][_0x46c030(0x1ba)]=function(_0x3f1f0b){var _0x5c5e2d=_0x46c030;return Array[_0x5c5e2d(0xdb)](_0x3f1f0b)||typeof _0x3f1f0b==_0x5c5e2d(0x111)&&this[_0x5c5e2d(0x1bc)](_0x3f1f0b)==='[object\\x20Array]';},_0x27f166['prototype'][_0x46c030(0x1cc)]=function(_0x1b6a5b,_0x4f7877){},_0x27f166['prototype'][_0x46c030(0x1cb)]=function(_0x5c0134){var _0x53c547=_0x46c030;delete _0x5c0134['_hasSymbolPropertyOnItsPath'],delete _0x5c0134[_0x53c547(0x195)],delete _0x5c0134[_0x53c547(0x1a4)];},_0x27f166[_0x46c030(0xec)]['_setNodeExpressionPath']=function(_0x3591ef,_0x47f3e8){};let _0x45b2b9=new _0x27f166(),_0x53716e={'props':_0x226758[_0x46c030(0xf5)]['props']||0x64,'elements':_0x226758[_0x46c030(0xf5)]['elements']||0x64,'strLength':_0x226758[_0x46c030(0xf5)][_0x46c030(0x1c6)]||0x400*0x32,'totalStrLength':_0x226758['defaultLimits'][_0x46c030(0x18f)]||0x400*0x32,'autoExpandLimit':_0x226758['defaultLimits'][_0x46c030(0x174)]||0x1388,'autoExpandMaxDepth':_0x226758[_0x46c030(0xf5)][_0x46c030(0x104)]||0xa},_0x2ce2e1={'props':_0x226758['reducedLimits'][_0x46c030(0x14b)]||0x5,'elements':_0x226758['reducedLimits'][_0x46c030(0x17c)]||0x5,'strLength':_0x226758[_0x46c030(0x164)][_0x46c030(0x1c6)]||0x100,'totalStrLength':_0x226758[_0x46c030(0x164)][_0x46c030(0x18f)]||0x100*0x3,'autoExpandLimit':_0x226758[_0x46c030(0x164)][_0x46c030(0x174)]||0x1e,'autoExpandMaxDepth':_0x226758[_0x46c030(0x164)][_0x46c030(0x104)]||0x2};if(_0x884316){let _0x110f3a=_0x45b2b9[_0x46c030(0x14e)][_0x46c030(0x1ae)](_0x45b2b9);_0x45b2b9[_0x46c030(0x14e)]=function(_0x450d0e,_0x104842,_0x6b4429,_0x1c5b64){return _0x110f3a(_0x450d0e,_0x884316(_0x104842),_0x6b4429,_0x1c5b64);};}function _0x24ff86(_0xa63077,_0x33a6c1,_0x2fefb8,_0x4aadfe,_0xa598cd,_0x5d4752){var _0x107197=_0x46c030;let _0x2be5a8,_0x388d9a;try{_0x388d9a=_0x217603(),_0x2be5a8=_0x389014[_0x33a6c1],!_0x2be5a8||_0x388d9a-_0x2be5a8['ts']>_0x52aa97[_0x107197(0x120)][_0x107197(0x15d)]&&_0x2be5a8[_0x107197(0x172)]&&_0x2be5a8[_0x107197(0x167)]/_0x2be5a8[_0x107197(0x172)]<_0x52aa97[_0x107197(0x120)][_0x107197(0x17d)]?(_0x389014[_0x33a6c1]=_0x2be5a8={'count':0x0,'time':0x0,'ts':_0x388d9a},_0x389014[_0x107197(0x15f)]={}):_0x388d9a-_0x389014['hits']['ts']>_0x52aa97[_0x107197(0x175)][_0x107197(0x15d)]&&_0x389014['hits']['count']&&_0x389014[_0x107197(0x15f)][_0x107197(0x167)]/_0x389014[_0x107197(0x15f)][_0x107197(0x172)]<_0x52aa97[_0x107197(0x175)][_0x107197(0x17d)]&&(_0x389014[_0x107197(0x15f)]={});let _0x3222c4=[],_0x506749=_0x2be5a8[_0x107197(0x155)]||_0x389014['hits'][_0x107197(0x155)]?_0x2ce2e1:_0x53716e,_0x4a70b5=_0x14d34c=>{var _0x30ff6f=_0x107197;let _0x415dc7={};return _0x415dc7[_0x30ff6f(0x14b)]=_0x14d34c[_0x30ff6f(0x14b)],_0x415dc7[_0x30ff6f(0x17c)]=_0x14d34c[_0x30ff6f(0x17c)],_0x415dc7[_0x30ff6f(0x1c6)]=_0x14d34c['strLength'],_0x415dc7[_0x30ff6f(0x18f)]=_0x14d34c[_0x30ff6f(0x18f)],_0x415dc7[_0x30ff6f(0x174)]=_0x14d34c[_0x30ff6f(0x174)],_0x415dc7[_0x30ff6f(0x104)]=_0x14d34c[_0x30ff6f(0x104)],_0x415dc7['sortProps']=!0x1,_0x415dc7['noFunctions']=!_0x5dde7d,_0x415dc7[_0x30ff6f(0xef)]=0x1,_0x415dc7[_0x30ff6f(0x173)]=0x0,_0x415dc7[_0x30ff6f(0xfd)]='root_exp_id',_0x415dc7[_0x30ff6f(0xf7)]=_0x30ff6f(0x13d),_0x415dc7[_0x30ff6f(0x13a)]=!0x0,_0x415dc7[_0x30ff6f(0x1a5)]=[],_0x415dc7['autoExpandPropertyCount']=0x0,_0x415dc7['resolveGetters']=_0x226758[_0x30ff6f(0x137)],_0x415dc7[_0x30ff6f(0x198)]=0x0,_0x415dc7[_0x30ff6f(0x190)]={'current':void 0x0,'parent':void 0x0,'index':0x0},_0x415dc7;};for(var _0x1b380b=0x0;_0x1b380b<_0xa598cd[_0x107197(0x184)];_0x1b380b++)_0x3222c4[_0x107197(0x1b7)](_0x45b2b9['serialize']({'timeNode':_0xa63077===_0x107197(0x167)||void 0x0},_0xa598cd[_0x1b380b],_0x4a70b5(_0x506749),{}));if(_0xa63077==='trace'||_0xa63077===_0x107197(0x176)){let _0x22c09e=Error['stackTraceLimit'];try{Error[_0x107197(0xd6)]=0x1/0x0,_0x3222c4[_0x107197(0x1b7)](_0x45b2b9[_0x107197(0x14e)]({'stackNode':!0x0},new Error()[_0x107197(0xe4)],_0x4a70b5(_0x506749),{'strLength':0x1/0x0}));}finally{Error['stackTraceLimit']=_0x22c09e;}}return{'method':_0x107197(0x180),'version':_0x2c984f,'args':[{'ts':_0x2fefb8,'session':_0x4aadfe,'args':_0x3222c4,'id':_0x33a6c1,'context':_0x5d4752}]};}catch(_0x157c27){return{'method':_0x107197(0x180),'version':_0x2c984f,'args':[{'ts':_0x2fefb8,'session':_0x4aadfe,'args':[{'type':_0x107197(0x1c7),'error':_0x157c27&&_0x157c27[_0x107197(0x196)]}],'id':_0x33a6c1,'context':_0x5d4752}]};}finally{try{if(_0x2be5a8&&_0x388d9a){let _0x481412=_0x217603();_0x2be5a8[_0x107197(0x172)]++,_0x2be5a8[_0x107197(0x167)]+=_0x48e275(_0x388d9a,_0x481412),_0x2be5a8['ts']=_0x481412,_0x389014[_0x107197(0x15f)]['count']++,_0x389014[_0x107197(0x15f)][_0x107197(0x167)]+=_0x48e275(_0x388d9a,_0x481412),_0x389014[_0x107197(0x15f)]['ts']=_0x481412,(_0x2be5a8[_0x107197(0x172)]>_0x52aa97['perLogpoint']['reduceOnCount']||_0x2be5a8['time']>_0x52aa97['perLogpoint'][_0x107197(0x1c5)])&&(_0x2be5a8['reduceLimits']=!0x0),(_0x389014[_0x107197(0x15f)]['count']>_0x52aa97[_0x107197(0x175)]['reduceOnCount']||_0x389014[_0x107197(0x15f)][_0x107197(0x167)]>_0x52aa97[_0x107197(0x175)][_0x107197(0x1c5)])&&(_0x389014['hits'][_0x107197(0x155)]=!0x0);}}catch{}}}return _0x24ff86;}function G(_0x51a1e1){var _0x326676=_0x13c709;if(_0x51a1e1&&typeof _0x51a1e1=='object'&&_0x51a1e1[_0x326676(0x18c)])switch(_0x51a1e1['constructor'][_0x326676(0x12a)]){case'Promise':return _0x51a1e1['hasOwnProperty'](Symbol[_0x326676(0x157)])?Promise['resolve']():_0x51a1e1;case _0x326676(0x16e):return Promise['resolve']();}return _0x51a1e1;}((_0x3a2e2f,_0x36d0b8,_0x13c80a,_0x5a69e4,_0x1f9e1f,_0x3db9d2,_0x5656cf,_0x401541,_0x5d73ce,_0x49429e,_0x569f40,_0x4c4a1f)=>{var _0x515b3b=_0x13c709;if(_0x3a2e2f[_0x515b3b(0x159)])return _0x3a2e2f[_0x515b3b(0x159)];let _0x5cc12d={'consoleLog':()=>{},'consoleTrace':()=>{},'consoleTime':()=>{},'consoleTimeEnd':()=>{},'autoLog':()=>{},'autoLogMany':()=>{},'autoTraceMany':()=>{},'coverage':()=>{},'autoTrace':()=>{},'autoTime':()=>{},'autoTimeEnd':()=>{}};if(!X(_0x3a2e2f,_0x401541,_0x1f9e1f))return _0x3a2e2f[_0x515b3b(0x159)]=_0x5cc12d,_0x3a2e2f['_console_ninja'];let _0x42b35a=b(_0x3a2e2f),_0x296c2a=_0x42b35a[_0x515b3b(0xe7)],_0x2a60e4=_0x42b35a[_0x515b3b(0x1b0)],_0x35d19b=_0x42b35a[_0x515b3b(0x144)],_0x27f784={'hits':{},'ts':{}},_0xe99c32=J(_0x3a2e2f,_0x5d73ce,_0x27f784,_0x3db9d2,_0x4c4a1f,_0x1f9e1f===_0x515b3b(0x127)?G:void 0x0),_0x55cf04=(_0x45e375,_0x364ca4,_0x32aeb1,_0x1e2151,_0x5d4765,_0x57f011)=>{var _0xff4a39=_0x515b3b;let _0x3c1e8c=_0x3a2e2f[_0xff4a39(0x159)];try{return _0x3a2e2f[_0xff4a39(0x159)]=_0x5cc12d,_0xe99c32(_0x45e375,_0x364ca4,_0x32aeb1,_0x1e2151,_0x5d4765,_0x57f011);}finally{_0x3a2e2f[_0xff4a39(0x159)]=_0x3c1e8c;}},_0x105a2e=_0x2eaff9=>{_0x27f784['ts'][_0x2eaff9]=_0x2a60e4();},_0xb863b3=(_0xd15b94,_0x21e22e)=>{var _0x241bb9=_0x515b3b;let _0x1ad3eb=_0x27f784['ts'][_0x21e22e];if(delete _0x27f784['ts'][_0x21e22e],_0x1ad3eb){let _0x3a9486=_0x296c2a(_0x1ad3eb,_0x2a60e4());_0x95aaa9(_0x55cf04(_0x241bb9(0x167),_0xd15b94,_0x35d19b(),_0x10b036,[_0x3a9486],_0x21e22e));}},_0x5dd4d1=_0x15c760=>{var _0x59b186=_0x515b3b,_0x18675c;return _0x1f9e1f==='next.js'&&_0x3a2e2f[_0x59b186(0x169)]&&((_0x18675c=_0x15c760==null?void 0x0:_0x15c760[_0x59b186(0x106)])==null?void 0x0:_0x18675c['length'])&&(_0x15c760['args'][0x0]['origin']=_0x3a2e2f['origin']),_0x15c760;};_0x3a2e2f['_console_ninja']={'consoleLog':(_0x20fe68,_0x1d70ef)=>{var _0x2de989=_0x515b3b;_0x3a2e2f[_0x2de989(0x131)][_0x2de989(0x180)][_0x2de989(0x12a)]!==_0x2de989(0x1d1)&&_0x95aaa9(_0x55cf04('log',_0x20fe68,_0x35d19b(),_0x10b036,_0x1d70ef));},'consoleTrace':(_0x21d0ca,_0x23ebfa)=>{var _0x15aa0b=_0x515b3b,_0x15c555,_0x128ad9;_0x3a2e2f['console'][_0x15aa0b(0x180)]['name']!==_0x15aa0b(0xe3)&&((_0x128ad9=(_0x15c555=_0x3a2e2f[_0x15aa0b(0x1a0)])==null?void 0x0:_0x15c555['versions'])!=null&&_0x128ad9[_0x15aa0b(0x190)]&&(_0x3a2e2f[_0x15aa0b(0xf6)]=!0x0),_0x95aaa9(_0x5dd4d1(_0x55cf04(_0x15aa0b(0xf9),_0x21d0ca,_0x35d19b(),_0x10b036,_0x23ebfa))));},'consoleError':(_0x2ea382,_0x50005d)=>{_0x3a2e2f['_ninjaIgnoreNextError']=!0x0,_0x95aaa9(_0x5dd4d1(_0x55cf04('error',_0x2ea382,_0x35d19b(),_0x10b036,_0x50005d)));},'consoleTime':_0x458121=>{_0x105a2e(_0x458121);},'consoleTimeEnd':(_0xba02ae,_0x34e3b1)=>{_0xb863b3(_0x34e3b1,_0xba02ae);},'autoLog':(_0x2258bc,_0x5695f0)=>{var _0xe2a8fb=_0x515b3b;_0x95aaa9(_0x55cf04(_0xe2a8fb(0x180),_0x5695f0,_0x35d19b(),_0x10b036,[_0x2258bc]));},'autoLogMany':(_0x57b5ce,_0xdd70d2)=>{var _0x2a6756=_0x515b3b;_0x95aaa9(_0x55cf04(_0x2a6756(0x180),_0x57b5ce,_0x35d19b(),_0x10b036,_0xdd70d2));},'autoTrace':(_0x1f260d,_0x54f3ca)=>{_0x95aaa9(_0x5dd4d1(_0x55cf04('trace',_0x54f3ca,_0x35d19b(),_0x10b036,[_0x1f260d])));},'autoTraceMany':(_0x5d15fd,_0x4ef3ae)=>{var _0xd8fd41=_0x515b3b;_0x95aaa9(_0x5dd4d1(_0x55cf04(_0xd8fd41(0xf9),_0x5d15fd,_0x35d19b(),_0x10b036,_0x4ef3ae)));},'autoTime':(_0x585297,_0x280fb2,_0x7c23d2)=>{_0x105a2e(_0x7c23d2);},'autoTimeEnd':(_0x11193e,_0x259329,_0x3fd404)=>{_0xb863b3(_0x259329,_0x3fd404);},'coverage':_0xd851d8=>{_0x95aaa9({'method':'coverage','version':_0x3db9d2,'args':[{'id':_0xd851d8}]});}};let _0x95aaa9=H(_0x3a2e2f,_0x36d0b8,_0x13c80a,_0x5a69e4,_0x1f9e1f,_0x49429e,_0x569f40),_0x10b036=_0x3a2e2f[_0x515b3b(0x134)];return _0x3a2e2f[_0x515b3b(0x159)];})(globalThis,_0x13c709(0x16a),_0x13c709(0xff),_0x13c709(0x128),'next.js',_0x13c709(0x1ce),_0x13c709(0xfe),[\"localhost\",\"127.0.0.1\",\"example.cypress.io\",\"10.0.2.2\",\"LAPTOP-HQ3F5PCN\",\"192.168.1.41\"],_0x13c709(0x17b),_0x13c709(0xd2),_0x13c709(0xfc),_0x13c709(0x14d));");
    } catch (e) {}
}
function oo_oo(i, ...v) {
    try {
        oo_cm().consoleLog(i, v);
    } catch (e) {}
    return v;
}
oo_oo; /* istanbul ignore next */ 
function oo_tr(i, ...v) {
    try {
        oo_cm().consoleTrace(i, v);
    } catch (e) {}
    return v;
}
oo_tr; /* istanbul ignore next */ 
function oo_tx(i, ...v) {
    try {
        oo_cm().consoleError(i, v);
    } catch (e) {}
    return v;
}
oo_tx; /* istanbul ignore next */ 
function oo_ts(v) {
    try {
        oo_cm().consoleTime(v);
    } catch (e) {}
    return v;
}
oo_ts; /* istanbul ignore next */ 
function oo_te(v, i) {
    try {
        oo_cm().consoleTimeEnd(v, i);
    } catch (e) {}
    return v;
}
oo_te; /*eslint unicorn/no-abusive-eslint-disable:,eslint-comments/disable-enable-pair:,eslint-comments/no-unlimited-disable:,eslint-comments/no-aggregating-enable:,eslint-comments/no-duplicate-disable:,eslint-comments/no-unused-disable:,eslint-comments/no-unused-enable:,*/ 
}),
"[project]/apps/web/src/app/(dashboard)/layout.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DashboardLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.25_@types+node@22_765e0f726cdb608944bb2f55689778dc/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$dashboard$2f$DashboardSidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/dashboard/DashboardSidebar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$dashboard$2f$DashboardHeader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/dashboard/DashboardHeader.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$ErrorBoundary$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/ErrorBoundary.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/hooks/useAuth.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function DashboardLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const { isLoggingOut } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuth"])();
    // If user is actively signing out, render full-screen transition
    if (isLoggingOut) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 z-50 bg-[#070d18] flex flex-col items-center justify-center gap-4 animate-fade-in select-none",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/logo.svg",
                        alt: "Next CRM",
                        className: "h-10 w-auto object-contain opacity-90 animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                        lineNumber: 22,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2.5 mt-2 bg-[#0b1527] border border-[#172744] px-4 py-2 rounded-full shadow-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-4 h-4 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                                lineNumber: 28,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs font-medium text-slate-300 tracking-wide",
                                children: "Signing out..."
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                                lineNumber: 29,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                        lineNumber: 27,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                lineNumber: 21,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
            lineNumber: 20,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#070d18] text-slate-100 flex flex-col lg:flex-row",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$dashboard$2f$DashboardSidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DashboardSidebar"], {
                isOpen: sidebarOpen,
                onClose: ()=>setSidebarOpen(false)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex flex-col lg:pl-64 min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$dashboard$2f$DashboardHeader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DashboardHeader"], {
                        onToggleSidebar: ()=>setSidebarOpen(!sidebarOpen)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "flex-1 p-3 sm:p-4 lg:p-5 w-full max-w-[1920px] mx-auto min-w-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$25_$40$types$2b$node$40$22_765e0f726cdb608944bb2f55689778dc$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$ErrorBoundary$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ErrorBoundary"], {
                            children: children
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/app/(dashboard)/layout.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b838eb79._.js.map