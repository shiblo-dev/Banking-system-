const loginbtn = document
  .getElementById("loginbtn")
  .addEventListener(`click`, callfunction);

function callfunction() {
  const usergmail = "user@gmail.com";
  const userpasseword = "123456";
  const inputbtn = document.getElementById("inputbtn");
  const inputbtnval = inputbtn.value;

  const inputbtnn = document.getElementById("inputbtnn");
  const inputbtnnval = inputbtnn.value;

  if (inputbtnval === usergmail && inputbtnnval === userpasseword) {
    window.location.href = "home.html";
  } else {
    alert(`user@gmail.com
          password 123456`);
  }
}
