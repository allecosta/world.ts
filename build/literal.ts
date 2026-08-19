let clubs: "vasco" | "sergipe";

clubs = "sergipe";
//clubs = "botafogo"; // error

function soccer(club: "vasco" | "sergipe") {
    console.log(`Time: ${club}`);
}

soccer("vasco");