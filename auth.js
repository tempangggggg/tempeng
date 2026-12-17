// SUPABASE CONFIGURATION

const SUPABASE_URL = "https://ryecmhooslhowtkxbzmt.supabase.co";
const SUPABASE_KEY = "sb_publishable_f-fkye415kKxRpifhrUraQ_N4r1WSqT;

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ELEMENTS

const overlay = document.getElementById("authOverlay");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const message = document.getElementById("authMessage");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

// MODAL

document.getElementById("authOpenBtn").onclick = () => {
    overlay.classList.add("active");
};

document.getElementById("authCloseBtn").onclick = () => {
    overlay.classList.remove("active");
};

loginTab.onclick = () => {
    loginForm.hidden = false;
    registerForm.hidden = true;

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    message.textContent = "";
};

registerTab.onclick = () => {
    loginForm.hidden = true;
    registerForm.hidden = false;

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    message.textContent = "";
};

// LOGIN

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    message.textContent = "Memproses login...";

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

    if (error) {
        message.textContent = error.message;
        return;
    }

    message.textContent = "Login berhasil!";

    loginForm.reset();
    overlay.classList.remove("active");
});

// REGISTER

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    message.textContent = "Membuat akun...";

    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    const { data, error } =
        await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: name
                },
                emailRedirectTo: window.location.origin
            }
        });

    if (error) {
        message.textContent = error.message;
        return;
    }

    registerForm.reset();

    if (data.session) {
        message.textContent = "Registrasi berhasil!";
        overlay.classList.remove("active");
    } else {
        message.textContent =
            "Registrasi berhasil. Silakan periksa email untuk verifikasi akun.";
    }
});

// UPDATE STATUS LOGIN

function updateAuthUI(user) {
    const userElement = document.getElementById("authUser");
    const loginButton = document.getElementById("authOpenBtn");
    const logoutButton = document.getElementById("authLogoutBtn");

    if (user) {
        userElement.textContent =
            user.user_metadata?.full_name || user.email;

        loginButton.hidden = true;
        logoutButton.hidden = false;
    } else {
        userElement.textContent = "";
        loginButton.hidden = false;
        logoutButton.hidden = true;
    }
}

// SESSION

supabaseClient.auth.onAuthStateChange((event, session) => {
    updateAuthUI(session?.user || null);
});

supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) {
        console.error(error.message);
        return;
    }

    updateAuthUI(data.session?.user || null);
});

// LOGOUT

document.getElementById("authLogoutBtn").onclick = async () => {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    alert("Berhasil logout!");
};