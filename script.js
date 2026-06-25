// =====================================
// BUILD WITH MIDEN
// Community Banner Generator
// =====================================

// INPUTS
const usernameInput = document.getElementById("username");
const displayInput = document.getElementById("displayInput");

// BUTTONS
const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");

// PREVIEW
const profileImage = document.getElementById("profileImage");
const displayName = document.getElementById("displayName");

// HIDDEN CANVAS
const canvas = document.getElementById("bannerCanvas");
const ctx = canvas.getContext("2d");

// TEMPLATE
const bannerTemplate = document.getElementById("bannerTemplate");

canvas.width = 1500;
canvas.height = 500;


// =====================================
// GENERATE
// =====================================

generateBtn.addEventListener("click", generateBanner);

function generateBanner(){

    let username = usernameInput.value.trim();

    let name = displayInput.value.trim();

    if(username === ""){

        alert("Please enter your X username.");

        return;

    }

    username = username.replace("@","");

    if(name === ""){

        name = username;

    }

    generateBtn.disabled = true;

    generateBtn.innerHTML =
    '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';

    profileImage.onload = () =>{

        profileImage.style.display = "block";

        profileImage.classList.add("show");

        displayName.style.display = "block";

        displayName.innerText = name;

        generateBtn.innerHTML =
        '<i class="fa-solid fa-circle-check"></i> Banner Ready';

        setTimeout(()=>{

            generateBtn.disabled = false;

            generateBtn.innerHTML =
            '<i class="fa-solid fa-wand-magic-sparkles"></i> Generate Banner';

        },1500);

    };

    profileImage.onerror = ()=>{

        alert("Unable to fetch this profile picture.");

        generateBtn.disabled = false;

        generateBtn.innerHTML =
        '<i class="fa-solid fa-wand-magic-sparkles"></i> Generate Banner';

    };

    profileImage.src =
    `https://unavatar.io/x/${username}`;

}



// =====================================
// DOWNLOAD
// =====================================

downloadBtn.addEventListener("click", downloadBanner);

function downloadBanner(){

    if(profileImage.src === ""){

        alert("Generate your banner first.");

        return;

    }

    const img = new Image();

    img.crossOrigin = "anonymous";

    img.onload = function(){

        ctx.clearRect(0,0,1500,500);

        ctx.drawImage(img,0,0,1500,500);

        // Avatar

        const avatar = new Image();

        avatar.crossOrigin = "anonymous";

        avatar.onload = function(){

            ctx.save();

            ctx.beginPath();

            ctx.arc(1210,178,85,0,Math.PI*2);

            ctx.closePath();

            ctx.clip();

            ctx.drawImage(

                avatar,

                1125,

                93,

                170,

                170

            );

            ctx.restore();

            // Name

            ctx.fillStyle="#111";

            ctx.font="bold 40px Arial";

            ctx.textAlign="center";

            ctx.fillText(

                displayName.innerText,

                1210,

                345

            );

            const link =
            document.createElement("a");

            link.download =
            "build-with-miden-banner.png";

            link.href =
            canvas.toDataURL("image/png");

            link.click();

        }

        avatar.src = profileImage.src;

    }

    img.src = bannerTemplate.src;

}