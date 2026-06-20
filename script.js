document.addEventListener("DOMContentLoaded", () => {
    const dropdownToggle = document.querySelector(".dropdown-toggle");
    const dropdown = document.querySelector(".dropdown");

    // Click toggle switch logic rules
    dropdownToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("open-active");
    });

    // Close menu instantly if user clicks anywhere outside the bar frame
    document.addEventListener("click", () => {
        dropdown.classList.remove("open-active");
    });
});
