
document.addEventListener("DOMContentLoaded", function () {

    // JavaScript: Mobile navigation menu

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isExpanded =
                menuToggle.getAttribute("aria-expanded") === "true";

            navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

            menuToggle.setAttribute(
                "aria-label",
                isExpanded ? "Open navigation" : "Close navigation"
            );

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");

            });

        });

    }

    // jQuery: Show and hide additional information

    if (window.jQuery) {

        $(function () {

            $("#funFactToggle").on("click", function () {

                const expanded =
                    $(this).attr("aria-expanded") === "true";

                $("#funFact").stop(true, true).slideToggle(300);

                $(this).attr("aria-expanded", String(!expanded));

                $(this).text(
                    expanded
                        ? "A little more about me +"
                        : "Show less −"
                );

            });

            // jQuery: Animate skill tags

            $(".skill-tags span").each(function (index) {

                $(this)
                    .css("opacity", 0)
                    .delay(index * 60)
                    .animate({ opacity: 1 }, 300);

            });

        });

    }

});
