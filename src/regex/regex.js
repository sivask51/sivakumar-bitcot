const EmailValidator = (value) => {

    if (/^\w([\\.-]?\w)*@\w([\\.-]?\w)*(\.\w{2,})+$/.test(value))
        return true
    else
        return false;
}

const PhonenoValidator = (value) => {
    if (/^\+?\d{2}(\s?\d){5,}$/.test(value)) {
        return true
    } else {
        return false
    }
}

export { EmailValidator,PhonenoValidator }
