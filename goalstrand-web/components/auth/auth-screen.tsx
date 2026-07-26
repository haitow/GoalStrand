"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./auth-screen.module.css";
import { StrandArtwork } from "./strand-artwork";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_VALUE, DEMO_CREDENTIAL } from "@/lib/auth";

type AuthMode = "login" | "register";

const BASE_VIEWPORT_WIDTH = 1280;
const BASE_VIEWPORT_HEIGHT = 720;

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getViewportScale() {
  if (typeof window === "undefined") {
    return 1;
  }

  return Math.min(window.innerWidth / BASE_VIEWPORT_WIDTH, window.innerHeight / BASE_VIEWPORT_HEIGHT);
}

export function AuthScreen() {
  const router = useRouter();
  const loginTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cardTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loginLockRef = useRef(false);
  const [scale, setScale] = useState(1);
  const [visibleMode, setVisibleMode] = useState<AuthMode | null>("login");
  const [targetMode, setTargetMode] = useState<AuthMode>("login");

  useEffect(() => {
    const syncScale = () => {
      setScale(getViewportScale());
    };

    syncScale();

    const viewportObserver = new ResizeObserver(() => {
      syncScale();
    });

    viewportObserver.observe(document.documentElement);
    window.addEventListener("resize", syncScale);

    return () => {
      viewportObserver.disconnect();
      window.removeEventListener("resize", syncScale);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (loginTimerRef.current) {
        clearTimeout(loginTimerRef.current);
      }

      if (cardTimerRef.current) {
        clearTimeout(cardTimerRef.current);
      }
    };
  }, []);

  const toggleMode = (nextMode: AuthMode) => {
    if (nextMode === targetMode && visibleMode === nextMode) {
      return;
    }

    if (cardTimerRef.current) {
      clearTimeout(cardTimerRef.current);
    }

    setTargetMode(nextMode);
    setVisibleMode(null);
    cardTimerRef.current = setTimeout(() => {
      setVisibleMode(nextMode);
      cardTimerRef.current = null;
    }, 150);
  };

  const handleLogin = (formData: FormData) => {
    const account = String(formData.get("account") ?? "").trim();
    const password = String(formData.get("password") ?? "").trim();

    if (account !== DEMO_CREDENTIAL.account || password !== DEMO_CREDENTIAL.password) {
      window.alert("账号或密码错误。");
      return;
    }

    if (loginLockRef.current) {
      return;
    }

    loginLockRef.current = true;

    if (loginTimerRef.current) {
      clearTimeout(loginTimerRef.current);
    }

    loginTimerRef.current = setTimeout(() => {
      document.cookie = `${AUTH_COOKIE_NAME}=${AUTH_COOKIE_VALUE}; path=/; max-age=2592000; samesite=lax`;
      router.replace("/today");
      router.refresh();
    }, 140);
  };

  const handleRegister = (formData: FormData) => {
    const username = String(formData.get("username") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "").trim();

    if (!username) {
      window.alert("请输入用户名。");
      return;
    }

    if (!isEmail(email)) {
      window.alert("请输入有效的邮箱地址。");
      return;
    }

    if (password.length < 8) {
      window.alert("密码至少需要 8 位字符。");
      return;
    }

    window.alert("注册完成！为你切回登录...");
    toggleMode("login");
  };

  const pageStyle = {
    "--login-scale": scale
  } as CSSProperties;

  return (
    <div className={styles.page} style={pageStyle}>
      <div className={styles.brandSection}>
        <div className={styles.brandTitle}>GoalStrand</div>
        <div className={styles.brandSubtitle}>
          客观记录刻度
          <br />
          构建你的长期演进蓝图
        </div>
      </div>

      <div className={styles.authContainer}>
        <div
          className={visibleMode === "login" ? `${styles.authCard} ${styles.active}` : styles.authCard}
          aria-hidden={visibleMode !== "login"}
        >
          <div className={styles.authHeader}>
            <h2>登录系统</h2>
            <p>欢迎回来，请输入凭据继续</p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleLogin(new FormData(event.currentTarget));
            }}
          >
            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="login-account">
                账号 / 邮箱
              </label>
              <input
                id="login-account"
                name="account"
                type="text"
                autoComplete="username"
                className={styles.formInput}
                placeholder="name@domain.com"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="login-password">
                密码
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                className={styles.formInput}
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className={styles.primaryButton}>
              进入 GoalStrand
            </button>
          </form>

          <div className={styles.authFooter}>
            还没有账号？
            <button type="button" className={styles.authLink} onClick={() => toggleMode("register")}>
              立即注册
            </button>
          </div>
        </div>

        <div
          className={visibleMode === "register" ? `${styles.authCard} ${styles.active}` : styles.authCard}
          aria-hidden={visibleMode !== "register"}
        >
          <div className={styles.authHeader}>
            <h2>创建账号</h2>
            <p>开启你的极客画廊演据之旅</p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleRegister(new FormData(event.currentTarget));
            }}
          >
            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="register-username">
                用户名
              </label>
              <input
                id="register-username"
                name="username"
                type="text"
                autoComplete="nickname"
                className={styles.formInput}
                placeholder="请输入用户名"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="register-email">
                邮箱地址
              </label>
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                className={styles.formInput}
                placeholder="name@domain.com"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="register-password">
                设置密码
              </label>
              <input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                className={styles.formInput}
                placeholder="至少 8 位字符"
                required
              />
            </div>

            <button type="submit" className={styles.primaryButton}>
              完成注册
            </button>
          </form>

          <div className={styles.authFooter}>
            已有账号？
            <button type="button" className={styles.authLink} onClick={() => toggleMode("login")}>
              返回登录
            </button>
          </div>
        </div>
      </div>

      <div className={styles.ambientPanel}>
        <div>
          <div className={styles.artTitleHeading}>Exhibition · Milestone Progression</div>
          <StrandArtwork />
        </div>

        <div>
          <div className={styles.systemTitle}>System State</div>
          <div className={styles.systemCopy}>GoalStrand Organic Blueprint</div>
        </div>
      </div>
    </div>
  );
}
