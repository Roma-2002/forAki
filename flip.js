var right = document.getElementsByClassName("right");
var si = right.length;
var z = 1;

// turnRight();

function turnRight() {
    // Stop at the last page
    if (si <= 0) {
        return;
    }

    si--;

    right[si].classList.add("flip");
    z++;
    right[si].style.zIndex = z;
}

function turnLeft() {
    // Stop at the cover
    if (si >= right.length) {
        return;
    }

    right[si].className = "right";

    setTimeout(function () {
        right[si].style.zIndex = "auto";
    }, 350);

    si++;
}

var right = document.getElementsByClassName("right");
var si = right.length;
var z = 1;

function updateButtons() {
    document.getElementById("prevBtn").disabled = (si >= right.length);
    document.getElementById("nextBtn").disabled = (si <= 0);
}

function turnRight() {
    if (si <= 0) return;

    si--;

    right[si].classList.add("flip");
    z++;
    right[si].style.zIndex = z;

    updateButtons();
}

function turnLeft() {
    if (si >= right.length) return;

    right[si].className = "right";

    setTimeout(function () {
        right[si].style.zIndex = "auto";
    }, 350);

    si++;

    updateButtons();
}

updateButtons();