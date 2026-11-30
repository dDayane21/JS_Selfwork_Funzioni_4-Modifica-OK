function controlString(stringa) {
    stringa = stringa.replace(/\W/g, "");
    //console.log(stringa);

    let reversed = stringa.split('').reverse().join('')
    //console.log(reversed);
    

    if(stringa == reversed){
        return true
    }else {
        return false
    }
}


console.log(controlString('i topi non avevano nipoti'));