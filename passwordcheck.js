let password = "poiuyt$0123456";

if (password.length < 8) {
    console.log("Weak Password");
} else if (password.length < 12) {
    console.log("Strong Password");
} else {
    console.log("Very Strong Password");
}