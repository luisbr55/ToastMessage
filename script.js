const form = document.getElementById("myForm");
const toast = document.getElementById("toast");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Show the toast
  toast.classList.add("show");
  toast.classList.remove("hidden");

    setTimeout(function(){
        toast.classList.add("hidden");
        toast.classList.remove("show");
    }, 3000)
});


