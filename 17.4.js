let form = document.getElementById("form");
form.addEventListener("submit", function (event) {
  event.preventDefault();

  let emailValue = form.email.value;
  let passwordValue = form.password.value;
  let correctUsername = "huanrose@gmail.com";
  let correctPassword = "123456";

  if (emailValue === "" || passwordValue === "") {
    alert("Dữ liệu không hợp lệ");
  } else if (
    emailValue === correctUsername &&
    passwordValue === correctPassword
  ) {
    alert("Đăng nhập thành công!");
  } else {
    alert(
      "Đăng nhập thất bại. Vui lòng kiểm tra lại tên đăng nhập và mật khẩu."
    );
  }
});
