for (let a= 2; a<=40;a++) {
    let isPrime = true;

    for (let b=2;b<a;b++) {
        if (a%b===0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        console.log(a);
    }
}



