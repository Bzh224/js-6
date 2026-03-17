let changemode = () => {
    let icon = document.getElementById("toggleicon").innerHTML;

    console.log(icon);

    if (icon.includes("fa-toggle-off")) {
        document.getElementById("toggleicon").innerHTML = '<i class="fa-solid fa-toggle-on"></i>'; document.documentElement.style.setProperty('--bgcolor', getComputedStyle(document.documentElement).getPropertyValue('--bgcolor-dark'));

        document.body.classList.add("dark");
        
    }
    else {
        document.getElementById("toggleicon").innerHTML = '<i class="fa-solid fa-toggle-off"></i>';
        document.documentElement.style.setProperty('--bgcolor', getComputedStyle(document.documentElement).getPropertyValue('--bgcolor-white'));

        document.body.classList.remove("dark");

    }
}

document.getElementById("toggleicon").addEventListener(
    "click",
    changemode
);

//davgugllot rogor mivakitxo css cvlads da shevucvalo mnishvneloba, anu ivakitxo css-Shi root -backgr. magalitad  stockoverflowze