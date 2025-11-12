 function convert() {
        let miles = Number(document.getElementById("miles").value);
        
        let km = miles * 1.60934;
        document.getElementById("output").textContent = miles + " miles = " + km + " kilometers.";
      }