import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "./src/login/KcContext";
import type { I18n } from "./src/login/i18n";
import { useState } from "react";

export default function SimpleRealUILogin(props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
    const { social, realm, url, usernameHidden, login, auth, registrationDisabled, messagesPerField } = kcContext;
    const { msg, msgStr } = i18n;
    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);

    return (
        <div className="login-container">
            {/* Diagonal Fade Grid Background - Top Right */}
            <div className="login-grid-background" />

            {/* Gradient overlay */}
            <div className="login-gradient-overlay" />

            {/* 3D Geometric floating elements */}
            <div className="floating-elements">
                {/* Curved tube shapes */}
                <div className="tube-1 animate-float md-hidden"></div>
                <div className="tube-2 animate-float-delayed lg-hidden"></div>
                <div className="tube-3 animate-float md-hidden"></div>

                {/* Ring shapes */}
                <div className="ring-1 animate-float-delayed lg-hidden"></div>
                <div className="ring-2 animate-float md-hidden"></div>

                {/* Wave-like forms */}
                <div className="wave-1 animate-float lg-hidden"></div>
                <div className="wave-2 animate-float-delayed md-hidden"></div>
            </div>

            <div className="login-content">
                <img
                    src="/Acleda-logo.png"
                    alt="Company Logo"
                    className="logo-top"
                />

                <div className="login-card-wrapper">
                    <div className="login-card">
                        <div className="login-flex-container">
                            {/* Left side - Image */}
                            <div className="login-image-side md-hidden">
                                <div className="login-image-wrapper">
                                    <img
                                        src="/ACLEDA107.png"
                                        alt="Login Animation"
                                        className="login-image"
                                    />
                                </div>
                            </div>

                            {/* Right side - Login Form */}
                            <div className="login-form-side">
                                {/* Header */}
                                <div className="login-header">
                                    <div className="login-header-logo-wrapper">
                                        <img
                                            src="/AC-LOGO101.png"
                                            alt="Company Logo"
                                            className="login-header-logo"
                                        />
                                    </div>

                                    <h1 className="login-title">
                                        ACLEDA MIS
                                    </h1>
                                    <p className="login-subtitle">
                                        Welcome Back login to your account!
                                    </p>
                                </div>

                                {/* Form */}
                                <form
                                    id="kc-form-login"
                                    className="login-form"
                                    onSubmit={() => {
                                        setIsLoginButtonDisabled(true);
                                        return true;
                                    }}
                                    action={url.loginAction}
                                    method="post"
                                >
                                    {/* Show error messages */}
                                    {messagesPerField.existsError("username", "password") && (
                                        <div className="login-error">
                                            {messagesPerField.getFirstError("username", "password")}
                                        </div>
                                    )}

                                    {/* Username Field */}
                                    <div className="login-input-wrapper">
                                        <input
                                            id="username"
                                            name="username"
                                            type="text"
                                            autoComplete="username"
                                            autoFocus
                                            defaultValue={login.username ?? ""}
                                            placeholder="Username"
                                            className="login-input"
                                        />
                                    </div>

                                    {/* Password Field */}
                                    <div className="login-input-wrapper">
                                        <input
                                            id="password"
                                            name="password"
                                            type="password"
                                            autoComplete="current-password"
                                            placeholder="Password"
                                            className="login-input"
                                        />
                                    </div>

                                    {/* Login Button */}
                                    <div className="login-button-wrapper">
                                        <input type="hidden" name="credentialId" value={auth.selectedCredential} />
                                        <button
                                            type="submit"
                                            disabled={isLoginButtonDisabled}
                                            className="login-button"
                                        >
                                            Login
                                        </button>
                                    </div>

                                    {/* Quote */}
                                    <div className="login-quote">
                                        <span className="login-quote-text">
                                            Management's job is to optimize the whole system.
                                            <br />
                                            A good system shortens the road to the goal.
                                        </span>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Version and Copyright Information */}
                    <div className="login-footer">
                        <div className="login-version">
                            <span className="login-version-number">Version 1.0.0</span>
                            <br />
                            <span>Released: January 01, 2025</span>
                        </div>
                        <p className="login-copyright">
                            © Copyright 2025 by ACLEDA Bank Plc. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
