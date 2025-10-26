let input = document.getElementById("inp");
      let button = document.getElementById("butt");
      let answer = document.getElementById("ans");
      button.addEventListener("click", function () {
        let getval = input.value;
        let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let lowercase = "abcdefghijklmnopqrstuvwxyz";
        let numbers = "1234567890";
        let symbols = "!@#$%^&*()_";
        let allchars = uppercase + lowercase + numbers + symbols;
        let password = "";
        for (let i = 0; i < getval; i++) {
          let random = Math.floor(Math.random() * allchars.length);
          password += allchars[random];
        }
        answer.textContent = password;
      });