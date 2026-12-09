const SUPABASE_URL =
    "https://lzooytiklkroafogjfex.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_SZZ-L2UjYpH0BsepiOsm6A_glMCothd";

const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

const profileImageInput =
    document.getElementById("profileImage");

const profilePreview =
    document.getElementById("profilePreview");

const profilePreviewImage =
    document.getElementById("profilePreviewImage");

const cropModal =
    document.getElementById("cropModal");

const cropImage =
    document.getElementById("cropImage");

const closeCropModal =
    document.getElementById("closeCropModal");

const cancelCrop =
    document.getElementById("cancelCrop");

const applyCrop =
    document.getElementById("applyCrop");

const zoomIn =
    document.getElementById("zoomIn");

const zoomOut =
    document.getElementById("zoomOut");

const zoomRange =
    document.getElementById("zoomRange");

let cropper = null;
let croppedFile = null;

if (profileImageInput) {
    profileImageInput.addEventListener(
        "change",
        function () {
            const file = this.files[0];

            if (!file) {
                return;
            }

            if (!file.type.startsWith("image/")) {
                alert("Bitte wähle ein Bild aus.");
                this.value = "";
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                alert("Das Bild darf maximal 5 MB groß sein.");
                this.value = "";
                return;
            }

            const reader = new FileReader();

            reader.onload = function (event) {
                cropImage.src = event.target.result;
                cropModal.classList.add("active");
                zoomRange.value = 1;

                if (cropper) {
                    cropper.destroy();
                    cropper = null;
                }

                cropImage.onload = function () {
                    cropper = new Cropper(
                        cropImage,
                        {
                            aspectRatio: 1,
                            viewMode: 1,
                            dragMode: "move",
                            autoCropArea: 0.8,
                            responsive: true,
                            restore: false,
                            guides: false,
                            center: true,
                            highlight: false,
                            cropBoxMovable: false,
                            cropBoxResizable: false,
                            toggleDragModeOnDblclick: false,
                            background: false,
                            ready: function () {
                                zoomRange.value = 1;
                            }
                        }
                    );
                };
            };

            reader.readAsDataURL(file);
        }
    );
}

if (zoomRange) {
    zoomRange.addEventListener(
        "input",
        function () {
            if (!cropper) {
                return;
            }

            const value = Number(this.value);

            cropper.zoomTo(value);
        }
    );
}

if (zoomIn) {
    zoomIn.addEventListener(
        "click",
        function () {
            if (!cropper) {
                return;
            }

            cropper.zoom(0.1);
            updateZoomSlider();
        }
    );
}

if (zoomOut) {
    zoomOut.addEventListener(
        "click",
        function () {
            if (!cropper) {
                return;
            }

            cropper.zoom(-0.1);
            updateZoomSlider();
        }
    );
}

function updateZoomSlider() {
    if (!cropper || !zoomRange) {
        return;
    }

    const data =
        cropper.getData();

    let zoomValue =
        data.width /
        cropper.getContainerData().width;

    if (zoomValue < 0.1) {
        zoomValue = 0.1;
    }

    if (zoomValue > 3) {
        zoomValue = 3;
    }

    zoomRange.value = zoomValue;
}

function closeCropper() {
    if (cropper) {
        cropper.destroy();
        cropper = null;
    }

    cropImage.src = "";
    cropModal.classList.remove("active");
    zoomRange.value = 1;
}

if (closeCropModal) {
    closeCropModal.addEventListener(
        "click",
        function () {
            profileImageInput.value = "";
            croppedFile = null;
            closeCropper();
        }
    );
}

if (cancelCrop) {
    cancelCrop.addEventListener(
        "click",
        function () {
            profileImageInput.value = "";
            croppedFile = null;
            closeCropper();
        }
    );
}

if (applyCrop) {
    applyCrop.addEventListener(
        "click",
        function () {
            if (!cropper) {
                return;
            }

            const canvas =
                cropper.getCroppedCanvas({
                    width: 500,
                    height: 500,
                    imageSmoothingEnabled: true,
                    imageSmoothingQuality: "high"
                });

            if (!canvas) {
                return;
            }

            const croppedDataUrl =
                canvas.toDataURL(
                    "image/jpeg",
                    0.90
                );

            if (profilePreview) {
                profilePreview.style.display = "flex";
            }

            if (profilePreviewImage) {
                profilePreviewImage.src =
                    croppedDataUrl;
            }

            canvas.toBlob(
                function (blob) {
                    if (!blob) {
                        croppedFile = null;
                        return;
                    }

                    croppedFile =
                        new File(
                            [blob],
                            "profile.jpg",
                            {
                                type: "image/jpeg"
                            }
                        );
                },
                "image/jpeg",
                0.90
            );

            closeCropper();
        }
    );
}

if (cropModal) {
    cropModal.addEventListener(
        "click",
        function (event) {
            if (event.target === cropModal) {
                profileImageInput.value = "";
                croppedFile = null;
                closeCropper();
            }
        }
    );
}

const signupButton =
    document.getElementById("signup");

if (signupButton) {
    signupButton.addEventListener(
        "click",
        async function () {
            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();

            const phone =
                document
                    .getElementById("phone")
                    .value
                    .trim();

            const gender =
                document
                    .getElementById("gender")
                    .value;

            const age =
                document
                    .getElementById("age")
                    .value
                    .trim();

            const email =
                document
                    .getElementById("email")
                    .value
                    .trim()
                    .toLowerCase();

            const password =
                document
                    .getElementById("password")
                    .value;

            const message =
                document.getElementById("signup-message");

            if (
                !name ||
                !phone ||
                !gender ||
                !age ||
                !email ||
                !password ||
                !croppedFile
            ) {
                message.innerHTML =
                    "Bitte fülle alle Felder aus und wähle ein Profilbild.";
                return;
            }

            if (
                Number(age) < 10 ||
                Number(age) > 100
            ) {
                message.innerHTML =
                    "Bitte gib ein gültiges Alter ein.";
                return;
            }

            message.innerHTML =
                "Konto wird erstellt...";

            signupButton.disabled = true;

            try {
                const {
                    data,
                    error
                } =
                    await supabaseClient.auth.signUp({
                        email: email,
                        password: password,
                        options: {
                            data: {
                                name: name,
                                phone: phone,
                                gender: gender,
                                age: age
                            }
                        }
                    });

                if (error) {
                    message.innerHTML =
                        error.message;

                    console.error(
                        "Signup error:",
                        error
                    );

                    signupButton.disabled = false;
                    return;
                }

                if (!data.user) {
                    message.innerHTML =
                        "Das Konto konnte nicht erstellt werden.";

                    signupButton.disabled = false;
                    return;
                }

                const userId =
                    data.user.id;

                const {
                    data: sessionData
                } =
                    await supabaseClient.auth.getSession();

                if (!sessionData.session) {
                    console.error(
                        "No active session after signup."
                    );

                    message.innerHTML =
                        "Das Konto wurde erstellt, aber keine Sitzung wurde erstellt.";

                    signupButton.disabled = false;
                    return;
                }

                message.innerHTML =
                    "Profilbild wird hochgeladen...";

                const filePath =
                    userId +
                    "/profile.jpg";

                const {
                    error: uploadError
                } =
                    await supabaseClient
                        .storage
                        .from("profile-images")
                        .upload(
                            filePath,
                            croppedFile,
                            {
                                upsert: false,
                                contentType: "image/jpeg"
                            }
                        );

                if (uploadError) {
                    console.error(
                        "Profile image upload error:",
                        uploadError
                    );

                    message.innerHTML =
                        "UPLOAD ERROR: " +
                        uploadError.message;

                    signupButton.disabled = false;
                    return;
                }

                message.innerHTML =
                    "Profil wird gespeichert...";

                const {
                    error: updateError
                } =
                    await supabaseClient.auth.updateUser({
                        data: {
                            name: name,
                            phone: phone,
                            gender: gender,
                            age: age,
                            profile_image: filePath
                        }
                    });

                if (updateError) {
                    console.error(
                        "Profile update error:",
                        updateError
                    );

                    message.innerHTML =
                        "Das Konto wurde erstellt, aber die Profildaten konnten nicht gespeichert werden.";

                    signupButton.disabled = false;
                    return;
                }

                message.innerHTML =
                    "Studentendaten werden gespeichert...";

                const {
                    error: studentError
                } =
                    await supabaseClient
                        .from("students")
                        .insert({
                            id: userId,
                            name: name,
                            phone: phone,
                            gender: gender,
                            age: Number(age),
                            email: email
                        });

                if (studentError) {
                    console.error(
                        "Student data error:",
                        studentError
                    );

                    message.innerHTML =
                        "Das Konto wurde erstellt, aber die Schülerdaten konnten nicht gespeichert werden.";

                    signupButton.disabled = false;
                    return;
                }

                message.innerHTML =
                    "Konto erfolgreich erstellt! 🎉";

                document.getElementById("name").value = "";
                document.getElementById("phone").value = "";
                document.getElementById("gender").value = "";
                document.getElementById("age").value = "";
                document.getElementById("email").value = "";
                document.getElementById("password").value = "";
                document.getElementById("profileImage").value = "";

                document
                    .querySelectorAll('input[name="gender"]')
                    .forEach(function (radio) {
                        radio.checked = false;
                    });

                croppedFile = null;

                if (profilePreview) {
                    profilePreview.style.display = "none";
                }

                if (profilePreviewImage) {
                    profilePreviewImage.src = "";
                }

                signupButton.disabled = false;

                setTimeout(
                    function () {
                        document.getElementById(
                            "signup-section"
                        ).style.display = "none";

                        document.getElementById(
                            "login-section"
                        ).style.display = "block";

                        message.innerHTML =
                            "Konto erstellt! Bitte melde dich jetzt an. 💙";
                    },
                    1500
                );

            } catch (error) {
                console.error(
                    "Unexpected signup error:",
                    error
                );

                message.innerHTML =
                    "Es ist ein Fehler aufgetreten. Bitte versuche es erneut.";

                signupButton.disabled = false;
            }
        }
    );
}

const loginButton =
    document.getElementById("login");

if (loginButton) {
    loginButton.addEventListener(
        "click",
        async function () {
            const email =
                document
                    .getElementById("login-email")
                    .value
                    .trim();

            const password =
                document
                    .getElementById("login-password")
                    .value;

            const message =
                document.getElementById("login-message");

            if (!email || !password) {
                message.innerHTML =
                    "Bitte gib E-Mail und Passwort ein.";
                return;
            }

            message.innerHTML =
                "Anmeldung läuft...";

            const {
                data,
                error
            } =
                await supabaseClient
                    .auth
                    .signInWithPassword({
                        email: email,
                        password: password
                    });

            if (error) {
                message.innerHTML =
                    "E-Mail oder Passwort ist falsch.";

                console.error(
                    "Login error:",
                    error
                );

                return;
            }

            if (data.user) {
                message.innerHTML =
                    "Erfolgreich angemeldet! 🎉";

                setTimeout(
                    function () {
                        window.location.href =
                            "student.html";
                    },
                    700
                );
            }
        }
    );
}

async function loadStudentName() {
    const studentName =
        document.getElementById(
            "studentName"
        );

    if (!studentName) {
        return;
    }

    const {
        data: {
            user
        }
    } =
        await supabaseClient
            .auth
            .getUser();

    if (!user) {
        window.location.href =
            "login.html";
        return;
    }

    const name =
        user.user_metadata?.name;

    if (name) {
        studentName.innerHTML =
            "Willkommen, " + name;
    }

    const studentProfileImage =
        document.getElementById(
            "studentProfileImage"
        );

    const settingsProfileImage =
        document.getElementById(
            "settingsProfileImage"
        );

    if (
        user.user_metadata?.profile_image
    ) {
        const profilePath =
            user.user_metadata.profile_image;

        const {
            data: publicUrlData
        } =
            supabaseClient
                .storage
                .from("profile-images")
                .getPublicUrl(
                    profilePath
                );

        if (
            publicUrlData?.publicUrl
        ) {
            if (studentProfileImage) {
                studentProfileImage.src =
                    publicUrlData.publicUrl;
            }

            if (settingsProfileImage) {
                settingsProfileImage.src =
                    publicUrlData.publicUrl;
            }
        }
    }
}

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );

if (logoutBtn) {
    logoutBtn.addEventListener(
        "click",
        async function () {
            const {
                error
            } =
                await supabaseClient
                    .auth
                    .signOut();

            if (error) {
                alert(
                    "Fehler beim Abmelden"
                );
            } else {
                window.location.href =
                    "login.html";
            }
        }
    );
}

function playAudio(file) {
    const audio =
        document.getElementById(
            "audioPlayer"
        );

    if (!audio) {
        console.log(
            "Audio player not found"
        );
        return;
    }

    audio.src =
        "Audio/Thema1/" + file;

    audio.load();

    audio.play().catch(
        function (error) {
            console.log(
                "Audio error:",
                error
            );
        }
    );
}

loadStudentName();
