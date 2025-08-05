$(document).ready(function() {

    //controllo utente già autenticato
    if (sessionStorage.getItem("USER_userid")) {
        console.log("user authenticated");
        alert("Sei già autenticato, "+sessionStorage.getItem("USER_username")+"! Non devi accedere di nuovo." );
        location.replace("fabbrica");
        return true;
    }

    sessionStorage.clear();

    //toggle button when inputs all empty
    $('.form-control').on('input change', function() {

        $(this).removeClass("border-danger");

        if (!hasEmpty()) {
            $(":submit").prop('disabled', false);
        } else {
            $(":submit").prop('disabled', true);
        }
    });

});

function hasEmpty() {
    var empty = false;
    $('.form-control').each(function() {
        if ($(this).val() == "" ) empty = true;
    });
    return empty;
}