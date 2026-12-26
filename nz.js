// ======================================
// LAST ZONE - FIREBASE MAIN JAVASCRIPT
// ======================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";


// ======================================
// FIREBASE CONFIGURATION
// ======================================

var firebaseConfig = {
    apiKey: "AIzaSyA6KGbvOfmi6Pze5dKlt0jK4tf6uadJUwM",
    authDomain: "last-zone-b38e3.firebaseapp.com",
    projectId: "last-zone-b38e3",
    storageBucket: "last-zone-b38e3.firebasestorage.app",
    messagingSenderId: "766915387560",
    appId: "1:766915387560:web:35730604b52774423c629d"
};

var app = initializeApp(firebaseConfig);
var auth = getAuth(app);
var googleProvider = new GoogleAuthProvider();


// ======================================
// FULLSCREEN
// ======================================

window.goFullscreen = function() {
    var el = document.documentElement;

    if (el.requestFullscreen) {
        el.requestFullscreen();
    } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
    }
};


// ======================================
// INTRO NZ
// ======================================

var introScreen = document.getElementById("introScreen");
var logoNZ = document.getElementById("logoNZ");

setTimeout(function() {

    logoNZ.style.animation = "logoFadeOut 1s ease forwards";

    setTimeout(function() {
        introScreen.style.display = "none";
        showLoadingScreen();
    }, 1000);

}, 3000);


// ======================================
// LOADING SCREEN
// ======================================

function showLoadingScreen() {

    var loading = document.createElement("div");
    loading.id = "loadingScreen";

    loading.innerHTML = `
        <div class="loadingLogo">
            <img src="assets/last-zone-logo.png">
        </div>

        <div class="loadingBottom">
            <p id="loadingText">LOADING...</p>

            <div class="loadingBar">
                <div id="loadingProgress"></div>
            </div>

            <p id="loadingPercent">0%</p>
        </div>
    `;

    document.body.appendChild(loading);

    var progress = 0;

    var loadingInterval = setInterval(function() {

        progress++;

        document.getElementById("loadingProgress").style.width =
            progress + "%";

        document.getElementById("loadingPercent").textContent =
            progress + "%";

        if (progress >= 100) {

            clearInterval(loadingInterval);

            setTimeout(function() {
                loading.remove();
                showLoginScreen();
            }, 700);
        }

    }, 50);
}


// ======================================
// LOGIN SCREEN
// ======================================

function showLoginScreen() {

    var login = document.createElement("div");
    login.id = "loginScreen";

    login.innerHTML = `
        <div class="loginContent">

            <img
                src="assets/last-zone-logo.png"
                class="loginLogo"
                alt="LAST ZONE">

            <h2>WELCOME TO LAST ZONE</h2>

            <p class="loginSubtitle">
                CHOOSE YOUR LOGIN METHOD
            </p>

            <button
                class="loginButton googleButton"
                onclick="loginGoogle()">
                CONTINUE WITH GOOGLE
            </button>

            <button
                class="loginButton guestButton"
                onclick="selectLogin('GUEST')">
                PLAY AS GUEST
            </button>

            <button
                class="loginButton facebookButton"
                onclick="selectLogin('FACEBOOK')">
                CONTINUE WITH FACEBOOK
            </button>

            <p class="loginFooter">
                LAST ZONE © 2026
            </p>

        </div>
    `;

    document.body.appendChild(login);
}


// ======================================
// GOOGLE LOGIN - FIREBASE AUTH
// ======================================

window.loginGoogle = async function() {

    var button = document.querySelector(".googleButton");

    if (button) {
        button.disabled = true;
        button.textContent = "CONNECTING...";
    }

    try {

        var result = await signInWithPopup(
            auth,
            googleProvider
        );

        var user = result.user;

        showWelcomeScreen(user);

    } catch (error) {

        console.error("Google Login Error:", error);

        alert("Login gagal: " + error.message);

        if (button) {
            button.disabled = false;
            button.textContent = "CONTINUE WITH GOOGLE";
        }
    }
};


// ======================================
// SUCCESS LOGIN
// ======================================

function showWelcomeScreen(user) {

    var login = document.getElementById("loginScreen");

    if (!login) return;

    login.innerHTML = `
        <div class="loginContent">

            <img
                src="assets/last-zone-logo.png"
                class="loginLogo"
                alt="LAST ZONE">

            <h2>WELCOME, ${escapeHTML(user.displayName || "PLAYER")}</h2>

            <p class="loginSubtitle">
                GOOGLE ACCOUNT CONNECTED
            </p>

            <p class="loginFooter masukText">
                MASUK
            </p>

        </div>
    `;
}


// ======================================
// SAFE TEXT
// ======================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}


// ======================================
// GUEST / FACEBOOK PLACEHOLDER
// ======================================

window.selectLogin = function(method) {

    var login = document.getElementById("loginScreen");

    if (!login) return;

    var title = method === "GUEST"
        ? "GUEST LOGIN"
        : "FACEBOOK LOGIN";

    login.innerHTML = `
        <div class="loginContent">

            <img
                src="assets/last-zone-logo.png"
                class="loginLogo"
                alt="LAST ZONE">

            <h2>${title}</h2>

            <p class="loginSubtitle">
                WELCOME TO LAST ZONE
            </p>

            <p class="loginFooter masukText">
                MASUK
            </p>

        </div>
    `;
};